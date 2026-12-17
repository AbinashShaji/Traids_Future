"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { BRAND_MARK_PATH } from "./brand-assets";
import { NewsletterSubscribeForm } from "./newsletter-subscribe-form";
import { footerSocials, settings, type FooterSocialEntry } from "../mock/settings";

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
    case "x":
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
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

  return (
    <footer className="relative w-full bg-[#060608] text-white border-t border-white/[0.08] overflow-hidden">
      {/* Razor Crimson Horizon Trace */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[82%] max-w-[880px] h-px bg-gradient-to-r from-transparent via-[#e11d48]/70 to-transparent"
      />

      {/* Organic Atmospheric Lighting (Zero Heavy Blur Filters) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 620px 340px at 85% 0%, rgba(225,29,72,0.095), transparent 72%)",
            "radial-gradient(ellipse 520px 300px at 10% 100%, rgba(255,255,255,0.035), transparent 70%)",
          ].join(", "),
        }}
      />

      {/* Architectural Intersecting Triangle Watermark Geometry */}
      <svg
        aria-hidden="true"
        viewBox="0 0 280 252"
        className="pointer-events-none hidden lg:block absolute -right-12 -bottom-16 w-[300px] h-[270px] text-white/[0.035]"
        fill="currentColor"
      >
        <path d={BRAND_MARK_PATH} />
      </svg>

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-6 md:px-8 pt-12 pb-7 sm:pt-14 sm:pb-8">
        {/* Top Architectural Grid: Bold Straightforward Thesis + Clean Index & Dispatches */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-10 border-b border-white/[0.08]">
          {/* Left 6 Columns: Direct Studio Statement & Typographic Contact Action */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-7">
            <div className="flex flex-col gap-3.5">
              <div className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.22em] text-[#a1a1aa]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e11d48]" aria-hidden="true" />
                <span>Triads Future &middot; Studio</span>
              </div>

              <h2 className="text-[23px] sm:text-[28px] md:text-[31px] font-semibold tracking-[-0.025em] leading-[1.18] text-[#a1a1aa] max-w-[490px]">
                Engineered to make an{" "}
                <span className="text-white">impact</span>, drive{" "}
                <span className="text-white">progress</span>, and build{" "}
                <span className="text-white">lasting success</span>
                <span className="text-[#e11d48]">.</span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#71717a]">
                Direct Inquiries
              </span>
              <a
                href={`mailto:${settings.email}`}
                className="group inline-flex items-center gap-2.5 text-base sm:text-lg font-medium tracking-tight text-white hover:text-[#e11d48] transition-colors fz-link-underline py-0.5"
              >
                <span>{settings.email}</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#e11d48] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              {settings.phone && (
                <a
                  href={settings.phoneHref}
                  className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-medium tracking-tight text-[#d4d4d8] hover:text-[#e11d48] transition-colors fz-link-underline py-0.5"
                >
                  <span>{settings.phone}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#e11d48] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </div>

          {/* Right 6 Columns: Open Navigation + Pure Icon Channels + Hairline Dispatches */}
          <div className="lg:col-span-6 lg:pl-10 lg:border-l lg:border-white/[0.08] flex flex-col justify-between gap-8">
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
                        className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-[#e4e4e7] hover:text-white hover:border-[#e11d48] hover:bg-[#e11d48]/15 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48]"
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
            <div className="flex flex-col gap-2 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.2em] text-[#e11d48]">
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
            <BrandMark
              asLink
              variant="full"
              inverted
              ariaLabel="Triads Future home"
            />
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
          </div>
        </div>
      </div>
    </footer>
  );
};
