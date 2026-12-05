"use client";

import * as React from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

const clamp01 = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : v);

const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / Math.max(0.0001, edge1 - edge0));
  return t * t * (3 - 2 * t);
};

interface SectionBoundarySpec {
  id: string;
  sectionSelector: string;
  stageSelector: string;
  veilSelector: string;
  horizonSelector?: string;
  /** Fraction of viewport height where bottom edge enters transition zone */
  startBottomVh: number;
  /** Fraction of viewport height where transition completes */
  endBottomVh: number;
  /** Upward editorial parallax distance in px */
  maxDriftPx: number;
  /** Progress at which veil reaches 100% opacity */
  veilEndP: number;
  /** Progress at which exiting stage completes fade-out */
  stageFadeEndP: number;
}

const CURATED_HOMEPAGE_BOUNDARIES: readonly SectionBoundarySpec[] = [
  {
    // 1. Hero (#FFFFFF) -> About (#0A0A0A)
    id: "hero-about",
    sectionSelector: '[data-tf-hero-section="true"]',
    stageSelector: ".tf-hero-handoff-stage",
    veilSelector: '[data-tf-hero-veil="true"]',
    horizonSelector: '[data-tf-hero-horizon="true"]',
    startBottomVh: 0.96,
    endBottomVh: 0.16,
    maxDriftPx: 36,
    veilEndP: 0.42,
    stageFadeEndP: 0.64,
  },
  {
    // 2. About (#0A0A0A) -> Our Process (#FFFFFF)
    id: "about-process",
    sectionSelector: "#about-triads-future",
    stageSelector: ".tf-about-handoff-stage",
    veilSelector: '[data-tf-about-veil="true"]',
    startBottomVh: 0.74,
    endBottomVh: 0.14,
    maxDriftPx: 28,
    veilEndP: 0.5,
    stageFadeEndP: 0.72,
  },
  {
    // 3. Who We Help (#FFFFFF) -> Capabilities (#0A0A0A)
    id: "who-capabilities",
    sectionSelector: "#who-we-help",
    stageSelector: ".tf-who-handoff-stage",
    veilSelector: '[data-tf-who-veil="true"]',
    startBottomVh: 0.76,
    endBottomVh: 0.14,
    maxDriftPx: 28,
    veilEndP: 0.48,
    stageFadeEndP: 0.72,
  },
  {
    // 4. Capabilities (#0A0A0A) -> Our Values (#FFFFFF)
    id: "capabilities-values",
    sectionSelector: "#our-capabilities",
    stageSelector: ".tf-capabilities-handoff-stage",
    veilSelector: '[data-tf-capabilities-veil="true"]',
    startBottomVh: 0.68,
    endBottomVh: 0.12,
    maxDriftPx: 24,
    veilEndP: 0.5,
    stageFadeEndP: 0.74,
  },
];

interface ResolvedBoundary {
  spec: SectionBoundarySpec;
  sectionEl: HTMLElement;
  stageEl: HTMLElement;
  veilEl: HTMLElement;
  horizonEl: HTMLElement | null;
  lastProgress: number;
  lastState: string;
}

/**
 * Unified passive scroll-progress polarity transition controller.
 *
 * Drives all high-contrast Light <-> Dark section handoffs from a single
 * passive `scroll` / `resize` rAF loop without pinning, wheel interception,
 * or duplicate ScrollTriggers:
 * - Forward scroll progresses continuously (`0 -> 1`).
 * - Pausing mid-transition holds the exact current state.
 * - Upward scroll smoothly reverses the identical mathematical curve (`1 -> 0`).
 * - Hero's transient crimson horizon trace disappears cleanly (`opacity: 0`) before completion.
 */
export function useSectionPolarityTransitions(
  rootRef: React.RefObject<HTMLDivElement | null>
) {
  useIsomorphicLayoutEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;

    const boundaries: ResolvedBoundary[] = [];
    for (const spec of CURATED_HOMEPAGE_BOUNDARIES) {
      const sectionEl = rootEl.querySelector<HTMLElement>(spec.sectionSelector);
      if (!sectionEl) continue;
      const stageEl = sectionEl.querySelector<HTMLElement>(spec.stageSelector);
      const veilEl = sectionEl.querySelector<HTMLElement>(spec.veilSelector);
      if (!stageEl || !veilEl) continue;
      const horizonEl = spec.horizonSelector
        ? sectionEl.querySelector<HTMLElement>(spec.horizonSelector)
        : null;

      boundaries.push({
        spec,
        sectionEl,
        stageEl,
        veilEl,
        horizonEl,
        lastProgress: -1,
        lastState: "",
      });
    }

    if (boundaries.length === 0) return;

    const resetAllStatic = () => {
      for (const b of boundaries) {
        b.sectionEl.setAttribute("data-tf-handoff-state", "idle");
        b.stageEl.style.transform = "";
        b.stageEl.style.opacity = "";
        b.veilEl.style.opacity = "0";
        if (b.horizonEl) {
          b.horizonEl.style.transform = "scaleX(0)";
          b.horizonEl.style.opacity = "0";
          b.horizonEl.style.visibility = "hidden";
        }
      }
    };

    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      resetAllStatic();
      return;
    }

    let rafId = 0;

    const applyAllFrames = () => {
      rafId = 0;

      const vh = Math.max(480, window.innerHeight || 900);

      for (const b of boundaries) {
        const { spec, sectionEl, stageEl, veilEl, horizonEl } = b;
        const rect = sectionEl.getBoundingClientRect();

        const startBottom = vh * spec.startBottomVh;
        const endBottom = vh * spec.endBottomVh;
        const p = clamp01((startBottom - rect.bottom) / Math.max(160, startBottom - endBottom));

        if (b.lastProgress >= 0 && Math.abs(p - b.lastProgress) < 0.001) {
          continue;
        }
        b.lastProgress = p;

        const nextState = p <= 0.005 ? "idle" : p >= 0.99 ? "settled" : "active";
        if (b.lastState !== nextState) {
          b.lastState = nextState;
          sectionEl.setAttribute("data-tf-handoff-state", nextState);
        }

        if (p <= 0.002) {
          stageEl.style.transform = "";
          stageEl.style.opacity = "";
          veilEl.style.opacity = "0";
          if (horizonEl) {
            horizonEl.style.transform = "scaleX(0)";
            horizonEl.style.opacity = "0";
            horizonEl.style.visibility = "hidden";
          }
          continue;
        }

        // 1. Reversible upward editorial parallax & fade on exiting section inner stage
        const driftEase = easeOutCubic(smoothstep(0, 0.8, p));
        const driftPx = -(driftEase * spec.maxDriftPx);
        const stageOpacity = 1 - smoothstep(0.06, spec.stageFadeEndP, p);
        stageEl.style.transform = `translate3d(0, ${driftPx.toFixed(2)}px, 0)`;
        stageEl.style.opacity = stageOpacity.toFixed(3);

        // 2. Continuous surface polarity wash (Light -> Dark or Dark -> Light)
        const veilOpacity = smoothstep(0.02, spec.veilEndP, p);
        veilEl.style.opacity = veilOpacity.toFixed(3);

        // 3. Transient crimson trace (active strictly mid-transition; disappears before p = 0.68)
        if (horizonEl) {
          if (p >= 0.68) {
            horizonEl.style.opacity = "0";
            horizonEl.style.visibility = "hidden";
          } else {
            const lineScaleX = easeOutCubic(smoothstep(0.02, 0.44, p));
            const lineAlpha =
              p < 0.14
                ? smoothstep(0.02, 0.14, p) * 0.55
                : (1 - smoothstep(0.32, 0.66, p)) * 0.55;
            horizonEl.style.visibility = lineAlpha > 0.005 ? "visible" : "hidden";
            horizonEl.style.transform = `scaleX(${lineScaleX.toFixed(4)})`;
            horizonEl.style.opacity = lineAlpha.toFixed(3);
          }
        }
      }
    };

    const scheduleFrame = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyAllFrames);
      }
    };

    applyAllFrames();

    window.addEventListener("scroll", scheduleFrame, { passive: true });
    window.addEventListener("resize", scheduleFrame, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleFrame);
      window.removeEventListener("resize", scheduleFrame);
      resetAllStatic();
    };
  }, [rootRef]);
}

export { useSectionPolarityTransitions as useHeroToAboutTransition };
