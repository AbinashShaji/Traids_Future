"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2, Info, Mail } from "lucide-react";
import { z } from "zod";
import {
  subscribeToNewsletter,
  type NewsletterSubscriptionStatus,
} from "@/actions/newsletter";
import { settings } from "@/mock/settings";
import { cn } from "../utils/cn";

const emailClientSchema = z
  .string()
  .trim()
  .min(1, { message: "Please enter your email address." })
  .email({ message: "Please enter a valid email address." });

export interface NewsletterSubscribeFormProps {
  variant?: "light" | "dark";
  compact?: boolean;
  idPrefix?: string;
  submitLabel?: string;
  placeholder?: string;
  className?: string;
}

export const NewsletterSubscribeForm: React.FC<NewsletterSubscribeFormProps> = ({
  variant = "light",
  compact = false,
  idPrefix = "newsletter",
  submitLabel = "Subscribe",
  placeholder = "Enter your email address",
  className,
}) => {
  const inputId = `${idPrefix}-email`;
  const feedbackId = `${idPrefix}-feedback`;

  const [email, setEmail] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [status, setStatus] = React.useState<NewsletterSubscriptionStatus | null>(null);
  const [feedback, setFeedback] = React.useState<string>("");
  const [isPending, setIsPending] = React.useState(false);

  const isDark = variant === "dark";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const parsed = emailClientSchema.safeParse(email);
    if (!parsed.success) {
      setStatus("error");
      setFeedback(parsed.error.issues[0]?.message || "Please enter a valid email address.");
      return;
    }

    setIsPending(true);
    setStatus(null);
    setFeedback("");

    try {
      const result = await subscribeToNewsletter(parsed.data, { website });
      setStatus(result.status);
      setFeedback(result.message);
      if (result.ok) {
        setEmail("");
        setWebsite("");
      }
    } catch {
      setStatus("error");
      setFeedback("Unable to process your request right now. Please try again.");
    } finally {
      setIsPending(false);
    }
  };

  const hasError = status === "error" || status === "rate_limited";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn("w-full flex flex-col gap-3 relative", className)}
    >
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden pointer-events-none select-none"
      >
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <div
        className={cn(
          "flex transition-colors duration-200",
          compact
            ? cn(
                "flex-col sm:flex-row sm:items-center gap-3 sm:gap-1 sm:border-b sm:border-white/[0.14] bg-transparent sm:focus-within:border-[#1677FF]",
                hasError && "sm:border-[#00B7FF]"
              )
            : cn(
                "flex-col sm:flex-row sm:items-stretch gap-2.5 sm:gap-0 border focus-within:ring-2 focus-within:ring-[#064BFF]/40",
                "border-[#142B59]/75 bg-[#000000] focus-within:border-[#1677FF]",
                hasError && "border-[#00B7FF]"
              )
        )}
      >
        <label htmlFor={inputId} className="sr-only">
          Email address for new article notifications
        </label>
        <div
          className={cn(
            "relative flex-1 flex items-center min-w-0",
            compact &&
              cn(
                "border-b border-white/[0.14] focus-within:border-[#1677FF] sm:border-b-0 transition-colors",
                hasError && "border-[#00B7FF]"
              )
          )}
        >
          <Mail
            className={cn(
              "w-4 h-4 shrink-0 pointer-events-none",
              compact ? "ml-0" : "ml-3.5",
              "text-[#a1a1aa]"
            )}
            aria-hidden="true"
          />
          <input
            id={inputId}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            disabled={isPending}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") {
                setStatus(null);
                setFeedback("");
              }
            }}
            placeholder={placeholder}
            aria-invalid={hasError}
            aria-describedby={feedback ? feedbackId : undefined}
            className={cn(
              "w-full min-h-[44px] py-2 text-sm bg-transparent focus:outline-none disabled:opacity-60 text-white placeholder:text-[#71717a]",
              compact ? "px-2.5 tf-dark-autofill" : "px-3 min-h-[46px] py-2.5 tf-dark-surface-autofill"
            )}
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className={cn(
            "inline-flex items-center justify-center gap-2 min-h-[44px] text-xs font-mono font-bold uppercase tracking-[0.14em] transition-colors duration-200 shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]",
            compact
              ? "w-full sm:w-auto justify-between sm:justify-center h-10 px-4 sm:px-4 rounded-full sm:rounded-none border border-white/15 bg-white/[0.04] hover:border-[#1677FF] hover:bg-[#064BFF]/15 sm:border-0 sm:bg-transparent sm:hover:bg-transparent text-white hover:text-[#00B7FF]"
              : cn(
                  "min-h-[46px] px-5 sm:px-6",
                  "bg-gradient-to-r from-[#064BFF] via-[#1677FF] to-[#00B7FF] text-white hover:brightness-110 sm:border-l sm:border-[#142B59]"
                )
          )}
        >
          <span>{isPending ? "Checking..." : submitLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {status && feedback ? (
        <div
          id={feedbackId}
          role={hasError ? "alert" : "status"}
          aria-live="polite"
          className={cn(
            "flex items-start gap-2 text-xs leading-relaxed px-3 py-2.5 border",
            status === "subscribed" &&
              "bg-[#064BFF]/15 border-[#1677FF]/60 text-[#BAE6FD]",
            status === "unconfigured" &&
              "bg-[#000000] border-[#142B59] text-[#d4d4d8]",
            hasError &&
              "bg-[#142B59]/45 border-[#00B7FF] text-[#E0F2FE]"
          )}
        >
          {status === "subscribed" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#00B7FF]" aria-hidden="true" />
          ) : (
            <Info
              className="w-4 h-4 shrink-0 mt-0.5 text-[#1677FF]"
              aria-hidden="true"
            />
          )}
          <div className="min-w-0">
            <p>{feedback}</p>
            {status === "unconfigured" && (
              <p className="mt-1">
                For more information or enquiries, contact us at:{" "}
                <a
                  href={`mailto:${settings.email}`}
                  className={cn(
                    "inline-block font-semibold underline underline-offset-4 hover:text-[#00B7FF] transition-colors break-all",
                    isDark ? "text-white" : "text-white"
                  )}
                >
                  {settings.email}
                </a>
              </p>
            )}
          </div>
        </div>
      ) : !compact ? (
        <p className="text-[11px] leading-relaxed text-[#a1a1aa]">
          Receive notifications when new practical articles are published. Zero spam.
        </p>
      ) : null}
    </form>
  );
};
