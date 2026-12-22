"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SplitRecord {
  el: HTMLElement;
  originalHtml: string;
  words: HTMLSpanElement[];
}

function splitElementWords(el: HTMLElement): SplitRecord {
  const originalHtml = el.innerHTML;
  const text = el.textContent ?? "";
  const tokens = text.split(/(\s+)/);
  const frag = document.createDocumentFragment();
  const words: HTMLSpanElement[] = [];

  for (const token of tokens) {
    if (!token) continue;
    if (/^\s+$/.test(token)) {
      frag.appendChild(document.createTextNode(token));
    } else {
      const span = document.createElement("span");
      span.textContent = token;
      span.style.display = "inline-block";
      span.style.willChange = "opacity, transform";
      span.setAttribute("data-tf-word", "true");
      frag.appendChild(span);
      words.push(span);
    }
  }

  el.textContent = "";
  el.appendChild(frag);
  return { el, originalHtml, words };
}

function restoreSplits(records: SplitRecord[]) {
  for (const rec of records) {
    rec.el.innerHTML = rec.originalHtml;
  }
  records.length = 0;
}

/**
 * Scroll-scrubbed motion system for `/work` (Hero preserved untouched).
 * Every band uses a distinct scrub-synced signature that pauses mid-frame
 * when scrolling stops and rewinds cleanly on scroll-up.
 */
export function useWorkMotion(containerRef: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const splitRecords: SplitRecord[] = [];

    const clearAll = () => {
      restoreSplits(splitRecords);
      const nodes = root.querySelectorAll<HTMLElement>(
        "[data-tf-wk-open-lit], [data-tf-wk-open-side], [data-tf-wk-live-eyebrow], [data-tf-wk-live-heading], [data-tf-wk-live-note], [data-tf-wk-lead-frame], [data-tf-wk-lead-copy] > *, [data-tf-wk-pair-card], [data-tf-wk-pair-media], [data-tf-wk-studio-head], [data-tf-wk-studio-heading], [data-tf-wk-studio-tab], [data-tf-wk-studio-stage], [data-tf-wk-mobile-card], [data-tf-wk-close-orb], [data-tf-wk-close-line], [data-tf-wk-close-body], [data-tf-wk-close-actions]"
      );
      gsap.set(nodes, {
        clearProps: "transform,opacity,clipPath,filter,letterSpacing,color",
      });
    };

    if (reducedMotion.matches) {
      clearAll();
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        restoreSplits(splitRecords);
        const isMobile = Boolean(context.conditions?.isMobile);
        const scrubEase = isMobile ? 0.45 : 0.75;

        // 1. #selected-work — Scroll-lit opening statement
        const openLit = root.querySelector<HTMLElement>("[data-tf-wk-open-lit]");
        const openSide = root.querySelector<HTMLElement>("[data-tf-wk-open-side]");
        if (openLit) {
          const split = splitElementWords(openLit);
          splitRecords.push(split);

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: openLit,
              start: isMobile ? "top 90%" : "top 84%",
              end: isMobile ? "bottom 50%" : "bottom 46%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });

          split.words.forEach((word, i) => {
            tl.fromTo(
              word,
              { opacity: 0.18, color: "#71717a" },
              { opacity: 1, color: "#FFFFFF", duration: 0.25, ease: "none" },
              i * 0.05
            );
          });
        }
        if (openSide) {
          gsap.fromTo(
            openSide,
            { x: isMobile ? 0 : 28, y: isMobile ? 18 : 0, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: openSide,
                start: "top 92%",
                end: "top 58%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // 2. Launched & lived in — Optical blur-in header + horizontal shutter curtain
        const liveHeading = root.querySelector<HTMLElement>("[data-tf-wk-live-heading]");
        const liveEyebrow = root.querySelector<HTMLElement>("[data-tf-wk-live-eyebrow]");
        const liveNote = root.querySelector<HTMLElement>("[data-tf-wk-live-note]");
        if (liveHeading || liveEyebrow || liveNote) {
          const headTl = gsap.timeline({
            scrollTrigger: {
              trigger: liveHeading || liveEyebrow,
              start: "top 90%",
              end: "top 44%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });
          if (liveEyebrow) {
            headTl.fromTo(liveEyebrow, { x: -16, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35 }, 0);
          }
          if (liveHeading) {
            headTl.fromTo(
              liveHeading,
              { filter: isMobile ? "blur(6px)" : "blur(11px)", opacity: 0.12, y: 18 },
              {
                filter: "blur(0px)",
                opacity: 1,
                y: 0,
                duration: 0.72,
                ease: "power2.out",
                clearProps: "filter",
              },
              0.06
            );
          }
          if (liveNote) {
            headTl.fromTo(liveNote, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.28);
          }
        }

        const leadFrame = root.querySelector<HTMLElement>("[data-tf-wk-lead-frame]");
        const leadCopyChildren = root.querySelectorAll<HTMLElement>("[data-tf-wk-lead-copy] > *");
        if (leadFrame) {
          gsap.fromTo(
            leadFrame,
            { clipPath: "inset(0% 10% 0% 10%)", scale: 0.96, opacity: 0.25 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: leadFrame,
                start: "top 92%",
                end: isMobile ? "top 46%" : "top 34%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
        }
        if (leadCopyChildren.length) {
          const copyTl = gsap.timeline({
            scrollTrigger: {
              trigger: leadCopyChildren[0],
              start: "top 92%",
              end: isMobile ? "top 52%" : "top 44%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });
          leadCopyChildren.forEach((child, idx) => {
            copyTl.fromTo(
              child,
              { x: isMobile ? 0 : 28, y: isMobile ? 18 : 0, opacity: 0 },
              { x: 0, y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
              idx * 0.14
            );
          });
        }

        // Secondary live sites pair — asymmetric dual-plane parallax
        const pairCards = root.querySelectorAll<HTMLElement>("[data-tf-wk-pair-card]");
        pairCards.forEach((card, idx) => {
          const offsetY = isMobile ? 28 : idx % 2 === 0 ? 32 : 58;
          gsap.fromTo(
            card,
            { y: offsetY, opacity: 0.1 },
            {
              y: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 94%",
                end: isMobile ? "top 48%" : "top 38%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );

          const media = card.querySelector<HTMLElement>("[data-tf-wk-pair-media]");
          if (media) {
            gsap.fromTo(
              media,
              { clipPath: "inset(10% 0% 10% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                ease: "power2.out",
                clearProps: "clipPath",
                scrollTrigger: {
                  trigger: card,
                  start: "top 92%",
                  end: "top 42%",
                  scrub: scrubEase,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        });

        // 3. More Client Work — Letter-spacing settle + sequential index sweep + sticky stage zoom
        const studioHeading = root.querySelector<HTMLElement>("[data-tf-wk-studio-heading]");
        const studioHead = root.querySelector<HTMLElement>("[data-tf-wk-studio-head]");
        if (studioHeading) {
          gsap.fromTo(
            studioHeading,
            { opacity: 0.1, y: 24, letterSpacing: isMobile ? "0.015em" : "0.035em" },
            {
              opacity: 1,
              y: 0,
              letterSpacing: "-0.02em",
              ease: "power2.out",
              clearProps: "letterSpacing",
              scrollTrigger: {
                trigger: studioHead || studioHeading,
                start: "top 90%",
                end: "top 42%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        const studioTabs = root.querySelectorAll<HTMLElement>("[data-tf-wk-studio-tab]");
        studioTabs.forEach((tab) => {
          gsap.fromTo(
            tab,
            { x: -24, opacity: 0.1 },
            {
              x: 0,
              opacity: 1,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: tab,
                start: "top 94%",
                end: "top 64%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        const studioStage = root.querySelector<HTMLElement>("[data-tf-wk-studio-stage]");
        if (studioStage && !isMobile) {
          gsap.fromTo(
            studioStage,
            { scale: 0.94, opacity: 0.15 },
            {
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: studioStage,
                start: "top 92%",
                end: "top 42%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        const mobileCards = root.querySelectorAll<HTMLElement>("[data-tf-wk-mobile-card]");
        mobileCards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 24, opacity: 0.12 },
            {
              y: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 94%",
                end: "top 58%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // 4. Closing Lead CTA — Glow swell + masked headline lift
        const closeSection = root.querySelector<HTMLElement>("[data-tf-wk-close]");
        if (closeSection) {
          const orb = closeSection.querySelector<HTMLElement>("[data-tf-wk-close-orb]");
          const line = closeSection.querySelector<HTMLElement>("[data-tf-wk-close-line]");
          const body = closeSection.querySelector<HTMLElement>("[data-tf-wk-close-body]");
          const actions = closeSection.querySelector<HTMLElement>("[data-tf-wk-close-actions]");

          if (orb) {
            gsap.fromTo(
              orb,
              { scale: 0.72, opacity: 0.25 },
              {
                scale: 1.15,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: closeSection,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: scrubEase,
                  invalidateOnRefresh: true,
                },
              }
            );
          }

          const closeTl = gsap.timeline({
            scrollTrigger: {
              trigger: closeSection,
              start: "top 92%",
              end: "bottom 94%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });
          if (line) {
            closeTl.fromTo(line, { yPercent: 100, opacity: 0.1 }, { yPercent: 0, opacity: 1, duration: 0.65, ease: "power2.out" }, 0);
          }
          if (body) {
            closeTl.fromTo(body, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" }, 0.22);
          }
          if (actions) {
            closeTl.fromTo(actions, { y: 16, scale: 0.96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: "power2.out" }, 0.42);
          }
        }
      }
    );

    const onChange = () => {
      if (reducedMotion.matches) {
        mm.revert();
        clearAll();
      }
    };
    reducedMotion.addEventListener("change", onChange);
    const raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(raf);
      reducedMotion.removeEventListener("change", onChange);
      mm.revert();
      restoreSplits(splitRecords);
    };
  }, [containerRef]);
}

/**
 * Scroll-scrubbed motion system for `/about`.
 * Strictly preserves Hero and the entire Core Members curtain section untouched.
 */
export function useAboutMotion(containerRef: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const splitRecords: SplitRecord[] = [];

    const clearAll = () => {
      restoreSplits(splitRecords);
      const nodes = root.querySelectorAll<HTMLElement>(
        "[data-tf-ab-phil-copy] > *, [data-tf-ab-phil-lit], [data-tf-ab-phil-frame], [data-tf-ab-triad], [data-tf-ab-mv-block], [data-tf-ab-values-heading], [data-tf-ab-team-heading], [data-tf-ab-value-card], [data-tf-ab-value-num], [data-tf-ab-faq-head] > *, [data-tf-ab-faq-item], [data-tf-ab-close-orb], [data-tf-ab-close-heading], [data-tf-ab-close-body], [data-tf-ab-close-actions]"
      );
      gsap.set(nodes, {
        clearProps: "transform,opacity,clipPath,filter,letterSpacing,color",
      });
    };

    if (reducedMotion.matches) {
      clearAll();
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        restoreSplits(splitRecords);
        const isMobile = Boolean(context.conditions?.isMobile);
        const scrubEase = isMobile ? 0.45 : 0.75;

        // 1. Our Philosophy — Bilateral glide + scroll-lit lead + iris photo wipe
        const philCopyChildren = root.querySelectorAll<HTMLElement>("[data-tf-ab-phil-copy] > *");
        if (philCopyChildren.length) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: philCopyChildren[0],
              start: "top 92%",
              end: isMobile ? "top 44%" : "top 34%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });
          philCopyChildren.forEach((child, idx) => {
            if (child.hasAttribute("data-tf-ab-phil-lit")) return;
            tl.fromTo(
              child,
              { x: isMobile ? 0 : -26, y: isMobile ? 16 : 0, opacity: 0.1 },
              { x: 0, y: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
              idx * 0.1
            );
          });
        }

        const philLit = root.querySelector<HTMLElement>("[data-tf-ab-phil-lit]");
        if (philLit) {
          const split = splitElementWords(philLit);
          splitRecords.push(split);
          const litTl = gsap.timeline({
            scrollTrigger: {
              trigger: philLit,
              start: "top 88%",
              end: "bottom 48%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });
          split.words.forEach((w, i) => {
            litTl.fromTo(
              w,
              { opacity: 0.22, color: "#71717a" },
              { opacity: 1, color: "#FFFFFF", duration: 0.25, ease: "none" },
              i * 0.05
            );
          });
        }

        const philFrame = root.querySelector<HTMLElement>("[data-tf-ab-phil-frame]");
        if (philFrame) {
          gsap.fromTo(
            philFrame,
            { clipPath: "inset(8% 8% 8% 8% round 16px)", opacity: 0.2 },
            {
              clipPath: "inset(0% 0% 0% 0% round 16px)",
              opacity: 1,
              ease: "power2.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: philFrame,
                start: "top 92%",
                end: "top 38%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
          const img = philFrame.querySelector("img");
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.12 },
              {
                scale: 1.0,
                ease: "none",
                scrollTrigger: {
                  trigger: philFrame,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: scrubEase,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        }

        // 2. Mission, Vision & Triad Panel — Scale-rotate bloom + blur-in copy
        const triad = root.querySelector<HTMLElement>("[data-tf-ab-triad]");
        if (triad) {
          gsap.fromTo(
            triad,
            { scale: 0.88, rotate: isMobile ? 0 : -3, opacity: 0.12 },
            {
              scale: 1,
              rotate: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: triad,
                start: "top 92%",
                end: "top 38%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        const mvBlocks = root.querySelectorAll<HTMLElement>("[data-tf-ab-mv-block]");
        mvBlocks.forEach((block, idx) => {
          gsap.fromTo(
            block,
            {
              x: isMobile ? 0 : 32,
              y: isMobile ? 20 : 0,
              opacity: 0.08,
              filter: isMobile ? "none" : "blur(6px)",
            },
            {
              x: 0,
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              ease: "power2.out",
              clearProps: "filter",
              scrollTrigger: {
                trigger: block,
                start: "top 92%",
                end: "top 54%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
          void idx;
        });

        // 3. Core Values — Tracking settle heading + 3D perspective tilt wave + cyan flicker index
        const valuesHeading = root.querySelector<HTMLElement>("[data-tf-ab-values-heading]");
        if (valuesHeading) {
          gsap.fromTo(
            valuesHeading,
            { opacity: 0.1, y: 24, letterSpacing: isMobile ? "0.015em" : "0.035em" },
            {
              opacity: 1,
              y: 0,
              letterSpacing: "-0.02em",
              ease: "power2.out",
              clearProps: "letterSpacing",
              scrollTrigger: {
                trigger: valuesHeading,
                start: "top 90%",
                end: "top 44%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        const valueCards = root.querySelectorAll<HTMLElement>("[data-tf-ab-value-card]");
        valueCards.forEach((card) => {
          const numEl = card.querySelector<HTMLElement>("[data-tf-ab-value-num]");
          const iconEl = card.querySelector("svg");
          const titleEl = card.querySelector("h3");
          const bodyEl = card.querySelector("p");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 94%",
              end: isMobile ? "top 60%" : "top 52%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            card,
            {
              rotateX: isMobile ? 0 : 14,
              y: 22,
              opacity: 0.12,
              transformPerspective: 900,
              transformOrigin: "center top",
            },
            { rotateX: 0, y: 0, opacity: 1, duration: 0.65, ease: "power2.out" },
            0
          );

          if (numEl) {
            tl.fromTo(numEl, { color: "#71717a", opacity: 0.18 }, { color: "#00B7FF", opacity: 1, duration: 0.25 }, 0)
              .to(numEl, { opacity: 0.4, duration: 0.1 }, 0.25)
              .to(numEl, { opacity: 1, clearProps: "color", duration: 0.3 }, 0.35);
          }
          if (iconEl) {
            tl.fromTo(iconEl, { scale: 0.4, rotate: -30, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.45, ease: "power2.out" }, 0.1);
          }
          if (titleEl) {
            tl.fromTo(titleEl, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" }, 0.16);
          }
          if (bodyEl) {
            tl.fromTo(bodyEl, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.48, ease: "power2.out" }, 0.24);
          }
        });

        // 4. Core Members heading matches Our Core Values tracking-settle style; curtain row untouched!
        const teamHeading = root.querySelector<HTMLElement>("[data-tf-ab-team-heading]");
        if (teamHeading) {
          gsap.fromTo(
            teamHeading,
            { opacity: 0.1, y: 24, letterSpacing: isMobile ? "0.015em" : "0.035em" },
            {
              opacity: 1,
              y: 0,
              letterSpacing: "-0.02em",
              ease: "power2.out",
              clearProps: "letterSpacing",
              scrollTrigger: {
                trigger: teamHeading,
                start: "top 90%",
                end: "top 44%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // 5. FAQ — Anchor glide + staggered item slide
        const faqHead = root.querySelectorAll<HTMLElement>("[data-tf-ab-faq-head] > *");
        if (faqHead.length) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: faqHead[0],
              start: "top 90%",
              end: "top 46%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });
          faqHead.forEach((el, idx) => {
            tl.fromTo(
              el,
              { x: isMobile ? 0 : -24, y: isMobile ? 16 : 0, opacity: 0 },
              { x: 0, y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
              idx * 0.1
            );
          });
        }

        const faqItems = root.querySelectorAll<HTMLElement>("[data-tf-ab-faq-item]");
        faqItems.forEach((item) => {
          gsap.fromTo(
            item,
            { x: isMobile ? 0 : 28, y: isMobile ? 16 : 0, opacity: 0.1 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: item,
                start: "top 94%",
                end: "top 64%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // 6. Final CTA — Defocus blur-in + glow orb swell
        const closeSection = root.querySelector<HTMLElement>("[data-tf-ab-close]");
        if (closeSection) {
          const orb = closeSection.querySelector<HTMLElement>("[data-tf-ab-close-orb]");
          const heading = closeSection.querySelector<HTMLElement>("[data-tf-ab-close-heading]");
          const body = closeSection.querySelector<HTMLElement>("[data-tf-ab-close-body]");
          const actions = closeSection.querySelector<HTMLElement>("[data-tf-ab-close-actions]");

          if (orb) {
            gsap.fromTo(
              orb,
              { scale: 0.72, opacity: 0.25 },
              {
                scale: 1.15,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: closeSection,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: scrubEase,
                  invalidateOnRefresh: true,
                },
              }
            );
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: closeSection,
              start: "top 92%",
              end: "bottom 94%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });
          if (heading) {
            tl.fromTo(
              heading,
              { filter: isMobile ? "blur(6px)" : "blur(12px)", scale: 1.04, opacity: 0.1 },
              { filter: "blur(0px)", scale: 1, opacity: 1, duration: 0.7, ease: "power2.out", clearProps: "filter" },
              0
            );
          }
          if (body) {
            tl.fromTo(body, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.26);
          }
          if (actions) {
            tl.fromTo(actions, { y: 14, scale: 0.96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.5 }, 0.44);
          }
        }
      }
    );

    const onChange = () => {
      if (reducedMotion.matches) {
        mm.revert();
        clearAll();
      }
    };
    reducedMotion.addEventListener("change", onChange);
    const raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(raf);
      reducedMotion.removeEventListener("change", onChange);
      mm.revert();
      restoreSplits(splitRecords);
    };
  }, [containerRef]);
}

/**
 * Scroll-scrubbed motion system for `/contact`.
 * Keeps the hero headline & contact form instantly interactive above the fold.
 */
export function useContactMotion(containerRef: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const clearAll = () => {
      const nodes = root.querySelectorAll<HTMLElement>(
        "[data-tf-ct-orb], [data-tf-ct-loc-head] > *, [data-tf-ct-loc-rule], [data-tf-ct-map-frame], [data-tf-ct-map-card], [data-tf-ct-faq-head] > *, [data-tf-ct-faq-item]"
      );
      gsap.set(nodes, {
        clearProps: "transform,opacity,clipPath,filter",
      });
    };

    if (reducedMotion.matches) {
      clearAll();
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const isMobile = Boolean(context.conditions?.isMobile);
        const scrubEase = isMobile ? 0.45 : 0.75;

        // 1. Subtle continuous glow drift in consultation hero
        const heroOrb = root.querySelector<HTMLElement>("[data-tf-ct-orb]");
        if (heroOrb) {
          gsap.to(heroOrb, {
            y: isMobile ? 32 : 70,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: heroOrb.parentElement || heroOrb,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          });
        }

        // 2. #location — Optical blur-in heading + cinema letterbox map curtain + glass card glide
        const locHead = root.querySelectorAll<HTMLElement>("[data-tf-ct-loc-head] > *");
        if (locHead.length) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: locHead[0],
              start: "top 90%",
              end: "top 44%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });
          locHead.forEach((el, idx) => {
            tl.fromTo(
              el,
              {
                y: 18,
                opacity: 0.1,
                filter: isMobile ? "none" : idx === 0 ? "blur(7px)" : "none",
              },
              {
                y: 0,
                opacity: 1,
                filter: "blur(0px)",
                duration: 0.6,
                ease: "power2.out",
                clearProps: "filter",
              },
              idx * 0.14
            );
          });
        }

        const locRule = root.querySelector<HTMLElement>("[data-tf-ct-loc-rule]");
        const mapFrame = root.querySelector<HTMLElement>("[data-tf-ct-map-frame]");
        const mapCard = root.querySelector<HTMLElement>("[data-tf-ct-map-card]");

        if (mapFrame) {
          const mapTl = gsap.timeline({
            scrollTrigger: {
              trigger: mapFrame,
              start: "top 92%",
              end: isMobile ? "top 46%" : "top 34%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });

          mapTl.fromTo(
            mapFrame,
            { clipPath: "inset(7% 4% 7% 4%)", scale: 0.97, opacity: 0.2 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              opacity: 1,
              duration: 0.78,
              ease: "power2.out",
              clearProps: "clipPath",
            },
            0
          );

          if (locRule) {
            mapTl.fromTo(
              locRule,
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 0.65, ease: "power2.inOut" },
              0.22
            );
          }

          if (mapCard) {
            mapTl.fromTo(
              mapCard,
              { y: 28, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
              0.38
            );
          }
        }

        // 3. #faq — Bilateral anchor + staggered drawer cascade
        const faqHead = root.querySelectorAll<HTMLElement>("[data-tf-ct-faq-head] > *");
        if (faqHead.length) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: faqHead[0],
              start: "top 90%",
              end: "top 46%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });
          faqHead.forEach((el, idx) => {
            tl.fromTo(
              el,
              { x: isMobile ? 0 : -24, y: isMobile ? 16 : 0, opacity: 0 },
              { x: 0, y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
              idx * 0.1
            );
          });
        }

        const faqItems = root.querySelectorAll<HTMLElement>("[data-tf-ct-faq-item]");
        faqItems.forEach((item) => {
          gsap.fromTo(
            item,
            {
              x: isMobile ? 0 : 28,
              y: isMobile ? 16 : 0,
              opacity: 0.1,
              filter: isMobile ? "none" : "blur(4px)",
            },
            {
              x: 0,
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              ease: "power2.out",
              clearProps: "transform,filter",
              scrollTrigger: {
                trigger: item,
                start: "top 94%",
                end: "top 64%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      }
    );

    const onChange = () => {
      if (reducedMotion.matches) {
        mm.revert();
        clearAll();
      }
    };
    reducedMotion.addEventListener("change", onChange);
    const raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(raf);
      reducedMotion.removeEventListener("change", onChange);
      mm.revert();
    };
  }, [containerRef]);
}
