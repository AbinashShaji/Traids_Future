"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { animate, motion, useMotionValue, useMotionValueEvent } from "framer-motion";
import { BRAND_MARK_PATH, BRAND_WORDMARK_GLYPHS } from "./brand-assets";
import { usePreloader } from "../providers/preloader-context";
import { useLenis } from "../providers/lenis-provider";
import {
  runHeadlineWaveTypewriter,
  runReverseHeadlineWaveTypewriter,
} from "../utils/typewriter";
import { cn } from "../utils/cn";

export const PRELOADER_CURTAIN_DURATION = 1.1;
export const PRELOADER_CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

type PreloaderPhase =
  | "stage1-logo"
  | "stage4-wordmark-in"
  | "stage4-wordmark-reverse"
  | "stage5-center-triangle"
  | "stage6-expand"
  | "reduced";

const emptySubscribe = () => () => { };

function getPrefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Awaits webfont (Outfit) and document readiness before Stage 6 expansion,
 * bounded strictly so external stalls never block preloader exit.
 */
function waitForCriticalAssets(maxWaitMs: number): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();

  const fontReady =
    typeof document !== "undefined" && "fonts" in document
      ? document.fonts.ready.catch(() => undefined)
      : Promise.resolve();

  const pageReady =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((resolve) => {
        window.addEventListener("load", () => resolve(), { once: true });
      });

  return Promise.race([
    Promise.all([fontReady, pageReady]).then(() => undefined),
    new Promise<void>((resolve) => setTimeout(resolve, maxWaitMs)),
  ]);
}

export const CinematicPreloader: React.FC = () => {
  const pathname = usePathname();
  const { setHeroReady, setNavLinksReady, setNavCtaReady, setSequenceComplete } = usePreloader();
  const { acquireScrollLock } = useLenis();
  const releaseScrollLockRef = React.useRef<(() => void) | null>(null);

  const isClient = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Captured once per full document load in persistent RootProviders:
  // - Plays on initial visit & every full browser refresh (F5 / Ctrl+R / Ctrl+Shift+R) on "/".
  // - Never replays during internal Next.js client navigation or SPA back/forward.
  const [eligibleOnDocumentLoad] = React.useState(() => {
    if (typeof window === "undefined") return false;
    return window.location.pathname === "/";
  });

  const [dismissed, setDismissed] = React.useState(false);
  const [phase, setPhase] = React.useState<PreloaderPhase>(() =>
    getPrefersReducedMotion() ? "reduced" : "stage1-logo"
  );
  const [viewport, setViewport] = React.useState({ vw: 1440, vh: 900 });

  const startedAtRef = React.useRef<number | null>(null);
  const hasCompletedRef = React.useRef(false);
  const hasReleasedHeroRef = React.useRef(false);
  const assetsReadyPromiseRef = React.useRef<Promise<void> | null>(null);
  const wordmarkCharRefs = React.useRef<(HTMLSpanElement | null)[]>([]);

  // Stage 6 single retained triangle expansion refs & Framer MotionValue
  const expandProgress = useMotionValue(0);
  const backdropRef = React.useRef<HTMLDivElement>(null);
  const expandTriangleRef = React.useRef<HTMLDivElement>(null);
  const expandTrianglePathRef = React.useRef<SVGPathElement>(null);

  const triBaseWidth = viewport.vw >= 768 ? 68 : viewport.vw >= 640 ? 60 : 48;
  // Scale factor guaranteeing the expanding original triangle spans cleanly beyond every viewport corner
  const targetExpandScale = React.useMemo(
    () => Math.max(84, Math.ceil((2 * viewport.vw + 1.3 * viewport.vh) / triBaseWidth)),
    [viewport.vw, viewport.vh, triBaseWidth]
  );

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const syncViewport = () => {
      setViewport({
        vw: Math.max(320, window.innerWidth),
        vh: Math.max(480, window.innerHeight),
      });
    };
    syncViewport();
    window.addEventListener("resize", syncViewport, { passive: true });
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  const completePreloader = React.useCallback(
    (immediateAll = false) => {
      if (hasCompletedRef.current) return;
      hasCompletedRef.current = true;

      document.documentElement.removeAttribute("data-tf-preloader");
      document.body.style.overflow = "";
      releaseScrollLockRef.current?.();
      releaseScrollLockRef.current = null;
      setDismissed(true);
      setHeroReady(true);
      if (immediateAll) {
        document.documentElement.removeAttribute("data-tf-nav");
        setNavLinksReady(true);
        setNavCtaReady(true);
        setSequenceComplete(true);
      }
    },
    [setHeroReady, setNavLinksReady, setNavCtaReady, setSequenceComplete]
  );

  // Sync Stage 6 optical triangle zoom & smooth hero reveal off single `expandProgress` timeline
  useMotionValueEvent(expandProgress, "change", (p) => {
    if (phase !== "stage6-expand" || p <= 0) return;

    const s = Math.pow(targetExpandScale, p);

    if (expandTriangleRef.current) {
      expandTriangleRef.current.style.transform = `scale(${s})`;
    }

    // Keep original white triangle crisp as it expands across screen, then soften cleanly into hero white
    if (expandTrianglePathRef.current) {
      const triOpacity = p < 0.36 ? 1 : Math.max(0, 1 - (p - 0.36) / 0.48);
      expandTrianglePathRef.current.style.opacity = String(triOpacity);
    }

    // Dissolve #0A0A0A canvas cleanly synchronized with expanding triangle scale
    if (backdropRef.current) {
      const bgOpacity = p < 0.16 ? 1 : Math.max(0, 1 - (p - 0.16) / 0.64);
      backdropRef.current.style.opacity = String(bgOpacity);
    }

    // Release Hero + Navigation right as Stage 6 expansion begins opening the canvas
    // so Hero letters emerge continuously during expansion with zero blank white delay
    if (p >= 0.16 && !hasReleasedHeroRef.current) {
      hasReleasedHeroRef.current = true;
      document.documentElement.setAttribute("data-tf-preloader", "expanding");
      setHeroReady(true);
    }
  });

  // Coordinated master slow-motion timeline
  React.useEffect(() => {
    if (!isClient || hasCompletedRef.current) return;

    const shouldPlay = pathname === "/" && eligibleOnDocumentLoad;

    if (!shouldPlay) {
      hasCompletedRef.current = true;
      document.documentElement.removeAttribute("data-tf-preloader");
      document.documentElement.removeAttribute("data-tf-nav");
      document.body.style.overflow = "";
      const doneRaf = window.requestAnimationFrame(() => {
        setHeroReady(true);
        setNavLinksReady(true);
        setNavCtaReady(true);
        setSequenceComplete(true);
      });
      return () => window.cancelAnimationFrame(doneRaf);
    }

    let cancelled = false;
    const reducedMotion = getPrefersReducedMotion();

    if (reducedMotion) {
      completePreloader(true);
      return;
    }

    document.body.style.overflow = "hidden";
    if (!releaseScrollLockRef.current) {
      releaseScrollLockRef.current = acquireScrollLock();
    }
    const handoffRaf = window.requestAnimationFrame(() => {
      if (!cancelled) {
        document.documentElement.setAttribute("data-tf-preloader", "running");
      }
    });

    if (startedAtRef.current === null) {
      startedAtRef.current = performance.now();
    }
    if (!assetsReadyPromiseRef.current) {
      assetsReadyPromiseRef.current = waitForCriticalAssets(15000);
    }
    const elapsed = performance.now() - startedAtRef.current;

    const timers: ReturnType<typeof setTimeout>[] = [];
    const scheduleAt = (targetMs: number, fn: () => void) => {
      const delay = Math.max(0, targetMs - elapsed);
      timers.push(
        setTimeout(() => {
          if (!cancelled && !hasCompletedRef.current) fn();
        }, delay)
      );
    };

    // STAGE 1 (0ms -> 1450ms): Centered white triangle reveal & hold on #0A0A0A black (unchanged)
    // WORDMARK IN (1450ms -> 5350ms): Triangle glides left + Triads Future wordmark reveals letter-by-letter (2.12s) + hold
    scheduleAt(1450, () => setPhase("stage4-wordmark-in"));

    // WORDMARK REVERSE (5350ms -> 7850ms): Triangle stationary on left; wordmark hides in exact reverse letter-by-letter order
    scheduleAt(5350, () => setPhase("stage4-wordmark-reverse"));

    // CENTER TRIANGLE (7850ms -> 9850ms): Only retained triangle moves smoothly back to exact viewport center
    scheduleAt(7850, () => setPhase("stage5-center-triangle"));

    // EXPAND (9850ms -> ~12950ms): Same centered triangle expands beyond viewport bounds revealing homepage hero
    scheduleAt(9850, () => {
      Promise.race([
        assetsReadyPromiseRef.current || Promise.resolve(),
        new Promise<void>((resolve) => setTimeout(resolve, 400)),
      ]).then(() => {
        if (!cancelled && !hasCompletedRef.current) {
          setPhase("stage6-expand");
        }
      });
    });

    // Failsafe guarantees homepage becomes interactive cleanly
    scheduleAt(15500, () => completePreloader(false));

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(handoffRaf);
      timers.forEach(clearTimeout);
      if (hasCompletedRef.current || pathname !== "/") {
        document.documentElement.removeAttribute("data-tf-preloader");
        document.body.style.overflow = "";
        releaseScrollLockRef.current?.();
        releaseScrollLockRef.current = null;
      }
    };
  }, [
    isClient,
    pathname,
    eligibleOnDocumentLoad,
    setHeroReady,
    setNavLinksReady,
    setNavCtaReady,
    setSequenceComplete,
    completePreloader,
    acquireScrollLock,
  ]);

  // Run forward and exact reverse letter-by-letter typewriter effects for the brand wordmark
  React.useEffect(() => {
    let cancelled = false;
    const activeAnims = new Set<{ stop: () => void }>();
    let timer: ReturnType<typeof setTimeout> | null = null;

    if (phase === "stage4-wordmark-in") {
      timer = setTimeout(() => {
        if (cancelled) return;
        void runHeadlineWaveTypewriter(wordmarkCharRefs.current, {
          stepSec: 0.16,
          charDurationSec: 0.36,
          bottomClearancePx: 8,
          ease: "easeInOut",
          isCancelled: () => cancelled,
          registerAnim: (anim) => activeAnims.add(anim),
          unregisterAnim: (anim) => activeAnims.delete(anim),
        });
      }, 420);
    } else if (phase === "stage4-wordmark-reverse") {
      timer = setTimeout(() => {
        if (cancelled) return;
        void runReverseHeadlineWaveTypewriter(wordmarkCharRefs.current, {
          stepSec: 0.16,
          charDurationSec: 0.36,
          bottomClearancePx: 8,
          ease: "easeInOut",
          isCancelled: () => cancelled,
          registerAnim: (anim) => activeAnims.add(anim),
          unregisterAnim: (anim) => activeAnims.delete(anim),
        });
      }, 60);
    }

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      activeAnims.forEach((anim) => {
        if (typeof anim.stop === "function") anim.stop();
      });
      activeAnims.clear();
    };
  }, [phase]);

  // Drive Stage 6 single retained triangle exponential expansion
  React.useEffect(() => {
    if (phase !== "stage6-expand") return;

    let cancelled = false;
    expandProgress.set(0);

    const anim = animate(expandProgress, 1, {
      duration: 3.1,
      ease: [0.58, 0, 0.22, 1],
    });

    anim.then(() => {
      if (!cancelled) {
        completePreloader(false);
      }
    });

    return () => {
      cancelled = true;
      anim.stop();
    };
  }, [phase, expandProgress, completePreloader]);

  const showOverlay = isClient && pathname === "/" && eligibleOnDocumentLoad && !dismissed;

  if (!showOverlay) {
    return null;
  }

  // Keep lockup expanded while the wordmark reveals and hides in reverse
  const isLockupExpanded =
    phase === "stage4-wordmark-in" ||
    phase === "stage4-wordmark-reverse";

  const showSeparator = isLockupExpanded;
  const isStage4 = isLockupExpanded;
  const isExpanding = phase === "stage6-expand";
  const isBlueTrianglePhase =
    phase === "stage5-center-triangle" || phase === "stage6-expand";

  return (
    <div
      aria-hidden="true"
      data-tf-preloader-overlay="true"
      data-tf-preloader-phase={phase}
      className={cn(
        "fixed inset-0 z-[9999] overflow-hidden select-none",
        isExpanding ? "pointer-events-none" : "pointer-events-auto"
      )}
    >
      {/* Pure Black (#000000) Backdrop dissolving seamlessly alongside Stage 6 triangle zoom */}
      <div
        ref={backdropRef}
        data-tf-preloader-backdrop="true"
        className="fixed inset-0 bg-[#000000] pointer-events-none"
      />

      {/* Centered Electric-Blue Expansion Effect (Stage 5 centered triangle -> dissolves into Stage 6) */}
      {isBlueTrianglePhase && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[5] flex items-center justify-center pointer-events-none"
        >
          <motion.div
            data-tf-preloader-blue-bloom="true"
            initial={{ scale: 0.14, opacity: 0 }}
            animate={
              isExpanding
                ? { scale: 3.8, opacity: 0 }
                : { scale: [0.14, 1.35, 2.75], opacity: [0, 0.9, 0.28] }
            }
            transition={
              isExpanding
                ? { duration: 1.05, ease: [0.22, 1, 0.36, 1] }
                : {
                    duration: 1.55,
                    delay: 0.45,
                    times: [0, 0.45, 1],
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] md:w-[540px] md:h-[540px] rounded-full will-change-transform"
            style={{
              background:
                "radial-gradient(circle, rgba(6,75,255,0.58) 0%, rgba(22,119,255,0.3) 34%, rgba(0,183,255,0.12) 58%, transparent 76%)",
            }}
          />
          <motion.div
            data-tf-preloader-blue-ring="true"
            initial={{ scale: 0.42, opacity: 0 }}
            animate={
              isExpanding
                ? { scale: 4.2, opacity: 0 }
                : { scale: [0.42, 3.2], opacity: [0, 0.85, 0] }
            }
            transition={
              isExpanding
                ? { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
                : {
                    duration: 1.45,
                    delay: 0.5,
                    times: [0, 0.24, 1],
                    ease: [0.16, 1, 0.3, 1],
                  }
            }
            className="absolute w-[110px] h-[110px] sm:w-[132px] sm:h-[132px] md:w-[152px] md:h-[152px] rounded-full border border-[#1677FF]/80 shadow-[0_0_32px_rgba(6,75,255,0.55)] will-change-transform"
          />
        </div>
      )}

      {/* Single Persistent Composition: Retained Original White Triangle + Right Text Track */}
      <div className="relative z-10 flex items-center justify-center w-full h-full px-6 pointer-events-none">
        <div
          data-tf-preloader-lockup="true"
          className={cn(
            "relative flex items-center transition-[width] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            isLockupExpanded
              ? "duration-[1450ms] w-[260px] sm:w-[325px] md:w-[368px]"
              : "duration-[1500ms] w-[48px] sm:w-[60px] md:w-[68px]"
          )}
        >
          {/* ONE Single Original White Triangle SVG — Stationary during Stages 2–4, Centered in Stage 5, Expands in Stage 6 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
          >
            <div
              ref={expandTriangleRef}
              data-tf-preloader-retained-triangle="true"
              className="w-[48px] sm:w-[60px] md:w-[68px] aspect-[281/242] will-change-transform origin-center flex items-center justify-center text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 281 242"
                preserveAspectRatio="xMidYMid meet"
                aria-hidden="true"
                focusable="false"
                className="w-full h-full overflow-visible"
              >
                <motion.path
                  ref={expandTrianglePathRef}
                  initial={{ fill: "#ffffff" }}
                  animate={{ fill: isBlueTrianglePhase ? "#1677ff" : "#ffffff" }}
                  transition={{
                    duration: 0.9,
                    delay: phase === "stage5-center-triangle" ? 0.45 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    filter: isBlueTrianglePhase
                      ? "drop-shadow(0 0 18px rgba(6, 75, 255, 0.65))"
                      : "none",
                  }}
                  d={BRAND_MARK_PATH}
                />
              </svg>
            </div>
          </motion.div>

          {/* Right Changing Text Track (Collapsed cleanly during Stage 5–6 so only triangle remains centered & expands) */}
          {!isExpanding && (
            <div
              className={cn(
                "relative flex items-center h-[48px] sm:h-[60px] md:h-[68px] shrink-0 transition-[width,margin,opacity] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                isLockupExpanded
                  ? "duration-[1450ms] ml-3 sm:ml-4 w-[200px] sm:w-[249px] md:w-[284px] opacity-100"
                  : "duration-[1500ms] ml-0 w-0 opacity-0 overflow-hidden"
              )}
            >
              {/* Stationary Hairline Separator `|` */}
              <motion.span
                data-tf-preloader-separator="true"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: showSeparator ? 1 : 0 }}
                transition={{ duration: showSeparator ? 0.55 : 0.45, ease: "easeOut" }}
                className="relative z-20 w-[1.5px] h-[68%] bg-white shrink-0 mr-3 sm:mr-4"
              />

              <div className="relative flex-1 h-full flex items-center">
                {/* Complete Original Triads Future Wordmark Forward & Exact Reverse Letter-by-Letter */}
                <div
                  data-tf-preloader-wordmark="true"
                  style={{
                    opacity: isStage4 ? 1 : 0,
                    aspectRatio: "1917 / 530",
                  }}
                  className="relative h-full w-auto shrink-0 text-white pointer-events-none select-none"
                >
                  {BRAND_WORDMARK_GLYPHS.map((glyph, idx) => (
                    <span
                      key={`wm-glyph-${idx}`}
                      ref={(el) => {
                        wordmarkCharRefs.current[idx] = el;
                      }}
                      data-tf-wm-char-idx={idx}
                      className="tf-preloader-wm-char absolute top-0 bottom-0 inline-block"
                      style={{
                        left: `${((glyph.x0 - 845) / 1917) * 100}%`,
                        width: `${(glyph.width / 1917) * 100}%`,
                        opacity: 0,
                        clipPath: "inset(0 100% -8px 0)",
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox={`${glyph.x0} 497 ${glyph.width} 530`}
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        focusable="false"
                        className="w-full h-full fill-current block"
                      >
                        <path fill="currentColor" d={glyph.d} />
                      </svg>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
