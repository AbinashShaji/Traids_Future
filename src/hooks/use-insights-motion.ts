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
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.52, ease: "power3.out" },
          0.16
        );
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

        // Curated & Feature Duet cards (each reveals individually on scroll entry)
        const duoCards = root.querySelectorAll("[data-tf-ins-duo-card]");
        if (duoCards.length) {
          duoCards.forEach((card) => {
            gsap.fromTo(
              card,
              { y: 18, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.54,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: card,
                  start: isMobile ? "top 92%" : "top 86%",
                  once: true,
                },
              }
            );
          });
        }

        // Essential Playbooks: Obsidian interactive rows
        const rows = root.querySelectorAll("[data-tf-ins-row]");
        if (rows.length) {
          rows.forEach((row) => {
            gsap.fromTo(
              row,
              { y: 14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.44,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: row,
                  start: isMobile ? "top 94%" : "top 88%",
                  once: true,
                },
              }
            );
          });
        }

        // Hairline 2x2 Archive Ledger cards
        const closingCards = root.querySelectorAll("[data-tf-ins-closing-card]");
        if (closingCards.length) {
          closingCards.forEach((card) => {
            gsap.fromTo(
              card,
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.48,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: card,
                  start: isMobile ? "top 94%" : "top 88%",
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
