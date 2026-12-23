"use server";

/**
 * FILE: src/actions/contact.ts
 *
 * Contact form Server Action:
 * - Validates and sanitizes submitted inquiry fields on the server with Zod.
 * - Filters automated spam via honeypot, minimum fill-time, and URL-flood checks.
 * - Enforces persistent cross-instance rate limiting & deduplication via Upstash Redis REST
 *   (per-IP burst, per-IP daily, global daily Resend breaker, and 120s duplicate lock).
 * - Sends a formatted lead notification email server-side via Resend.
 * - Keeps credentials, provider details, client IPs, and internal errors strictly server-side.
 */

import { headers } from "next/headers";
import {
  computeLeadDedupKey,
  contactInquirySchema,
  sendLeadNotificationEmail,
  type ContactInquiryInput,
} from "../lib/contact-email";
import {
  checkAndAcquireContactQuota,
  evaluateSpamSignals,
  extractClientIp,
  releaseContactDedupLock,
} from "../lib/contact-protection";

export type { ContactInquiryInput };

export type ContactSubmissionStatus =
  | "accepted"
  | "validation_error"
  | "duplicate"
  | "rate_limited"
  | "error";

export interface ContactSubmissionResult {
  ok: boolean;
  status: ContactSubmissionStatus;
  title?: string;
  message: string;
}

const ACCEPTED_RESPONSE: ContactSubmissionResult = {
  ok: true,
  status: "accepted",
  title: "Thank you for reaching out!",
  message:
    "We've received your inquiry. Our team will review your details and get in touch with you shortly.",
};

const GENERIC_ERROR_MESSAGE =
  "We couldn't submit your inquiry right now. Please try again in a moment.";

const RATE_LIMIT_MESSAGE =
  "Too many inquiries were submitted recently. Please wait a few minutes and try again.";

export async function submitContactInquiry(
  rawInput: ContactInquiryInput
): Promise<ContactSubmissionResult> {
  // 1. Check honeypot & basic automated signals early before heavy processing
  const earlySpam = evaluateSpamSignals({
    honeypot: typeof rawInput?.website === "string" ? rawInput.website : "",
    formRenderedAt:
      typeof rawInput?.formRenderedAt === "number"
        ? rawInput.formRenderedAt
        : undefined,
  });
  if (earlySpam.isSpam) {
    // Silent accepted response prevents bots from adapting while skipping Resend completely.
    return ACCEPTED_RESPONSE;
  }

  // 2. Validate and sanitize every field server-side with Zod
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

  // 3. Check sanitized message for link-flood spam
  const contentSpam = evaluateSpamSignals({ message: lead.message });
  if (contentSpam.isSpam) {
    return ACCEPTED_RESPONSE;
  }

  // 4. Persistent cross-instance deduplication & multi-window rate limiting
  const reqHeaders = await headers();
  const clientIp = extractClientIp(reqHeaders);
  const rawDedupKey = computeLeadDedupKey(lead);

  const guard = await checkAndAcquireContactQuota({
    ip: clientIp,
    dedupKey: rawDedupKey,
  });

  if (!guard.allowed) {
    if (guard.reason === "duplicate") {
      return {
        ok: false,
        status: "duplicate",
        message:
          "We already received this inquiry. Please wait a moment before submitting again.",
      };
    }
    if (guard.reason === "rate_limited") {
      return {
        ok: false,
        status: "rate_limited",
        message: RATE_LIMIT_MESSAGE,
      };
    }
    return {
      ok: false,
      status: "error",
      message: GENERIC_ERROR_MESSAGE,
    };
  }

  // 5. Deliver formatted lead email via Resend
  const delivery = await sendLeadNotificationEmail(lead);
  if (!delivery.ok) {
    await releaseContactDedupLock({
      dedupKey: guard.dedupKey,
      mode: guard.mode,
    });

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

  return ACCEPTED_RESPONSE;
}
