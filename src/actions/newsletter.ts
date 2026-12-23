"use server";

import { z } from "zod";

const newsletterEmailSchema = z
  .string()
  .trim()
  .min(1, { message: "Please enter your email address." })
  .email({ message: "Please enter a valid email address." })
  .max(254, { message: "Email address is too long." });

export type NewsletterSubscriptionStatus =
  | "subscribed"
  | "unconfigured"
  | "rate_limited"
  | "error";

export interface NewsletterSubscriptionResult {
  ok: boolean;
  status: NewsletterSubscriptionStatus;
  message: string;
}

export interface NewsletterSubscribeOptions {
  website?: string;
}

function getSafeWebhookEndpoint(): string | null {
  const raw =
    process.env.NEWSLETTER_WEBHOOK_URL?.trim() ||
    process.env.FORMSPREE_ENDPOINT?.trim() ||
    "";
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Handles article notification subscriptions using configured HTTPS webhook
 * environment variables with honeypot + persistent/fallback rate limiting.
 * Never fabricates success when no live backend service is configured.
 */
export async function subscribeToNewsletter(
  emailInput: string,
  options?: NewsletterSubscribeOptions
): Promise<NewsletterSubscriptionResult> {
  if (options?.website && options.website.trim().length > 0) {
    // Silent neutral response prevents bots from adapting while skipping webhook calls.
    return {
      ok: true,
      status: "subscribed",
      message: "You are subscribed to new article notifications.",
    };
  }

  const parsed = newsletterEmailSchema.safeParse(emailInput);
  if (!parsed.success) {
    return {
      ok: false,
      status: "error",
      message: parsed.error.issues[0]?.message || "Please enter a valid email address.",
    };
  }

  const email = parsed.data;
  const endpoint = getSafeWebhookEndpoint();

  if (!endpoint) {
    return {
      ok: false,
      status: "unconfigured",
      message:
        "Newsletter subscription is currently undergoing maintenance. We'll be back soon!",
    };
  }

  const { checkNewsletterQuota, extractClientIp } = await import(
    "../lib/contact-protection"
  );

  let clientIp = "unknown";
  try {
    const { headers } = await import("next/headers");
    const reqHeaders = await headers();
    clientIp = extractClientIp(reqHeaders);
  } catch {
    // Outside request context (e.g., direct unit tests)
  }

  const quota = await checkNewsletterQuota({ ip: clientIp });
  if (!quota.allowed) {
    return {
      ok: false,
      status: "rate_limited",
      message:
        "Too many subscription attempts were made recently. Please try again in a few minutes.",
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6_000);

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
      signal: controller.signal,
      cache: "no-store",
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
  } finally {
    clearTimeout(timeout);
  }
}
