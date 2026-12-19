/**
 * FILE: src/components/hero-section.tsx
 *
 * Triads Future — Homepage Hero Section
 *
 * - Renders the 3-line headline as solid crisp typography at rest on all devices.
 * - Enables interactive per-letter particle disintegration on tablet/desktop hover
 *   and smoothly morphs the 3rd-line rotating word while preserving static HTML
 *   fallbacks for mobile (<768px) and reduced-motion preferences.
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { animate } from "framer-motion";
import { Container } from "./container";
import { ButtonLink } from "./button-link";
import {
  HeroParticleCanvas,
  type ParticleStaticWordSpec,
} from "./hero-particle-canvas";
import { cn } from "../utils/cn";
import { usePreloader } from "../providers/preloader-context";

// ——— Rotating Words List (Preserved) ———————————————————————————
const ROTATING_WORDS = ["Growth.", "Impact.", "Progress.", "Success."];

const PARTICLE_STATIC_WORDS: readonly ParticleStaticWordSpec[] = [
  { id: "build", text: "Build", color: "#ffffff" },
  { id: "brands", text: "Brands.", color: "#ffffff" },
  { id: "create", text: "Create", color: "#71717a" },
  { id: "possibilities", text: "Possibilities.", color: "#71717a" },
  { id: "make", text: "Make", color: "#71717a" },
];

const ROTATING_WORD_COLOR = "#1677ff";

const SUPPORTING_COPY =
  "We help businesses move forward with strategic marketing, compelling content, stronger branding and digital experiences built to turn attention into opportunity.";

export const HeroSection: React.FC = () => {
  const {
    heroReady,
    setNavLinksReady,
    setNavCtaReady,
    setSequenceComplete,
  } = usePreloader();

  const containerRef = React.useRef<HTMLElement>(null);
  const headlineRef = React.useRef<HTMLHeadingElement>(null);
  const staticTokenRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const stableSlotRef = React.useRef<HTMLSpanElement>(null);
  const typewriterRef = React.useRef<HTMLSpanElement>(null);
  const rotatingWordSpanRef = React.useRef<HTMLSpanElement>(null);
  const measureRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const variantMeasureRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const measuredWidthsRef = React.useRef<number[]>([]);
  const activeIndexRef = React.useRef(0);
  const isHoldingRef = React.useRef(true);

  const [displayedWord, setDisplayedWord] = React.useState(ROTATING_WORDS[0]);
  const [heroSettled, setHeroSettled] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [allowCursorRepel, setAllowCursorRepel] = React.useState(false);
  const [shakeContextEligible, setShakeContextEligible] = React.useState(false);
  const [needsIosPrompt, setNeedsIosPrompt] = React.useState(false);
  const [iosPermissionDecision, setIosPermissionDecision] = React.useState<
    "pending" | "granted" | "denied"
  >("pending");

  const allowShakeScatter =
    shakeContextEligible &&
    (!needsIosPrompt || iosPermissionDecision === "granted");
  const particleActive = !reducedMotion && (allowCursorRepel || allowShakeScatter);
  const showShakeEnableControl =
    shakeContextEligible && needsIosPrompt && iosPermissionDecision === "pending";
  const showSupporting = reducedMotion || !particleActive || heroSettled;

  const handleAssemblyComplete = React.useCallback(() => {
    setHeroSettled(true);
  }, []);

  // Bounded safety timer guarantees supporting copy & CTAs always reveal cleanly
  React.useEffect(() => {
    if (!heroReady || !particleActive || heroSettled) return;
    const t = window.setTimeout(() => {
      setHeroSettled(true);
    }, 2800);
    return () => window.clearTimeout(t);
  }, [heroReady, particleActive, heroSettled]);

  const handleEnableShake = React.useCallback(async () => {
    if (typeof window === "undefined") return;
    type DeviceMotionPermissionConstructor = typeof DeviceMotionEvent & {
      requestPermission?: () => Promise<"granted" | "denied">;
    };
    const dm = window.DeviceMotionEvent as
      | DeviceMotionPermissionConstructor
      | undefined;
    if (!dm || typeof dm.requestPermission !== "function") {
      setIosPermissionDecision("granted");
      return;
    }
    try {
      const result = await dm.requestPermission();
      setIosPermissionDecision(result === "granted" ? "granted" : "denied");
    } catch {
      setIosPermissionDecision("denied");
    }
  }, []);

  const handleParticleWordChange = React.useCallback((nextWord: string) => {
    const idx = ROTATING_WORDS.indexOf(nextWord);
    if (idx !== -1) activeIndexRef.current = idx;
    setDisplayedWord(nextWord);
  }, []);

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    type DeviceMotionPermissionConstructor = typeof DeviceMotionEvent & {
      requestPermission?: () => Promise<"granted" | "denied">;
    };

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const evaluateCapabilities = () => {
      const reduced = reducedMotionQuery.matches;
      const desktopOrTablet = window.innerWidth >= 768;
      const finePointer = finePointerQuery.matches;
      const mobileOrTouch = window.innerWidth < 768 || !finePointer;
      const hasDeviceMotion =
        typeof window.DeviceMotionEvent !== "undefined" &&
        window.isSecureContext;
      const dmCtor = hasDeviceMotion
        ? (window.DeviceMotionEvent as DeviceMotionPermissionConstructor)
        : undefined;
      const requiresIosPermission =
        typeof dmCtor?.requestPermission === "function";

      setReducedMotion(reduced);
      setAllowCursorRepel(desktopOrTablet && finePointer && !reduced);
      setShakeContextEligible(mobileOrTouch && !reduced && hasDeviceMotion);
      setNeedsIosPrompt(requiresIosPermission);
    };

    const rafId = window.requestAnimationFrame(evaluateCapabilities);
    reducedMotionQuery.addEventListener("change", evaluateCapabilities);
    finePointerQuery.addEventListener("change", evaluateCapabilities);
    window.addEventListener("resize", evaluateCapabilities, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      reducedMotionQuery.removeEventListener("change", evaluateCapabilities);
      finePointerQuery.removeEventListener("change", evaluateCapabilities);
      window.removeEventListener("resize", evaluateCapabilities);
    };
  }, []);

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

    document.documentElement.removeAttribute("data-tf-nav");
    setNavLinksReady(true);
    setNavCtaReady(true);
    setSequenceComplete(true);

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || particleActive) {
      if (typewriterRef.current) {
        typewriterRef.current.style.width = "auto";
        typewriterRef.current.style.opacity = "1";
      }
      return;
    }

    isHoldingRef.current = true;
    measureWidths();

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

    const continueRotatingLoop = async () => {
      if (typeof document !== "undefined" && "fonts" in document) {
        await document.fonts.ready.catch(() => undefined);
      }
      if (cancelled) return;
      isHoldingRef.current = true;
      measureWidths();

      let idx = activeIndexRef.current;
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

    void continueRotatingLoop();

    return () => {
      cancelled = true;
      timers.forEach((t) => clearTimeout(t));
      timers.clear();
      activeAnimations.forEach((anim) => {
        if (typeof anim.stop === "function") anim.stop();
      });
      activeAnimations.clear();
    };
  }, [
    heroReady,
    particleActive,
    measureWidths,
    setNavLinksReady,
    setNavCtaReady,
    setSequenceComplete,
  ]);

  // Fluid responsive typographic scale using CSS clamp() (preserved verbatim)
  const typographyClass =
    "text-[clamp(1.55rem,7.55vw,3.25rem)] md:text-[clamp(3.15rem,6.55vw,4.35rem)] lg:text-[clamp(4.75rem,7.25vw,6.5rem)] xl:text-[clamp(6.05rem,7.3vw,6.5rem)] font-bold tracking-tighter leading-[1.06] md:leading-[0.98]";

  return (
    <section
      ref={containerRef}
      data-tf-hero-section="true"
      className="relative min-h-[calc(100svh-72px)] sm:min-h-[calc(100vh-72px)] flex flex-col justify-center py-12 sm:py-16 md:py-24 bg-[#000000] overflow-hidden select-none"
      aria-label="Introduction — Triads Future"
    >
      {/* Subtle atmospheric electric-blue ambient lighting */}
      <div
        data-tf-hero-glow="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] sm:w-[880px] md:w-[1120px] h-[460px] sm:h-[640px] bg-[radial-gradient(ellipse_at_center,rgba(6,75,255,0.2)_0%,rgba(0,183,255,0.07)_48%,transparent_75%)] rounded-full blur-[110px] pointer-events-none tf-ambient-breathe"
        aria-hidden="true"
      />

      {/* Base 1px Hero hairline divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[1px] bg-white/[0.08] z-[1]"
      />

      {/* Polarity Wash — smoothly transitions Pure Black Hero floor into next pure-black section */}
      <div
        aria-hidden="true"
        data-tf-hero-veil="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-transparent via-[#000000]/85 via-45% to-[#000000] to-78% will-change-[opacity]"
      />

      {/* Transient mid-scroll Electric Blue horizon trace */}
      <div
        aria-hidden="true"
        data-tf-hero-horizon="true"
        style={{ opacity: 0, transform: "scaleX(0)", visibility: "hidden" }}
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[1px] z-[3] origin-center bg-gradient-to-r from-transparent via-[#1677FF]/80 to-transparent will-change-[transform,opacity]"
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

      {/* Exact H1-tracked measurement spans for per-character Range sampling of rotating words */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute top-0 left-0 -z-50 invisible pointer-events-none opacity-0 whitespace-nowrap",
          typographyClass
        )}
      >
        {ROTATING_WORDS.map((word, index) => (
          <span
            key={`variant-${word}`}
            ref={(el) => {
              variantMeasureRefs.current[index] = el;
            }}
            className="inline-block"
          >
            {word}
          </span>
        ))}
      </div>

      <Container
        size="wide"
        className="tf-hero-handoff-stage will-change-transform text-center flex flex-col items-center justify-center my-auto relative z-10 px-4 sm:px-6 md:px-8"
      >
        {/* 1. Three-Line Hero Headline (solid HTML at rest; per-letter particle disintegration on hover) */}
        <h1
          ref={headlineRef}
          className={cn(
            typographyClass,
            "relative text-white mb-5 sm:mb-6 md:mb-8 w-full max-w-full md:max-w-7xl mx-auto flex flex-col items-center"
          )}
          aria-label="Build Brands. Create Possibilities. Make Growth."
        >
          <HeroParticleCanvas
            active={particleActive}
            heroReady={heroReady}
            allowCursorRepel={allowCursorRepel}
            allowShakeScatter={allowShakeScatter}
            sectionRef={containerRef}
            headlineRef={headlineRef}
            staticTokenRefs={staticTokenRefs}
            staticWords={PARTICLE_STATIC_WORDS}
            rotatingSlotRef={stableSlotRef}
            rotatingWordSpanRef={rotatingWordSpanRef}
            rotatingVariantMeasureRefs={variantMeasureRefs}
            rotatingWords={ROTATING_WORDS}
            rotatingWordColor={ROTATING_WORD_COLOR}
            onRotatingWordChange={handleParticleWordChange}
            onBeforeSample={measureWidths}
            onAssemblyComplete={handleAssemblyComplete}
          />

          {/* Headline 1: Pure White (#FFFFFF) */}
          <span className="tf-hero-line-1 inline-flex flex-nowrap items-baseline justify-center gap-[0.22em] whitespace-nowrap text-white">
            <span
              ref={(el) => {
                staticTokenRefs.current[0] = el;
              }}
            >
              Build
            </span>
            <span
              ref={(el) => {
                staticTokenRefs.current[1] = el;
              }}
            >
              Brands.
            </span>
          </span>

          {/* Headline 2: Muted Graphite (#71717A) */}
          <span className="tf-hero-line-2 inline-flex flex-nowrap items-baseline justify-center gap-[0.22em] whitespace-nowrap text-[#71717a]">
            <span
              ref={(el) => {
                staticTokenRefs.current[2] = el;
              }}
            >
              Create
            </span>
            <span
              ref={(el) => {
                staticTokenRefs.current[3] = el;
              }}
            >
              Possibilities.
            </span>
          </span>

          {/* Headline 3: Static "Make" (#71717A) + Locked-width electric blue rotating word */}
          <span className="tf-hero-line-3 flex flex-nowrap items-baseline justify-center whitespace-nowrap max-w-full">
            <span
              ref={(el) => {
                staticTokenRefs.current[4] = el;
              }}
              className="text-[#71717a] mr-[0.22em] shrink-0"
            >
              Make
            </span>

            <span
              ref={stableSlotRef}
              className="tf-hero-word-slot tf-hero-stage-item inline-flex justify-start items-baseline text-left overflow-visible shrink-0"
            >
              <span
                ref={typewriterRef}
                className="tf-hero-word-clip inline-block overflow-hidden whitespace-nowrap align-baseline text-[#1677FF] drop-shadow-[0_0_24px_rgba(6,75,255,0.45)]"
              >
                <span ref={rotatingWordSpanRef} className="inline-block pr-0.5">
                  {displayedWord}
                </span>
              </span>
            </span>
          </span>
        </h1>

        {/* 2. Supporting Body Copy (reveals smoothly once particle assembly settles) */}
        <p
          className={cn(
            "tf-hero-desc tf-hero-stage-item text-sm sm:text-base md:text-lg text-[#d4d4d8] font-normal max-w-[320px] sm:max-w-[460px] md:max-w-xl lg:max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
            showSupporting
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4 pointer-events-none"
          )}
        >
          {SUPPORTING_COPY}
        </p>

        {/* 3. CTA Buttons (liquid-glass & underline preserved; reveal after body copy settles) */}
        <div
          className={cn(
            "tf-hero-actions flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8 w-full sm:w-auto transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
            showSupporting
              ? "opacity-100 translate-y-0 delay-150"
              : "opacity-0 translate-y-4 pointer-events-none"
          )}
        >
          <div className="tf-hero-cta-1 tf-hero-stage-item">
            <ButtonLink
              href="/contact"
              variant="primary"
              size="lg"
              className="w-auto min-w-[200px] sm:min-w-0"
            >
              Let&apos;s Talk About Growth
            </ButtonLink>
          </div>
          <div className="tf-hero-cta-2 tf-hero-stage-item">
            <Link
              href="/solutions"
              className="fz-link-underline text-sm sm:text-base md:text-lg font-medium text-white hover:text-[#00B7FF] transition-colors py-2 px-2 inline-flex items-center"
            >
              Explore Our Services
            </Link>
          </div>
        </div>

        {showShakeEnableControl && (
          <button
            type="button"
            onClick={handleEnableShake}
            className={cn(
              "tf-hero-stage-item mt-5 text-[11px] font-medium tracking-wide text-[#a1a1aa] hover:text-[#00B7FF] underline underline-offset-4 transition-all duration-500 cursor-pointer",
              showSupporting ? "opacity-100 delay-300" : "opacity-0 pointer-events-none"
            )}
          >
            Enable shake interaction
          </button>
        )}
      </Container>
    </section>
  );
};

HeroSection.displayName = "HeroSection";
