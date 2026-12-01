/**
 * FILE: src/components/hero-section.tsx
 *
 * Triads Future — Homepage Hero Section with Portfolio Typewriter Animation
 *
 * Animation Mechanics (adapted from portfolio's typewriter-loop.jsx):
 * - Horizontal width-clipping reveal and erase animation:
 *   1. Initial delay: 100ms.
 *   2. Reveal: Expand container width from 0 to full word width over 800ms with easeInOut, fading in from opacity 0 to 1 (reveals text left-to-right).
 *   3. Visible hold: Hold full word visible for 3000ms.
 *   4. Erase: Collapse container width from full word width to 0 over 800ms with easeInOut, fading out from opacity 1 to 0 (erases text right-to-left).
 *   5. Hidden pause: Hold at width 0 and opacity 0 for 800ms, seamlessly switching to the next word while hidden.
 *   6. Repeat continuously: Growth. -> Impact. -> Progress. -> Success.
 *
 * Layout & Alignment:
 * - Stable outer container reserves width for the longest word ("Progress.") to ensure Line 3's total width is constant.
 * - Three lines are horizontally centred at all times; "Drive Meaningful" NEVER shifts.
 * - Guaranteed 3-line composition on desktop (never wraps into 4 lines).
 * - Exact colour scheme:
 *   - Line 1: Black (#0a0a0a)
 *   - Line 2: Light grey (#d4d4d8)
 *   - Line 3 static text: Light grey (#d4d4d8)
 *   - Changing final word: Crimson (#e11d48)
 * - Zero blinking cursor, zero background glow, zero gradient text.
 * - Full prefers-reduced-motion support.
 */
"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import { animate } from "framer-motion";
import { Container } from "./container";
import { ButtonLink } from "./button-link";
import { cn } from "../utils/cn";

// ——— Rotating Words List ——————————————————————————————————————
// Cycling order: Growth. -> Impact. -> Progress. -> Success.
const ROTATING_WORDS = ["Growth.", "Impact.", "Progress.", "Success."];

export const HeroSection: React.FC = () => {
  const containerRef = React.useRef<HTMLElement>(null);
  const stableSlotRef = React.useRef<HTMLSpanElement>(null);
  const typewriterRef = React.useRef<HTMLSpanElement>(null);
  const measureRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const measuredWidthsRef = React.useRef<number[]>([]);
  const activeIndexRef = React.useRef(0);
  const isHoldingRef = React.useRef(false);

  // Active word displayed (switched while width is 0 and opacity is 0)
  const [displayedWord, setDisplayedWord] = React.useState(ROTATING_WORDS[0]);

  // Batch-measure word widths and lock the stable outer slot width
  const measureWidths = React.useCallback(() => {
    const widths: number[] = [];
    let maxWidth = 0;

    for (let i = 0; i < ROTATING_WORDS.length; i++) {
      const el = measureRefs.current[i];
      const w = el ? Math.ceil(el.getBoundingClientRect().width) : 0;
      widths[i] = w;
      if (w > maxWidth) maxWidth = w;
    }

    if (widths.some((w) => w > 0)) {
      measuredWidthsRef.current = widths;
    }

    // Lock outer reserved container to the widest word ("Progress.")
    // This keeps Line 3 width 100% constant and prevents "Drive Meaningful" from shifting
    if (maxWidth > 0 && stableSlotRef.current) {
      stableSlotRef.current.style.width = `${maxWidth}px`;
    }

    // If currently holding visible text during a window resize, update clipping width
    if (
      isHoldingRef.current &&
      typewriterRef.current &&
      measuredWidthsRef.current[activeIndexRef.current]
    ) {
      typewriterRef.current.style.width = `${measuredWidthsRef.current[activeIndexRef.current]}px`;
    }
  }, []);

  // Handle font loading and window resize
  React.useEffect(() => {
    measureWidths();

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(measureWidths);
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(measureWidths, 80);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
    };
  }, [measureWidths]);

  // Initial GSAP entrance timeline for hero lines, description, and actions
  React.useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.fromTo(
        ".tf-hero-line-1",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 0.05 }
      )
        .fromTo(
          ".tf-hero-line-2",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.45"
        )
        .fromTo(
          ".tf-hero-line-3",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.45"
        )
        .fromTo(
          ".tf-hero-desc",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          "-=0.4"
        )
        .fromTo(
          ".tf-hero-actions",
          { y: 14, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.5 },
          "-=0.35"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Portfolio Typewriter Animation Loop
  // Reveal (800ms) -> Hold (3000ms) -> Erase (800ms) -> Pause (800ms) -> Next Word
  React.useEffect(() => {
    // Respect prefers-reduced-motion: leave first word statically visible without animation
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      if (typewriterRef.current) {
        typewriterRef.current.style.width = "auto";
        typewriterRef.current.style.opacity = "1";
      }
      return;
    }

    let isMounted = true;
    let activeAnimation: { stop: () => void } | null = null;

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const timer = setTimeout(resolve, ms);
        if (!isMounted) clearTimeout(timer);
      });

    const runTypewriterLoop = async () => {
      // Initial start delay: 100ms
      await sleep(100);

      let idx = 0;

      while (isMounted) {
        if (!typewriterRef.current) break;

        // Ensure word width is measured
        let targetWidth = measuredWidthsRef.current[idx];
        if (!targetWidth || targetWidth === 0) {
          const el = measureRefs.current[idx];
          if (el) {
            targetWidth = Math.ceil(el.getBoundingClientRect().width);
            measuredWidthsRef.current[idx] = targetWidth;
          }
        }

        const finalWidth =
          targetWidth && targetWidth > 0
            ? targetWidth
            : (stableSlotRef.current?.getBoundingClientRect().width || 420);

        // 1. REVEAL: Expand container width from 0 to target width, fade opacity 0 -> 1 (800ms)
        isHoldingRef.current = false;
        try {
          const revealAnim = animate(
            typewriterRef.current,
            { width: `${finalWidth}px`, opacity: 1 },
            { duration: 0.8, ease: "easeInOut" }
          );
          activeAnimation = revealAnim;
          await revealAnim;
        } catch {
          // Animation stopped on unmount
          break;
        }
        if (!isMounted) break;

        // 2. VISIBLE HOLD: Keep word visible for 3000ms
        isHoldingRef.current = true;
        await sleep(3000);
        if (!isMounted) break;

        // 3. ERASE: Collapse container width from target width to 0, fade opacity 1 -> 0 (800ms)
        isHoldingRef.current = false;
        try {
          const eraseAnim = animate(
            typewriterRef.current,
            { width: "0px", opacity: 0 },
            { duration: 0.8, ease: "easeInOut" }
          );
          activeAnimation = eraseAnim;
          await eraseAnim;
        } catch {
          break;
        }
        if (!isMounted) break;

        // 4. HIDDEN PAUSE: Wait 800ms while width: 0 and opacity: 0
        await sleep(800);
        if (!isMounted) break;

        // 5. CHANGE WORD: Switch to next word while completely hidden
        idx = (idx + 1) % ROTATING_WORDS.length;
        activeIndexRef.current = idx;
        setDisplayedWord(ROTATING_WORDS[idx]);
      }
    };

    runTypewriterLoop();

    return () => {
      isMounted = false;
      if (activeAnimation && typeof activeAnimation.stop === "function") {
        activeAnimation.stop();
      }
    };
  }, []);

  // Exact typographic scale matching the Services page hero (/solutions):
  // - Font size: text-[2.25rem] min-[380px]:text-[2.75rem] min-[440px]:text-[3.25rem] sm:text-6xl md:text-7xl lg:text-[5.75rem] xl:text-[6.5rem]
  // - Font weight: font-bold
  // - Tracking: tracking-tighter
  // - Line height: leading-[0.98]
  const typographyClass =
    "text-[2.25rem] min-[380px]:text-[2.75rem] min-[440px]:text-[3.25rem] sm:text-6xl md:text-7xl lg:text-[5.75rem] xl:text-[6.5rem] font-bold tracking-tighter leading-[0.98]";

  return (
    <section
      ref={containerRef}
      className="relative min-h-[calc(100svh-72px)] sm:min-h-[calc(100vh-72px)] max-h-[960px] flex flex-col justify-center py-12 sm:py-16 md:py-24 bg-white border-b border-[#e4e4e7] overflow-hidden select-none"
      aria-label="Introduction — Triads Future"
    >
      {/* Subtle brand ambient architectural backdrop */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] md:w-[1000px] h-[500px] sm:h-[700px] bg-gradient-to-tr from-[#fafafa] via-white to-transparent rounded-full blur-[120px] -z-10 opacity-70 pointer-events-none"
        aria-hidden="true"
      />

      {/* Hidden measurement container rendered with identical typography to compute word widths */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute top-0 left-0 -z-50 invisible pointer-events-none opacity-0 whitespace-nowrap",
          typographyClass
        )}
      >
        {ROTATING_WORDS.map((word, index) => (
          <span
            key={word}
            ref={(el) => {
              measureRefs.current[index] = el;
            }}
            className="inline-block px-1"
          >
            {word}
          </span>
        ))}
      </div>

      <Container size="wide" className="text-center flex flex-col items-center justify-center my-auto relative z-10 px-4 sm:px-6 md:px-8">
        {/* 1. Three-Line Hero Headline */}
        <h1
          className={cn(
            typographyClass,
            "text-[#0a0a0a] mb-5 sm:mb-6 md:mb-8 w-full max-w-7xl mx-auto flex flex-col items-center"
          )}
          aria-label="Build Brands. Create Possibilities. Drive Meaningful Growth."
        >
          {/* Line 1: Black (#0a0a0a) */}
          <span className="tf-hero-line-1 block whitespace-nowrap text-[#0a0a0a]">
            Build Brands.
          </span>

          {/* Line 2: Light grey (#d4d4d8) */}
          <span className="tf-hero-line-2 block whitespace-nowrap text-[#d4d4d8]">
            Create Possibilities.
          </span>

          {/* Line 3: Static text (#d4d4d8) + Locked-width typewriter slot (always exactly 1 line on desktop) */}
          <span className="tf-hero-line-3 flex flex-nowrap items-baseline justify-center whitespace-nowrap">
            <span className="text-[#d4d4d8] mr-[0.24em] shrink-0">
              Drive Meaningful
            </span>

            {/* Stable reserved outer slot:
                - Sized to the widest word ("Progress.") so Line 3's total width is 100% constant.
                - "Drive Meaningful" NEVER shifts horizontally.
                - Left-aligned so typewriter text expands rightward smoothly next to "Drive Meaningful". */}
            <span
              ref={stableSlotRef}
              className="inline-flex justify-start items-baseline text-left overflow-visible shrink-0"
            >
              {/* Typewriter clipping container:
                  - Animates width 0 -> wordWidth -> 0 and opacity 0 -> 1 -> 0
                  - overflow-hidden clips text smoothly left-to-right (reveal) and right-to-left (erase) */}
              <span
                ref={typewriterRef}
                className="inline-block overflow-hidden whitespace-nowrap align-baseline text-[#e11d48]"
                style={{ width: 0, opacity: 0 }}
              >
                <span className="inline-block px-1">
                  {displayedWord}
                </span>
              </span>
            </span>
          </span>
        </h1>

        {/* 2. Supporting Description */}
        <p className="tf-hero-desc text-sm sm:text-base md:text-lg text-[#52525b] font-normal max-w-[320px] sm:max-w-[460px] md:max-w-xl lg:max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10">
          We help businesses move forward with strategic marketing, compelling content, stronger branding and digital experiences built to turn attention into opportunity.
        </p>

        {/* 3. CTA Buttons */}
        <div className="tf-hero-actions flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8 w-full sm:w-auto">
          <ButtonLink
            href="/contact"
            variant="primary"
            size="lg"
            className="w-auto min-w-[200px] sm:min-w-0"
          >
            Let&apos;s Talk About Growth
          </ButtonLink>
          <Link
            href="/solutions"
            className="fz-link-underline text-sm sm:text-base md:text-lg font-medium text-[#0a0a0a] hover:text-[#e11d48] transition-colors py-2 px-2 inline-flex items-center"
          >
            Explore Our Services
          </Link>
        </div>
      </Container>
    </section>
  );
};

HeroSection.displayName = "HeroSection";
