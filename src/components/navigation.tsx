/**
 * FILE: src/components/navigation.tsx
 *
 * Sole Triads Future Persistent Navigation Header:
 * - Mounted persistently in RootProviders across public routes
 * - Left: Preserved BrandMark with ONLY its existing compact hide-and-reveal animation
 * - Right: Directly integrated, mutually exclusive MENU / CLOSE controls (no outer border/pill)
 * - Coordinates FullscreenMenu overlay without legacy nav bars or page-transition effects
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { cn } from "../utils/cn";
import { BrandMark } from "./brand-mark";
import { usePreloader } from "../providers/preloader-context";
import { FullscreenMenu } from "./fullscreen-menu";

export const Navigation: React.FC = () => {
  const pathname = usePathname();
  const { navLinksReady } = usePreloader();

  const [isScrolled, setIsScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  const openButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const progressBarRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (navLinksReady) {
      document.documentElement.removeAttribute("data-tf-nav");
    }
  }, [navLinksReady]);

  // Track vertical scroll for BrandMark compact state + live electric-blue progress hairline
  React.useEffect(() => {
    let rafId = 0;

    const syncScrollState = () => {
      rafId = 0;
      const scrollY = Math.max(0, window.scrollY);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      setIsScrolled((prev) => {
        if (!prev && scrollY > 28) return true;
        if (prev && scrollY < 12) return false;
        return prev;
      });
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

  const handleOpenMenu = React.useCallback(() => {
    setMenuOpen(true);
  }, []);

  const handleCloseMenu = React.useCallback(() => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => {
      openButtonRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const hasStickySubnav = pathname.startsWith("/insights");
  const isTransparentScrolled = isScrolled && !menuOpen && !hasStickySubnav;

  return (
    <>
      <header
        className={cn(
          "tf-nav-shell fixed top-0 left-0 right-0 z-[70] w-full h-[72px] px-5 sm:px-6 md:px-8 lg:px-10 flex items-center transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          menuOpen
            ? "bg-transparent border-b border-transparent shadow-none"
            : isTransparentScrolled
              ? "bg-[#000000]/45 backdrop-blur-md border-b border-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              : hasStickySubnav
                ? "bg-[#000000] border-b border-white/[0.08]"
                : "bg-[#000000]/92 backdrop-blur-md border-b border-white/[0.08]"
        )}
      >
        {/* Continuous Electric-Blue Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] overflow-hidden transition-opacity duration-300",
            menuOpen || !isScrolled ? "opacity-0" : "opacity-100"
          )}
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#064BFF] via-[#1677FF] to-[#00B7FF] shadow-[0_0_10px_rgba(22,119,255,0.65)] will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
        <div className="relative w-full max-w-[1400px] mx-auto flex items-center justify-between gap-4">
          {/* Preserved BrandMark Logo with existing compact hide-and-reveal animation */}
          <div className="flex items-center shrink-0">
            <Link
              href="/"
              onClick={() => {
                if (menuOpen) setMenuOpen(false);
              }}
              className="group inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] rounded-md"
              aria-label="Triads Future Home"
            >
              <BrandMark
                asLink={false}
                variant="full"
                compact={isScrolled && !menuOpen}
                inverted={true}
                className={
                  isTransparentScrolled
                    ? "drop-shadow-[0_1px_12px_rgba(0,0,0,0.8)]"
                    : undefined
                }
              />
            </Link>
          </div>

          {/* Mutually Exclusive MENU / CLOSE Control (No Outer Pill / Border Container) */}
          <div className="flex items-center shrink-0">
            {!menuOpen ? (
              <button
                ref={openButtonRef}
                type="button"
                onClick={handleOpenMenu}
                aria-label="Open menu"
                aria-expanded={false}
                aria-controls="tf-fullscreen-menu"
                className="group inline-flex items-center gap-3 py-2 px-1 bg-transparent text-xs font-medium uppercase tracking-[0.16em] text-white hover:text-[#00B7FF] cursor-pointer transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000] rounded-sm"
              >
                <span className="transition-[letter-spacing,color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:tracking-[0.2em]">
                  Menu
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex flex-col items-end justify-center gap-[5px] w-5 h-4"
                >
                  <span className="block w-4 h-[1.5px] bg-current transition-[width,background-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-5" />
                  <span className="block w-3 h-[1.5px] bg-current transition-[width,background-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-5" />
                </span>
              </button>
            ) : (
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleCloseMenu}
                aria-label="Close menu"
                aria-expanded={true}
                aria-controls="tf-fullscreen-menu"
                className="group inline-flex items-center gap-2.5 py-2 px-1 bg-transparent text-xs font-medium uppercase tracking-[0.16em] text-[#00B7FF] hover:text-white cursor-pointer transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000] rounded-sm"
              >
                <span className="transition-[letter-spacing,color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:tracking-[0.2em]">
                  Close
                </span>
                <X
                  className="w-4 h-4 stroke-[1.75] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-90 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </div>
      </header>

      <FullscreenMenu isOpen={menuOpen} onClose={handleCloseMenu} />
    </>
  );
};
