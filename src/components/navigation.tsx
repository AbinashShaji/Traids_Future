/**
 * FILE: src/components/navigation.tsx
 *
 * FinZave Global Header & Responsive Navigation System
 * Sequential Cinema Entrance:
 * 1. Brand triangle logo
 * 2. Brand wordmark (TRIADS FUTURE)
 * 3. Home (letter-by-letter)
 * 4. Services (letter-by-letter)
 * 5. Work (letter-by-letter)
 * 6. About (letter-by-letter)
 * 7. Insights (letter-by-letter)
 * 8. Book a Strategy Call button / mobile menu toggle
 * Instant visibility on subpages, internal SPA navigation, and prefers-reduced-motion.
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { animate } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  House,
  Layers,
  BriefcaseBusiness,
  Users,
  Newspaper,
} from "lucide-react";
import { cn } from "../utils/cn";
import { ButtonLink } from "./button-link";
import { BrandMark } from "./brand-mark";
import { desktopNav } from "../mock/navigation";
import { usePreloader } from "../providers/preloader-context";
import {
  BRAND_WATERMARK_TYPEWRITER_CONFIG,
  runHeadlineWaveTypewriter,
} from "../utils/typewriter";

export interface TabletRailItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const tabletRailNav: TabletRailItem[] = [
  { label: "Home", href: "/", icon: House },
  { label: "Solutions", href: "/solutions", icon: Layers },
  { label: "Work", href: "/work", icon: BriefcaseBusiness },
  { label: "About", href: "/about", icon: Users },
  { label: "Insights", href: "/insights", icon: Newspaper },
];

export const TabletNavigationRail: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Tablet Navigation"
      className="hidden md:flex lg:hidden fixed top-[72px] left-0 bottom-0 w-[72px] bg-white/95 backdrop-blur-md border-r border-[#e4e4e7] z-40 flex-col items-center justify-between py-6 fz-tablet-rail select-none"
    >
      <div className="w-6 h-6" aria-hidden="true" />

      <nav className="my-auto flex flex-col items-center gap-4 sm:gap-5 w-full px-2" aria-label="Tablet navigation links">
        {tabletRailNav.map((item) => {
          const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "group relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48] focus-visible:ring-offset-2",
                isActive
                  ? "bg-[#fafafa] text-[#e11d48] font-semibold shadow-xs"
                  : "text-[#71717a] hover:text-[#0a0a0a] hover:bg-[#f4f4f5]"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-2 top-1/2 -translate-y-1/2 w-1 rounded-r-full bg-[#e11d48] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isActive ? "h-6 opacity-100" : "h-0 opacity-0 pointer-events-none"
                )}
              />
              <Icon className="w-5 h-5 stroke-[1.75] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
              <span
                role="tooltip"
                className="absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 z-50 px-2.5 py-1 bg-[#0a0a0a] text-white text-xs font-medium font-sans tracking-normal rounded-md shadow-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-focus-visible:opacity-100 translate-x-1 group-hover:translate-x-0 group-focus-visible:translate-x-0 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#0a0a0a] rotate-45 pointer-events-none"
                />
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-col items-center justify-center w-6 h-6 py-2" aria-hidden="true">
        <span className="w-1.5 h-1.5 rounded-full bg-[#e11d48]" />
      </div>
    </aside>
  );
};

export const Navigation: React.FC = () => {
  const pathname = usePathname();
  const { navLinksReady } = usePreloader();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const headerRef = React.useRef<HTMLElement>(null);
  const logoWrapRef = React.useRef<HTMLDivElement>(null);
  const linkRefs = React.useRef<(HTMLAnchorElement | null)[]>([]);
  const linkCharRefs = React.useRef<(HTMLSpanElement | null)[][]>([]);
  const ctaWrapRef = React.useRef<HTMLDivElement>(null);
  const mobileBtnRef = React.useRef<HTMLButtonElement>(null);

  const wasHiddenByBootRef = React.useRef(false);
  const hasStartedNavRef = React.useRef(false);

  React.useEffect(() => {
    if (document.documentElement.getAttribute("data-tf-nav") === "hidden") {
      wasHiddenByBootRef.current = true;
    }
  }, []);

  // Strict Sequential Navigation Entrance:
  // Triangle -> Wordmark -> Home -> Services -> Work -> About -> Insights -> Contact Button
  React.useEffect(() => {
    if (!navLinksReady || hasStartedNavRef.current) return;

    const shouldAnimate =
      wasHiddenByBootRef.current ||
      document.documentElement.getAttribute("data-tf-nav") === "hidden";

    if (!shouldAnimate) {
      hasStartedNavRef.current = true;
      document.documentElement.removeAttribute("data-tf-nav");
      return;
    }

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      hasStartedNavRef.current = true;
      document.documentElement.removeAttribute("data-tf-nav");
      return;
    }

    hasStartedNavRef.current = true;
    let cancelled = false;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const activeAnimations = new Set<{ stop: () => void }>();

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const t = setTimeout(() => {
          timers.delete(t);
          resolve();
        }, ms);
        timers.add(t);
      });

    const runAnim = async (
      el: HTMLElement | null,
      keyframes: Record<string, string | number | (string | number)[]>,
      options: Parameters<typeof animate>[2]
    ) => {
      if (!el || cancelled) return;
      const anim = animate(el, keyframes, options);
      activeAnimations.add(anim);
      try {
        await anim;
      } finally {
        activeAnimations.delete(anim);
      }
    };

    const headerEl = headerRef.current;
    const logoEl = logoWrapRef.current;
    const triangleEl = logoEl?.querySelector<HTMLElement>(".tf-brand-triangle") ?? null;
    const wordmarkEl = logoEl?.querySelector<HTMLElement>(".tf-brand-wordmark") ?? null;
    const wordmarkDividerEl = logoEl?.querySelector<HTMLElement>(".tf-brand-wordmark-divider") ?? null;
    const wordmarkChars = Array.from(
      logoEl?.querySelectorAll<HTMLSpanElement>(".tf-brand-wm-char") ?? []
    );
    const links = linkRefs.current.filter((el): el is HTMLAnchorElement => el !== null);
    const ctaEl = ctaWrapRef.current;
    const mobileBtnEl = mobileBtnRef.current;

    // Pre-hide every sequential navigation element before lifting html[data-tf-nav="hidden"]
    if (headerEl) headerEl.style.opacity = "0";
    if (triangleEl) {
      triangleEl.style.opacity = "0";
      triangleEl.style.transform = "scale(0.9)";
    }
    if (wordmarkEl) {
      wordmarkEl.style.transition = "none";
      wordmarkEl.style.opacity = "1";
      wordmarkEl.style.clipPath = "";
    }
    if (wordmarkDividerEl) {
      wordmarkDividerEl.style.opacity = "0";
    }
    for (const wmCh of wordmarkChars) {
      wmCh.style.opacity = "0";
      wmCh.style.clipPath = "inset(0 100% -6px 0)";
    }
    for (let i = 0; i < links.length; i++) {
      links[i].setAttribute("data-nav-typing", "true");
      const chars = linkCharRefs.current[i] || [];
      for (const chEl of chars) {
        if (chEl) {
          chEl.style.opacity = "0";
          chEl.style.clipPath = "inset(0 100% -4px 0)";
        }
      }
    }
    if (ctaEl) {
      ctaEl.style.opacity = "0";
      ctaEl.style.transform = "translateY(6px)";
    }
    if (mobileBtnEl) {
      mobileBtnEl.style.opacity = "0";
      mobileBtnEl.style.transform = "translateY(6px)";
    }

    document.documentElement.removeAttribute("data-tf-nav");

    const runNavSequence = async () => {
      // Fade in bar frame softly while holding all internal elements blank
      const headerAnim = runAnim(
        headerEl,
        { opacity: [0, 1] },
        { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
      );
      await headerAnim;
      if (cancelled) return;
      if (headerEl) headerEl.style.opacity = "";

      // 1. Brand Triangle Logo
      if (triangleEl) {
        await runAnim(
          triangleEl,
          { opacity: [0, 1], scale: [0.9, 1] },
          { duration: 0.44, ease: [0.22, 1, 0.36, 1] }
        );
        if (cancelled) return;
        triangleEl.style.opacity = "";
        triangleEl.style.transform = "";
      }

      await sleep(160);
      if (cancelled) return;

      // 2. Brand Wordmark (TRIADS FUTURE) — exact preloader watermark letter-by-letter typewriter
      if (wordmarkDividerEl) {
        await runAnim(
          wordmarkDividerEl,
          { opacity: [0, 1] },
          { duration: 0.25, ease: "easeOut" }
        );
        if (cancelled) return;
        wordmarkDividerEl.style.opacity = "";
      }

      if (wordmarkChars.length > 0) {
        await runHeadlineWaveTypewriter(wordmarkChars, {
          ...BRAND_WATERMARK_TYPEWRITER_CONFIG,
          bottomClearancePx: 6,
          isCancelled: () => cancelled,
          registerAnim: (anim) => activeAnimations.add(anim),
          unregisterAnim: (anim) => activeAnimations.delete(anim),
        });
        if (cancelled) return;
        for (const wmCh of wordmarkChars) {
          wmCh.style.clipPath = "";
          wmCh.style.opacity = "";
        }
      }
      if (wordmarkEl) {
        wordmarkEl.style.clipPath = "";
        wordmarkEl.style.opacity = "";
        wordmarkEl.style.transition = "";
      }

      await sleep(220);
      if (cancelled) return;

      // 3..7 Desktop Navigation Links — strictly sequential, letter by letter
      const desktopNavVisible = links.length > 0 && links[0].offsetParent !== null;
      if (desktopNavVisible) {
        for (let i = 0; i < links.length; i++) {
          if (cancelled) break;
          const chars = (linkCharRefs.current[i] || []).filter(
            (el): el is HTMLSpanElement => el !== null
          );

          for (const chEl of chars) {
            if (cancelled) break;
            await runAnim(
              chEl,
              {
                clipPath: ["inset(0 100% -4px 0)", "inset(0 0% -4px 0)"],
                opacity: [0, 1],
              },
              { duration: 0.038, ease: "easeOut" }
            );
            if (cancelled) break;
            chEl.style.clipPath = "";
            chEl.style.opacity = "";
            await sleep(22);
          }

          if (cancelled) break;
          links[i].removeAttribute("data-nav-typing");
          await sleep(65);
        }
      } else {
        for (const link of links) {
          link.removeAttribute("data-nav-typing");
        }
        for (const row of linkCharRefs.current) {
          for (const chEl of row || []) {
            if (chEl) {
              chEl.style.clipPath = "";
              chEl.style.opacity = "";
            }
          }
        }
      }

      if (cancelled) return;
      await sleep(80);
      if (cancelled) return;

      // 8. Contact / Book a Strategy Call Button & Mobile Toggle appear LAST
      const finishPromises: Promise<void>[] = [];
      if (ctaEl) {
        finishPromises.push(
          runAnim(
            ctaEl,
            { opacity: [0, 1], y: [6, 0] },
            { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
          ).then(() => {
            if (!cancelled) {
              ctaEl.style.opacity = "";
              ctaEl.style.transform = "";
            }
          })
        );
      }
      if (mobileBtnEl) {
        finishPromises.push(
          runAnim(
            mobileBtnEl,
            { opacity: [0, 1], y: [6, 0] },
            { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
          ).then(() => {
            if (!cancelled) {
              mobileBtnEl.style.opacity = "";
              mobileBtnEl.style.transform = "";
            }
          })
        );
      }
      await Promise.all(finishPromises);
    };

    void runNavSequence();

    return () => {
      cancelled = true;
      timers.forEach((t) => clearTimeout(t));
      timers.clear();
      activeAnimations.forEach((anim) => {
        if (typeof anim.stop === "function") anim.stop();
      });
      activeAnimations.clear();
    };
  }, [navLinksReady]);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled((prev) => {
        if (!prev && scrollY > 28) return true;
        if (prev && scrollY < 12) return false;
        return prev;
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 768 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "tf-nav-shell sticky top-0 left-0 right-0 z-50 w-full h-[72px] transition-all duration-300 px-5 sm:px-6 md:px-8 lg:px-10 flex items-center",
          isScrolled || mobileMenuOpen
            ? "glass-panel shadow-sm bg-white/90 backdrop-blur-md border-b border-[#e4e4e7]"
            : "bg-white/80 backdrop-blur-sm border-b border-[#e4e4e7]/60"
        )}
      >
        <div className="relative w-full max-w-[1400px] mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <div ref={logoWrapRef} className="tf-nav-logo flex items-center shrink-0 z-10">
            <Link
              href="/"
              className="group inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48] rounded-md"
              aria-label="Triads Future Home"
            >
              <BrandMark asLink={false} variant="full" compact={isScrolled} />
            </Link>
          </div>

          {/* Desktop Links */}
          <nav
            className="hidden lg:flex items-center gap-7 xl:gap-9 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-auto"
            aria-label="Main Navigation"
          >
            {desktopNav.map((item, idx) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  ref={(el) => {
                    linkRefs.current[idx] = el;
                  }}
                  href={item.href}
                  aria-label={item.label}
                  className={cn(
                    "tf-nav-link font-sans text-sm font-medium tracking-normal transition-colors duration-200 fz-underline-hover py-1",
                    isActive
                      ? "text-[#0a0a0a] font-semibold active fz-underline-hover-red"
                      : "text-[#71717a] hover:text-[#0a0a0a]"
                  )}
                >
                  {Array.from(item.label).map((ch, cIdx) => (
                    <span
                      key={`${item.href}-${cIdx}`}
                      ref={(el) => {
                        if (!linkCharRefs.current[idx]) linkCharRefs.current[idx] = [];
                        linkCharRefs.current[idx][cIdx] = el;
                      }}
                      className="tf-nav-char inline-block whitespace-pre"
                    >
                      {ch}
                    </span>
                  ))}
                </Link>
              );
            })}
          </nav>

          {/* Primary Action */}
          <div ref={ctaWrapRef} className="tf-nav-cta hidden md:flex items-center gap-4 shrink-0 z-10">
            <ButtonLink
              href="/contact"
              variant="primary"
              size="md"
              className="px-5 py-2.5 text-sm font-medium"
            >
              Book a Strategy Call
            </ButtonLink>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            ref={mobileBtnRef}
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="tf-nav-mobile-btn md:hidden p-2 rounded-xl text-[#0a0a0a] hover:bg-[#f4f4f5] transition-colors focus:outline-none focus:ring-2 focus:ring-[#0a0a0a]"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 stroke-[2]" /> : <Menu className="w-6 h-6 stroke-[2]" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden fixed top-[72px] left-0 right-0 bg-white/95 backdrop-blur-md border-b border-[#e4e4e7] p-6 shadow-xl flex flex-col gap-4 fz-drawer-enter z-50 max-h-[calc(100vh-72px)] overflow-y-auto"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {desktopNav.map((item) => {
                const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "px-4 py-3 rounded-xl text-base font-medium transition-colors flex items-center justify-between border-b border-[#f4f4f5] last:border-b-0",
                      isActive
                        ? "text-[#e11d48] font-semibold bg-[#fafafa]"
                        : "text-[#52525b] hover:text-[#0a0a0a] hover:bg-[#fafafa]"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#e11d48]" />}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-2">
              <ButtonLink
                href="/contact"
                variant="primary"
                size="lg"
                className="w-full justify-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book a Strategy Call <ArrowRight className="w-4 h-4 ml-1" />
              </ButtonLink>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
