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
      const result = await subscribeToNewsletter(parsed.data);
      setStatus(result.status);
      setFeedback(result.message);
      if (result.ok) {
        setEmail("");
      }
    } catch {
      setStatus("error");
      setFeedback("Unable to process your request right now. Please try again.");
    } finally {
      setIsPending(false);
    }
  };

  const hasError = status === "error";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn("w-full flex flex-col gap-3", className)}
    >
      <div
        className={cn(
          "flex transition-colors duration-200",
          compact
            ? cn(
                "flex-col sm:flex-row sm:items-center gap-3 sm:gap-1 sm:border-b sm:border-[#27272a] bg-transparent sm:focus-within:border-[#e11d48]",
                hasError && "sm:border-[#f43f5e]"
              )
            : cn(
                "flex-col sm:flex-row sm:items-stretch gap-2.5 sm:gap-0 border focus-within:ring-2 focus-within:ring-[#e11d48]/40",
                isDark
                  ? "border-[#27272a] bg-[#141417] focus-within:border-[#e11d48]"
                  : "border-[#d4d4d8] bg-white focus-within:border-[#0a0a0a]",
                hasError && (isDark ? "border-[#f43f5e]" : "border-[#e11d48]")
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
                "border-b border-[#27272a] focus-within:border-[#e11d48] sm:border-b-0 transition-colors",
                hasError && "border-[#f43f5e]"
              )
          )}
        >
          <Mail
            className={cn(
              "w-4 h-4 shrink-0 pointer-events-none",
              compact ? "ml-0" : "ml-3.5",
              isDark ? "text-[#71717a]" : "text-[#71717a]"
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
              "w-full min-h-[44px] py-2 text-sm bg-transparent focus:outline-none disabled:opacity-60",
              compact ? "px-2.5" : "px-3 min-h-[46px] py-2.5",
              isDark
                ? cn(
                    "text-white placeholder:text-[#71717a]",
                    compact ? "tf-dark-autofill" : "tf-dark-surface-autofill"
                  )
                : "text-[#0a0a0a] placeholder:text-[#71717a]"
            )}
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className={cn(
            "inline-flex items-center justify-center gap-2 min-h-[44px] text-xs font-mono font-bold uppercase tracking-[0.14em] transition-colors duration-200 shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48]",
            compact
              ? "w-full sm:w-auto justify-between sm:justify-center h-10 px-4 sm:px-4 rounded-full sm:rounded-none border border-white/15 bg-white/[0.04] hover:border-[#e11d48] hover:bg-[#e11d48]/10 sm:border-0 sm:bg-transparent sm:hover:bg-transparent text-white hover:text-[#e11d48]"
              : cn(
                  "min-h-[46px] px-5 sm:px-6",
                  isDark
                    ? "bg-white text-[#0a0a0a] hover:bg-[#e11d48] hover:text-white sm:border-l sm:border-[#27272a]"
                    : "bg-[#0a0a0a] text-white hover:bg-[#e11d48] sm:border-l sm:border-[#d4d4d8]"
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
              (isDark
                ? "bg-[#052e16]/50 border-[#166534] text-[#bbf7d0]"
                : "bg-[#f0fdf4] border-[#bbf7d0] text-[#166534]"),
            status === "unconfigured" &&
              (isDark
                ? "bg-[#18181b] border-[#3f3f46] text-[#d4d4d8]"
                : "bg-white border-[#e4e4e7] text-[#52525b]"),
            hasError &&
              (isDark
                ? "bg-[#4c0519]/40 border-[#9f1239] text-[#fecdd3]"
                : "bg-[#fff1f2] border-[#fecdd3] text-[#be123c]")
          )}
        >
          {status === "subscribed" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#22c55e]" aria-hidden="true" />
          ) : (
            <Info
              className={cn(
                "w-4 h-4 shrink-0 mt-0.5",
                hasError ? "text-[#e11d48]" : "text-[#e11d48]"
              )}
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
                    "inline-block font-semibold underline underline-offset-4 hover:text-[#e11d48] transition-colors break-all",
                    isDark ? "text-white" : "text-[#0a0a0a]"
                  )}
                >
                  {settings.email}
                </a>
              </p>
            )}
          </div>
        </div>
      ) : !compact ? (
        <p className="text-[11px] leading-relaxed text-[#71717a]">
          Receive notifications when new practical articles are published. Zero spam.
        </p>
      ) : null}
    </form>
  );
};
