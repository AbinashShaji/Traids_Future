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

  React.useEffect(() => {
    if (navLinksReady) {
      document.documentElement.removeAttribute("data-tf-nav");
    }
  }, [navLinksReady]);

  // Track vertical scroll strictly for the BrandMark logo compact hide-and-reveal state
  React.useEffect(() => {
    let rafId = 0;

    const syncScrollState = () => {
      rafId = 0;
      const scrollY = Math.max(0, window.scrollY);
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
          "tf-nav-shell fixed top-0 left-0 right-0 z-[70] w-full h-[72px] px-5 sm:px-6 md:px-8 lg:px-10 flex items-center",
          menuOpen
            ? "bg-transparent border-b border-transparent"
            : isTransparentScrolled
              ? "bg-transparent border-b border-transparent"
              : hasStickySubnav
                ? "bg-[#000000] border-b border-white/[0.08]"
                : "bg-[#000000]/90 backdrop-blur-md border-b border-white/[0.08]"
        )}
      >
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
                className="inline-flex items-center gap-3 py-2 px-1 bg-transparent text-xs font-medium uppercase tracking-[0.16em] text-white hover:text-[#d4e8ff] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000] rounded-sm"
              >
                <span>Menu</span>
                <span
                  aria-hidden="true"
                  className="inline-flex flex-col justify-center gap-[5px] w-4 h-4"
                >
                  <span className="block w-4 h-[1.5px] bg-current" />
                  <span className="block w-4 h-[1.5px] bg-current" />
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
                className="inline-flex items-center gap-2.5 py-2 px-1 bg-transparent text-xs font-medium uppercase tracking-[0.16em] text-[#00B7FF] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000] rounded-sm"
              >
                <span>Close</span>
                <X className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </header>

      <FullscreenMenu isOpen={menuOpen} onClose={handleCloseMenu} />
    </>
  );
};
