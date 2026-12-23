/**
 * FILE: src/lib/contact-email.ts
 *
 * Server-only helper for validating, sanitizing, formatting, and sending
 * contact form lead notifications via Resend.
 *
 * Environment variables (server-only, never NEXT_PUBLIC_*):
 * - RESEND_API_KEY: Resend API key from your Resend dashboard.
 * - LEAD_NOTIFICATION_EMAIL: Destination inbox receiving submitted leads.
 * - LEAD_SENDER_EMAIL: Verified sender address (e.g. `onboarding@resend.dev`
 *   for initial testing, or `Triads Future <leads@yourdomain.com>` in production).
 */

import { createHash } from "node:crypto";
import { z } from "zod";
import { Resend, type CreateEmailOptions, type CreateEmailResponse } from "resend";

const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/g;
const EMAIL_ADDRESS_SCHEMA = z.string().email();
const DISPLAY_NAME_EMAIL_RE = /^([^<>]{1,100})\s*<([^<>]+)>$/;

export function sanitizeSingleLine(value: string, maxLen: number): string {
  return value
    .replace(CONTROL_CHARS_RE, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export function sanitizeMessage(value: string, maxLen: number): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const contactInquirySchema = z.object({
  name: z
    .string()
    .transform((v) => sanitizeSingleLine(v, 120))
    .refine((v) => v.length >= 2, {
      message: "Name must be at least 2 characters.",
    }),
  phone: z
    .string()
    .transform((v) => sanitizeSingleLine(v, 30))
    .refine((v) => v.length >= 6 && /^[0-9+\-()\s]+$/.test(v), {
      message: "Please enter a valid phone number.",
    }),
  email: z
    .union([
      z.string().trim().max(254).email({ message: "Please enter a valid email address." }),
      z.literal(""),
    ])
    .optional()
    .transform((v) => (v ? sanitizeSingleLine(v, 254) : "")),
  businessName: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeSingleLine(v, 120) : "")),
  selectedService: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeSingleLine(v, 120) : "")),
  message: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeMessage(v, 2000) : "")),
  idempotencyKey: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizeSingleLine(v, 80) : "")),
  website: z.string().max(300).optional(),
  formRenderedAt: z.number().finite().positive().optional(),
});

export type ContactInquiryInput = z.input<typeof contactInquirySchema>;
export type ContactInquiry = z.output<typeof contactInquirySchema>;

export interface ResendLeadConfig {
  apiKey: string;
  toEmail: string;
  fromEmail: string;
}

export type ResendConfigResult =
  | { ok: true; config: ResendLeadConfig }
  | { ok: false; missing: string[]; invalid: string[]; reason: string };

function isValidEmailAddress(value: string): boolean {
  return EMAIL_ADDRESS_SCHEMA.safeParse(value).success;
}

function isValidSenderAddress(value: string): boolean {
  const trimmed = value.trim();
  if (isValidEmailAddress(trimmed)) {
    return true;
  }
  const match = DISPLAY_NAME_EMAIL_RE.exec(trimmed);
  if (!match) {
    return false;
  }
  const displayName = match[1].trim();
  const address = match[2].trim();
  return displayName.length > 0 && isValidEmailAddress(address);
}

/**
 * Reads and validates server-only Resend configuration from env.
 * Never returns or logs raw secret values in error messages.
 */
export function readResendConfig(
  env: Record<string, string | undefined> = process.env
): ResendConfigResult {
  const apiKey = (env.RESEND_API_KEY ?? "").trim();
  const toEmail = (env.LEAD_NOTIFICATION_EMAIL ?? "").trim();
  const fromEmail = (env.LEAD_SENDER_EMAIL ?? "").trim();

  const missing: string[] = [];
  if (!apiKey) missing.push("RESEND_API_KEY");
  if (!toEmail) missing.push("LEAD_NOTIFICATION_EMAIL");
  if (!fromEmail) missing.push("LEAD_SENDER_EMAIL");

  if (missing.length > 0) {
    return {
      ok: false,
      missing,
      invalid: [],
      reason: `Missing required environment variable(s): ${missing.join(", ")}`,
    };
  }

  const invalid: string[] = [];
  if (!isValidEmailAddress(toEmail)) invalid.push("LEAD_NOTIFICATION_EMAIL");
  if (!isValidSenderAddress(fromEmail)) invalid.push("LEAD_SENDER_EMAIL");

  if (invalid.length > 0) {
    return {
      ok: false,
      missing: [],
      invalid,
      reason: `Invalid email format in environment variable(s): ${invalid.join(", ")}`,
    };
  }

  return {
    ok: true,
    config: {
      apiKey,
      toEmail,
      fromEmail,
    },
  };
}

export function formatSubmissionTimestamp(date: Date = new Date()): string {
  return (
    new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(date) + " IST"
  );
}

export function computeLeadDedupKey(lead: ContactInquiry): string {
  if (lead.idempotencyKey) {
    return `idem:${lead.idempotencyKey}`;
  }
  return `fp:${createHash("sha256")
    .update(
      [
        lead.name.toLowerCase(),
        lead.phone.replace(/[^0-9]/g, ""),
        (lead.email || "").toLowerCase(),
        (lead.businessName || "").toLowerCase(),
        (lead.selectedService || "").toLowerCase(),
        (lead.message || "").toLowerCase(),
      ].join("|")
    )
    .digest("hex")}`;
}

export interface LeadEmailContent {
  subject: string;
  text: string;
  html: string;
}

export function buildLeadEmailContent(
  lead: ContactInquiry,
  timestamp: string = formatSubmissionTimestamp()
): LeadEmailContent {
  const emailDisplay = lead.email || "Not provided";
  const businessDisplay = lead.businessName || "Not provided";
  const serviceDisplay = lead.selectedService || "General Inquiry";
  const messageDisplay = lead.message || "No additional details provided.";

  const subject = `New Contact Inquiry — ${lead.name} (${serviceDisplay})`.slice(0, 180);

  const text = [
    "New Lead Inquiry — Triads Future",
    "================================",
    "",
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Email: ${emailDisplay}`,
    `Business / Brand: ${businessDisplay}`,
    `Selected Service: ${serviceDisplay}`,
    `Submitted: ${timestamp}`,
    "",
    "Message / Requirements:",
    messageDisplay,
  ].join("\n");

  const rows: Array<{ label: string; value: string; isEmail?: boolean }> = [
    { label: "Full Name", value: lead.name },
    { label: "Phone / WhatsApp", value: lead.phone },
    { label: "Email Address", value: emailDisplay, isEmail: Boolean(lead.email) },
    { label: "Business / Brand", value: businessDisplay },
    { label: "Selected Service", value: serviceDisplay },
    { label: "Submitted", value: timestamp },
  ];

  const rowsHtml = rows
    .map((row) => {
      const safeLabel = escapeHtml(row.label);
      const safeValue = escapeHtml(row.value);
      const renderedValue = row.isEmail
        ? `<a href="mailto:${safeValue}" style="color:#064bff;text-decoration:none;">${safeValue}</a>`
        : safeValue;
      return `<tr>
        <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#52525b;font-size:13px;font-weight:600;width:160px;vertical-align:top;">${safeLabel}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#18181b;font-size:14px;vertical-align:top;">${renderedValue}</td>
      </tr>`;
    })
    .join("");

  const safeMessageHtml = escapeHtml(messageDisplay).replace(/\n/g, "<br />");

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;border:1px solid #e4e4e7;border-radius:8px;overflow:hidden;">
      <tr>
        <td style="padding:20px 24px;background-color:#000000;border-bottom:3px solid #064bff;">
          <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#00b7ff;font-weight:700;">Triads Future</p>
          <h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;color:#ffffff;font-weight:700;">New Website Contact Inquiry</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 24px 8px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #e5e7eb;border-radius:6px;">
            ${rowsHtml}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px 24px;">
          <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#52525b;font-weight:700;">Message / Requirements</p>
          <div style="padding:14px 16px;background-color:#f4f4f5;border-left:3px solid #064bff;color:#18181b;font-size:14px;line-height:1.6;">
            ${safeMessageHtml}
          </div>
          ${
            lead.email
              ? `<p style="margin:16px 0 0;font-size:12px;color:#71717a;">Tip: Reply directly to this email to respond to ${escapeHtml(lead.email)}.</p>`
              : ""
          }
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

export type EmailSenderFn = (payload: CreateEmailOptions) => Promise<CreateEmailResponse>;

export interface SendLeadEmailOptions {
  env?: Record<string, string | undefined>;
  now?: Date;
  sendEmail?: EmailSenderFn;
}

export type SendLeadEmailResult =
  | { ok: true; status: "sent"; emailId: string }
  | {
      ok: false;
      status: "unconfigured";
      missing: string[];
      invalid: string[];
      configError: string;
    }
  | { ok: false; status: "error"; errorCode: string };

export async function sendLeadNotificationEmail(
  lead: ContactInquiry,
  options: SendLeadEmailOptions = {}
): Promise<SendLeadEmailResult> {
  const configResult = readResendConfig(options.env);
  if (!configResult.ok) {
    return {
      ok: false,
      status: "unconfigured",
      missing: configResult.missing,
      invalid: configResult.invalid,
      configError: configResult.reason,
    };
  }

  const { config } = configResult;
  const content = buildLeadEmailContent(lead, formatSubmissionTimestamp(options.now));

  const payload: CreateEmailOptions = {
    from: config.fromEmail,
    to: config.toEmail,
    subject: content.subject,
    text: content.text,
    html: content.html,
    ...(lead.email ? { replyTo: lead.email } : {}),
  };

  const sender: EmailSenderFn =
    options.sendEmail ??
    ((emailPayload) => {
      const resend = new Resend(config.apiKey);
      return resend.emails.send(emailPayload);
    });

  try {
    const response = await sender(payload);
    if (response.error) {
      return {
        ok: false,
        status: "error",
        errorCode: response.error.name || "resend_api_error",
      };
    }

    const emailId = response.data?.id?.trim();
    if (!emailId) {
      return {
        ok: false,
        status: "error",
        errorCode: "missing_email_id",
      };
    }

    return {
      ok: true,
      status: "sent",
      emailId,
    };
  } catch (err) {
    const errorCode =
      err instanceof Error && err.name ? err.name : "email_send_exception";
    return {
      ok: false,
      status: "error",
      errorCode,
    };
  }
}
