"use client";

import * as React from "react";
import {
  renderSegmentedTypewriterWords,
  runHeadlineWaveTypewriter,
} from "../utils/typewriter";
import { useIsReversibleManaged } from "../providers/reversible-reveal-context";

export interface TypewriterHeadingProps {
  text: string;
  as?: "h2" | "h3";
  className?: string;
  stepSec?: number;
  charDurationSec?: number;
  /** Optional readiness gate so overlapping sections type only once visible to the visitor */
  ready?: boolean;
}

/**
 * Viewport-triggered letter-by-letter section heading typewriter reusing the
 * Hero headline animation curve without word splitting, layout shifts, or re-renders.
 */
export const TypewriterHeading: React.FC<TypewriterHeadingProps> = ({
  text,
  as: Tag = "h2",
  className,
  stepSec = 0.024,
  charDurationSec = 0.14,
  ready = true,
}) => {
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const charRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const hasStartedRef = React.useRef(false);
  const hasCompletedRef = React.useRef(false);
  const isReversibleManaged = useIsReversibleManaged();

  const words = React.useMemo(() => text.split(" "), [text]);

  React.useEffect(() => {
    if (isReversibleManaged) return;

    const headingEl = headingRef.current;
    if (!headingEl || hasCompletedRef.current) return;

    const revealImmediately = () => {
      for (const el of charRefs.current) {
        if (el) {
          el.style.opacity = "1";
          el.style.clipPath = "none";
        }
      }
      hasStartedRef.current = true;
      hasCompletedRef.current = true;
      headingEl.setAttribute("data-tf-heading-state", "done");
    };

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealImmediately();
      return;
    }

    if (!ready || !("IntersectionObserver" in window)) {
      if (ready && !("IntersectionObserver" in window)) {
        revealImmediately();
      }
      return;
    }

    let cancelled = false;
    const activeAnimations = new Set<{ stop: () => void }>();

    headingEl.setAttribute("data-tf-heading-state", "idle");

    const runReveal = async () => {
      if (hasStartedRef.current || hasCompletedRef.current || cancelled) return;
      hasStartedRef.current = true;
      headingEl.setAttribute("data-tf-heading-state", "typing");

      await runHeadlineWaveTypewriter(charRefs.current, {
        stepSec,
        charDurationSec,
        bottomClearancePx: 14,
        ease: "easeInOut",
        isCancelled: () => cancelled,
        registerAnim: (anim) => activeAnimations.add(anim),
        unregisterAnim: (anim) => activeAnimations.delete(anim),
      });

      if (!cancelled) {
        hasCompletedRef.current = true;
        headingEl.setAttribute("data-tf-heading-state", "done");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasStartedRef.current && !hasCompletedRef.current) {
            observer.disconnect();
            void runReveal();
            break;
          }
        }
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(headingEl);

    return () => {
      cancelled = true;
      observer.disconnect();
      activeAnimations.forEach((anim) => {
        if (typeof anim.stop === "function") anim.stop();
      });
      activeAnimations.clear();
      if (!hasCompletedRef.current) {
        hasStartedRef.current = false;
      }
    };
  }, [charDurationSec, stepSec, ready, isReversibleManaged]);

  return (
    <Tag
      ref={headingRef}
      aria-label={text}
      className={className}
      data-tf-rev-heading={isReversibleManaged ? "true" : undefined}
    >
      <span aria-hidden="true">
        {renderSegmentedTypewriterWords(
          words,
          charRefs,
          text.slice(0, 12),
          "tf-section-heading-char",
          undefined,
          14
        )}
      </span>
    </Tag>
  );
};
