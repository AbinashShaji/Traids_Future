/**
 * FILE: src/components/reveal.tsx
 *
 * Hydration-Safe Progressive Scroll Reveal Component.
 * - Server-rendered markup is 100% visible by default (zero FOUC, zero hydration mismatch).
 * - Elements above the fold or in viewport at mount time stay visible immediately without delay.
 * - Below-the-fold elements are armed post-mount via direct DOM attributes (zero React re-renders).
 * - Fully respects prefers-reduced-motion and no-JS environments.
 */
"use client";

import * as React from "react";

export interface RevealProps {
  children: React.ReactNode;
  variant?:
    | "fadeUp"
    | "fadeIn"
    | "slideLeft"
    | "slideRight"
    | "clipUp"
    | "scaleIn"
    | "maskRise";
  delay?: number;
  className?: string;
  as?:
    | "div"
    | "span"
    | "section"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "p"
    | "ul"
    | "li"
    | "aside"
    | "header"
    | "footer";
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  variant = "fadeUp",
  delay = 0,
  className = "",
  as: Tag = "div",
}) => {
  const ref = React.useRef<HTMLElement | null>(null);

  // Normalize delay: cap stagger index at 4 (max 200ms) so long lists never feel sluggish
  const delayMs = delay > 0 ? (delay <= 10 ? Math.min(delay, 4) * 50 : Math.min(delay, 240)) : 0;

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;

    if (rect.bottom <= 0 || rect.top < windowHeight * 0.96) {
      return;
    }

    el.setAttribute("data-reveal-state", "armed");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (delayMs > 0) {
              el.style.transitionDelay = `${delayMs}ms`;
              el.style.animationDelay = `${delayMs}ms`;
            }
            el.setAttribute("data-reveal-state", "visible");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: "0px 0px -12px 0px",
        threshold: 0,
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [delayMs]);

  const combinedClassName = `fz-reveal-wrap variant-${variant} ${className}`.trim();

  return React.createElement(
    Tag,
    {
      ref,
      className: combinedClassName,
    },
    children
  );
};

Reveal.displayName = "Reveal";
