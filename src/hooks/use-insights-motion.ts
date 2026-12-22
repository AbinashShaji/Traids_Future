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
  "[data-tf-ins-news-orb]",
  "[data-tf-ins-news-copy]",
  "[data-tf-ins-news-form]",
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
      gsap.set(nodes, { clearProps: "transform,opacity,clipPath,filter,color" });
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
        const scrubEase = isMobile ? 0.45 : 0.75;

        // Act I & III Duet cards: opposing horizontal shutter blades + inner zoom scrub
        const duoCards = root.querySelectorAll<HTMLElement>("[data-tf-ins-duo-card]");
        duoCards.forEach((card, i) => {
          const fromRight = i % 2 === 1;
          gsap.fromTo(
            card,
            {
              clipPath: isMobile
                ? "inset(10% 0% 0% 0%)"
                : fromRight
                  ? "inset(0% 0% 0% 100%)"
                  : "inset(0% 100% 0% 0%)",
              y: isMobile ? 20 : 12,
              opacity: 0.16,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0,
              opacity: 1,
              ease: "power2.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: card,
                start: isMobile ? "top 92%" : "top 88%",
                end: isMobile ? "top 46%" : "top 38%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );

          const img = card.querySelector("img");
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.09 },
              {
                scale: 1.0,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: scrubEase,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        });

        // Act II Essential Playbooks: cyan highlight-flicker index + swept ledger row copy
        const rows = root.querySelectorAll<HTMLElement>("[data-tf-ins-row]");
        rows.forEach((row) => {
          const numEls = row.querySelectorAll<HTMLElement>("span.font-mono.font-bold");
          const titleEl = row.querySelector<HTMLElement>("h3");
          const bodyEl = row.querySelector<HTMLElement>("p");
          const thumbEl = row.querySelector<HTMLElement>("a[aria-label]");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: isMobile ? "top 94%" : "top 90%",
              end: isMobile ? "top 58%" : "top 50%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(row, { opacity: 0.16 }, { opacity: 1, duration: 0.35, ease: "none" }, 0);

          if (numEls.length) {
            tl.fromTo(numEls, { color: "#71717a", opacity: 0.2 }, { color: "#00B7FF", opacity: 1, duration: 0.25 }, 0)
              .to(numEls, { opacity: 0.35, duration: 0.1 }, 0.25)
              .to(numEls, { opacity: 1, clearProps: "color", duration: 0.3 }, 0.35);
          }
          if (titleEl) {
            tl.fromTo(
              titleEl,
              { x: isMobile ? 10 : 28, opacity: 0.08, filter: isMobile ? "none" : "blur(4px)" },
              { x: 0, opacity: 1, filter: "blur(0px)", duration: 0.62, ease: "power2.out", clearProps: "filter" },
              0.1
            );
          }
          if (bodyEl) {
            tl.fromTo(
              bodyEl,
              { x: isMobile ? 12 : 34, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.65, ease: "power2.out" },
              0.2
            );
          }
          if (thumbEl) {
            tl.fromTo(
              thumbEl,
              { scale: 0.92, opacity: 0.2 },
              { scale: 1, opacity: 1, duration: 0.65, ease: "power2.out" },
              0.12
            );
          }
        });

        // Act III 2x2 Archive Ledger cards: 3D perspective fold-up
        const closingCards = root.querySelectorAll<HTMLElement>("[data-tf-ins-closing-card]");
        closingCards.forEach((card) => {
          gsap.fromTo(
            card,
            {
              rotateX: isMobile ? 0 : 10,
              y: 22,
              opacity: 0.12,
              transformPerspective: 900,
              transformOrigin: "center top",
            },
            {
              rotateX: 0,
              y: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: isMobile ? "top 94%" : "top 90%",
                end: isMobile ? "top 58%" : "top 52%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // Newsletter dispatch band: ambient glow swell + bilateral settle
        const newsEl = root.querySelector<HTMLElement>("[data-tf-ins-newsletter]");
        if (newsEl) {
          const orb = newsEl.querySelector<HTMLElement>("[data-tf-ins-news-orb]");
          const copy = newsEl.querySelector<HTMLElement>("[data-tf-ins-news-copy]");
          const form = newsEl.querySelector<HTMLElement>("[data-tf-ins-news-form]");

          if (orb) {
            gsap.fromTo(
              orb,
              { scale: 0.72, opacity: 0.25 },
              {
                scale: 1.15,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: newsEl,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: scrubEase,
                  invalidateOnRefresh: true,
                },
              }
            );
          }

          const newsTl = gsap.timeline({
            scrollTrigger: {
              trigger: newsEl,
              start: "top 92%",
              end: "bottom 94%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });
          if (copy) {
            newsTl.fromTo(
              copy,
              { x: isMobile ? 0 : -28, y: isMobile ? 16 : 0, opacity: 0.1 },
              { x: 0, y: 0, opacity: 1, duration: 0.65, ease: "power2.out" },
              0
            );
          }
          if (form) {
            newsTl.fromTo(
              form,
              { x: isMobile ? 0 : 28, y: isMobile ? 16 : 0, opacity: 0.1 },
              { x: 0, y: 0, opacity: 1, duration: 0.65, ease: "power2.out" },
              0.16
            );
          }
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
