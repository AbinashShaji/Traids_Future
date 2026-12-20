/**
 * FILE: src/components/fullscreen-menu.tsx
 *
 * Triads Future Fullscreen Navigation Overlay (Exo Ape-Inspired GSAP Motion):
 * - Single paused & symmetrically reversible GSAP clip-path curtain timeline
 * - Coordinated horizon rule draw, ambient bloom, overflow-masked route rise,
 *   divider sweep, and staggered secondary contact/CTA panel
 * - Sibling hover dim + crisp arrow glide with dynamic editorial cue
 * - Safe body scroll lock, Escape/backdrop dismissal, and reduced-motion compliance
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import { cn } from "../utils/cn";
import { tabletNav } from "../mock/navigation";
import { footerSocials, settings } from "../mock/settings";
import { useLenis } from "../providers/lenis-provider";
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

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const FullscreenMenu: React.FC<FullscreenMenuProps> = ({
  isOpen,
  onClose,
}) => {
  const pathname = usePathname();
  const { acquireScrollLock } = useLenis();
  const [hoveredHref, setHoveredHref] = React.useState<string | null>(null);

  const overlayRef = React.useRef<HTMLDivElement | null>(null);
  const curtainRef = React.useRef<HTMLDivElement | null>(null);
  const ambientRef = React.useRef<HTMLDivElement | null>(null);
  const ruleRef = React.useRef<HTMLDivElement | null>(null);
  const firstLinkRef = React.useRef<HTMLAnchorElement | null>(null);
  const timelineRef = React.useRef<gsap.core.Timeline | null>(null);
  const prevOpenRef = React.useRef(false);
  const scrollLockRef = React.useRef<{ body: string; html: string } | null>(null);
  const releaseLenisLockRef = React.useRef<(() => void) | null>(null);

  const unlockBodyScroll = React.useCallback(() => {
    if (typeof document === "undefined") return;
    if (scrollLockRef.current !== null) {
      document.body.style.overflow = scrollLockRef.current.body;
      document.documentElement.style.overflow = scrollLockRef.current.html;
      scrollLockRef.current = null;
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    releaseLenisLockRef.current?.();
    releaseLenisLockRef.current = null;
  }, []);

  const lockBodyScroll = React.useCallback(() => {
    if (typeof document === "undefined") return;
    if (scrollLockRef.current === null) {
      scrollLockRef.current = {
        body: document.body.style.overflow,
        html: document.documentElement.style.overflow,
      };
    }
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (!releaseLenisLockRef.current) {
      releaseLenisLockRef.current = acquireScrollLock();
    }
  }, [acquireScrollLock]);

  // Build single reusable paused GSAP timeline once on mount
  React.useEffect(() => {
    const overlay = overlayRef.current;
    const curtain = curtainRef.current;
    if (!overlay || !curtain) return;

    const ctx = gsap.context(() => {
      const linkInners = overlay.querySelectorAll<HTMLElement>("[data-tf-menu-link-inner='true']");
      const rowRules = overlay.querySelectorAll<HTMLElement>("[data-tf-menu-row-rule='true']");
      const secondaryEls = overlay.querySelectorAll<HTMLElement>("[data-tf-menu-secondary='true']");

      gsap.set(overlay, { visibility: "hidden", pointerEvents: "none" });
      gsap.set(curtain, { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" });

      const tl = gsap.timeline({
        paused: true,
        onReverseComplete: () => {
          if (overlayRef.current) {
            gsap.set(overlayRef.current, { visibility: "hidden", pointerEvents: "none" });
          }
          unlockBodyScroll();
        },
      });

      tl.set(overlay, { visibility: "visible", pointerEvents: "auto" }, 0);

      tl.fromTo(
        curtain,
        { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 0.72,
          ease: "power4.inOut",
        },
        0
      );

      if (ambientRef.current) {
        tl.fromTo(
          ambientRef.current,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.85, ease: "power3.out" },
          0.14
        );
      }

      if (ruleRef.current) {
        tl.fromTo(
          ruleRef.current,
          { scaleX: 0, opacity: 0, transformOrigin: "left center" },
          { scaleX: 1, opacity: 1, duration: 0.56, ease: "power3.inOut" },
          0.16
        );
      }

      if (linkInners.length) {
        tl.fromTo(
          linkInners,
          { yPercent: 112, skewY: 1.4, opacity: 0 },
          {
            yPercent: 0,
            skewY: 0,
            opacity: 1,
            duration: 0.64,
            stagger: 0.052,
            ease: "power4.out",
          },
          0.2
        );
      }

      if (rowRules.length) {
        tl.fromTo(
          rowRules,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.54,
            stagger: 0.045,
            ease: "power3.inOut",
          },
          0.24
        );
      }

      if (secondaryEls.length) {
        tl.fromTo(
          secondaryEls,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.055,
            ease: "power3.out",
          },
          0.32
        );
      }

      timelineRef.current = tl;
    }, overlayRef);

    return () => {
      timelineRef.current = null;
      ctx.revert();
      unlockBodyScroll();
    };
  }, [unlockBodyScroll]);

  // Coordinate forward open / crisp reverse close on isOpen transitions
  React.useEffect(() => {
    if (prevOpenRef.current === isOpen) return;
    prevOpenRef.current = isOpen;

    const overlay = overlayRef.current;
    const curtain = curtainRef.current;
    const tl = timelineRef.current;

    if (isOpen) {
      lockBodyScroll();
      if (prefersReducedMotion()) {
        if (overlay) gsap.set(overlay, { visibility: "visible", pointerEvents: "auto" });
        if (curtain) gsap.set(curtain, { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" });
        tl?.progress(1).pause();
      } else {
        tl?.timeScale(1).play();
      }
      const focusTimer = window.setTimeout(() => {
        firstLinkRef.current?.focus({ preventScroll: true });
      }, 140);
      return () => window.clearTimeout(focusTimer);
    }

    if (prefersReducedMotion()) {
      tl?.pause(0);
      if (overlay) gsap.set(overlay, { visibility: "hidden", pointerEvents: "none" });
      if (curtain) gsap.set(curtain, { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" });
      unlockBodyScroll();
    } else if (tl) {
      tl.timeScale(1.32).reverse();
    } else {
      unlockBodyScroll();
    }
  }, [isOpen, lockBodyScroll, unlockBodyScroll]);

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

  const activeMeta =
    (isOpen && hoveredHref && ROUTE_META[hoveredHref]) ||
    ROUTE_META[pathname] ||
    ROUTE_META["/"];

  const handleCloseAction = () => {
    setHoveredHref(null);
    onClose();
  };

  return (
    <div
      ref={overlayRef}
      id="tf-fullscreen-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site Navigation"
      aria-hidden={!isOpen}
      data-tf-fullscreen-menu={isOpen ? "open" : "closed"}
      onClick={(e) => {
        if (e.target === e.currentTarget || e.target === curtainRef.current) {
          handleCloseAction();
        }
      }}
      className="fixed inset-0 z-[60] select-none"
      style={{ visibility: "hidden", pointerEvents: "none" }}
    >
      {/* Clipped Pure Black Curtain Backdrop */}
      <div
        ref={curtainRef}
        data-lenis-prevent
        className="absolute inset-0 bg-[#000000] overflow-y-auto overflow-x-hidden flex flex-col justify-between"
        style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }}
      >
        {/* Subtle Electric-Blue Ambient Illumination */}
        <div
          ref={ambientRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 will-change-[transform,opacity]"
          style={{
            background:
              "radial-gradient(ellipse 58% 48% at 78% 28%, rgba(6, 75, 255, 0.17) 0%, rgba(22, 119, 255, 0.06) 44%, rgba(0, 183, 255, 0.02) 66%, transparent 80%)",
          }}
        />

        {/* Hairline Horizon Rule aligned under persistent 72px header */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-6 md:px-8 lg:px-10 pt-[72px]">
          <div
            ref={ruleRef}
            aria-hidden="true"
            className="w-full h-px bg-gradient-to-r from-[#064BFF]/60 via-white/[0.12] to-transparent"
          />
        </div>

        {/* Main Two-Column Menu Grid */}
        <div
          className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-6 md:px-8 lg:px-10 py-8 sm:py-10 lg:py-12 my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseAction();
          }}
        >
          {/* Left 7 Columns: Masked Primary Route Links with Sibling Hover Dim */}
          <nav
            aria-label="Main Navigation"
            className="lg:col-span-7 group/list flex flex-col"
          >
            {tabletNav.map((item, idx) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              const meta = ROUTE_META[item.href] ?? {
                num: String(idx + 1).padStart(2, "0"),
                cue: item.label,
                blurb: "",
              };

              return (
                <div key={item.href} className="relative overflow-hidden">
                  <Link
                    ref={idx === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    tabIndex={isOpen ? 0 : -1}
                    onClick={handleCloseAction}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    onFocus={() => setHoveredHref(item.href)}
                    onMouseLeave={() => setHoveredHref(null)}
                    aria-current={isActive ? "page" : undefined}
                    data-tf-menu-link-inner="true"
                    className={cn(
                      "group/item flex items-baseline justify-between gap-4 py-3 sm:py-3.5 lg:py-4 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#000000] rounded-sm will-change-transform",
                      "lg:group-hover/list:opacity-35 lg:hover:!opacity-100 lg:focus-visible:!opacity-100"
                    )}
                  >
                    <span className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                      <span
                        className={cn(
                          "font-mono text-xs sm:text-sm tracking-[0.14em] shrink-0 transition-colors duration-300",
                          isActive
                            ? "text-[#00B7FF]"
                            : "text-[#a1a1aa]/70 group-hover/item:text-[#1677FF]"
                        )}
                      >
                        {meta.num}
                      </span>

                      <span
                        className={cn(
                          "text-[2rem] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-semibold tracking-tight leading-[1.06] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:translate-x-2.5 motion-reduce:transform-none",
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
                          "w-5 h-5 sm:w-6 sm:h-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          isActive
                            ? "text-[#1677FF] translate-x-0 opacity-100"
                            : "text-[#1677FF] -translate-x-2.5 opacity-0 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                        )}
                      />
                    </span>
                  </Link>
                  {idx < tabletNav.length - 1 && (
                    <div
                      data-tf-menu-row-rule="true"
                      aria-hidden="true"
                      className="h-px w-full bg-white/[0.07]"
                    />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right 5 Columns: Route Cue, Verified Contact & Strategy CTA */}
          <div className="lg:col-span-5 flex flex-col justify-end gap-7 lg:pl-8 lg:border-l lg:border-white/[0.08]">
            <div data-tf-menu-secondary="true" className="hidden sm:block space-y-2 min-h-[84px]">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00B7FF]">
                {activeMeta.num} — {activeMeta.cue}
              </p>
              <p
                key={activeMeta.num}
                className="text-sm sm:text-base text-[#d4d4d8] leading-relaxed max-w-md fz-spotlight-enter"
              >
                {activeMeta.blurb}
              </p>
            </div>

            <div
              data-tf-menu-secondary="true"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 pt-4 border-t border-white/[0.08]"
            >
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                  Direct Contact
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href={`mailto:${settings.email}`}
                    tabIndex={isOpen ? 0 : -1}
                    className="inline-flex items-center gap-2.5 text-sm text-white hover:text-[#00B7FF] transition-colors w-fit fz-link-underline"
                  >
                    <Mail className="w-4 h-4 text-[#1677FF]" />
                    <span>{settings.email}</span>
                  </a>
                  <a
                    href={settings.phoneHref}
                    tabIndex={isOpen ? 0 : -1}
                    className="inline-flex items-center gap-2.5 text-sm text-[#d4d4d8] hover:text-white transition-colors w-fit fz-link-underline"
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
                        tabIndex={isOpen ? 0 : -1}
                        className="inline-flex items-center gap-1.5 text-sm text-[#d4d4d8] hover:text-[#00B7FF] transition-colors fz-link-underline"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#1677FF]" />
                      </a>
                    ))}
                </div>
              </div>
            </div>

            <div data-tf-menu-secondary="true" className="pt-1">
              <ButtonLink
                href="/contact"
                variant="primary"
                size="lg"
                tabIndex={isOpen ? 0 : -1}
                onClick={handleCloseAction}
                className="w-full sm:w-auto justify-center shadow-[0_6px_28px_rgba(6,75,255,0.4)]"
              >
                Book a Strategy Call <ArrowRight className="w-4 h-4 ml-1" />
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Bottom Studio Strip */}
        <div
          data-tf-menu-secondary="true"
          className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-6 md:px-8 lg:px-10 py-5 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#a1a1aa]"
        >
          <span>{settings.location}</span>
          <span className="text-[#d4d4d8]/70">{settings.tagline}</span>
        </div>
      </div>
    </div>
  );
};
