"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const INSIGHTS_MOTION_SELECTORS = [
  "[data-tf-ins-hero-bar]",
  "[data-tf-ins-hero-line]",
  "[data-tf-ins-hero-deck]",
  "[data-tf-ins-duo-card]",
  "[data-tf-ins-row]",
  "[data-tf-ins-closing-card]",
  "[data-tf-art-meta]",
  "[data-tf-art-title]",
  "[data-tf-art-deck]",
  "[data-tf-art-hero-media]",
].join(", ");

/**
 * Coordinates GSAP entrance choreography and scroll-triggered editorial reveals
 * across the Insights landing page without delaying or hiding text on reduced-motion.
 */
export function useInsightsLandingMotion(
  containerRef: React.RefObject<HTMLElement | null>,
  retriggerKey: string
) {
  // Initial above-the-fold masthead entrance (runs once; never replays on filter/search)
  React.useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      const heroNodes = root.querySelectorAll<HTMLElement>(
        "[data-tf-ins-hero-bar], [data-tf-ins-hero-line], [data-tf-ins-hero-deck]"
      );
      gsap.set(heroNodes, { clearProps: "transform,opacity" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger);
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      const heroBar = root.querySelector("[data-tf-ins-hero-bar]");
      const heroLines = root.querySelectorAll("[data-tf-ins-hero-line]");
      const heroDeck = root.querySelector("[data-tf-ins-hero-deck]");

      const introTl = gsap.timeline();
      if (heroBar) {
        introTl.fromTo(
          heroBar,
          { y: 8, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
          0
        );
      }
      if (heroLines.length) {
        introTl.fromTo(
          heroLines,
          { yPercent: 105, opacity: 0.15 },
          {
            yPercent: 0,
            opacity: 1,
            duration: isMobile ? 0.56 : 0.68,
            stagger: 0.08,
            ease: "power4.out",
          },
          0.04
        );
      }
      if (heroDeck) {
        introTl.fromTo(
          heroDeck,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" },
          0.1
        );
        // Continuous scroll-linked subtle drift on hero deck while scrolling away
        gsap.to(heroDeck, {
          y: isMobile ? -10 : -18,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "420px top",
            scrub: 0.5,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, [containerRef]);

  // Editorial lower-band scroll choreography (for the curated full collection layout)
  React.useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const clearAll = () => {
      const nodes = root.querySelectorAll<HTMLElement>(INSIGHTS_MOTION_SELECTORS);
      gsap.set(nodes, { clearProps: "transform,opacity,clipPath" });
    };

    if (reducedMotion.matches || retriggerKey !== "all") {
      clearAll();
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (ctx) => {
        const isMobile = Boolean(ctx.conditions?.isMobile);

        // Curated & Feature Duet cards: vertical editorial shutter wipe
        const duoCards = root.querySelectorAll("[data-tf-ins-duo-card]");
        if (duoCards.length) {
          duoCards.forEach((card, i) => {
            gsap.fromTo(
              card,
              { clipPath: "inset(0% 0% 100% 0%)", y: 18, opacity: 0.18 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                y: 0,
                opacity: 1,
                duration: 0.54,
                delay: (i % 2) * 0.05,
                ease: "expo.out",
                clearProps: "transform,opacity,clipPath",
                scrollTrigger: {
                  trigger: card,
                  start: isMobile ? "top 95%" : "top 90%",
                  once: true,
                },
              }
            );
          });
        }

        // Essential Playbooks: horizontal ledger slide
        const rows = root.querySelectorAll("[data-tf-ins-row]");
        if (rows.length) {
          rows.forEach((row) => {
            gsap.fromTo(
              row,
              { x: isMobile ? -12 : -22, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.44,
                ease: "power4.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: row,
                  start: isMobile ? "top 96%" : "top 92%",
                  once: true,
                },
              }
            );
          });
        }

        // Hairline 2x2 Archive Ledger cards: subtle scale depth unfold
        const closingCards = root.querySelectorAll("[data-tf-ins-closing-card]");
        if (closingCards.length) {
          closingCards.forEach((card, i) => {
            gsap.fromTo(
              card,
              { scale: 0.95, y: 16, opacity: 0 },
              {
                scale: 1,
                y: 0,
                opacity: 1,
                duration: 0.48,
                delay: (i % 2) * 0.045,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: card,
                  start: isMobile ? "top 96%" : "top 92%",
                  once: true,
                },
              }
            );
          });
        }
      }
    );

    const handleChange = () => {
      if (reducedMotion.matches) {
        mm.revert();
        clearAll();
      }
    };

    reducedMotion.addEventListener("change", handleChange);
    const raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(raf);
      reducedMotion.removeEventListener("change", handleChange);
      mm.revert();
    };
  }, [containerRef, retriggerKey]);
}

/**
 * Fast, non-blocking header + feature image shutter reveal on individual article pages.
 * Body prose stays at opacity 1 immediately so reading is never gated behind animation.
 */
export function useArticleReadingMotion(containerRef: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      const nodes = root.querySelectorAll<HTMLElement>(INSIGHTS_MOTION_SELECTORS);
      gsap.set(nodes, { clearProps: "transform,opacity,clipPath" });
      return;
    }

    const ctx = gsap.context(() => {
      const meta = root.querySelector("[data-tf-art-meta]");
      const title = root.querySelector("[data-tf-art-title]");
      const deck = root.querySelector("[data-tf-art-deck]");
      const heroMedia = root.querySelector("[data-tf-art-hero-media]");

      const tl = gsap.timeline();
      if (meta) {
        tl.fromTo(meta, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.36, ease: "power3.out" }, 0);
      }
      if (title) {
        tl.fromTo(title, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.54, ease: "power3.out" }, 0.05);
      }
      if (deck) {
        tl.fromTo(deck, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.48, ease: "power3.out" }, 0.14);
      }
      if (heroMedia) {
        tl.fromTo(
          heroMedia,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.72, ease: "expo.out", clearProps: "clipPath" },
          0.18
        );
      }
    }, root);

    return () => ctx.revert();
  }, [containerRef]);
}
