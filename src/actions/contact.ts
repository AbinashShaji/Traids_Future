"use server";

/**
 * FILE: src/actions/contact.ts
 *
 * Contact form Server Action:
 * - Validates and sanitizes submitted inquiry fields on the server with Zod.
 * - Guards against accidental duplicate submissions within a 60s window.
 * - Sends a formatted lead notification email server-side via Resend.
 * - Keeps credentials, provider details, and internal errors strictly server-side.
 */

import {
  computeLeadDedupKey,
  contactInquirySchema,
  sendLeadNotificationEmail,
  type ContactInquiryInput,
} from "../lib/contact-email";

export type { ContactInquiryInput };

export type ContactSubmissionStatus =
  | "accepted"
  | "validation_error"
  | "duplicate"
  | "error";

export interface ContactSubmissionResult {
  ok: boolean;
  status: ContactSubmissionStatus;
  title?: string;
  message: string;
}

const DEDUP_TTL_MS = 60_000;
const recentSubmissions = new Map<string, number>();

const GENERIC_ERROR_MESSAGE =
  "We couldn't submit your inquiry right now. Please try again in a moment.";

function pruneExpiredKeys(now: number) {
  for (const [key, expiresAt] of recentSubmissions) {
    if (expiresAt <= now) {
      recentSubmissions.delete(key);
    }
  }
}

export async function submitContactInquiry(
  rawInput: ContactInquiryInput
): Promise<ContactSubmissionResult> {
  const parsed = contactInquirySchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      status: "validation_error",
      message:
        parsed.error.issues[0]?.message ||
        "Please check your details and try again.",
    };
  }

  const lead = parsed.data;
  const now = Date.now();
  pruneExpiredKeys(now);

  const dedupKey = computeLeadDedupKey(lead);
  const existingExpiry = recentSubmissions.get(dedupKey);
  if (existingExpiry && existingExpiry > now) {
    return {
      ok: false,
      status: "duplicate",
      message:
        "We already received this inquiry. Please wait a moment before submitting again.",
    };
  }

  recentSubmissions.set(dedupKey, now + DEDUP_TTL_MS);

  const delivery = await sendLeadNotificationEmail(lead);
  if (!delivery.ok) {
    recentSubmissions.delete(dedupKey);

    if (delivery.status === "unconfigured") {
      console.error(
        `[contact] Lead email service is not configured. ${delivery.configError}`
      );
    } else {
      console.error(
        `[contact] Lead email delivery failed (${delivery.errorCode}).`
      );
    }

    return {
      ok: false,
      status: "error",
      message: GENERIC_ERROR_MESSAGE,
    };
  }

  return {
    ok: true,
    status: "accepted",
    title: "Thank you for reaching out!",
    message:
      "We've received your inquiry. Our team will review your details and get in touch with you shortly.",
  };
}
