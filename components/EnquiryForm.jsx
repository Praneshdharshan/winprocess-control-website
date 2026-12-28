"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { PRODUCTS } from "@/data/site";
import { enquirySchema, fieldErrors } from "@/lib/enquirySchema";

const initial = { name: "", phone: "", email: "", product: "", message: "" };

export default function EnquiryForm({ defaultProduct = "", onSuccess, idPrefix = "enquiry" }) {
  const [form, setForm] = useState({ ...initial, product: defaultProduct });
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState({});
  const [honeypot, setHoneypot] = useState("");
  const [startedAt, setStartedAt] = useState(() => Date.now());

  useEffect(() => {
    setForm((f) => ({ ...f, product: defaultProduct }));
  }, [defaultProduct]);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors(({ [key]: _, ...rest }) => rest);
  };

  const submit = async (e) => {
    e.preventDefault();

    // Instant feedback in the browser. The server re-checks everything.
    const check = enquirySchema.safeParse(form);
    if (!check.success) {
      setErrors(fieldErrors(check.error));
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website: honeypot, startedAt }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.detail || "Could not send enquiry.");
      }
      toast.success("Enquiry sent! Our team will contact you shortly.");
      setForm({ ...initial, product: defaultProduct });
      setErrors({});
      setStartedAt(Date.now());
      onSuccess?.();
    } catch (err) {
      toast.error(err.message || "Could not send enquiry. Please call or WhatsApp us directly.");
    } finally {
      setSending(false);
    }
  };

  // 16px text on phones: iOS zooms the whole page when a smaller field is focused.
  const inputCls =
    "w-full rounded-lg border border-input bg-background px-4 py-2.5 text-base text-foreground sm:text-sm placeholder:text-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";
  const errCls = "border-destructive focus:border-destructive focus:ring-destructive/20";
  const cls = (key) => (errors[key] ? `${inputCls} ${errCls}` : inputCls);
  const Err = ({ k }) =>
    errors[k] ? (
      <p id={`${idPrefix}-${k}-error`} data-testid={`${idPrefix}-${k}-error`} role="alert" className="mt-1 text-xs font-medium text-destructive">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k) => ({ id: `${idPrefix}-${k}`, "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `${idPrefix}-${k}-error` : undefined });
  const labelCls = "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground";

  return (
    <form onSubmit={submit} noValidate className="space-y-3 sm:space-y-4" data-testid={`${idPrefix}-form`}>
      {/* Honeypot: hidden from people, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="hp_x9k2" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="true" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <div>
          <label htmlFor={`${idPrefix}-name`} className={labelCls}>Name *</label>
          <input {...a11y("name")} data-testid={`${idPrefix}-name-input`} required maxLength={80} autoComplete="name" value={form.name} onChange={set("name")} placeholder="Your full name" className={cls("name")} />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor={`${idPrefix}-phone`} className={labelCls}>Phone *</label>
          <input {...a11y("phone")} data-testid={`${idPrefix}-phone-input`} required type="tel" inputMode="tel" maxLength={25} autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="+91 98765 43210" className={cls("phone")} />
          <Err k="phone" />
        </div>
      </div>
      <div>
        <label htmlFor={`${idPrefix}-email`} className={labelCls}>Email</label>
        <input {...a11y("email")} data-testid={`${idPrefix}-email-input`} type="email" maxLength={254} autoComplete="email" value={form.email} onChange={set("email")} placeholder="you@company.com" className={cls("email")} />
        <Err k="email" />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-product`} className={labelCls}>Product Interest</label>
        <select {...a11y("product")} data-testid={`${idPrefix}-product-select`} value={form.product} onChange={set("product")} className={cls("product")}>
          <option value="">General Enquiry</option>
          {PRODUCTS.map((p) => (
            <option key={p.id} value={p.name}>
              {p.name}
            </option>
          ))}
          {PRODUCTS.filter((p) => p.variants).map((p) => (
            <optgroup key={`${p.id}-range`} label={`${p.name} range`}>
              {p.variants.map((v) => (
                <option key={v.id} value={`${p.name} – ${v.name}`}>
                  {v.name}
                </option>
              ))}
            </optgroup>
          ))}
          <option value="Custom Component">Custom Component (as per drawing)</option>
        </select>
        <Err k="product" />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-message`} className={labelCls}>Message *</label>
        <textarea
          data-testid={`${idPrefix}-message-input`}
          {...a11y("message")}
          required
          maxLength={2000}
          rows={4}
          value={form.message}
          onChange={set("message")}
          placeholder="Tell us your requirement — size, material, end connection, pressure rating, quantity..."
          className={`${cls("message")} resize-none`}
        />
        <Err k="message" />
      </div>
      <button
        data-testid={`${idPrefix}-submit-button`}
        type="submit"
        disabled={sending}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
      >
        {sending && <Loader2 className="h-4 w-4 animate-spin" />}
        {sending ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}
