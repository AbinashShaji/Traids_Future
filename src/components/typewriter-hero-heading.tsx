"use client";

import * as React from "react";
import { runHeadlineWaveTypewriter } from "../utils/typewriter";
import { cn } from "../utils/cn";

export interface HeroHeadingSegment {
  text: string;
  colorClass?: string;
  className?: string;
  /** Optional explicit line wrapper (`block`) mirroring multi-line hero headings */
  asBlock?: boolean;
}

export interface TypewriterHeroHeadingProps {
  segments: HeroHeadingSegment[];
  className?: string;
  stepSec?: number;
  charDurationSec?: number;
  bottomClearancePx?: number;
}

/**
 * Hero headline typewriter for secondary pages (About, Services, Work, Insights),
 * reproducing the homepage hero black / light-grey / crimson colour treatment and
 * letter-by-letter character sweep timing with full accessibility & reduced-motion support.
 */
export const TypewriterHeroHeading: React.FC<TypewriterHeroHeadingProps> = ({
  segments,
  className,
  stepSec = 0.036,
  charDurationSec = 0.14,
  bottomClearancePx = 16,
}) => {
  const charRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const hasCompletedRef = React.useRef(false);

  const fullText = React.useMemo(
    () => segments.map((s) => s.text).join(" "),
    [segments]
  );

  // Track offset indices across segments so one sequential charRefs array drives the single wave
  const segmentOffsets = React.useMemo(() => {
    const offsets: number[] = [];
    let running = 0;
    for (const seg of segments) {
      offsets.push(running);
      const nonSpaceChars = seg.text.split(" ").reduce((sum, w) => sum + Array.from(w).length, 0);
      running += nonSpaceChars;
    }
    return { offsets, total: running };
  }, [segments]);

  React.useEffect(() => {
    charRefs.current.length = segmentOffsets.total;
    if (hasCompletedRef.current) return;

    const revealAll = () => {
      for (const el of charRefs.current) {
        if (el) {
          el.style.opacity = "1";
          el.style.clipPath = "none";
        }
      }
      hasCompletedRef.current = true;
    };

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealAll();
      return;
    }

    let cancelled = false;
    const activeAnimations = new Set<{ stop: () => void }>();

    const startTimer = setTimeout(() => {
      if (cancelled) return;
      void runHeadlineWaveTypewriter(charRefs.current, {
        stepSec,
        charDurationSec,
        bottomClearancePx,
        ease: "easeInOut",
        isCancelled: () => cancelled,
        registerAnim: (anim) => activeAnimations.add(anim),
        unregisterAnim: (anim) => activeAnimations.delete(anim),
      }).then(() => {
        if (!cancelled) {
          hasCompletedRef.current = true;
        }
      });
    }, 90);

    return () => {
      cancelled = true;
      clearTimeout(startTimer);
      activeAnimations.forEach((anim) => {
        if (typeof anim.stop === "function") anim.stop();
      });
      activeAnimations.clear();
    };
  }, [bottomClearancePx, charDurationSec, segmentOffsets.total, stepSec]);

  return (
    <h1 aria-label={fullText} className={cn("tf-hero-heading-font", className)}>
      <span aria-hidden="true">
        {segments.map((seg, sIdx) => {
          const offset = segmentOffsets.offsets[sIdx];
          const words = seg.text.split(" ");
          // Proxy mutable ref mapped at `offset + localIdx` so segment chars write cleanly into shared array
          let runningLocal = 0;
          return (
            <React.Fragment key={`hero-seg-${sIdx}`}>
              <span className={cn(seg.asBlock ? "block" : "inline", seg.colorClass, seg.className)}>
                {words.map((word, wIdx) => {
                  const letters = Array.from(word);
                  return (
                    <React.Fragment key={`seg-${sIdx}-w-${wIdx}`}>
                      <span className="inline-block whitespace-nowrap">
                        {letters.map((ch, lIdx) => {
                          const targetIdx = offset + runningLocal++;
                          return (
                            <span
                              key={`seg-${sIdx}-c-${wIdx}-${lIdx}`}
                              ref={(el) => {
                                charRefs.current[targetIdx] = el;
                              }}
                              className="tf-hero-heading-char inline-block whitespace-pre"
                              style={{
                                opacity: 0,
                                clipPath: `inset(0 100% -${bottomClearancePx}px 0)`,
                              }}
                            >
                              {ch}
                            </span>
                          );
                        })}
                      </span>
                      {wIdx < words.length - 1 ? " " : ""}
                    </React.Fragment>
                  );
                })}
              </span>
              {!seg.asBlock && sIdx < segments.length - 1 && !segments[sIdx + 1]?.asBlock ? " " : ""}
            </React.Fragment>
          );
        })}
      </span>
    </h1>
  );
};
