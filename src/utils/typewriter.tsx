import * as React from "react";
import { animate, stagger } from "framer-motion";
import { cn } from "../utils/cn";

/** Shared timing preset matching the preloader Triads Future watermark typewriter sweep */
export const BRAND_WATERMARK_TYPEWRITER_CONFIG = {
  stepSec: 0.16,
  charDurationSec: 0.36,
  ease: "easeInOut" as const,
};

export interface HeadlineWaveOptions {
  stepSec?: number;
  charDurationSec?: number;
  bottomClearancePx?: number;
  ease?: "easeInOut" | "easeOut" | [number, number, number, number];
  isCancelled: () => boolean;
  registerAnim: (anim: { stop: () => void }) => void;
  unregisterAnim: (anim: { stop: () => void }) => void;
}

export interface MechanicalTypewriterOptions {
  charDuration?: number;
  baseStepMs?: number;
  spacePauseMs?: number;
  punctPauseMs?: number;
  bottomClipPx?: number;
  isCancelled: () => boolean;
  registerAnim: (anim: { stop: () => void }) => void;
  unregisterAnim: (anim: { stop: () => void }) => void;
  sleep: (ms: number) => Promise<void>;
}

/**
 * Reveals character spans progressively left-to-right with overlapping smooth wipes,
 * matching the signature Hero headline typewriter feel while preventing layout shifts.
 */
export async function runHeadlineWaveTypewriter(
  chars: (HTMLSpanElement | null)[],
  options: HeadlineWaveOptions
): Promise<void> {
  const {
    stepSec = 0.024,
    charDurationSec = 0.14,
    bottomClearancePx = 14,
    ease = "easeInOut",
    isCancelled,
    registerAnim,
    unregisterAnim,
  } = options;

  const valid = chars.filter((c): c is HTMLSpanElement => c !== null);
  if (valid.length === 0 || isCancelled()) return;

  const hiddenClip = `inset(0 100% -${bottomClearancePx}px 0)`;
  const shownClip = `inset(0 0% -${bottomClearancePx}px 0)`;

  for (const el of valid) {
    el.style.opacity = "0";
    el.style.clipPath = hiddenClip;
  }

  const anim = animate(
    valid,
    {
      clipPath: [hiddenClip, shownClip],
      opacity: [0, 1],
    },
    {
      duration: charDurationSec,
      delay: stagger(stepSec),
      ease,
    }
  );
  registerAnim(anim);
  try {
    await anim;
  } finally {
    unregisterAnim(anim);
  }

  if (!isCancelled()) {
    for (const el of valid) {
      el.style.clipPath = "";
      el.style.opacity = "1";
    }
  }
}

/**
 * Hides character spans progressively in exact reverse order (last -> first letter),
 * mirroring runHeadlineWaveTypewriter for letter-by-letter typewriter exit animations.
 */
export async function runReverseHeadlineWaveTypewriter(
  chars: (HTMLSpanElement | null)[],
  options: HeadlineWaveOptions
): Promise<void> {
  const {
    stepSec = 0.024,
    charDurationSec = 0.14,
    bottomClearancePx = 14,
    ease = "easeInOut",
    isCancelled,
    registerAnim,
    unregisterAnim,
  } = options;

  const valid = chars.filter((c): c is HTMLSpanElement => c !== null).reverse();
  if (valid.length === 0 || isCancelled()) return;

  const shownClip = `inset(0 0% -${bottomClearancePx}px 0)`;
  const hiddenClip = `inset(0 100% -${bottomClearancePx}px 0)`;

  for (const el of valid) {
    el.style.opacity = "1";
    el.style.clipPath = shownClip;
  }

  const anim = animate(
    valid,
    {
      clipPath: [shownClip, hiddenClip],
      opacity: [1, 0],
    },
    {
      duration: charDurationSec,
      delay: stagger(stepSec),
      ease,
    }
  );
  registerAnim(anim);
  try {
    await anim;
  } finally {
    unregisterAnim(anim);
  }

  if (!isCancelled()) {
    for (const el of valid) {
      el.style.clipPath = hiddenClip;
      el.style.opacity = "0";
    }
  }
}

/**
 * Renders an array of words as word-boundary wrapped inline spans containing
 * individual per-character spans pre-armed for zero-layout-shift typing.
 */
export function renderSegmentedTypewriterWords(
  words: string[],
  charRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>,
  partKey: string,
  charClassName: string,
  wordClassName?: string,
  bottomClipPx = 4
): React.ReactNode {
  let charIndex = 0;
  return words.map((word, wIdx) => {
    const letters = Array.from(word);
    return (
      <React.Fragment key={`${partKey}-w-${wIdx}`}>
        <span className={cn("inline-block whitespace-nowrap", wordClassName)}>
          {letters.map((ch, lIdx) => {
            const myIdx = charIndex++;
            return (
              <span
                key={`${partKey}-c-${wIdx}-${lIdx}`}
                ref={(el) => {
                  charRefs.current[myIdx] = el;
                }}
                className={cn(charClassName, "inline-block whitespace-pre")}
                style={{ opacity: 0, clipPath: `inset(0 100% -${bottomClipPx}px 0)` }}
              >
                {ch}
              </span>
            );
          })}
        </span>
        {wIdx < words.length - 1 ? " " : ""}
      </React.Fragment>
    );
  });
}

/**
 * Shared mechanical character-by-character typewriter timing engine used by the
 * Hero body paragraph and Closing CTA section for uniform keystroke cadence.
 */
export async function runMechanicalTypewriterWords(
  words: string[],
  charRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>,
  options: MechanicalTypewriterOptions
): Promise<void> {
  const {
    charDuration = 0.04,
    baseStepMs = 75,
    spacePauseMs = 45,
    punctPauseMs = 190,
    bottomClipPx = 4,
    isCancelled,
    registerAnim,
    unregisterAnim,
    sleep,
  } = options;

  let idx = 0;
  for (let w = 0; w < words.length; w++) {
    if (isCancelled()) return;
    const letters = Array.from(words[w]);
    for (let l = 0; l < letters.length; l++) {
      if (isCancelled()) return;
      const el = charRefs.current[idx++];
      const ch = letters[l];
      if (el) {
        el.style.opacity = "0";
        el.style.clipPath = `inset(0 100% -${bottomClipPx}px 0)`;
        const anim = animate(
          el,
          {
            clipPath: [
              `inset(0 100% -${bottomClipPx}px 0)`,
              `inset(0 0% -${bottomClipPx}px 0)`,
            ],
            opacity: [0, 1],
          },
          { duration: charDuration, ease: "easeOut" }
        );
        registerAnim(anim);
        try {
          await anim;
        } finally {
          unregisterAnim(anim);
        }
        if (!isCancelled()) {
          el.style.clipPath = "";
          el.style.opacity = "1";
        }
      }
      if (isCancelled()) return;
      const isPunct = ch === "," || ch === "." || ch === ";" || ch === ":" || ch === "?" || ch === "!";
      await sleep(baseStepMs + (isPunct ? punctPauseMs : 0));
    }
    if (w < words.length - 1 && !isCancelled()) {
      await sleep(spacePauseMs);
    }
  }
}
