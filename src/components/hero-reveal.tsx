/**
 * FILE: src/components/hero-reveal.tsx
 *
 * Coordinated subpage hero entrance for supporting copy and CTAs.
 * Works safely with SSR: server-rendered HTML is visible by default.
 * Animation states ("armed" -> "visible") are applied post-hydration.
 */
"use client";

import * as React from "react";
import { cn } from "../utils/cn";

export interface HeroSupportProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in ms before the entrance starts (default 400) */
  delay?: number;
  delayMs?: number;
}

export const HeroSupport: React.FC<HeroSupportProps> = ({
  children,
  className,
  delay,
  delayMs,
}) => {
  const effectiveDelay = delayMs ?? delay ?? 400;
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    el.setAttribute("data-support-state", "armed");

    const t = setTimeout(() => {
      el.setAttribute("data-support-state", "visible");
    }, effectiveDelay);

    return () => clearTimeout(t);
  }, [effectiveDelay]);

  return (
    <div ref={ref} className={cn("fz-hero-support", className)}>
      {children}
    </div>
  );
};

HeroSupport.displayName = "HeroSupport";
