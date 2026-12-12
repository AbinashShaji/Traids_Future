/**
 * FILE: src/components/navigation.tsx
 *
 * Triads Future Global Header & Responsive Navigation System (Reference-Matched):
 * - Sticky top bar (72px) with .glass-panel frosted background
 * - Max-width 1400px container
 * - BrandMark with clean semantic anchor (single <a> tag, complete TRIADS FUTURE wordmark)
 * - Centered desktop links with .fz-underline-hover sliding crimson underline
 * - Tablet left vertical icon navigation rail (768px - 1023px)
 * - Primary pill CTA button ("Book a Strategy Call")
 * - Mobile hamburger drawer (< 768px) with 1px zinc partitions
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
import { desktopNav, mobileDrawerNav } from "../mock/navigation";
import { usePreloader } from "../providers/preloader-context";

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

/**
 * TabletNavigationRail (768px - 1023px)
 *
 * Compact vertical icon navigation rail fixed on the left edge,
 * matching global-layout.tsx md:pl-[72px] spacing.
 */
export const TabletNavigationRail: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Tablet Navigation"
      className="hidden md:flex lg:hidden fixed top-[72px] left-0 bottom-0 w-[72px] bg-white/95 backdrop-blur-md border-r border-[#e4e4e7] z-40 flex-col items-center justify-between py-6 fz-tablet-rail select-none"
    >
      <div className="w-6 h-6" aria-hidden="true" />

      <nav
        className="my-auto flex flex-col items-center gap-4 sm:gap-5 w-full px-2"
        aria-label="Tablet navigation links"
      >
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

function isHeaderOverDarkSurface(probeY = 36): boolean {
  if (typeof document === "undefined") return false;
  const candidates = document.querySelectorAll<HTMLElement>(
    "main section, main [data-tf-dark-surface], footer"
  );

  let activeSurface: HTMLElement | null = null;
  let activeHasDarkBg = false;

  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.top > probeY || rect.bottom <= probeY) continue;

    const bg = window.getComputedStyle(el).backgroundColor;
    const match = bg.match(/rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\s*\)/);
    if (!match) continue;
    const alpha = match[4] !== undefined ? Number.parseFloat(match[4]) : 1;
    if (alpha <= 0.35) continue;

    const r = Number.parseInt(match[1], 10);
    const g = Number.parseInt(match[2], 10);
    const b = Number.parseInt(match[3], 10);
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;

    activeSurface = el;
    activeHasDarkBg = luminance < 128;
  }

  if (!activeSurface) return false;

  const rect = activeSurface.getBoundingClientRect();
  const progressInSection = rect.height > 0 ? (probeY - rect.top) / rect.height : 0;

  if (activeHasDarkBg) {
    const lightVeil = activeSurface.querySelector<HTMLElement>(
      '[data-tf-about-veil="true"], [data-tf-capabilities-veil="true"]'
    );
    if (lightVeil && progressInSection > 0.45) {
      const veilOpacity = Number.parseFloat(window.getComputedStyle(lightVeil).opacity || "0");
      if (veilOpacity > 0.55) return false;
    }
    return true;
  }

  const darkVeil = activeSurface.querySelector<HTMLElement>(
    '[data-tf-hero-veil="true"], [data-tf-who-veil="true"]'
  );
  if (darkVeil && progressInSection > 0.45) {
    const veilOpacity = Number.parseFloat(window.getComputedStyle(darkVeil).opacity || "0");
    if (veilOpacity > 0.55) return true;
  }

  return false;
}

export const Navigation: React.FC = () => {
  const pathname = usePathname();
  const { navLinksReady } = usePreloader();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isNavHidden, setIsNavHidden] = React.useState(false);
  const [isOverDark, setIsOverDark] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    if (navLinksReady) {
      document.documentElement.removeAttribute("data-tf-nav");
    }
  }, [navLinksReady]);

  React.useEffect(() => {
    let rafId = 0;
    let lastScrollY = Math.max(0, window.scrollY);
    let directionAnchorY = lastScrollY;
    const HIDE_START_Y = 72;
    const DIRECTION_DELTA_PX = 14;

    const syncScrollState = () => {
      rafId = 0;
      const scrollY = Math.max(0, window.scrollY);
      setIsScrolled((prev) => {
        if (!prev && scrollY > 28) return true;
        if (prev && scrollY < 12) return false;
        return prev;
      });

      if (scrollY <= 12) {
        setIsNavHidden(false);
        directionAnchorY = scrollY;
      } else {
        const step = scrollY - lastScrollY;
        if (step > 0) {
          if (directionAnchorY > lastScrollY) {
            directionAnchorY = lastScrollY;
          }
          if (scrollY > HIDE_START_Y && scrollY - directionAnchorY >= DIRECTION_DELTA_PX) {
            setIsNavHidden(true);
            directionAnchorY = scrollY;
          }
        } else if (step < 0) {
          if (directionAnchorY < lastScrollY) {
            directionAnchorY = lastScrollY;
          }
          if (directionAnchorY - scrollY >= DIRECTION_DELTA_PX || scrollY <= HIDE_START_Y) {
            setIsNavHidden(false);
            directionAnchorY = scrollY;
          }
        }
      }

      lastScrollY = scrollY;
      setIsOverDark(scrollY > 12 ? isHeaderOverDarkSurface(36) : false);
    };

    const scheduleSync = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(syncScrollState);
    };

    syncScrollState();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
    };
  }, [pathname]);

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

  const isTransparentScrolled = isScrolled && !mobileMenuOpen;
  const useLightForeground = isTransparentScrolled && isOverDark;
  const shouldHideHeader = isNavHidden && !mobileMenuOpen;

  return (
    <>
      <header
        className={cn(
          "tf-nav-shell sticky top-0 left-0 right-0 z-50 w-full h-[72px] transition-[transform,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none px-5 sm:px-6 md:px-8 lg:px-10 flex items-center",
          shouldHideHeader
            ? "-translate-y-full pointer-events-none focus-within:translate-y-0 focus-within:pointer-events-auto"
            : "translate-y-0",
          mobileMenuOpen
            ? "glass-panel shadow-sm bg-white/95 backdrop-blur-md border-b border-[#e4e4e7]"
            : isTransparentScrolled
              ? "bg-transparent border-b border-transparent shadow-none"
              : "bg-white/80 backdrop-blur-sm border-b border-[#e4e4e7]/60"
        )}
      >
        <div className="relative w-full max-w-[1400px] mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center shrink-0 z-10">
            <Link
              href="/"
              className="group inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48] rounded-md"
              aria-label="Triads Future Home"
            >
              <BrandMark
                asLink={false}
                variant="full"
                compact={isScrolled}
                inverted={useLightForeground}
                className={
                  isTransparentScrolled
                    ? useLightForeground
                      ? "drop-shadow-[0_1px_10px_rgba(0,0,0,0.55)]"
                      : "drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)]"
                    : undefined
                }
              />
            </Link>
          </div>

          {/* Desktop Links (>= 1024px) */}
          <nav
            className="hidden lg:flex items-center gap-7 xl:gap-9 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-auto"
            aria-label="Main Navigation"
          >
            {desktopNav.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "font-sans text-sm tracking-normal transition-colors duration-200 fz-underline-hover py-1",
                    useLightForeground
                      ? isActive
                        ? "text-white font-semibold active fz-underline-hover-red [text-shadow:0_1px_10px_rgba(0,0,0,0.65)]"
                        : "font-medium text-white/80 hover:text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.65)]"
                      : isActive
                        ? cn(
                            "text-[#0a0a0a] font-semibold active fz-underline-hover-red",
                            isTransparentScrolled && "[text-shadow:0_1px_12px_rgba(255,255,255,0.92)]"
                          )
                        : cn(
                            "font-medium hover:text-[#0a0a0a]",
                            isTransparentScrolled
                              ? "text-[#52525b] [text-shadow:0_1px_12px_rgba(255,255,255,0.92)]"
                              : "text-[#71717a]"
                          )
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Primary Action (>= 768px) */}
          <div className="hidden md:flex items-center gap-4 shrink-0 z-10">
            <ButtonLink
              href="/contact"
              variant="primary"
              size="md"
              className={cn(
                "px-5 py-2.5 text-sm font-medium",
                useLightForeground && "border-white/30 shadow-[0_4px_18px_rgba(0,0,0,0.45)]"
              )}
            >
              Book a Strategy Call
            </ButtonLink>
          </div>

          {/* Mobile Hamburger Toggle (< 768px) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={cn(
              "md:hidden p-2 rounded-xl transition-colors focus:outline-none focus:ring-2",
              useLightForeground
                ? "text-white hover:bg-white/10 focus:ring-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]"
                : cn(
                    "text-[#0a0a0a] hover:bg-[#f4f4f5] focus:ring-[#0a0a0a]",
                    isTransparentScrolled && "drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)]"
                  )
            )}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 stroke-[2]" />
            ) : (
              <Menu className="w-6 h-6 stroke-[2]" />
            )}
          </button>
        </div>

        {/* Mobile Drawer (< 768px) */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden fixed top-[72px] left-0 right-0 bg-white border-b border-[#e4e4e7] p-6 shadow-xl flex flex-col gap-4 fz-drawer-enter z-50 max-h-[calc(100vh-72px)] overflow-y-auto"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {mobileDrawerNav.map((item) => {
                const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "px-4 py-3 rounded-xl text-base font-medium transition-colors flex items-center justify-between border-b border-[#f4f4f5] last:border-b-0",
                      isActive
                        ? "bg-[#fafafa] text-[#e11d48] font-semibold"
                        : "text-[#0a0a0a] hover:bg-[#f4f4f5]"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#e11d48]" />}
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
                Book a Strategy Call <ArrowRight className="w-4 h-4 ml-2" />
              </ButtonLink>
            </div>
          </div>
        )}
      </header>

      {/* Tablet-Only Left Icon Navigation Rail (768px - 1023px) */}
      <TabletNavigationRail />
    </>
  );
};
