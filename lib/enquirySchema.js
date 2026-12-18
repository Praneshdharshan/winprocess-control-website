import { z } from "zod";
import { PRODUCTS } from "@/data/site";

// One schema, used by BOTH the browser (for instant feedback) and the API route
// (the real gatekeeper). The server never trusts what the browser says.

// Every value the "Product Interest" dropdown can send. Anything else is rejected.
export const PRODUCT_OPTIONS = [
  "",
  ...PRODUCTS.map((p) => p.name),
  ...PRODUCTS.filter((p) => p.variants).flatMap((p) => p.variants.map((v) => `${p.name} – ${v.name}`)),
  "Custom Component",
];

// Remove invisible control characters (keeps normal newlines/tabs in the message).
const clean = (s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u2028\u2029\uFEFF]/g, "").trim();
const oneLine = (s) => clean(s).replace(/\s+/g, " ");

const text = (max) => z.string({ invalid_type_error: "Invalid value" }).max(max * 2, "Too long");

export const enquirySchema = z.object({
  name: text(80)
    .transform(oneLine)
    .pipe(
      z
        .string()
        .min(2, "Please enter your name")
        .max(80, "Name is too long (max 80 characters)")
        .regex(/^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u, "Name can only contain letters, spaces, dots, hyphens and apostrophes")
    ),

  phone: text(25)
    .transform(oneLine)
    .pipe(
      z
        .string()
        .min(1, "Please enter your phone number")
        .regex(/^\+?[\d\s()-]+$/, "Phone number can only contain digits, spaces, +, - and brackets")
        .refine((v) => {
          const digits = v.replace(/\D/g, "").length;
          return digits >= 10 && digits <= 15;
        }, "Please enter a valid phone number (10–15 digits)")
    ),

  email: text(254)
    .transform(oneLine)
    .pipe(z.union([z.literal(""), z.string().email("Please enter a valid email address").max(254)]))
    .optional()
    .default(""),

  product: text(200)
    .transform(oneLine)
    .pipe(z.string().refine((v) => PRODUCT_OPTIONS.includes(v), "Please choose a product from the list"))
    .optional()
    .default(""),

  message: text(2000)
    .transform(clean)
    .pipe(
      z
        .string()
        .min(10, "Please describe your requirement (at least 10 characters)")
        .max(2000, "Message is too long (max 2000 characters)")
        .refine((v) => (v.match(/https?:\/\/|www\./gi) || []).length <= 2, "Please remove the links from your message")
        .refine((v) => !/<\s*\/?\s*(script|iframe|a|img|object|embed)\b/i.test(v), "HTML is not allowed in the message")
    ),
});

/** Turn a zod error into { field: "first message" } for showing under each input. */
export function fieldErrors(error) {
  const out = {};
  for (const issue of error.issues) {
    const key = issue.path[0] ?? "form";
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
