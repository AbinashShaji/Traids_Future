"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { BRAND_MARK_PATH } from "./brand-assets";
import { NewsletterSubscribeForm } from "./newsletter-subscribe-form";
import { footerSocials, settings, type FooterSocialEntry } from "../mock/settings";
import { openCookiePreferences } from "@/lib/cookie-consent";

const FOOTER_NAV = [
  { label: "Services", href: "/solutions" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

const SocialChannelIcon: React.FC<{ id: FooterSocialEntry["id"] }> = ({ id }) => {
  switch (id) {
    case "instagram":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" />
          <circle cx="12" cy="12" r="4.1" />
          <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.5 8.5 0 0 1-12.56 7.47L3 20.5l1.57-5.16A8.5 8.5 0 1 1 21 11.5Z" />
          <path d="M9.6 8.9c.2-.45.42-.46.63-.47h.54c.17 0 .45.06.68.62l.49 1.2c.08.2.05.4-.08.56l-.35.42c-.12.14-.24.3-.1.55.6 1.07 1.46 1.92 2.53 2.52.25.14.41.02.55-.1l.45-.54c.15-.18.36-.22.58-.13l1.22.58c.3.14.45.28.45.55 0 .42-.24 1.06-.82 1.41-.48.29-1.08.35-1.74.22-1.85-.36-3.7-1.6-5.08-3.44-1.06-1.4-1.56-2.85-1.56-4.08 0-.65.24-1.26.64-1.65l.46-.4Z" />
        </svg>
      );
  }
};

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const logoContainerRef = React.useRef<HTMLDivElement | null>(null);
  const [isLogoCompact, setIsLogoCompact] = React.useState(true);

  React.useEffect(() => {
    const el = logoContainerRef.current;
    if (!el) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotionQuery.matches || typeof IntersectionObserver === "undefined") {
      const rafId = window.requestAnimationFrame(() => setIsLogoCompact(false));
      return () => window.cancelAnimationFrame(rafId);
    }

    let expandTimer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (expandTimer !== undefined) {
          window.clearTimeout(expandTimer);
          expandTimer = undefined;
        }
        if (entry?.isIntersecting) {
          expandTimer = window.setTimeout(() => {
            setIsLogoCompact(false);
          }, 140);
        } else {
          setIsLogoCompact(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    const handleMotionChange = () => {
      if (reducedMotionQuery.matches) {
        if (expandTimer !== undefined) window.clearTimeout(expandTimer);
        observer.disconnect();
        setIsLogoCompact(false);
      }
    };

    reducedMotionQuery.addEventListener("change", handleMotionChange);
    return () => {
      if (expandTimer !== undefined) window.clearTimeout(expandTimer);
      observer.disconnect();
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <footer className="relative w-full bg-transparent text-white">
      {/* ─── SEAMLESS BLEND BRIDGE: Sits above <main> (z-10) in same stacking context so backdrop-filter genuinely blurs the section above ─── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 sm:-top-24 inset-x-0 h-44 sm:h-52 z-[11]"
        style={{
          backdropFilter: "blur(26px) saturate(145%)",
          WebkitBackdropFilter: "blur(26px) saturate(145%)",
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(4, 14, 38, 0.14) 50%, rgba(4, 14, 38, 0.26) 75%, rgba(2, 8, 24, 0) 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 45%, #000 72%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 45%, #000 72%, transparent 100%)",
        }}
      />

      {/* ─── INNER CLIPPED LIQUID GLASS BACKGROUND (z-[12] blurs <main> & ambient pools) ─── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden z-[12]"
      >
        {/* Minimal deep electric-blue atmospheric pools behind the glass (masked at top to guarantee zero hard edge) */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[96%] max-w-[1280px] h-[300px]"
          style={{
            background:
              "radial-gradient(ellipse 64% 68% at 50% 42%, rgba(6, 75, 255, 0.22) 0%, rgba(0, 183, 255, 0.08) 42%, transparent 74%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 36%, #000 68%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 36%, #000 68%, transparent 100%)",
          }}
        />
        <div
          className="absolute -bottom-32 -left-24 w-[520px] h-[360px] rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(6, 75, 255, 0.14) 0%, rgba(22, 119, 255, 0.05) 48%, transparent 75%)",
          }}
        />
        <div
          className="absolute -bottom-24 -right-20 w-[460px] h-[320px] rounded-full blur-[100px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0, 183, 255, 0.11) 0%, rgba(6, 75, 255, 0.06) 46%, transparent 74%)",
          }}
        />

        {/* Primary dark liquid-glass pane with minimal electric-blue gradient sheen */}
        <div
          className="absolute inset-0"
          style={{
            backdropFilter: "blur(36px) saturate(160%)",
            WebkitBackdropFilter: "blur(36px) saturate(160%)",
            backgroundImage: [
              "linear-gradient(180deg, rgba(2, 8, 24, 0) 0%, rgba(4, 14, 38, 0.34) 24%, rgba(2, 7, 20, 0.64) 64%, rgba(0, 2, 8, 0.84) 100%)",
              "linear-gradient(118deg, rgba(0, 183, 255, 0.06) 0%, rgba(22, 119, 255, 0.03) 20%, transparent 42%, rgba(6, 75, 255, 0.05) 72%, rgba(0, 183, 255, 0.025) 100%)",
              "linear-gradient(180deg, rgba(255, 255, 255, 0.025) 0%, rgba(255, 255, 255, 0.008) 28%, transparent 58%)",
            ].join(", "),
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 18%, #000 36%, #000 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 18%, #000 36%, #000 100%)",
          }}
        />

        {/* Delicate liquid-glass curved caustic reflection (no hard edges, no white smudge) */}
        <div
          className="absolute top-[10%] left-[8%] w-[58%] h-[120px] rounded-full -rotate-[4deg] blur-[58px]"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(0, 183, 255, 0.055) 35%, rgba(255, 255, 255, 0.025) 55%, rgba(6, 75, 255, 0.045) 75%, transparent 100%)",
          }}
        />

        {/* Crisp architectural triangle watermark (restored original position & size, NO white glow or blur) */}
        <svg
          viewBox="0 0 281 242"
          className="absolute -right-8 -bottom-10 sm:-right-10 sm:-bottom-12 lg:-right-10 lg:-bottom-14 w-[225px] h-[194px] sm:w-[300px] sm:h-[258px] lg:w-[350px] lg:h-[302px] text-white/[0.12]"
          fill="currentColor"
        >
          <path d={BRAND_MARK_PATH} />
        </svg>
      </div>

      <div className="relative z-[15] max-w-[1400px] mx-auto px-5 sm:px-6 md:px-8 pt-14 pb-7 sm:pt-16 sm:pb-8">
        {/* Top Architectural Grid: Bold Straightforward Thesis + Clean Index & Dispatches */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-10 border-b border-white/[0.08]">
          {/* Left 6 Columns: Direct Studio Statement & Typographic Contact Action */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-7">
            <div className="flex flex-col gap-3.5">
              <div className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.22em] text-[#a1a1aa]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF] shadow-[0_0_8px_rgba(0,183,255,0.85)] tf-pulse-node" aria-hidden="true" />
                <span>Triads Future &middot; Studio</span>
              </div>

              <h2 className="text-[23px] sm:text-[28px] md:text-[31px] font-semibold tracking-[-0.025em] leading-[1.18] text-[#a1a1aa] max-w-[490px]">
                Engineered to make an{" "}
                <span className="text-white">impact</span>, drive{" "}
                <span className="text-white">progress</span>, and build{" "}
                <span className="text-white">lasting success</span>
                <span className="text-[#1677FF]">.</span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#71717a]">
                Direct Inquiries
              </span>
              <a
                href={`mailto:${settings.email}`}
                className="group inline-flex items-center gap-2.5 text-base sm:text-lg font-medium tracking-tight text-white hover:text-[#00B7FF] transition-colors fz-link-underline py-0.5"
              >
                <span>{settings.email}</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#1677FF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              {settings.phone && (
                <a
                  href={settings.phoneHref}
                  className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-medium tracking-tight text-[#d4d4d8] hover:text-[#00B7FF] transition-colors fz-link-underline py-0.5"
                >
                  <span>{settings.phone}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#1677FF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
              {settings.secondaryPhone && (
                <a
                  href={settings.secondaryPhoneHref}
                  className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-medium tracking-tight text-[#a1a1aa] hover:text-[#00B7FF] transition-colors fz-link-underline py-0.5"
                >
                  <span>{settings.secondaryPhone}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#1677FF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </div>

          {/* Right 6 Columns: Open Navigation + Pure Icon Channels + Hairline Dispatches */}
          <div className="lg:col-span-6 lg:pl-10 lg:border-l lg:border-white/[0.08] flex flex-col justify-start gap-6 sm:gap-7">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
              {/* Navigation */}
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#71717a]">
                  Navigate
                </span>
                <nav aria-label="Footer Navigation">
                  <ul className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-2 text-sm">
                    {FOOTER_NAV.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-[#d4d4d8] hover:text-white transition-colors fz-link-underline py-0.5"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {/* Clean Icon-Only Social Nodes */}
              <div className="flex flex-col gap-3 sm:items-end">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#71717a]">
                  Connect
                </span>
                <div
                  aria-label="Social Channels"
                  className="flex items-center gap-2.5"
                >
                  {footerSocials.map((channel) =>
                    channel.url ? (
                      <a
                        key={channel.id}
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={channel.label}
                        title={channel.label}
                        className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] flex items-center justify-center text-[#e4e4e7] hover:text-white hover:border-[#1677FF] hover:bg-[#064BFF]/22 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_18px_-2px_rgba(6,75,255,0.48)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
                      >
                        <SocialChannelIcon id={channel.id} />
                      </a>
                    ) : (
                      <span
                        key={channel.id}
                        title={`${channel.label} link pending verification`}
                        className="w-9 h-9 rounded-full border border-white/[0.08] bg-white/[0.015] flex items-center justify-center text-[#71717a] cursor-default select-none"
                      >
                        <SocialChannelIcon id={channel.id} />
                        <span className="sr-only">{channel.label} (coming soon)</span>
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Borderless Hairline Newsletter Dispatches */}
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
                  Article Updates
                </span>
                <span className="text-[11px] text-[#71717a]">
                  New insights delivered when published
                </span>
              </div>
              <NewsletterSubscribeForm
                variant="dark"
                compact
                idPrefix="footer-newsletter"
                submitLabel="Subscribe"
                placeholder="Enter your email"
              />
            </div>
          </div>
        </div>

        {/* Lower Finale Sign-Off: Full BrandMark Anchor + Legal & Location */}
        <div className="pt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5 lg:pr-16">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <div
              ref={logoContainerRef}
              className="shrink-0 w-[178px] sm:w-[200px] flex items-center"
            >
              <BrandMark
                asLink
                variant="full"
                compact={isLogoCompact}
                inverted
                ariaLabel="Triads Future home"
              />
            </div>
            <span className="hidden sm:inline-block w-px h-5 bg-white/10" aria-hidden="true" />
            <p className="text-[11.5px] text-[#71717a]">
              &copy; {currentYear} {settings.siteName} &middot; Thiruvananthapuram, Kerala
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[11.5px] text-[#71717a]">
            <Link
              href="/privacy"
              className="hover:text-white transition-colors fz-link-underline py-0.5 whitespace-nowrap"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-white transition-colors fz-link-underline py-0.5 whitespace-nowrap"
            >
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="hover:text-white transition-colors fz-link-underline py-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] rounded-sm"
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
