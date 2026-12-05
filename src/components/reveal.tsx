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
import { useIsReversibleManaged } from "../providers/reversible-reveal-context";

export interface RevealProps {
  children: React.ReactNode;
  variant?: "fadeUp" | "fadeIn" | "slideLeft" | "slideRight";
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
  const isReversibleManaged = useIsReversibleManaged();

  // Normalize delay: if <= 10, treat as stagger step index (e.g. 1 -> 95ms, 2 -> 190ms), else raw ms
  const delayMs = delay > 0 ? (delay <= 10 ? delay * 95 : delay) : 0;

  React.useEffect(() => {
    if (isReversibleManaged) return;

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

    if (rect.top < windowHeight * 0.9) {
      return;
    }

    el.setAttribute("data-reveal-state", "armed");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (delayMs > 0) {
              el.style.transitionDelay = `${delayMs}ms`;
            }
            el.setAttribute("data-reveal-state", "visible");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.05,
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [delayMs, isReversibleManaged]);

  const combinedClassName = isReversibleManaged
    ? className.trim()
    : `fz-reveal-wrap variant-${variant} ${className}`.trim();

  return React.createElement(
    Tag,
    {
      ref,
      className: combinedClassName,
      "data-tf-rev-block": isReversibleManaged ? variant : undefined,
    },
    children
  );
};

Reveal.displayName = "Reveal";
