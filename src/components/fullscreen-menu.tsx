/**
 * FILE: src/components/fullscreen-menu.tsx
 *
 * Triads Future Fullscreen Navigation Overlay:
 * - Cleanly rendered only when open (zero entrance/exit/stagger/hover motion)
 * - Asymmetric 2-column Pure Black + Electric Blue layout
 * - Displays all primary routes (01 - 06) and verified studio contact details
 * - Safe body scroll lock, Escape/backdrop dismissal, and keyboard focus management
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import { cn } from "../utils/cn";
import { tabletNav } from "../mock/navigation";
import { footerSocials, settings } from "../mock/settings";
import { ButtonLink } from "./button-link";

interface MenuRouteMeta {
  num: string;
  cue: string;
  blurb: string;
}

const ROUTE_META: Record<string, MenuRouteMeta> = {
  "/": {
    num: "01",
    cue: "Home",
    blurb: "Digital growth partner crafting brands, web systems & strategic momentum.",
  },
  "/solutions": {
    num: "02",
    cue: "Capabilities & Systems",
    blurb: "Digital marketing, creative direction, web platforms & smart automation.",
  },
  "/work": {
    num: "03",
    cue: "Selected Case Studies",
    blurb: "Evidence-based client stories built around measurable business growth.",
  },
  "/about": {
    num: "04",
    cue: "Studio & Core Team",
    blurb: "The philosophy, operating model and people behind Triads Future.",
  },
  "/insights": {
    num: "05",
    cue: "Editorial Dispatches",
    blurb: "Clear, practical thinking on branding, AI, SEO and business growth.",
  },
  "/contact": {
    num: "06",
    cue: "Start a Project",
    blurb: "Book a strategy conversation directly with our Thiruvananthapuram team.",
  },
};

export interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FullscreenMenu: React.FC<FullscreenMenuProps> = ({
  isOpen,
  onClose,
}) => {
  const pathname = usePathname();
  const [hoveredHref, setHoveredHref] = React.useState<string | null>(null);
  const firstLinkRef = React.useRef<HTMLAnchorElement | null>(null);

  // Lock body/html scroll strictly while open and restore reliably on close/unmount
  React.useEffect(() => {
    if (!isOpen || typeof document === "undefined") return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    firstLinkRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isOpen]);

  // Dismiss cleanly on Escape
  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setHoveredHref(null);
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const activeMeta =
    (hoveredHref && ROUTE_META[hoveredHref]) ||
    ROUTE_META[pathname] ||
    ROUTE_META["/"];

  const handleCloseAction = () => {
    setHoveredHref(null);
    onClose();
  };

  return (
    <div
      id="tf-fullscreen-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site Navigation"
      data-tf-fullscreen-menu="open"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleCloseAction();
      }}
      className="fixed inset-0 z-[60] bg-[#000000] overflow-y-auto overflow-x-hidden flex flex-col justify-between select-none"
    >
      {/* Subtle Electric-Blue Ambient Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 58% 48% at 78% 28%, rgba(6, 75, 255, 0.16) 0%, rgba(22, 119, 255, 0.06) 44%, rgba(0, 183, 255, 0.02) 66%, transparent 80%)",
        }}
      />

      {/* Hairline Horizon Rule aligned under persistent 72px header */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-6 md:px-8 lg:px-10 pt-[72px]">
        <div
          aria-hidden="true"
          className="w-full h-px bg-gradient-to-r from-[#064BFF]/50 via-white/[0.1] to-transparent"
        />
      </div>

      {/* Main Two-Column Menu Grid */}
      <div
        className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-6 md:px-8 lg:px-10 py-8 sm:py-10 lg:py-12 my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end"
        onClick={(e) => {
          if (e.target === e.currentTarget) handleCloseAction();
        }}
      >
        {/* Left 7 Columns: Primary Route Links */}
        <nav aria-label="Main Navigation" className="lg:col-span-7 flex flex-col">
          {tabletNav.map((item, idx) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const meta = ROUTE_META[item.href] ?? {
              num: String(idx + 1).padStart(2, "0"),
              cue: item.label,
              blurb: "",
            };

            return (
              <div
                key={item.href}
                className="border-b border-white/[0.06] last:border-b-0"
              >
                <Link
                  ref={idx === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={handleCloseAction}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  onFocus={() => setHoveredHref(item.href)}
                  onMouseLeave={() => setHoveredHref(null)}
                  aria-current={isActive ? "page" : undefined}
                  className="group/item flex items-baseline justify-between gap-4 py-3 sm:py-3.5 lg:py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#000000] rounded-sm"
                >
                  <span className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                    <span
                      className={cn(
                        "font-mono text-xs sm:text-sm tracking-[0.14em] shrink-0",
                        isActive
                          ? "text-[#00B7FF]"
                          : "text-[#a1a1aa]/70 group-hover/item:text-[#1677FF]"
                      )}
                    >
                      {meta.num}
                    </span>

                    <span
                      className={cn(
                        "text-[2rem] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-semibold tracking-tight leading-[1.06]",
                        isActive
                          ? "bg-gradient-to-r from-white via-[#d4e8ff] to-[#00B7FF] bg-clip-text text-transparent"
                          : "text-white group-hover/item:bg-gradient-to-r group-hover/item:from-white group-hover/item:via-[#d4e8ff] group-hover/item:to-[#1677FF] group-hover/item:bg-clip-text group-hover/item:text-transparent"
                      )}
                    >
                      {item.label}
                    </span>
                  </span>

                  <span className="flex items-center gap-3 shrink-0">
                    {isActive && (
                      <span
                        aria-label="Current page"
                        className="w-2 h-2 rounded-full bg-[#00B7FF] shadow-[0_0_12px_rgba(0,183,255,0.9)]"
                      />
                    )}
                    <ArrowRight
                      aria-hidden="true"
                      className={cn(
                        "w-5 h-5 sm:w-6 sm:h-6",
                        isActive
                          ? "text-[#1677FF] opacity-100"
                          : "text-[#1677FF] opacity-0 group-hover/item:opacity-100"
                      )}
                    />
                  </span>
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Right 5 Columns: Route Cue, Verified Contact & Strategy CTA */}
        <div className="lg:col-span-5 flex flex-col justify-end gap-7 lg:pl-8 lg:border-l lg:border-white/[0.08]">
          <div className="hidden sm:block space-y-2 min-h-[84px]">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00B7FF]">
              {activeMeta.num} — {activeMeta.cue}
            </p>
            <p className="text-sm sm:text-base text-[#d4d4d8] leading-relaxed max-w-md">
              {activeMeta.blurb}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 pt-4 border-t border-white/[0.08]">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                Direct Contact
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-2.5 text-sm text-white hover:text-[#00B7FF] w-fit"
                >
                  <Mail className="w-4 h-4 text-[#1677FF]" />
                  <span>{settings.email}</span>
                </a>
                <a
                  href={settings.phoneHref}
                  className="inline-flex items-center gap-2.5 text-sm text-[#d4d4d8] hover:text-white w-fit"
                >
                  <Phone className="w-4 h-4 text-[#1677FF]" />
                  <span>{settings.phone}</span>
                </a>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                Connect
              </p>
              <div className="flex flex-wrap items-center gap-4">
                {footerSocials
                  .filter((s) => Boolean(s.url))
                  .map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#d4d4d8] hover:text-[#00B7FF]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#1677FF]" />
                    </a>
                  ))}
              </div>
            </div>
          </div>

          <div className="pt-1">
            <ButtonLink
              href="/contact"
              variant="primary"
              size="lg"
              onClick={handleCloseAction}
              className="w-full sm:w-auto justify-center shadow-[0_6px_28px_rgba(6,75,255,0.4)]"
            >
              Book a Strategy Call <ArrowRight className="w-4 h-4 ml-1" />
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Bottom Studio Strip */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-6 md:px-8 lg:px-10 py-5 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#a1a1aa]">
        <span>{settings.location}</span>
        <span className="text-[#d4d4d8]/70">{settings.tagline}</span>
      </div>
    </div>
  );
};
