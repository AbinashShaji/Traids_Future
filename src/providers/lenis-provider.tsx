/**
 * FILE: src/providers/lenis-provider.tsx
 *
 * Smooth scrolling integration powered by Lenis (1.3.x):
 * - Synchronized strictly through GSAP's single ticker (`autoRaf: false`) to prevent duplicate RAF loops
 * - Connects `lenis.on("scroll", ScrollTrigger.update)` so ScrollTrigger & scrub animations stay frame-locked
 * - Preserves native mobile touch (`syncTouch: false`), nested scrollers (`allowNestedScroll: true`),
 *   OS reduced motion (`respectReducedMotion: true`), and native scrolling on CMS (`/dashboard*`) routes
 * - Provides ref-counted scroll locking (`acquireScrollLock`) and programmatic `scrollTo` helper
 */
"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Lenis, { type ScrollToOptions } from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface LenisContextValue {
  getLenis: () => Lenis | null;
  scrollTo: (target: string | number | HTMLElement, options?: ScrollToOptions) => void;
  acquireScrollLock: () => () => void;
}

const LenisContext = React.createContext<LenisContextValue>({
  getLenis: () => null,
  scrollTo: () => {},
  acquireScrollLock: () => () => {},
});

export const useLenis = () => React.useContext(LenisContext);

const LENIS_EASING = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export const LenisProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const pathname = usePathname();
  const isCmsRoute = Boolean(pathname?.startsWith("/dashboard"));

  const lenisRef = React.useRef<Lenis | null>(null);
  const lockCountRef = React.useRef(0);
  const prevPathnameRef = React.useRef(pathname);
  const isPopStateRef = React.useRef(false);

  const syncLockState = React.useCallback(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (lockCountRef.current > 0) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, []);

  const acquireScrollLock = React.useCallback(() => {
    lockCountRef.current += 1;
    syncLockState();

    let released = false;
    return () => {
      if (released) return;
      released = true;
      lockCountRef.current = Math.max(0, lockCountRef.current - 1);
      syncLockState();
    };
  }, [syncLockState]);

  const getLenis = React.useCallback(() => lenisRef.current, []);

  const scrollTo = React.useCallback(
    (target: string | number | HTMLElement, options?: ScrollToOptions) => {
      if (typeof window === "undefined") return;

      const lenis = lenisRef.current;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (lenis) {
        lenis.scrollTo(target, {
          ...options,
          immediate: reduced ? true : options?.immediate,
        });
        return;
      }

      // Native fallback (CMS routes or while Lenis is inactive)
      const behavior: ScrollBehavior =
        reduced || options?.immediate ? "auto" : "smooth";
      if (typeof target === "number") {
        window.scrollTo({ top: target + (options?.offset ?? 0), behavior });
        return;
      }
      const el =
        typeof target === "string"
          ? target.startsWith("#")
            ? document.getElementById(target.slice(1))
            : document.querySelector<HTMLElement>(target)
          : target;
      if (el) {
        if (options?.offset) {
          const top =
            el.getBoundingClientRect().top + window.scrollY + options.offset;
          window.scrollTo({ top, behavior });
        } else {
          el.scrollIntoView({ behavior, block: "start" });
        }
      }
    },
    []
  );

  // Initialize Lenis strictly on public routes and drive it from GSAP's single ticker
  React.useEffect(() => {
    if (typeof window === "undefined" || isCmsRoute) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.08,
      easing: LENIS_EASING,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1,
      autoRaf: false,
      autoResize: true,
      anchors: { offset: -72 },
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });

    lenisRef.current = lenis;

    if (lockCountRef.current > 0) {
      lenis.stop();
    }

    const onScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onScroll);

    const onTick = (timeSec: number) => {
      lenis.raf(timeSec * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(onTick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isCmsRoute]);

  // Preserve native scroll restoration on browser Back/Forward
  React.useEffect(() => {
    const handlePopState = () => {
      isPopStateRef.current = true;
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Reset scroll cleanly on forward pathname changes (skip query-only updates & hash links)
  React.useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (isPopStateRef.current) {
      isPopStateRef.current = false;
      const raf = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      return () => window.cancelAnimationFrame(raf);
    }

    if (typeof window !== "undefined" && window.location.hash) {
      const hashId = window.location.hash.slice(1);
      const raf = window.requestAnimationFrame(() => {
        const el = document.getElementById(hashId);
        if (el) {
          scrollTo(el, { offset: -72, immediate: true, force: true });
        }
        ScrollTrigger.refresh();
      });
      return () => window.cancelAnimationFrame(raf);
    }

    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }

    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [pathname, scrollTo]);

  const contextValue = React.useMemo(
    () => ({ getLenis, scrollTo, acquireScrollLock }),
    [getLenis, scrollTo, acquireScrollLock]
  );

  return (
    <LenisContext.Provider value={contextValue}>
      {children}
    </LenisContext.Provider>
  );
};
