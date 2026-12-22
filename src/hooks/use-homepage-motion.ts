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
  "[data-tf-cap-intro]",
  "[data-tf-cap-list] [data-tf-motion-row]",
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
  "[data-tf-voices-intro]",
  "[data-tf-voices-rule]",
  "[data-tf-voices-stage]",
  "[data-tf-insights-eyebrow]",
  "[data-tf-insights-heading]",
  "[data-tf-insights-intro]",
  "[data-tf-insights-cta]",
  "[data-tf-insights-card]",
].join(", ");

/**
 * Orchestrates 7 distinct, studio-directed homepage section motion identities
 * (#about-triads-future through #featured-work) using GSAP + ScrollTrigger.
 *
 * Design principles:
 * - Intentional overlapping choreography: supporting text and visuals begin entering
 *   while the heading is mid-motion rather than stalling until headings finish.
 * - Distinct motion language per section calibrated to layout geometry & light/dark polarity.
 * - Responsive calibration via gsap.matchMedia() (tighter timings & safe vertical offsets on mobile).
 * - Reversible viewport scroll behavior (`play none none reverse`) + instant reduced-motion fallback.
 */
export function useHomepageMotion(containerRef: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const setImmediateVisible = () => {
      const elements = root.querySelectorAll<HTMLElement>(ALL_MOTION_SELECTORS);
      gsap.set(elements, {
        clearProps: "transform,opacity,clipPath",
      });
    };

    if (reducedMotionQuery.matches) {
      setImmediateVisible();
      return;
    }

    const mm = gsap.matchMedia();

    const buildMotionScene = (isMobile: boolean) => {
      const startTrigger = isMobile ? "top 92%" : "top 88%";
      const cardTrigger = isMobile ? "top 93%" : "top 90%";

      const createSectionTimeline = (triggerEl: Element | null, start = startTrigger) => {
        if (!triggerEl) return null;
        return gsap.timeline({
          scrollTrigger: {
            trigger: triggerEl,
            start,
            once: true,
            invalidateOnRefresh: true,
          },
        });
      };

      // Continuous subtle parallax drift on Hero atmospheric glow orb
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

      // ── 1. #about-triads-future: Asymmetric Architectural Line Mask & Divider Draw ──
      const aboutEl = root.querySelector("#about-triads-future");
      const aboutTl = createSectionTimeline(aboutEl);
      if (aboutTl && aboutEl) {
        const eyebrow = aboutEl.querySelector("[data-tf-about-eyebrow]");
        const lines = aboutEl.querySelectorAll("[data-tf-about-line]");
        const lead = aboutEl.querySelector("[data-tf-about-lead]");
        const dividers = aboutEl.querySelectorAll("[data-tf-about-divider]");
        const pillars = aboutEl.querySelectorAll("[data-tf-about-pillar]");
        const cta = aboutEl.querySelector("[data-tf-about-cta]");

        if (eyebrow) {
          aboutTl.fromTo(
            eyebrow,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
            0
          );
        }
        if (lines.length) {
          aboutTl.fromTo(
            lines,
            { yPercent: 108, opacity: 0.15 },
            {
              yPercent: 0,
              opacity: 1,
              duration: isMobile ? 0.62 : 0.72,
              stagger: 0.085,
              ease: "power4.out",
            },
            0.04
          );
        }
        if (lead) {
          aboutTl.fromTo(
            lead,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.48, ease: "power3.out" },
            0.08
          );
        }
        if (dividers.length) {
          aboutTl.fromTo(
            dividers,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.46,
              stagger: 0.045,
              ease: "power3.inOut",
            },
            0.12
          );
        }
        if (pillars.length) {
          aboutTl.fromTo(
            pillars,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.44,
              stagger: isMobile ? 0.04 : 0.05,
              ease: "power3.out",
            },
            0.16
          );
        }
        if (cta) {
          aboutTl.fromTo(
            cta,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
            0.24
          );
        }
      }

      // ── 2. #our-process: Editorial Horizontal Aperture + Metric Row Cascade ──
      const processEl = root.querySelector("#our-process");
      const processTl = createSectionTimeline(processEl);
      if (processTl && processEl) {
        const eyebrow = processEl.querySelector("[data-tf-process-eyebrow]");
        const heading = processEl.querySelector("[data-tf-process-heading]");
        const subtitle = processEl.querySelector("[data-tf-process-subtitle]");
        const rows = processEl.querySelectorAll("[data-tf-process-list] [data-tf-motion-row]");
        const indices = processEl.querySelectorAll("[data-tf-process-index]");

        if (eyebrow) {
          processTl.fromTo(
            eyebrow,
            { opacity: 0, x: isMobile ? 0 : -12, y: isMobile ? 10 : 0 },
            { opacity: 1, x: 0, y: 0, duration: 0.45, ease: "power3.out" },
            0
          );
        }
        if (heading) {
          processTl.fromTo(
            heading,
            {
              clipPath: "inset(0% 100% 0% 0%)",
              x: isMobile ? -10 : -22,
              opacity: 0.2,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              x: 0,
              opacity: 1,
              duration: isMobile ? 0.65 : 0.76,
              ease: "power3.out",
              clearProps: "clipPath",
            },
            0.04
          );
        }
        if (subtitle) {
          processTl.fromTo(
            subtitle,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" },
            0.1
          );
        }
        if (rows.length) {
          processTl.fromTo(
            rows,
            {
              clipPath: "inset(0% 100% 0% 0%)",
              x: isMobile ? -8 : -14,
              opacity: 0.12,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              x: 0,
              opacity: 1,
              duration: isMobile ? 0.46 : 0.54,
              stagger: isMobile ? 0.04 : 0.05,
              ease: "expo.out",
              clearProps: "clipPath",
            },
            0.14
          );
        }
        if (indices.length) {
          processTl.fromTo(
            indices,
            { yPercent: 40, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.4,
              stagger: isMobile ? 0.04 : 0.05,
              ease: "power3.out",
            },
            0.16
          );
        }
      }

      // ── 3. #why-triads-future: Centered Spine Draw + Bilateral Converge ──
      const whyEl = root.querySelector("#why-triads-future");
      const whyTl = createSectionTimeline(whyEl);
      if (whyTl && whyEl) {
        const spine = whyEl.querySelector("[data-tf-why-spine]");
        const leftHead = whyEl.querySelector("[data-tf-why-left-head]");
        const leftLead = whyEl.querySelector("[data-tf-why-left-lead]");
        const bullets = whyEl.querySelectorAll("[data-tf-why-bullet]");
        const rightHead = whyEl.querySelector("[data-tf-why-right-head]");
        const rightBody = whyEl.querySelectorAll("[data-tf-why-right-body]");

        if (spine && !isMobile) {
          whyTl.fromTo(
            spine,
            { scaleY: 0, transformOrigin: "top center", opacity: 0.4 },
            { scaleY: 1, opacity: 1, duration: 0.72, ease: "power3.inOut" },
            0.06
          );
        }
        if (leftHead) {
          whyTl.fromTo(
            leftHead,
            isMobile ? { y: 16, opacity: 0 } : { x: -20, opacity: 0 },
            { x: 0, y: 0, opacity: 1, duration: 0.62, ease: "power3.out" },
            0
          );
        }
        if (leftLead) {
          whyTl.fromTo(
            leftLead,
            isMobile ? { y: 14, opacity: 0 } : { x: -14, opacity: 0 },
            { x: 0, y: 0, opacity: 1, duration: 0.56, ease: "power3.out" },
            0.14
          );
        }
        if (bullets.length) {
          whyTl.fromTo(
            bullets,
            isMobile ? { y: 12, opacity: 0 } : { x: -12, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.48,
              stagger: 0.055,
              ease: "power3.out",
            },
            0.22
          );
        }
        if (rightHead) {
          whyTl.fromTo(
            rightHead,
            isMobile ? { y: 16, opacity: 0 } : { x: 20, opacity: 0 },
            { x: 0, y: 0, opacity: 1, duration: 0.62, ease: "power3.out" },
            isMobile ? 0.28 : 0.1
          );
        }
        if (rightBody.length) {
          whyTl.fromTo(
            rightBody,
            isMobile ? { y: 12, opacity: 0 } : { x: 14, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.54,
              stagger: 0.06,
              ease: "power3.out",
            },
            isMobile ? 0.36 : 0.22
          );
        }
      }

      // ── 4. #who-we-help: Header Clip Rise + Crisp Left-to-Right Grid Stagger ──
      const whoEl = root.querySelector("#who-we-help");
      const whoTl = createSectionTimeline(whoEl);
      if (whoTl && whoEl) {
        const eyebrow = whoEl.querySelector("[data-tf-who-eyebrow]");
        const lines = whoEl.querySelectorAll("[data-tf-who-line]");
        const intro = whoEl.querySelector("[data-tf-who-intro]");
        const cta = whoEl.querySelector("[data-tf-who-cta]");
        const sectors = whoEl.querySelectorAll("[data-tf-who-sector]");

        if (eyebrow) {
          whoTl.fromTo(
            eyebrow,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.44, ease: "power3.out" },
            0
          );
        }
        if (lines.length) {
          whoTl.fromTo(
            lines,
            { yPercent: 105, opacity: 0.15 },
            {
              yPercent: 0,
              opacity: 1,
              duration: isMobile ? 0.58 : 0.68,
              stagger: 0.08,
              ease: "power4.out",
            },
            0.04
          );
        }
        if (intro) {
          whoTl.fromTo(
            intro,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.44, ease: "power3.out" },
            0.09
          );
        }
        if (cta) {
          whoTl.fromTo(
            cta,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
            0.13
          );
        }
        if (sectors.length) {
          whoTl.fromTo(
            sectors,
            {
              clipPath: "inset(16% 0% 0% 0%)",
              scale: 0.96,
              y: 14,
              opacity: 0,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.48,
              stagger: isMobile ? 0.04 : { each: 0.045, from: "start" },
              ease: "power4.out",
              clearProps: "clipPath",
            },
            0.16
          );
        }
      }

      // ── 5. #our-capabilities: Depth Lift + Icon-Led Row Wave ──
      const capEl = root.querySelector("#our-capabilities");
      const capTl = createSectionTimeline(capEl);
      if (capTl && capEl) {
        const eyebrow = capEl.querySelector("[data-tf-cap-eyebrow]");
        const heading = capEl.querySelector("[data-tf-cap-heading]");
        const intro = capEl.querySelector("[data-tf-cap-intro]");
        const rows = capEl.querySelectorAll("[data-tf-cap-list] [data-tf-motion-row]");
        const icons = capEl.querySelectorAll("[data-tf-cap-icon]");

        if (eyebrow) {
          capTl.fromTo(
            eyebrow,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" },
            0
          );
        }
        if (heading) {
          capTl.fromTo(
            heading,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.68, ease: "power3.out" },
            0.04
          );
        }
        if (intro) {
          capTl.fromTo(
            intro,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" },
            0.09
          );
        }
        if (rows.length) {
          capTl.fromTo(
            rows,
            {
              y: 16,
              rotateX: isMobile ? 0 : 10,
              transformPerspective: 800,
              transformOrigin: "top center",
              opacity: 0,
            },
            {
              y: 0,
              rotateX: 0,
              opacity: 1,
              duration: 0.46,
              stagger: isMobile ? 0.032 : 0.04,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.13
          );
        }
        if (icons.length) {
          capTl.fromTo(
            icons,
            { scale: 0.68, rotate: -14, opacity: 0 },
            {
              scale: 1,
              rotate: 0,
              opacity: 1,
              duration: 0.4,
              stagger: isMobile ? 0.032 : 0.04,
              ease: "back.out(1.8)",
            },
            0.15
          );
        }
      }

      // ── 6. #our-values: Symmetric Center Equilibrium ──
      const valuesEl = root.querySelector("#our-values");
      const valuesTl = createSectionTimeline(valuesEl);
      if (valuesTl && valuesEl) {
        const eyebrow = valuesEl.querySelector("[data-tf-values-eyebrow]");
        const heading = valuesEl.querySelector("[data-tf-values-heading]");
        const cards = valuesEl.querySelectorAll("[data-tf-values-card]");

        if (eyebrow) {
          valuesTl.fromTo(
            eyebrow,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.44, ease: "power3.out" },
            0
          );
        }
        if (heading) {
          valuesTl.fromTo(
            heading,
            {
              clipPath: "inset(0% 18% 0% 18%)",
              y: 14,
              opacity: 0.15,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: "power3.out",
              clearProps: "clipPath",
            },
            0.04
          );
        }
        if (cards.length) {
          valuesTl.fromTo(
            cards,
            {
              clipPath: "inset(8% 8% 8% 8%)",
              scale: 0.94,
              y: 14,
              opacity: 0,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: isMobile ? 0.04 : { each: 0.05, from: "center" },
              ease: "power3.out",
              clearProps: "clipPath",
            },
            0.12
          );
        }
      }

      // ── 6B. #trusted-clients: Editorial Hairline Rule + Ribbon Stage Lift ──
      const clientsEl = root.querySelector("#trusted-clients");
      const clientsTl = createSectionTimeline(clientsEl);
      if (clientsTl && clientsEl) {
        const eyebrow = clientsEl.querySelector("[data-tf-clients-eyebrow]");
        const heading = clientsEl.querySelector("[data-tf-clients-heading]");
        const intro = clientsEl.querySelector("[data-tf-clients-intro]");
        const rule = clientsEl.querySelector("[data-tf-clients-rule]");
        const marquee = clientsEl.querySelector("[data-tf-clients-marquee]");

        if (eyebrow) {
          clientsTl.fromTo(
            eyebrow,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" },
            0
          );
        }
        if (heading) {
          clientsTl.fromTo(
            heading,
            { yPercent: 105, opacity: 0.15 },
            {
              yPercent: 0,
              opacity: 1,
              duration: isMobile ? 0.58 : 0.68,
              ease: "power4.out",
            },
            0.04
          );
        }
        if (intro) {
          clientsTl.fromTo(
            intro,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.54, ease: "power3.out" },
            0.16
          );
        }
        if (rule) {
          clientsTl.fromTo(
            rule,
            { scaleX: 0, transformOrigin: "center center" },
            { scaleX: 1, duration: 0.52, ease: "expo.inOut" },
            0.08
          );
        }
        if (marquee) {
          clientsTl.fromTo(
            marquee,
            { clipPath: "inset(0% 14% 0% 14%)", y: 12, opacity: 0 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0,
              opacity: 1,
              duration: 0.56,
              ease: "expo.out",
              clearProps: "clipPath",
            },
            0.14
          );
        }
      }

      // ── 7. #featured-work: Editorial Header + Per-Card Shutter Wipe & Scrub Parallax ──
      const workEl = root.querySelector("#featured-work");
      const workTl = createSectionTimeline(workEl);
      if (workTl && workEl) {
        const eyebrow = workEl.querySelector("[data-tf-work-eyebrow]");
        const heading = workEl.querySelector("[data-tf-work-heading]");
        const intro = workEl.querySelector("[data-tf-work-intro]");

        if (eyebrow) {
          workTl.fromTo(
            eyebrow,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.44, ease: "power3.out" },
            0
          );
        }
        if (heading) {
          workTl.fromTo(
            heading,
            { yPercent: 105, opacity: 0.15 },
            { yPercent: 0, opacity: 1, duration: 0.66, ease: "power4.out" },
            0.04
          );
        }
        if (intro) {
          workTl.fromTo(
            intro,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.52, ease: "power3.out" },
            0.16
          );
        }
      }

      if (workEl) {
        const cards = workEl.querySelectorAll("[data-tf-work-card]");
        cards.forEach((card) => {
          const media = card.querySelector("[data-tf-work-media]");
          const zoom = card.querySelector("[data-tf-work-zoom]");
          const parallax = card.querySelector("[data-tf-work-parallax]");
          const meta = card.querySelectorAll("[data-tf-work-meta]");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: cardTrigger,
              once: true,
              invalidateOnRefresh: true,
            },
          });

          if (media) {
            tl.fromTo(
              media,
              { clipPath: "inset(0% 0% 100% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: isMobile ? 0.72 : 0.85,
                ease: "expo.out",
                clearProps: "clipPath",
              },
              0
            );
          }
          if (zoom) {
            tl.fromTo(
              zoom,
              { scale: 1.09 },
              { scale: 1, duration: isMobile ? 0.82 : 0.94, ease: "expo.out" },
              0
            );
          }
          if (meta.length) {
            tl.fromTo(
              meta,
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.52,
                stagger: 0.055,
                ease: "power3.out",
              },
              0.16
            );
          }

          if (parallax) {
            const range = isMobile ? 3.5 : 6;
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
                  scrub: 0.4,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        });
      }

      // ── 7B. #client-voices: Restrained Editorial Rule Draw + Roster/Stage Arrival ──
      const voicesEl = root.querySelector("#client-voices");
      const voicesTl = createSectionTimeline(voicesEl);
      if (voicesTl && voicesEl) {
        const eyebrow = voicesEl.querySelector("[data-tf-voices-eyebrow]");
        const heading = voicesEl.querySelector("[data-tf-voices-heading]");
        const intro = voicesEl.querySelector("[data-tf-voices-intro]");
        const rule = voicesEl.querySelector("[data-tf-voices-rule]");
        const stage = voicesEl.querySelector("[data-tf-voices-stage]");

        if (eyebrow) {
          voicesTl.fromTo(
            eyebrow,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" },
            0
          );
        }
        if (heading) {
          voicesTl.fromTo(
            heading,
            { yPercent: 105, opacity: 0.15 },
            {
              yPercent: 0,
              opacity: 1,
              duration: isMobile ? 0.56 : 0.66,
              ease: "power4.out",
            },
            0.04
          );
        }
        if (intro) {
          voicesTl.fromTo(
            intro,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.48, ease: "power3.out" },
            0.12
          );
        }
        if (rule) {
          voicesTl.fromTo(
            rule,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.5, ease: "power3.inOut" },
            0.1
          );
        }
        if (stage) {
          voicesTl.fromTo(
            stage,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
            0.16
          );
        }
      }

      // ── 8. #latest-insights: Editorial Publication Preview Stagger ──
      const insightsEl = root.querySelector("#latest-insights");
      const insightsTl = createSectionTimeline(insightsEl);
      if (insightsTl && insightsEl) {
        const eyebrow = insightsEl.querySelector("[data-tf-insights-eyebrow]");
        const heading = insightsEl.querySelector("[data-tf-insights-heading]");
        const intro = insightsEl.querySelector("[data-tf-insights-intro]");
        const cta = insightsEl.querySelector("[data-tf-insights-cta]");
        const cards = insightsEl.querySelectorAll("[data-tf-insights-card]");

        if (eyebrow) {
          insightsTl.fromTo(
            eyebrow,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" },
            0
          );
        }
        if (heading) {
          insightsTl.fromTo(
            heading,
            { yPercent: 105, opacity: 0.15 },
            { yPercent: 0, opacity: 1, duration: isMobile ? 0.58 : 0.68, ease: "power4.out" },
            0.04
          );
        }
        if (intro) {
          insightsTl.fromTo(
            intro,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.52, ease: "power3.out" },
            0.16
          );
        }
        if (cta) {
          insightsTl.fromTo(
            cta,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.48, ease: "power3.out" },
            0.2
          );
        }
        if (cards.length) {
          insightsTl.fromTo(
            cards,
            {
              clipPath: "inset(0% 0% 100% 0%)",
              y: 18,
              opacity: 0.18,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0,
              opacity: 1,
              duration: isMobile ? 0.5 : 0.6,
              stagger: isMobile ? 0.045 : 0.06,
              ease: "expo.out",
              clearProps: "clipPath",
            },
            0.14
          );

          // Continuous subtle scroll-linked image depth inside each Insights card
          cards.forEach((card) => {
            const img = card.querySelector("img");
            if (!img) return;
            gsap.fromTo(
              img,
              { scale: 1.01 },
              {
                scale: 1.06,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.55,
                  invalidateOnRefresh: true,
                },
              }
            );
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
    };
  }, [containerRef]);
}
