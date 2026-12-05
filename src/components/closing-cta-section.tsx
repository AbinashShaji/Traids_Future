"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";
import { Container } from "./container";
import { ButtonLink } from "./button-link";
import { getButtonClassNames } from "./button-variants";
import {
  renderSegmentedTypewriterWords,
  runMechanicalTypewriterWords,
} from "../utils/typewriter";

const CTA_HEADING_1 = "Ready to Make Your";
const CTA_HEADING_2 = "Next Move?";
const CTA_BODY_COPY =
  "Tell us where your business is today and where you want to go. We’ll help you explore the right next steps.";

const CTA_HEADING_WORDS_1 = CTA_HEADING_1.split(" ");
const CTA_HEADING_WORDS_2 = CTA_HEADING_2.split(" ");

interface ClosingCtaSectionProps {
  whatsappUrl: string;
}

export const ClosingCtaSection: React.FC<ClosingCtaSectionProps> = ({
  whatsappUrl,
}) => {
  const sectionRef = React.useRef<HTMLElement>(null);
  const h1CharRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const h2CharRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const bodyRef = React.useRef<HTMLParagraphElement>(null);

  const hasStartedRef = React.useRef(false);
  const hasCompletedRef = React.useRef(false);

  React.useEffect(() => {
    const sectionEl = sectionRef.current;
    const bodyEl = bodyRef.current;
    if (!sectionEl || hasCompletedRef.current) return;

    const headingChars = [...h1CharRefs.current, ...h2CharRefs.current];

    const revealAllImmediately = () => {
      for (const el of headingChars) {
        if (el) {
          el.style.opacity = "1";
          el.style.clipPath = "none";
        }
      }
      if (bodyEl) {
        bodyEl.setAttribute("data-reveal-state", "visible");
      }
      sectionEl.setAttribute("data-tf-cta-state", "done");
      hasStartedRef.current = true;
      hasCompletedRef.current = true;
    };

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealAllImmediately();
      return;
    }

    if (!("IntersectionObserver" in window)) {
      revealAllImmediately();
      return;
    }

    let cancelled = false;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const activeAnimations = new Set<{ stop: () => void }>();

    // Arm the body copy with the global `.fz-reveal-wrap` system so it stays hidden
    // until the CTA heading typewriter sequence has 100% completed.
    if (bodyEl) {
      bodyEl.setAttribute("data-reveal-state", "armed");
    }
    sectionEl.setAttribute("data-tf-cta-state", "armed");

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const t = setTimeout(() => {
          timers.delete(t);
          resolve();
        }, ms);
        timers.add(t);
      });

    const startSequence = async () => {
      if (hasStartedRef.current || hasCompletedRef.current || cancelled) return;
      hasStartedRef.current = true;
      sectionEl.setAttribute("data-tf-cta-state", "typing-heading");

      const sharedOptions = {
        charDuration: 0.04,
        baseStepMs: 75,
        spacePauseMs: 45,
        punctPauseMs: 190,
        isCancelled: () => cancelled,
        registerAnim: (anim: { stop: () => void }) => activeAnimations.add(anim),
        unregisterAnim: (anim: { stop: () => void }) => activeAnimations.delete(anim),
        sleep,
      };

      await sleep(120);
      if (cancelled) return;

      await runMechanicalTypewriterWords(CTA_HEADING_WORDS_1, h1CharRefs, {
        ...sharedOptions,
        bottomClipPx: 14,
      });
      if (cancelled) return;

      await sleep(160);
      if (cancelled) return;

      await runMechanicalTypewriterWords(CTA_HEADING_WORDS_2, h2CharRefs, {
        ...sharedOptions,
        bottomClipPx: 14,
      });
      if (cancelled) return;

      // Brief clean pause so heading finishes crisply before body reveal begins
      await sleep(120);
      if (cancelled) return;

      if (bodyEl) {
        bodyEl.setAttribute("data-reveal-state", "visible");
      }
      sectionEl.setAttribute("data-tf-cta-state", "done");
      hasCompletedRef.current = true;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasStartedRef.current && !hasCompletedRef.current) {
            observer.disconnect();
            void startSequence();
            break;
          }
        }
      },
      {
        threshold: 0.22,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(sectionEl);

    return () => {
      cancelled = true;
      observer.disconnect();
      timers.forEach((t) => clearTimeout(t));
      timers.clear();
      activeAnimations.forEach((anim) => {
        if (typeof anim.stop === "function") anim.stop();
      });
      activeAnimations.clear();
      // If React Strict Mode cleans up before completion, allow remount to restart cleanly
      if (!hasCompletedRef.current) {
        hasStartedRef.current = false;
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="closing-cta"
      data-tf-closing-cta="true"
      className="relative py-28 md:py-40 bg-white overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[700px] h-[300px] md:h-[400px] bg-gradient-to-tr from-[#e11d48]/5 to-transparent blur-[100px] pointer-events-none -z-0" />
      <Container size="narrow" className="relative z-10 text-center flex flex-col items-center">
        <div className="flex flex-col items-center gap-6">
          <h2
            aria-label={`${CTA_HEADING_1} ${CTA_HEADING_2}`}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0a0a0a] leading-[1.08] max-w-2xl"
          >
            <span className="block">
              {renderSegmentedTypewriterWords(
                CTA_HEADING_WORDS_1,
                h1CharRefs,
                "cta-h1",
                "tf-cta-char tf-cta-h1-char",
                undefined,
                14
              )}
            </span>
            <span className="block text-[#e11d48]">
              {renderSegmentedTypewriterWords(
                CTA_HEADING_WORDS_2,
                h2CharRefs,
                "cta-h2",
                "tf-cta-char tf-cta-h2-char",
                undefined,
                14
              )}
            </span>
          </h2>
          <p
            ref={bodyRef}
            className="fz-reveal-wrap variant-fadeUp text-lg text-[#52525b] leading-relaxed max-w-xl font-normal"
          >
            {CTA_BODY_COPY}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto">
            <ButtonLink
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Start a Conversation
            </ButtonLink>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={getButtonClassNames({
                variant: "secondary",
                size: "lg",
                className: "w-full sm:w-auto gap-2 font-medium",
              })}
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};
