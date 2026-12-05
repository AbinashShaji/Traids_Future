/**
 * FILE: src/components/hero-section.tsx
 *
 * Triads Future — Homepage Hero Section with Master Black-to-White Cinematic Choreography
 *
 * Coordinated Master Sequence (single Framer Motion async timeline — zero GSAP competition):
 * - Opens after Stage 4 black curtain exits (`heroReady === true`) onto a blank white hero.
 * - Headline lines reveal sequentially character by character; Navigation enters mid-Line-1 & 2.
 * - Body copy waits strictly until Line 3 ("Make") + preserved rotating final word ("Growth.") complete:
 *   1. Types Part 1 ("We help businesses move forward with strategic marketing, compelling content,") char by char (~1.72s)
 *   2. Brief natural pause (0.36s)
 *   3. Types Part 2 ("stronger branding and digital experiences built to turn attention into opportunity.") char by char (~1.75s)
 * - CTA buttons enter ONLY after both body parts finish typing (Primary CTA -> 220ms stagger -> Secondary CTA).
 * - Preserves exact typography, colours, responsive layout, word-boundary wrapping, and rotating word loop.
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { animate } from "framer-motion";
import { Container } from "./container";
import { ButtonLink } from "./button-link";
import { cn } from "../utils/cn";
import { usePreloader } from "../providers/preloader-context";
import {
  BRAND_WATERMARK_TYPEWRITER_CONFIG,
  renderSegmentedTypewriterWords,
  runHeadlineWaveTypewriter,
  runMechanicalTypewriterWords,
} from "../utils/typewriter";

// ——— Rotating Words List (Preserved) ———————————————————————————
const ROTATING_WORDS = ["Growth.", "Impact.", "Progress.", "Success."];

// ——— Exact Preserved Hero Body Copy Split into Two Natural Typing Segments ——
const BODY_PART_1 = "We help businesses move forward with strategic marketing, compelling content,";
const BODY_PART_2 = "stronger branding and digital experiences built to turn attention into opportunity.";
const SUPPORTING_COPY = `${BODY_PART_1} ${BODY_PART_2}`;
const BODY_WORDS_1 = BODY_PART_1.split(" ");
const BODY_WORDS_2 = BODY_PART_2.split(" ");

export const HeroSection: React.FC = () => {
  const {
    heroReady,
    navLinksReady,
    setNavLinksReady,
    setNavCtaReady,
    setSequenceComplete,
  } = usePreloader();

  const containerRef = React.useRef<HTMLElement>(null);
  const stableSlotRef = React.useRef<HTMLSpanElement>(null);
  const typewriterRef = React.useRef<HTMLSpanElement>(null);
  const measureRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const measuredWidthsRef = React.useRef<number[]>([]);
  const activeIndexRef = React.useRef(0);
  const isHoldingRef = React.useRef(false);

  // Refs for character-by-character static headline words
  const word1BuildRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const word2BrandsRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const word3CreateRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const word4PossibilitiesRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const word5MakeRefs = React.useRef<(HTMLSpanElement | null)[]>([]);

  // Refs for character-by-character body copy segments + CTAs
  const descRef = React.useRef<HTMLParagraphElement>(null);
  const body1CharRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const body2CharRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const cta1Ref = React.useRef<HTMLDivElement>(null);
  const cta2Ref = React.useRef<HTMLDivElement>(null);

  // Capture whether Navigation was already visible before mount (internal SPA return to "/")
  const navAlreadyVisibleRef = React.useRef(navLinksReady);
  React.useEffect(() => {
    navAlreadyVisibleRef.current = navLinksReady;
  }, [navLinksReady]);

  const [displayedWord, setDisplayedWord] = React.useState(ROTATING_WORDS[0]);

  const measureWidths = React.useCallback(() => {
    const rotatingWidths: number[] = [];
    let maxRotatingWidth = 0;

    for (let i = 0; i < ROTATING_WORDS.length; i++) {
      const el = measureRefs.current[i];
      const w = el ? Math.ceil(el.getBoundingClientRect().width) : 0;
      rotatingWidths[i] = w;
      if (w > maxRotatingWidth) maxRotatingWidth = w;
    }

    if (rotatingWidths.some((w) => w > 0)) {
      measuredWidthsRef.current = rotatingWidths;
    }

    if (maxRotatingWidth > 0 && stableSlotRef.current) {
      stableSlotRef.current.style.width = `${maxRotatingWidth}px`;
    }

    if (
      isHoldingRef.current &&
      typewriterRef.current &&
      measuredWidthsRef.current[activeIndexRef.current]
    ) {
      typewriterRef.current.style.width = `${measuredWidthsRef.current[activeIndexRef.current]}px`;
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    const safeMeasure = () => {
      if (active) measureWidths();
    };

    safeMeasure();
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(safeMeasure);
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(safeMeasure, 80);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      active = false;
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
    };
  }, [measureWidths]);

  React.useEffect(() => {
    if (!heroReady) return;

    const allHeadlineChars = [
      ...word1BuildRefs.current,
      ...word2BrandsRefs.current,
      ...word3CreateRefs.current,
      ...word4PossibilitiesRefs.current,
      ...word5MakeRefs.current,
    ];
    const allBodyChars = [...body1CharRefs.current, ...body2CharRefs.current];

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      for (const el of allHeadlineChars) {
        if (el) {
          el.style.opacity = "1";
          el.style.clipPath = "none";
        }
      }
      if (typewriterRef.current) {
        typewriterRef.current.style.width = "auto";
        typewriterRef.current.style.opacity = "1";
      }
      for (const el of allBodyChars) {
        if (el) {
          el.style.opacity = "1";
          el.style.clipPath = "none";
        }
      }
      if (cta1Ref.current) {
        cta1Ref.current.style.opacity = "1";
        cta1Ref.current.style.transform = "none";
      }
      if (cta2Ref.current) {
        cta2Ref.current.style.opacity = "1";
        cta2Ref.current.style.transform = "none";
      }
      document.documentElement.removeAttribute("data-tf-nav");
      setNavLinksReady(true);
      setNavCtaReady(true);
      setSequenceComplete(true);
      return;
    }

    let cancelled = false;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const activeAnimations = new Set<{ stop: () => void }>();

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const t = setTimeout(() => {
          timers.delete(t);
          resolve();
        }, ms);
        timers.add(t);
      });

    const scheduleCue = (delayMs: number, fn: () => void) => {
      const t = setTimeout(() => {
        timers.delete(t);
        if (!cancelled) fn();
      }, delayMs);
      timers.add(t);
    };

    const runAnim = async (
      target: HTMLElement | HTMLElement[] | null,
      keyframes: Record<string, string | number | (string | number)[]>,
      options: Parameters<typeof animate>[2]
    ) => {
      if (!target || cancelled) return;
      if (Array.isArray(target) && target.length === 0) return;
      const anim = animate(target, keyframes, options);
      activeAnimations.add(anim);
      try {
        await anim;
      } finally {
        activeAnimations.delete(anim);
      }
    };

    /**
     * Reveals character spans progressively left-to-right via shared headline wave helper.
     */
    const typeCharacters = (
      chars: (HTMLSpanElement | null)[],
      stepSec: number,
      charDurationSec: number,
      bottomClearancePx = 16
    ) =>
      runHeadlineWaveTypewriter(chars, {
        stepSec,
        charDurationSec,
        bottomClearancePx,
        ease: "easeInOut",
        isCancelled: () => cancelled,
        registerAnim: (anim) => activeAnimations.add(anim),
        unregisterAnim: (anim) => activeAnimations.delete(anim),
      });

    const revealFirstRotatingWord = async () => {
      if (cancelled || !typewriterRef.current) return;
      const measureEl = measureRefs.current[0];
      const liveW = measureEl ? Math.ceil(measureEl.getBoundingClientRect().width) : 0;
      if (liveW > 0) {
        measuredWidthsRef.current[0] = liveW;
      }
      const targetW =
        liveW ||
        measuredWidthsRef.current[0] ||
        stableSlotRef.current?.getBoundingClientRect().width ||
        240;

      isHoldingRef.current = false;
      typewriterRef.current.style.width = "0px";
      typewriterRef.current.style.opacity = "0";

      await runAnim(
        typewriterRef.current,
        { width: ["0px", `${targetW}px`], opacity: [0, 1] },
        { duration: 0.8, ease: "easeInOut" }
      );
      if (!cancelled) {
        isHoldingRef.current = true;
      }
    };

    const continueRotatingLoop = async () => {
      let idx = 0;
      await sleep(3000);

      while (!cancelled) {
        if (!typewriterRef.current) break;

        isHoldingRef.current = false;
        await runAnim(
          typewriterRef.current,
          { width: "0px", opacity: 0 },
          { duration: 0.8, ease: "easeInOut" }
        );
        if (cancelled) break;

        await sleep(800);
        if (cancelled) break;

        idx = (idx + 1) % ROTATING_WORDS.length;
        activeIndexRef.current = idx;
        setDisplayedWord(ROTATING_WORDS[idx]);

        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        if (cancelled || !typewriterRef.current) break;

        const measureEl = measureRefs.current[idx];
        const liveW = measureEl ? Math.ceil(measureEl.getBoundingClientRect().width) : 0;
        if (liveW > 0) {
          measuredWidthsRef.current[idx] = liveW;
        }
        const targetW =
          liveW ||
          measuredWidthsRef.current[idx] ||
          stableSlotRef.current?.getBoundingClientRect().width ||
          240;

        await runAnim(
          typewriterRef.current,
          { width: `${targetW}px`, opacity: 1 },
          { duration: 0.8, ease: "easeInOut" }
        );
        if (cancelled) break;

        isHoldingRef.current = true;
        await sleep(3000);
      }
    };

    const runMasterTimeline = async () => {
      if (typeof document !== "undefined" && "fonts" in document) {
        await document.fonts.ready.catch(() => undefined);
      }
      if (cancelled) return;
      measureWidths();

      const skipNavSync = navAlreadyVisibleRef.current;

      if (skipNavSync) {
        await sleep(60);
        if (cancelled) return;
      }

      // Coordinate Navigation logo entrance with Hero heading & expanding triangle
      if (!skipNavSync) {
        scheduleCue(0, () => {
          setNavLinksReady(true);
          setNavCtaReady(true);
        });
      }

      const wmStep = skipNavSync ? 0.048 : BRAND_WATERMARK_TYPEWRITER_CONFIG.stepSec;
      const wmDur = skipNavSync ? 0.15 : BRAND_WATERMARK_TYPEWRITER_CONFIG.charDurationSec;

      // 1. HEADLINE 1 — "Build Brands." (exact watermark letter-by-letter typewriter)
      await typeCharacters(
        [...word1BuildRefs.current, ...word2BrandsRefs.current],
        wmStep,
        wmDur,
        16
      );
      if (cancelled) return;

      await sleep(skipNavSync ? 120 : 180);
      if (cancelled) return;

      // 2. HEADLINE 2 — "Create Possibilities." (exact watermark letter-by-letter typewriter)
      await typeCharacters(
        [...word3CreateRefs.current, ...word4PossibilitiesRefs.current],
        skipNavSync ? 0.04 : wmStep,
        wmDur,
        16
      );
      if (cancelled) return;

      await sleep(skipNavSync ? 120 : 180);
      if (cancelled) return;

      // 3. HEADLINE 3 — Static "Make" -> Preserved Rotating "[Growth.]"
      await typeCharacters(word5MakeRefs.current, wmStep, wmDur, 16);
      await sleep(skipNavSync ? 80 : 150);
      await revealFirstRotatingWord();
      if (cancelled) return;

      // Launch background rotating cycle cleanly while waiting briefly before Body typing starts
      void continueRotatingLoop();
      await sleep(skipNavSync ? 100 : 220);
      if (cancelled) return;

      // 4. BODY COPY — Old Mechanical Typewriter Effect (~8 chars/sec effective keystrokes + space & punctuation pauses):
      // Strictly one character at a time (40ms key strike + 75ms base interval, +45ms word space pause, +190ms punctuation pause)
      const sharedBodyTypewriter = {
        charDuration: skipNavSync ? 0.02 : 0.04,
        baseStepMs: skipNavSync ? 14 : 75,
        spacePauseMs: skipNavSync ? 8 : 45,
        punctPauseMs: skipNavSync ? 30 : 190,
        bottomClipPx: 4,
        isCancelled: () => cancelled,
        registerAnim: (anim: { stop: () => void }) => activeAnimations.add(anim),
        unregisterAnim: (anim: { stop: () => void }) => activeAnimations.delete(anim),
        sleep,
      };

      await runMechanicalTypewriterWords(BODY_WORDS_1, body1CharRefs, sharedBodyTypewriter);
      if (cancelled) return;

      // Natural pause between Sentence/Clause 1 and Sentence/Clause 2
      await sleep(skipNavSync ? 180 : 550);
      if (cancelled) return;

      await runMechanicalTypewriterWords(BODY_WORDS_2, body2CharRefs, sharedBodyTypewriter);
      if (cancelled) return;

      await sleep(skipNavSync ? 100 : 220);
      if (cancelled) return;

      // 5. CTA BUTTONS — Reveal ONLY after both body segments finish typing
      const cta1Anim = runAnim(
        cta1Ref.current,
        { opacity: [0, 1], y: [10, 0] },
        { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
      );
      await sleep(220);
      if (cancelled) return;

      const cta2Anim = runAnim(
        cta2Ref.current,
        { opacity: [0, 1], y: [10, 0] },
        { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
      );
      await Promise.all([cta1Anim, cta2Anim]);

      if (!cancelled) {
        setSequenceComplete(true);
      }
    };

    void runMasterTimeline();

    return () => {
      cancelled = true;
      timers.forEach((t) => clearTimeout(t));
      timers.clear();
      activeAnimations.forEach((anim) => {
        if (typeof anim.stop === "function") anim.stop();
      });
      activeAnimations.clear();
    };
  }, [heroReady, measureWidths, setNavLinksReady, setNavCtaReady, setSequenceComplete]);

  // Fluid responsive typographic scale using CSS clamp() (preserved verbatim)
  const typographyClass =
    "text-[clamp(1.55rem,7.55vw,3.25rem)] md:text-[clamp(3.15rem,6.55vw,4.35rem)] lg:text-[clamp(4.75rem,7.25vw,6.5rem)] xl:text-[clamp(6.05rem,7.3vw,6.5rem)] font-bold tracking-tighter leading-[1.06] md:leading-[0.98]";

  const renderCharWord = (
    text: string,
    charRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>
  ) => (
    <span className="inline-flex flex-nowrap items-baseline whitespace-nowrap">
      {Array.from(text).map((ch, idx) => (
        <span
          key={`${text}-${idx}`}
          ref={(el) => {
            charRefs.current[idx] = el;
          }}
          className="tf-hero-char tf-hero-stage-item inline-block whitespace-pre"
          style={{ opacity: 0, clipPath: "inset(0 100% -16px 0)" }}
        >
          {ch}
        </span>
      ))}
    </span>
  );

  // Render body words with inner per-character spans so lines wrap cleanly on word boundaries
  // while typing character-by-character without layout shifts.
  const renderBodySegment = (
    words: string[],
    charRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>,
    partKey: string,
    charClassName: string
  ) =>
    renderSegmentedTypewriterWords(
      words,
      charRefs,
      partKey,
      charClassName,
      "tf-hero-desc-word",
      4
    );

  return (
    <section
      ref={containerRef}
      data-tf-hero-section="true"
      className="relative min-h-[calc(100svh-72px)] sm:min-h-[calc(100vh-72px)] flex flex-col justify-center py-12 sm:py-16 md:py-24 bg-white overflow-hidden select-none"
      aria-label="Introduction — Triads Future"
    >
      {/* Subtle ambient background */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] md:w-[1000px] h-[500px] sm:h-[700px] bg-gradient-to-tr from-[#fafafa] via-white to-transparent rounded-full blur-[120px] -z-10 opacity-70 pointer-events-none"
        aria-hidden="true"
      />

      {/* Base 1px Hero hairline divider — naturally covered once Obsidian wash takes over */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[1px] bg-[#e4e4e7] z-[1]"
      />

      {/* Obsidian Luminance Polarity Wash — smoothly bridges White Hero floor into #0A0A0A About */}
      <div
        aria-hidden="true"
        data-tf-hero-veil="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-transparent via-[#0a0a0a]/80 via-45% to-[#0a0a0a] to-78% will-change-[opacity]"
      />

      {/* Transient mid-scroll Crimson accent trace (auto-vanishes before transition settles) */}
      <div
        aria-hidden="true"
        data-tf-hero-horizon="true"
        style={{ opacity: 0, transform: "scaleX(0)", visibility: "hidden" }}
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[1px] z-[3] origin-center bg-gradient-to-r from-transparent via-[#e11d48]/70 to-transparent will-change-[transform,opacity]"
      />

      {/* Hidden measurement container matching exact h1 letter-spacing & typography */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute top-0 left-0 -z-50 invisible pointer-events-none opacity-0 whitespace-nowrap",
          typographyClass
        )}
        style={{ letterSpacing: "-0.035em" }}
      >
        {ROTATING_WORDS.map((word, index) => (
          <span
            key={word}
            ref={(el) => {
              measureRefs.current[index] = el;
            }}
            className="inline-block pr-0.5"
          >
            {word}
          </span>
        ))}
      </div>

      <Container
        size="wide"
        className="tf-hero-handoff-stage will-change-transform text-center flex flex-col items-center justify-center my-auto relative z-10 px-4 sm:px-6 md:px-8"
      >
        {/* 1. Three-Line Hero Headline (letter-by-letter character reveals + rotating word) */}
        <h1
          className={cn(
            typographyClass,
            "text-[#0a0a0a] mb-5 sm:mb-6 md:mb-8 w-full max-w-full md:max-w-7xl mx-auto flex flex-col items-center"
          )}
          aria-label="Build Brands. Create Possibilities. Make Growth."
        >
          {/* Headline 1: Black (#0a0a0a) */}
          <span className="tf-hero-line-1 inline-flex flex-nowrap items-baseline justify-center gap-[0.22em] whitespace-nowrap text-[#0a0a0a]">
            {renderCharWord("Build", word1BuildRefs)}
            {renderCharWord("Brands.", word2BrandsRefs)}
          </span>

          {/* Headline 2: Light grey (#d4d4d8) */}
          <span className="tf-hero-line-2 inline-flex flex-nowrap items-baseline justify-center gap-[0.22em] whitespace-nowrap text-[#d4d4d8]">
            {renderCharWord("Create", word3CreateRefs)}
            {renderCharWord("Possibilities.", word4PossibilitiesRefs)}
          </span>

          {/* Headline 3: Static "Make" (#d4d4d8) + Locked-width crimson rotating word */}
          <span className="tf-hero-line-3 flex flex-nowrap items-baseline justify-center whitespace-nowrap max-w-full">
            <span className="text-[#d4d4d8] mr-[0.22em] shrink-0 inline-flex">
              {renderCharWord("Make", word5MakeRefs)}
            </span>

            <span
              ref={stableSlotRef}
              className="tf-hero-word-slot tf-hero-stage-item inline-flex justify-start items-baseline text-left overflow-visible shrink-0"
            >
              <span
                ref={typewriterRef}
                className="tf-hero-word-clip inline-block overflow-hidden whitespace-nowrap align-baseline text-[#e11d48]"
                style={{ width: 0, opacity: 0 }}
              >
                <span className="inline-block pr-0.5">{displayedWord}</span>
              </span>
            </span>
          </span>
        </h1>

        {/* 2. Supporting Body Copy — Sentence/Clause 1 -> Pause -> Clause 2 character-by-character */}
        <p
          ref={descRef}
          aria-label={SUPPORTING_COPY}
          className="tf-hero-desc tf-hero-stage-item text-sm sm:text-base md:text-lg text-[#52525b] font-normal max-w-[320px] sm:max-w-[460px] md:max-w-xl lg:max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10"
        >
          {renderBodySegment(BODY_WORDS_1, body1CharRefs, "p1", "tf-hero-desc-char tf-hero-desc-char-1")}
          {" "}
          {renderBodySegment(BODY_WORDS_2, body2CharRefs, "p2", "tf-hero-desc-char tf-hero-desc-char-2")}
        </p>

        {/* 3. CTA Buttons — Enter ONLY after both body segments finish typing */}
        <div className="tf-hero-actions flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8 w-full sm:w-auto">
          <div
            ref={cta1Ref}
            className="tf-hero-cta-1 tf-hero-stage-item"
            style={{ opacity: 0, transform: "translateY(10px)" }}
          >
            <ButtonLink
              href="/contact"
              variant="primary"
              size="lg"
              className="w-auto min-w-[200px] sm:min-w-0"
            >
              Let&apos;s Talk About Growth
            </ButtonLink>
          </div>
          <div
            ref={cta2Ref}
            className="tf-hero-cta-2 tf-hero-stage-item"
            style={{ opacity: 0, transform: "translateY(10px)" }}
          >
            <Link
              href="/solutions"
              className="fz-link-underline text-sm sm:text-base md:text-lg font-medium text-[#0a0a0a] hover:text-[#e11d48] transition-colors py-2 px-2 inline-flex items-center"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

HeroSection.displayName = "HeroSection";
