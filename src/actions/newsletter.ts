"use server";

import { z } from "zod";

const FALLBACK_CONTACT_EMAIL =
  process.env.CONTACT_NOTIFICATION_EMAIL?.trim() || "contact@triadsfuture.com";

const newsletterEmailSchema = z
  .string()
  .trim()
  .min(1, { message: "Please enter your email address." })
  .email({ message: "Please enter a valid email address." })
  .max(254, { message: "Email address is too long." });

export type NewsletterSubscriptionStatus = "subscribed" | "unconfigured" | "error";

export interface NewsletterSubscriptionResult {
  ok: boolean;
  status: NewsletterSubscriptionStatus;
  message: string;
}

/**
 * Handles article notification subscriptions using configured delivery environment
 * variables. Never fabricates success when no live backend service is configured.
 */
export async function subscribeToNewsletter(
  emailInput: string
): Promise<NewsletterSubscriptionResult> {
  const parsed = newsletterEmailSchema.safeParse(emailInput);
  if (!parsed.success) {
    return {
      ok: false,
      status: "error",
      message: parsed.error.issues[0]?.message || "Please enter a valid email address.",
    };
  }

  const email = parsed.data;
  const endpoint =
    process.env.NEWSLETTER_WEBHOOK_URL?.trim() || process.env.FORMSPREE_ENDPOINT?.trim();

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          source: "triads-future-insights",
        }),
      });

      if (!response.ok) {
        return {
          ok: false,
          status: "error",
          message: "Unable to complete subscription right now. Please try again shortly.",
        };
      }

      return {
        ok: true,
        status: "subscribed",
        message: "You are subscribed to new article notifications.",
      };
    } catch {
      return {
        ok: false,
        status: "error",
        message: "Connection failed while submitting your subscription. Please try again.",
      };
    }
  }

  return {
    ok: false,
    status: "unconfigured",
    message: `Automated email notifications are currently disabled until a newsletter delivery service is configured. Reach out to ${FALLBACK_CONTACT_EMAIL} directly to request updates.`,
  };
}
