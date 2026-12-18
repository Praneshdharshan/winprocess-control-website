import { NextResponse } from "next/server";
import { enquirySchema, fieldErrors } from "@/lib/enquirySchema";
import { rateLimit, clientIp } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 10 * 1024; // 10 KB is far more than a real enquiry needs
const MIN_FILL_MS = 3000; // humans take longer than 3 s to fill the form
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;

const json = (body, status = 200, headers) => NextResponse.json(body, { status, headers });

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Block form posts coming from other websites.
function sameOrigin(request) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // some clients omit it; other checks still apply
  try {
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request) {
  // 1. Only JSON, only from our own site.
  if (!(request.headers.get("content-type") || "").includes("application/json")) {
    return json({ detail: "Unsupported request." }, 415);
  }
  if (!sameOrigin(request)) {
    return json({ detail: "Request not allowed." }, 403);
  }

  // 2. Rate limit: 5 enquiries per IP per 10 minutes.
  const rl = rateLimit(clientIp(request));
  if (!rl.ok) {
    return json(
      { detail: "Too many enquiries from your network. Please try again in a few minutes, or call / WhatsApp us." },
      429,
      { "Retry-After": String(rl.retryAfter) }
    );
  }

  // 3. Size-limited body parse.
  let body;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return json({ detail: "Enquiry is too large." }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ detail: "Invalid request." }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ detail: "Invalid request." }, 400);
  }

  // 4. Spam traps. Bots get a fake "success" so they don't adapt.
  const { website, startedAt, ...fields } = body;
  const age = Date.now() - Number(startedAt);
  if (website || !Number.isFinite(age) || age < MIN_FILL_MS || age > MAX_FORM_AGE_MS) {
    console.warn("[enquiry] dropped as spam", { ip: clientIp(request), honeypot: Boolean(website), age });
    return json({ status: "success" });
  }

  // 5. Field validation (same rules the browser uses, but enforced here).
  const parsed = enquirySchema.strict().safeParse(fields);
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    return json({ detail: Object.values(errors)[0] || "Please check the form.", errors }, 422);
  }
  const data = parsed.data;

  // 6. Send the email.
  const OWNER_EMAIL = process.env.OWNER_EMAIL;
  const FROM_NAME = process.env.EMAIL_FROM_NAME || "Win Process Control Engineering";

  const row = (label, value) =>
    `<tr><td style="padding:8px 12px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;vertical-align:top">${label}</td>` +
    `<td style="padding:8px 12px;color:#0f172a;border-bottom:1px solid #e2e8f0;white-space:pre-wrap">${value ? escapeHtml(value) : "-"}</td></tr>`;

  const html =
    '<table role="presentation" width="100%" style="font-family:Arial,sans-serif;max-width:560px;border:1px solid #e2e8f0;border-radius:8px">' +
    `<tr><td colspan="2" style="padding:16px;background:#0B0F17;color:#22d3ee;font-size:18px;font-weight:bold;border-radius:8px 8px 0 0">New Website Enquiry - ${escapeHtml(FROM_NAME)}</td></tr>` +
    row("Name", data.name) +
    row("Phone", data.phone) +
    row("Email", data.email) +
    row("Product Interest", data.product) +
    row("Message", data.message) +
    `<tr><td colspan="2" style="padding:12px;font-size:12px;color:#94a3b8">Sent from the ${escapeHtml(FROM_NAME)} website enquiry form.</td></tr></table>`;

  const subject = `New Enquiry from ${data.name} - ${FROM_NAME} Website`;

  try {
    if (process.env.RESEND_API_KEY && OWNER_EMAIL) {
      // Resend (https://resend.com) – recommended for Vercel / any host.
      const sendOwner = (fromAddr) =>
        fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
          body: JSON.stringify({
            from: `${FROM_NAME} <${fromAddr}>`,
            to: OWNER_EMAIL.split(",").map((e) => e.trim()),
            subject,
            html,
            ...(data.email ? { reply_to: data.email } : {}),
          }),
          signal: AbortSignal.timeout(10000),
        });
      let resp = await sendOwner(process.env.EMAIL_FROM || "onboarding@resend.dev");
      // If EMAIL_FROM's domain isn't verified in Resend yet, fall back to Resend's
      // test sender so you still get the enquiry (works when OWNER_EMAIL is the
      // address your Resend account was created with).
      if (!resp.ok && process.env.EMAIL_FROM && (resp.status === 403 || resp.status === 422)) {
        console.warn("[enquiry] EMAIL_FROM rejected by Resend, retrying with onboarding@resend.dev:", await resp.text().catch(() => ""));
        resp = await sendOwner("onboarding@resend.dev");
      }
      if (!resp.ok) throw new Error(`Resend ${resp.status}: ${await resp.text().catch(() => "")}`);
      const out = await resp.json().catch(() => ({}));

      // Thank-you email to the customer. Needs EMAIL_FROM on a domain verified
      // in Resend (it can't email customers from onboarding@resend.dev).
      // A failure here never fails the enquiry – you already have it.
      if (data.email && process.env.EMAIL_FROM) {
        await sendThankYou(data, FROM_NAME, OWNER_EMAIL).catch((e) => console.error("[enquiry] Thank-you email failed:", e));
      }
      return json({ status: "success", email_id: out.id ?? null });
    }

    if (process.env.EMERGENT_EMAIL_KEY && OWNER_EMAIL) {
      // Legacy: Emergent email integration (only if you still have a key).
      const resp = await fetch("https://integrations.emergentagent.com/api/v1/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Email-Key": process.env.EMERGENT_EMAIL_KEY },
        body: JSON.stringify({
          to: [OWNER_EMAIL],
          subject,
          html,
          from_name: FROM_NAME,
          ...(process.env.EMAIL_REPLY_TO ? { contact_email: process.env.EMAIL_REPLY_TO } : {}),
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (!resp.ok) throw new Error(`Emergent ${resp.status}: ${await resp.text().catch(() => "")}`);
      const out = await resp.json().catch(() => ({}));
      return json({ status: "success", email_id: out.id ?? null });
    }

    // Email not configured (e.g. local dev). In production this is an error,
    // so you notice instead of silently losing enquiries.
    if (process.env.NODE_ENV === "production") {
      console.error("[enquiry] Email is not configured (set RESEND_API_KEY and OWNER_EMAIL). Enquiry:", data);
      return json({ detail: "Our enquiry form is temporarily unavailable. Please call or WhatsApp us directly." }, 503);
    }
    console.warn("[enquiry] Email not configured; enquiry received:", data);
    return json({ status: "received", warning: "email_not_configured" });
  } catch (e) {
    console.error("[enquiry] Email error:", e);
    return json({ detail: "Failed to send enquiry. Please call or WhatsApp us directly." }, 502);
  }
}

async function sendThankYou(data, FROM_NAME, OWNER_EMAIL) {
  const phone = process.env.CONTACT_PHONE || "+91 90032 20422";
  const contactEmail = process.env.CONTACT_EMAIL || OWNER_EMAIL.split(",")[0].trim();
  const html =
    '<div style="font-family:Arial,sans-serif;max-width:560px;color:#0f172a;line-height:1.6">' +
    `<div style="padding:16px;background:#1F7FD1;color:#fff;font-size:18px;font-weight:bold;border-radius:8px 8px 0 0">${escapeHtml(FROM_NAME)}</div>` +
    '<div style="padding:20px;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 8px 8px">' +
    `<p>Dear ${escapeHtml(data.name)},</p>` +
    "<p>Thank you for contacting us. We have received your enquiry and our team will get back to you shortly with details and a quotation.</p>" +
    '<p style="margin:16px 0 4px;font-weight:bold">Your enquiry</p>' +
    `<p style="margin:0">Product: ${escapeHtml(data.product || "General Enquiry")}</p>` +
    `<p style="margin:0;white-space:pre-wrap">Message: ${escapeHtml(data.message)}</p>` +
    `<p style="margin-top:16px">For anything urgent, call or WhatsApp us on <b>${escapeHtml(phone)}</b> or reply to this email.</p>` +
    `<p>Regards,<br/>${escapeHtml(FROM_NAME)}<br/><a href="https://www.winprocess.in">www.winprocess.in</a></p>` +
    "</div></div>";

  const resp = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
    body: JSON.stringify({
      from: `${FROM_NAME} <${process.env.EMAIL_FROM}>`,
      to: [data.email],
      reply_to: contactEmail,
      subject: `Thank you for your enquiry - ${FROM_NAME}`,
      html,
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!resp.ok) throw new Error(`Resend ${resp.status}: ${await resp.text().catch(() => "")}`);
}

// Anything other than POST gets a clean 405.
export function GET() {
  return json({ detail: "Method not allowed." }, 405, { Allow: "POST" });
}
