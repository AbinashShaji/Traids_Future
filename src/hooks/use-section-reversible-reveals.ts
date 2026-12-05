"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CHAR_CLIP_HIDDEN = "inset(0 100% -14px 0)";
const CHAR_CLIP_VISIBLE = "inset(0 0% -14px 0)";

function getBlockFromVars(variant: string | null): gsap.TweenVars {
  switch (variant) {
    case "slideLeft":
      return { opacity: 0, x: -28, y: 0 };
    case "slideRight":
      return { opacity: 0, x: 28, y: 0 };
    case "fadeIn":
      return { opacity: 0, x: 0, y: 0 };
    case "fadeUp":
    default:
      return { opacity: 0, x: 0, y: 24 };
  }
}

function isEyebrowBlock(el: HTMLElement): boolean {
  return Boolean(
    !el.querySelector("ul, a, button, h2, h3") &&
      el.querySelector("p.uppercase")
  );
}

/**
 * Unified GSAP + ScrollTrigger controller for reversible homepage section reveals.
 *
 * - Scoped strictly to `[data-tf-rev-section="true"]` containers (Hero & Closing CTA excluded).
 * - Creates ONE coordinated timeline + ONE `ScrollTrigger` (`toggleActions: "play none none reverse"`)
 *   per section — zero duplicate triggers or competing IntersectionObservers.
 * - Sequence per section:
 *   1. Header eyebrow glides in right as heading begins (`t = 0`).
 *   2. Heading types letter-by-letter left-to-right at a consistent readable pace (`~44-62ms`/char)
 *      using smooth `clipPath` reveals, reversing character-by-character right-to-left on scroll up.
 *   3. Supporting paragraphs, cards & rows enter sequentially without long blank stalls.
 */
export function useSectionReversibleReveals(
  rootRef: React.RefObject<HTMLDivElement | null>
) {
  useIsomorphicLayoutEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl || typeof window === "undefined") return;

    const sections = Array.from(
      rootEl.querySelectorAll<HTMLElement>('[data-tf-rev-section="true"]')
    );
    if (sections.length === 0) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      for (const sec of sections) {
        sec.setAttribute("data-tf-rev-state", "revealed");
        const chars = sec.querySelectorAll<HTMLElement>(
          "[data-tf-rev-heading='true'] .tf-section-heading-char"
        );
        const blocks = sec.querySelectorAll<HTMLElement>("[data-tf-rev-block]");
        gsap.set(chars, { opacity: 1, clipPath: "none" });
        gsap.set(blocks, { opacity: 1, x: 0, y: 0, clearProps: "transform" });
      }
      return;
    }

    let refreshCancelled = false;

    const ctx = gsap.context(() => {
      const vh = Math.max(480, window.innerHeight || 900);

      for (const sectionEl of sections) {
        const headingEls = Array.from(
          sectionEl.querySelectorAll<HTMLElement>("[data-tf-rev-heading='true']")
        );
        const allBlocks = Array.from(
          sectionEl.querySelectorAll<HTMLElement>("[data-tf-rev-block]")
        );

        const headingGroups = headingEls
          .map((hEl) =>
            Array.from(hEl.querySelectorAll<HTMLElement>(".tf-section-heading-char"))
          )
          .filter((chars) => chars.length > 0);

        if (headingGroups.length === 0 && allBlocks.length === 0) continue;

        const eyebrowBlocks = allBlocks.filter(isEyebrowBlock);
        const contentBlocks = allBlocks.filter((b) => !isEyebrowBlock(b));

        sectionEl.setAttribute("data-tf-rev-state", "hidden");

        const tl = gsap.timeline({
          paused: true,
          onStart: () => {
            sectionEl.setAttribute("data-tf-rev-state", "animating");
          },
          onComplete: () => {
            sectionEl.setAttribute("data-tf-rev-state", "revealed");
          },
          onReverseComplete: () => {
            sectionEl.setAttribute("data-tf-rev-state", "hidden");
          },
        });

        // 1. Header eyebrow(s) appear cleanly in lockstep with their heading
        eyebrowBlocks.forEach((eyebrowEl, eIdx) => {
          const fromVars = getBlockFromVars(eyebrowEl.getAttribute("data-tf-rev-block"));
          gsap.set(eyebrowEl, fromVars);
          tl.to(
            eyebrowEl,
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.45,
              ease: "power3.out",
            },
            eIdx * 0.28
          );
        });

        let maxHeadingEndAt = 0;

        // 2. Consistent, deliberate letter-by-letter typewriter (left->right forward, right->left reverse)
        headingGroups.forEach((chars, hIdx) => {
          const charStep = Math.min(0.062, Math.max(0.042, 2.1 / Math.max(1, chars.length)));
          const charDuration = 0.11;
          const startAt = hIdx * 0.28;
          const endAt = startAt + (chars.length - 1) * charStep + charDuration;
          if (endAt > maxHeadingEndAt) {
            maxHeadingEndAt = endAt;
          }

          gsap.set(chars, {
            opacity: 1,
            clipPath: CHAR_CLIP_HIDDEN,
          });

          tl.to(
            chars,
            {
              clipPath: CHAR_CLIP_VISIBLE,
              duration: charDuration,
              stagger: charStep,
              ease: "power1.inOut",
            },
            startAt
          );
        });

        // 3. Supporting body, pillars & cards begin smoothly once heading lead is visible
        const contentStartAt =
          headingGroups.length > 0
            ? Math.min(1.15, Math.max(0.55, maxHeadingEndAt * 0.5))
            : 0;

        if (contentBlocks.length > 0) {
          const blockStagger = Math.min(0.07, 0.34 / Math.max(1, contentBlocks.length));

          contentBlocks.forEach((blockEl, idx) => {
            const fromVars = getBlockFromVars(blockEl.getAttribute("data-tf-rev-block"));
            gsap.set(blockEl, fromVars);

            tl.to(
              blockEl,
              {
                opacity: 1,
                x: 0,
                y: 0,
                duration: 0.55,
                ease: "power3.out",
              },
              contentStartAt + idx * blockStagger
            );
          });
        }

        const st = ScrollTrigger.create({
          trigger: sectionEl,
          start: "top 76%",
          end: "bottom 12%",
          animation: tl,
          toggleActions: "play none none reverse",
          invalidateOnRefresh: true,
          onEnter: () => {
            if (tl.progress() < 1) {
              sectionEl.setAttribute("data-tf-rev-state", "animating");
            }
          },
          onLeaveBack: () => {
            if (tl.progress() > 0) {
              sectionEl.setAttribute("data-tf-rev-state", "reversing");
            }
          },
        });

        // Settle immediately if visitor loads below or inside the trigger band
        if (sectionEl.getBoundingClientRect().top < vh * 0.76 || st.progress > 0) {
          tl.progress(1);
          sectionEl.setAttribute("data-tf-rev-state", "revealed");
        }
      }
    }, rootEl);

    const handleLoadRefresh = () => {
      if (!refreshCancelled) {
        ScrollTrigger.refresh();
      }
    };
    window.addEventListener("load", handleLoadRefresh, { once: true });

    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!refreshCancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      refreshCancelled = true;
      window.removeEventListener("load", handleLoadRefresh);
      ctx.revert();
    };
  }, [rootRef]);
}
