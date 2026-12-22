"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ALL_MOTION_SELECTORS = [
  "[data-tf-about-eyebrow]",
  "[data-tf-about-line]",
  "[data-tf-about-lead]",
  "[data-tf-about-divider]",
  "[data-tf-about-pillar]",
  "[data-tf-about-cta]",
  "[data-tf-process-eyebrow]",
  "[data-tf-process-heading]",
  "[data-tf-process-subtitle]",
  "[data-tf-process-list] [data-tf-motion-row]",
  "[data-tf-process-list] [data-tf-motion-row] h3",
  "[data-tf-process-list] [data-tf-motion-row] p",
  "[data-tf-process-index]",
  "[data-tf-why-spine]",
  "[data-tf-why-left-head]",
  "[data-tf-why-left-lead]",
  "[data-tf-why-bullet]",
  "[data-tf-why-right-head]",
  "[data-tf-why-right-body]",
  "[data-tf-who-eyebrow]",
  "[data-tf-who-line]",
  "[data-tf-who-intro]",
  "[data-tf-who-cta]",
  "[data-tf-who-sector]",
  "[data-tf-cap-eyebrow]",
  "[data-tf-cap-heading]",
  "[data-tf-cap-list] [data-tf-motion-row]",
  "[data-tf-cap-list] [data-tf-motion-row] h3",
  "[data-tf-cap-list] [data-tf-motion-row] p",
  "[data-tf-cap-list] [data-tf-motion-row] a",
  "[data-tf-cap-icon]",
  "[data-tf-values-eyebrow]",
  "[data-tf-values-heading]",
  "[data-tf-values-card]",
  "[data-tf-clients-eyebrow]",
  "[data-tf-clients-heading]",
  "[data-tf-clients-intro]",
  "[data-tf-clients-rule]",
  "[data-tf-clients-marquee]",
  "[data-tf-work-eyebrow]",
  "[data-tf-work-heading]",
  "[data-tf-work-intro]",
  "[data-tf-work-media]",
  "[data-tf-work-zoom]",
  "[data-tf-work-parallax]",
  "[data-tf-work-meta]",
  "[data-tf-voices-eyebrow]",
  "[data-tf-voices-heading]",
  "[data-tf-voices-stage]",
  "[data-tf-voices-stage] > *",
  "[data-tf-insights-eyebrow]",
  "[data-tf-insights-heading]",
  "[data-tf-insights-intro]",
  "[data-tf-insights-cta]",
  "[data-tf-insights-card]",
].join(", ");

interface SplitRecord {
  el: HTMLElement;
  originalHtml: string;
  words: HTMLSpanElement[];
}

/**
 * Clean, reversible word splitter for scroll-lit paragraphs and word blur-ins.
 * Preserves spaces and restores exact original markup on cleanup so React
 * StrictMode double-mounts and HMR never duplicate spans.
 */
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
      span.style.willChange = "opacity, transform, filter";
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
 * Homepage Scroll-Scrubbed Cinematic Motion System (Hero & section polarity fades untouched).
 *
 * Every non-hero section uses ONE distinct motion signature bound 1:1 to scroll
 * via `scrub` — pausing mid-frame whenever the user stops scrolling, continuing
 * smoothly on resume, and rewinding naturally when scrolling upward.
 *
 * End offsets are calibrated so every heading, body paragraph, row, and CTA
 * reaches 100% crisp full contrast well before centering for comfortable reading.
 */
export function useHomepageMotion(containerRef: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const splitRecords: SplitRecord[] = [];

    const setImmediateVisible = () => {
      restoreSplits(splitRecords);
      const elements = root.querySelectorAll<HTMLElement>(ALL_MOTION_SELECTORS);
      gsap.set(elements, {
        clearProps: "transform,opacity,clipPath,filter,letterSpacing,color,textShadow",
      });
    };

    if (reducedMotionQuery.matches) {
      setImmediateVisible();
      return;
    }

    const mm = gsap.matchMedia();

    const buildMotionScene = (isMobile: boolean) => {
      restoreSplits(splitRecords);

      const scrubEase = isMobile ? 0.45 : 0.75;

      // Keep existing hero ambient glow scrub untouched
      const heroGlow = root.querySelector<HTMLElement>("[data-tf-hero-glow]");
      if (heroGlow) {
        gsap.to(heroGlow, {
          y: isMobile ? 28 : 54,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: heroGlow.parentElement || heroGlow,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      }

      // ── 1. #about-triads-future — Scroll-Lit Reading Paragraph ──
      const aboutEl = root.querySelector<HTMLElement>("#about-triads-future");
      if (aboutEl) {
        const eyebrow = aboutEl.querySelector<HTMLElement>("[data-tf-about-eyebrow]");
        const lines = aboutEl.querySelectorAll<HTMLElement>("[data-tf-about-line]");
        const lead = aboutEl.querySelector<HTMLElement>("[data-tf-about-lead]");
        const dividers = aboutEl.querySelectorAll<HTMLElement>("[data-tf-about-divider]");
        const pillars = aboutEl.querySelectorAll<HTMLElement>("[data-tf-about-pillar]");
        const cta = aboutEl.querySelector<HTMLElement>("[data-tf-about-cta]");

        const headTl = gsap.timeline({
          scrollTrigger: {
            trigger: aboutEl,
            start: isMobile ? "top 92%" : "top 88%",
            end: isMobile ? "top 34%" : "top 26%",
            scrub: scrubEase,
            invalidateOnRefresh: true,
          },
        });

        if (eyebrow) {
          headTl.fromTo(
            eyebrow,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, ease: "none" },
            0
          );
        }
        if (lines.length) {
          headTl.fromTo(
            lines,
            { yPercent: 108, opacity: 0.1 },
            { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.14, ease: "power2.out" },
            0.06
          );
        }

        // Scroll-lit word-by-word illumination on the About lead paragraph
        if (lead) {
          const split = splitElementWords(lead);
          splitRecords.push(split);

          const litTl = gsap.timeline({
            scrollTrigger: {
              trigger: lead,
              start: isMobile ? "top 88%" : "top 82%",
              end: isMobile ? "bottom 50%" : "bottom 46%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });

          split.words.forEach((word, i) => {
            litTl.fromTo(
              word,
              { opacity: 0.18, color: "#71717a" },
              {
                opacity: 1,
                color: "#F4F4F5",
                duration: 0.25,
                ease: "none",
              },
              i * 0.05
            );
          });
        }

        if (dividers.length || pillars.length) {
          const pillarTl = gsap.timeline({
            scrollTrigger: {
              trigger: dividers[0] || pillars[0],
              start: "top 90%",
              end: "bottom 46%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });

          dividers.forEach((div, idx) => {
            pillarTl.fromTo(
              div,
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 0.45, ease: "power2.out" },
              idx * 0.22
            );
          });

          pillars.forEach((pillar, idx) => {
            pillarTl.fromTo(
              pillar,
              { y: 20, opacity: 0.08 },
              { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
              idx * 0.22 + 0.08
            );
          });
        }

        if (cta) {
          gsap.fromTo(
            cta,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: cta,
                start: "top 94%",
                end: "top 68%",
                scrub: scrubEase,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      }

      // ── 2. #our-process — Blur-In Heading + Highlight-Flicker Indices + Swept Body Copy ──
      const processEl = root.querySelector<HTMLElement>("#our-process");
      if (processEl) {
        const eyebrow = processEl.querySelector<HTMLElement>("[data-tf-process-eyebrow]");
        const heading = processEl.querySelector<HTMLElement>("[data-tf-process-heading]");
        const subtitle = processEl.querySelector<HTMLElement>("[data-tf-process-subtitle]");
        const rows = processEl.querySelectorAll<HTMLElement>(
          "[data-tf-process-list] [data-tf-motion-row]"
        );

        const headTl = gsap.timeline({
          scrollTrigger: {
            trigger: processEl,
            start: "top 90%",
            end: "top 34%",
            scrub: scrubEase,
            invalidateOnRefresh: true,
          },
        });

        if (eyebrow) {
          headTl.fromTo(
            eyebrow,
            { x: -16, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.35, ease: "none" },
            0
          );
        }
        if (heading) {
          headTl.fromTo(
            heading,
            {
              filter: isMobile ? "blur(6px)" : "blur(11px)",
              opacity: 0.14,
              y: 18,
            },
            {
              filter: "blur(0px)",
              opacity: 1,
              y: 0,
              duration: 0.72,
              ease: "power2.out",
              clearProps: "filter",
            },
            0.05
          );
        }
        if (subtitle) {
          headTl.fromTo(
            subtitle,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
            0.35
          );
        }

        // Per-row scrubbed choreography animating INDEX (highlight flicker), TITLE, AND BODY
        rows.forEach((row) => {
          const indexEl = row.querySelector<HTMLElement>("[data-tf-process-index]");
          const titleEl = row.querySelector<HTMLElement>("h3");
          const bodyEl = row.querySelector<HTMLElement>("p");

          const rowTl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: isMobile ? "top 92%" : "top 88%",
              end: isMobile ? "top 58%" : "top 50%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });

          rowTl.fromTo(
            row,
            { opacity: 0.15 },
            { opacity: 1, duration: 0.35, ease: "none" },
            0
          );

          if (indexEl) {
            // Crisp highlight flicker pulse as the numbered step enters focus
            rowTl
              .fromTo(
                indexEl,
                { opacity: 0.12, x: isMobile ? -8 : -18, color: "#71717a" },
                { opacity: 0.9, x: -4, color: "#00B7FF", duration: 0.25, ease: "none" },
                0
              )
              .to(
                indexEl,
                { opacity: 0.35, color: "#1677FF", duration: 0.12, ease: "none" },
                0.25
              )
              .to(
                indexEl,
                { opacity: 1, x: 0, color: "#00B7FF", duration: 0.22, ease: "power2.out" },
                0.37
              )
              .to(
                indexEl,
                { clearProps: "color", duration: 0.35, ease: "none" },
                0.65
              );
          }

          if (titleEl) {
            rowTl.fromTo(
              titleEl,
              {
                x: isMobile ? 10 : 28,
                opacity: 0.08,
                filter: isMobile ? "none" : "blur(4px)",
              },
              {
                x: 0,
                opacity: 1,
                filter: "blur(0px)",
                duration: 0.65,
                ease: "power2.out",
                clearProps: "filter",
              },
              0.12
            );
          }

          if (bodyEl) {
            rowTl.fromTo(
              bodyEl,
              {
                x: isMobile ? 14 : 36,
                opacity: 0,
                filter: isMobile ? "none" : "blur(5px)",
              },
              {
                x: 0,
                opacity: 1,
                filter: "blur(0px)",
                duration: 0.72,
                ease: "power2.out",
                clearProps: "filter",
              },
              0.22
            );
          }
        });
      }

      // ── 3. #why-triads-future — Fly-Through Bilateral Spine Convergence ──
      const whyEl = root.querySelector<HTMLElement>("#why-triads-future");
      if (whyEl) {
        const spine = whyEl.querySelector<HTMLElement>("[data-tf-why-spine]");
        const leftHead = whyEl.querySelector<HTMLElement>("[data-tf-why-left-head]");
        const leftLead = whyEl.querySelector<HTMLElement>("[data-tf-why-left-lead]");
        const bullets = whyEl.querySelectorAll<HTMLElement>("[data-tf-why-bullet]");
        const rightHead = whyEl.querySelector<HTMLElement>("[data-tf-why-right-head]");
        const rightBody = whyEl.querySelectorAll<HTMLElement>("[data-tf-why-right-body]");

        const whyTl = gsap.timeline({
          scrollTrigger: {
            trigger: whyEl,
            start: "top 90%",
            end: isMobile ? "center 52%" : "center 56%",
            scrub: scrubEase,
            invalidateOnRefresh: true,
          },
        });

        if (spine && !isMobile) {
          whyTl.fromTo(
            spine,
            { scaleY: 0, transformOrigin: "top center", opacity: 0.3 },
            { scaleY: 1, opacity: 1, duration: 0.9, ease: "power2.inOut" },
            0
          );
        }

        if (leftHead) {
          whyTl.fromTo(
            leftHead,
            isMobile ? { y: 26, opacity: 0 } : { x: -42, opacity: 0, scale: 0.96 },
            { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.65, ease: "power2.out" },
            0.04
          );
        }
        if (leftLead) {
          whyTl.fromTo(
            leftLead,
            isMobile ? { y: 20, opacity: 0 } : { x: -30, opacity: 0 },
            { x: 0, y: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
            0.18
          );
        }
        if (bullets.length) {
          whyTl.fromTo(
            bullets,
            isMobile ? { y: 18, opacity: 0 } : { x: -24, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.1,
              ease: "power2.out",
            },
            0.3
          );
        }
        if (rightHead) {
          whyTl.fromTo(
            rightHead,
            isMobile ? { y: 26, opacity: 0 } : { x: 42, opacity: 0, scale: 0.96 },
            { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.65, ease: "power2.out" },
            isMobile ? 0.4 : 0.12
          );
        }
        if (rightBody.length) {
          whyTl.fromTo(
            rightBody,
            isMobile ? { y: 18, opacity: 0 } : { x: 28, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.12,
              ease: "power2.out",
            },
            isMobile ? 0.52 : 0.34
          );
        }
      }

      // ── 4. #who-we-help — Aperture Rise + Sequential Sector Focus ──
      const whoEl = root.querySelector<HTMLElement>("#who-we-help");
      if (whoEl) {
        const eyebrow = whoEl.querySelector<HTMLElement>("[data-tf-who-eyebrow]");
        const lines = whoEl.querySelectorAll<HTMLElement>("[data-tf-who-line]");
        const intro = whoEl.querySelector<HTMLElement>("[data-tf-who-intro]");
        const cta = whoEl.querySelector<HTMLElement>("[data-tf-who-cta]");
        const sectors = whoEl.querySelectorAll<HTMLElement>("[data-tf-who-sector]");

        const whoTl = gsap.timeline({
          scrollTrigger: {
            trigger: whoEl,
            start: "top 90%",
            end: isMobile ? "center 48%" : "center 56%",
            scrub: scrubEase,
            invalidateOnRefresh: true,
          },
        });

        if (eyebrow) {
          whoTl.fromTo(
            eyebrow,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.3, ease: "none" },
            0
          );
        }
        if (lines.length) {
          whoTl.fromTo(
            lines,
            { yPercent: 108, opacity: 0.1 },
            { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: "power2.out" },
            0.06
          );
        }
        if (intro) {
          whoTl.fromTo(
            intro,
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
            0.22
          );
        }
        if (cta) {
          whoTl.fromTo(
            cta,
            { x: isMobile ? 0 : 24, y: isMobile ? 14 : 0, opacity: 0 },
            { x: 0, y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
            0.28
          );
        }
        if (sectors.length) {
          whoTl.fromTo(
            sectors,
            {
              y: 34,
              opacity: 0,
              clipPath: "inset(22% 0% 0% 0%)",
            },
            {
              y: 0,
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.55,
              stagger: 0.1,
              ease: "power2.out",
              clearProps: "clipPath",
            },
            0.35
          );
        }
      }

      // ── 5. #our-capabilities — Tracking Settle + 3D Depth Cascade (Icon + Title + Body + Link) ──
      const capEl = root.querySelector<HTMLElement>("#our-capabilities");
      if (capEl) {
        const eyebrow = capEl.querySelector<HTMLElement>("[data-tf-cap-eyebrow]");
        const heading = capEl.querySelector<HTMLElement>("[data-tf-cap-heading]");
        const rows = capEl.querySelectorAll<HTMLElement>(
          "[data-tf-cap-list] [data-tf-motion-row]"
        );

        const capHeadTl = gsap.timeline({
          scrollTrigger: {
            trigger: capEl,
            start: "top 90%",
            end: "top 34%",
            scrub: scrubEase,
            invalidateOnRefresh: true,
          },
        });

        if (eyebrow) {
          capHeadTl.fromTo(
            eyebrow,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, ease: "none" },
            0
          );
        }
        if (heading) {
          capHeadTl.fromTo(
            heading,
            {
              opacity: 0.1,
              y: 28,
              letterSpacing: isMobile ? "0.015em" : "0.04em",
            },
            {
              opacity: 1,
              y: 0,
              letterSpacing: "-0.025em",
              duration: 0.85,
              ease: "power2.out",
              clearProps: "letterSpacing",
            },
            0.05
          );
        }

        // Every single capability row animates its ICON, TITLE, BODY COPY, and LINK in sync with scroll
        rows.forEach((row) => {
          const iconEl = row.querySelector<HTMLElement>("[data-tf-cap-icon]");
          const titleEl = row.querySelector<HTMLElement>("h3");
          const bodyEl = row.querySelector<HTMLElement>("p");
          const linkEl = row.querySelector<HTMLElement>("a");

          const rowTl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: isMobile ? "top 94%" : "top 90%",
              end: isMobile ? "top 60%" : "top 52%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });

          rowTl.fromTo(
            row,
            {
              rotateX: isMobile ? 0 : 12,
              y: 22,
              opacity: 0.1,
              transformPerspective: 900,
              transformOrigin: "center top",
            },
            {
              rotateX: 0,
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: "power2.out",
            },
            0
          );

          if (iconEl) {
            rowTl.fromTo(
              iconEl,
              { scale: 0.45, rotate: -35, opacity: 0 },
              { scale: 1, rotate: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
              0.08
            );
          }

          if (titleEl) {
            rowTl.fromTo(
              titleEl,
              { x: isMobile ? 8 : 20, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
              0.12
            );
          }

          if (bodyEl) {
            rowTl.fromTo(
              bodyEl,
              { y: 14, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.58, ease: "power2.out" },
              0.2
            );
          }

          if (linkEl) {
            rowTl.fromTo(
              linkEl,
              { x: isMobile ? 0 : -16, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
              0.28
            );
          }
        });
      }

      // ── 6. #our-values — Cinema Defocus Blur-In + Center-Out Bloom ──
      const valuesEl = root.querySelector<HTMLElement>("#our-values");
      if (valuesEl) {
        const eyebrow = valuesEl.querySelector<HTMLElement>("[data-tf-values-eyebrow]");
        const heading = valuesEl.querySelector<HTMLElement>("[data-tf-values-heading]");
        const cards = valuesEl.querySelectorAll<HTMLElement>("[data-tf-values-card]");

        const valuesTl = gsap.timeline({
          scrollTrigger: {
            trigger: valuesEl,
            start: "top 90%",
            end: isMobile ? "center 48%" : "center 56%",
            scrub: scrubEase,
            invalidateOnRefresh: true,
          },
        });

        if (eyebrow) {
          valuesTl.fromTo(
            eyebrow,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.3, ease: "none" },
            0
          );
        }
        if (heading) {
          valuesTl.fromTo(
            heading,
            {
              filter: isMobile ? "blur(6px)" : "blur(12px)",
              scale: 1.04,
              opacity: 0.12,
            },
            {
              filter: "blur(0px)",
              scale: 1,
              opacity: 1,
              duration: 0.72,
              ease: "power2.out",
              clearProps: "filter",
            },
            0.05
          );
        }
        if (cards.length) {
          valuesTl.fromTo(
            cards,
            { scale: 0.88, y: 26, opacity: 0 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.62,
              stagger: { each: 0.12, from: "center" },
              ease: "power2.out",
            },
            0.3
          );
        }
      }

      // ── 7. #trusted-clients — Horizon Line Draw + Scrubbed Track Glide ──
      const clientsEl = root.querySelector<HTMLElement>("#trusted-clients");
      if (clientsEl) {
        const eyebrow = clientsEl.querySelector<HTMLElement>("[data-tf-clients-eyebrow]");
        const heading = clientsEl.querySelector<HTMLElement>("[data-tf-clients-heading]");
        const intro = clientsEl.querySelector<HTMLElement>("[data-tf-clients-intro]");
        const rule = clientsEl.querySelector<HTMLElement>("[data-tf-clients-rule]");
        const marquee = clientsEl.querySelector<HTMLElement>("[data-tf-clients-marquee]");

        const clientsTl = gsap.timeline({
          scrollTrigger: {
            trigger: clientsEl,
            start: "top 92%",
            end: "top 40%",
            scrub: scrubEase,
            invalidateOnRefresh: true,
          },
        });

        if (eyebrow) {
          clientsTl.fromTo(eyebrow, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0);
        }
        if (heading) {
          clientsTl.fromTo(
            heading,
            { yPercent: 105, opacity: 0.1 },
            { yPercent: 0, opacity: 1, duration: 0.65, ease: "power2.out" },
            0.06
          );
        }
        if (intro) {
          clientsTl.fromTo(
            intro,
            { x: isMobile ? 0 : 20, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
            0.2
          );
        }
        if (rule) {
          clientsTl.fromTo(
            rule,
            { scaleX: 0, transformOrigin: "center center" },
            { scaleX: 1, duration: 0.75, ease: "power2.inOut" },
            0.12
          );
        }
        if (marquee) {
          clientsTl.fromTo(
            marquee,
            { opacity: 0.1, y: 18 },
            { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" },
            0.22
          );
        }
      }

      // ── 8. #featured-work — Aperture Shutter Reveal + Opposite-Flow Parallax ──
      const workEl = root.querySelector<HTMLElement>("#featured-work");
      if (workEl) {
        const eyebrow = workEl.querySelector<HTMLElement>("[data-tf-work-eyebrow]");
        const heading = workEl.querySelector<HTMLElement>("[data-tf-work-heading]");
        const intro = workEl.querySelector<HTMLElement>("[data-tf-work-intro]");

        const workHeadTl = gsap.timeline({
          scrollTrigger: {
            trigger: workEl,
            start: "top 90%",
            end: "top 38%",
            scrub: scrubEase,
            invalidateOnRefresh: true,
          },
        });

        if (eyebrow) {
          workHeadTl.fromTo(eyebrow, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0);
        }
        if (heading) {
          workHeadTl.fromTo(
            heading,
            { yPercent: 108, opacity: 0.1 },
            { yPercent: 0, opacity: 1, duration: 0.68, ease: "power2.out" },
            0.06
          );
        }
        if (intro) {
          workHeadTl.fromTo(
            intro,
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
            0.26
          );
        }

        const cards = workEl.querySelectorAll<HTMLElement>("[data-tf-work-card]");
        cards.forEach((card) => {
          const media = card.querySelector<HTMLElement>("[data-tf-work-media]");
          const zoom = card.querySelector<HTMLElement>("[data-tf-work-zoom]");
          const parallax = card.querySelector<HTMLElement>("[data-tf-work-parallax]");
          const metas = card.querySelectorAll<HTMLElement>("[data-tf-work-meta]");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              end: isMobile ? "top 40%" : "top 34%",
              scrub: scrubEase,
              invalidateOnRefresh: true,
            },
          });

          if (media) {
            tl.fromTo(
              media,
              { clipPath: "inset(12% 0% 12% 0%)", opacity: 0.25 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: 0.85,
                ease: "power2.out",
                clearProps: "clipPath",
              },
              0
            );
          }
          if (zoom) {
            tl.fromTo(
              zoom,
              { scale: 1.12 },
              { scale: 1, duration: 0.9, ease: "power2.out" },
              0
            );
          }
          if (metas.length) {
            tl.fromTo(
              metas,
              { y: 26, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.55, stagger: 0.1, ease: "power2.out" },
              0.12
            );
          }

          if (parallax) {
            const range = isMobile ? 3.5 : 7;
            gsap.fromTo(
              parallax,
              { yPercent: -range },
              {
                yPercent: range,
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
      }

      // ── 9. #client-voices — Studio Deck Fan-Out (Keeps Interactive Slider Intact) ──
      const voicesEl = root.querySelector<HTMLElement>("#client-voices");
      if (voicesEl) {
        const eyebrow = voicesEl.querySelector<HTMLElement>("[data-tf-voices-eyebrow]");
        const heading = voicesEl.querySelector<HTMLElement>("[data-tf-voices-heading]");
        const stage = voicesEl.querySelector<HTMLElement>("[data-tf-voices-stage]");

        const voicesTl = gsap.timeline({
          scrollTrigger: {
            trigger: voicesEl,
            start: "top 92%",
            end: isMobile ? "top 40%" : "top 34%",
            scrub: scrubEase,
            invalidateOnRefresh: true,
          },
        });

        if (eyebrow) {
          voicesTl.fromTo(eyebrow, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0);
        }
        if (heading) {
          voicesTl.fromTo(
            heading,
            { yPercent: 105, opacity: 0.1 },
            { yPercent: 0, opacity: 1, duration: 0.65, ease: "power2.out" },
            0.05
          );
        }
        if (stage) {
          const children = Array.from(stage.children) as HTMLElement[];
          if (children.length === 3 && !isMobile) {
            // Left card fans gently from center-left, active rises in focus, right fans from center-right
            voicesTl.fromTo(
              children[0],
              { x: 42, scale: 0.92, opacity: 0 },
              { x: 0, scale: 1, opacity: 0.4, duration: 0.75, ease: "power2.out", clearProps: "opacity" },
              0.2
            );
            voicesTl.fromTo(
              children[1],
              { scale: 0.92, y: 26, opacity: 0.1 },
              { scale: 1, y: 0, opacity: 1, duration: 0.75, ease: "power2.out" },
              0.12
            );
            voicesTl.fromTo(
              children[2],
              { x: -42, scale: 0.92, opacity: 0 },
              { x: 0, scale: 1, opacity: 0.4, duration: 0.75, ease: "power2.out", clearProps: "opacity" },
              0.2
            );
          } else {
            voicesTl.fromTo(
              stage,
              { scale: 0.95, y: 24, opacity: 0.1 },
              { scale: 1, y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
              0.15
            );
          }
        }
      }

      // ── 10. #latest-insights — Varied-Depth Magazine Shelf + Scrub Image Zoom ──
      const insightsEl = root.querySelector<HTMLElement>("#latest-insights");
      if (insightsEl) {
        const eyebrow = insightsEl.querySelector<HTMLElement>("[data-tf-insights-eyebrow]");
        const heading = insightsEl.querySelector<HTMLElement>("[data-tf-insights-heading]");
        const intro = insightsEl.querySelector<HTMLElement>("[data-tf-insights-intro]");
        const cta = insightsEl.querySelector<HTMLElement>("[data-tf-insights-cta]");
        const cards = insightsEl.querySelectorAll<HTMLElement>("[data-tf-insights-card]");

        const insightsTl = gsap.timeline({
          scrollTrigger: {
            trigger: insightsEl,
            start: "top 92%",
            end: isMobile ? "center 48%" : "center 58%",
            scrub: scrubEase,
            invalidateOnRefresh: true,
          },
        });

        if (eyebrow) {
          insightsTl.fromTo(eyebrow, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0);
        }
        if (heading) {
          insightsTl.fromTo(
            heading,
            { yPercent: 105, opacity: 0.1 },
            { yPercent: 0, opacity: 1, duration: 0.65, ease: "power2.out" },
            0.05
          );
        }
        if (intro) {
          insightsTl.fromTo(
            intro,
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
            0.18
          );
        }
        if (cta) {
          insightsTl.fromTo(
            cta,
            { x: isMobile ? 0 : 20, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
            0.24
          );
        }
        if (cards.length) {
          const offsets = isMobile ? [26, 26, 26] : [30, 54, 38];
          cards.forEach((card, idx) => {
            insightsTl.fromTo(
              card,
              { y: offsets[idx] ?? 32, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.72, ease: "power2.out" },
              0.2 + idx * 0.08
            );

            const img = card.querySelector("img");
            if (img) {
              gsap.fromTo(
                img,
                { scale: 1.0 },
                {
                  scale: 1.08,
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
        }
      }
    };

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const isMobile = Boolean(context.conditions?.isMobile);
        buildMotionScene(isMobile);
      }
    );

    const handleMotionChange = () => {
      if (reducedMotionQuery.matches) {
        mm.revert();
        setImmediateVisible();
      }
    };

    reducedMotionQuery.addEventListener("change", handleMotionChange);
    const refreshId = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(refreshId);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
      mm.revert();
      restoreSplits(splitRecords);
    };
  }, [containerRef]);
}
