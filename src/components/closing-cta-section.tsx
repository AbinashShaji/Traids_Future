"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle } from "lucide-react";
import { Container } from "./container";
import { ButtonLink } from "./button-link";
import { getButtonClassNames } from "./button-variants";
import { getWhatsAppUrl } from "@/mock/settings";

const CTA_HEADING_1 = "Ready to Make Your";
const CTA_HEADING_2 = "Next Move?";
const CTA_BODY_COPY =
  "Share where your business stands today—we’ll map the right next steps.";

interface ClosingCtaSectionProps {
  whatsappUrl?: string;
}

export const ClosingCtaSection: React.FC<ClosingCtaSectionProps> = ({
  whatsappUrl = getWhatsAppUrl(),
}) => {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    gsap.registerPlugin(ScrollTrigger);

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const orb = sectionEl.querySelector("[data-tf-cta-orb]");
    const lines = sectionEl.querySelectorAll("[data-tf-cta-line]");
    const body = sectionEl.querySelector("[data-tf-cta-body]");
    const actions = sectionEl.querySelector("[data-tf-cta-actions]");

    const revealImmediately = () => {
      gsap.set([orb, ...Array.from(lines), body, actions].filter(Boolean), {
        clearProps: "transform,opacity,filter",
      });
      sectionEl.setAttribute("data-tf-cta-state", "done");
    };

    if (reducedMotionQuery.matches) {
      revealImmediately();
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
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 92%",
            end: "bottom 94%",
            scrub: isMobile ? 0.45 : 0.8,
            invalidateOnRefresh: true,
          },
          onStart: () => sectionEl.setAttribute("data-tf-cta-state", "entering"),
          onComplete: () => sectionEl.setAttribute("data-tf-cta-state", "done"),
        });

        if (orb) {
          gsap.fromTo(
            orb,
            { yPercent: -14, scale: 0.72, opacity: 0.3 },
            {
              yPercent: 10,
              scale: 1.12,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionEl,
                start: "top bottom",
                end: "bottom top",
                scrub: isMobile ? 0.5 : 0.9,
                invalidateOnRefresh: true,
              },
            }
          );
        }
        if (lines.length) {
          tl.fromTo(
            lines,
            {
              yPercent: 95,
              filter: isMobile ? "blur(5px)" : "blur(10px)",
              opacity: 0.08,
            },
            {
              yPercent: 0,
              filter: "blur(0px)",
              opacity: 1,
              duration: 0.7,
              stagger: 0.14,
              ease: "power2.out",
              clearProps: "filter",
            },
            0
          );
        }
        if (body) {
          tl.fromTo(
            body,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
            0.34
          );
        }
        if (actions) {
          tl.fromTo(
            actions,
            { y: 16, scale: 0.96, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: "power2.out" },
            0.5
          );
        }
      }
    );

    const handleMotionChange = () => {
      if (reducedMotionQuery.matches) {
        mm.revert();
        revealImmediately();
      }
    };

    reducedMotionQuery.addEventListener("change", handleMotionChange);
    return () => {
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="closing-cta"
      data-tf-closing-cta="true"
      className="relative py-20 sm:py-24 md:py-28 lg:py-32 bg-[#000000] overflow-x-clip border-t border-white/[0.08]"
    >
      <div
        data-tf-cta-orb="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] md:w-[780px] h-[280px] md:h-[420px] bg-gradient-to-tr from-[#064BFF]/22 via-[#00B7FF]/12 to-transparent blur-[110px] pointer-events-none -z-0 tf-ambient-breathe"
      />
      <Container size="narrow" className="relative z-10 text-center flex flex-col items-center">
        <div className="flex flex-col items-center gap-6">
          <h2
            aria-label={`${CTA_HEADING_1} ${CTA_HEADING_2}`}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.08] max-w-2xl"
          >
            <span className="block overflow-hidden pb-1">
              <span data-tf-cta-line="true" className="block will-change-transform">
                {CTA_HEADING_1}
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-tf-cta-line="true" className="block will-change-transform tf-text-gradient-blue">
                {CTA_HEADING_2}
              </span>
            </span>
          </h2>
          <p
            data-tf-cta-body="true"
            className="text-base sm:text-lg text-[#D4D4D8] leading-relaxed max-w-lg font-normal"
          >
            {CTA_BODY_COPY}
          </p>
          <div
            data-tf-cta-actions="true"
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto pt-1"
          >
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
                className:
                  "w-full sm:w-auto gap-2 font-medium hover:bg-[#25D366]/15 hover:border-[#25D366]/80 hover:shadow-[inset_0_1px_0_0_rgba(37,211,102,0.32),_0_8px_24px_-4px_rgba(37,211,102,0.38)] focus-visible:ring-[#25D366]",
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
