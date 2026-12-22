/**
 * FILE: src/components/client-voices-section.tsx
 *
 * Compact, interactive homepage customer testimonial showcase (`#client-voices`).
 *
 * Design:
 * - Clean, readable Hanken Grotesk typography (no oversized wall-of-text italic serif).
 * - Fits comfortably within a single viewport.
 * - Interactive layered 3-card stage on desktop (dimmed clickable prev/next peeks +
 *   focused active card with subtle electric-blue top hairline and soft ambient depth).
 * - Smooth Framer Motion slide transitions, pointer drag/swipe, keyboard arrow
 *   navigation, direct client-dot/pill switching, and GPU-only auto-advance progress
 *   bar that pauses cleanly on hover, focus, or `prefers-reduced-motion`.
 */
"use client";

import * as React from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { Quote } from "lucide-react";
import { Container } from "./container";
import type { Testimonial } from "@/mock/testimonials";

interface ClientVoicesSectionProps {
  testimonials: Testimonial[];
}

const AUTO_ADVANCE_MS = 6500;
const SWIPE_THRESHOLD_PX = 48;

function ClientBadge({ item }: { item: Testimonial }) {
  if (item.logoSrc) {
    return (
      <div className="h-10 px-3 py-1.5 bg-white/[0.97] border border-[#142B59]/45 flex items-center justify-center shrink-0">
        <Image
          src={item.logoSrc}
          alt={item.logoAlt || `${item.clientName} logo`}
          width={120}
          height={44}
          unoptimized
          className="max-h-7 w-auto object-contain"
        />
      </div>
    );
  }

  const initials = item.clientName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");

  return (
    <div
      aria-hidden="true"
      className="h-10 w-10 border border-[#142B59]/80 bg-[#064BFF]/[0.1] flex items-center justify-center shrink-0 font-mono text-xs font-semibold tracking-wider text-[#00B7FF]"
    >
      {initials}
    </div>
  );
}

export function ClientVoicesSection({
  testimonials,
}: ClientVoicesSectionProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [direction, setDirection] = React.useState<1 | -1>(1);
  const [isPaused, setIsPaused] = React.useState(false);
  const prefersReducedMotion = useReducedMotion();

  const count = testimonials.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;

  const goTo = React.useCallback(
    (nextIndex: number, explicitDir?: 1 | -1) => {
      if (count <= 1) return;
      const wrapped = (nextIndex + count) % count;
      if (wrapped === safeIndex) return;
      if (explicitDir) {
        setDirection(explicitDir);
      } else {
        setDirection(wrapped > safeIndex ? 1 : -1);
      }
      setActiveIndex(wrapped);
    },
    [count, safeIndex]
  );

  const handleNext = React.useCallback(() => {
    goTo(safeIndex + 1, 1);
  }, [goTo, safeIndex]);

  const handlePrev = React.useCallback(() => {
    goTo(safeIndex - 1, -1);
  }, [goTo, safeIndex]);

  // Pause-aware auto-advance timer (single timeout per slide, zero 20fps re-renders)
  React.useEffect(() => {
    if (count <= 1 || isPaused || prefersReducedMotion) return;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [safeIndex, isPaused, count, prefersReducedMotion]);

  if (count === 0) return null;

  const active = testimonials[safeIndex];
  const prevItem = testimonials[(safeIndex - 1 + count) % count];
  const nextItem = testimonials[(safeIndex + 1) % count];

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -SWIPE_THRESHOLD_PX || info.velocity.x < -400) {
      handleNext();
    } else if (info.offset.x > SWIPE_THRESHOLD_PX || info.velocity.x > 400) {
      handlePrev();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    }
  };

  const xOffset = prefersReducedMotion ? 0 : 28 * direction;

  return (
    <section
      id="client-voices"
      aria-labelledby="client-voices-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      className="relative py-16 sm:py-20 md:py-24 bg-[#000000] text-white border-b border-white/[0.08] overflow-x-clip"
    >
      {/* Subtle Ambient Electric-Blue Pool */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] md:w-[760px] h-[280px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.12)_0%,rgba(0,183,255,0.03)_50%,transparent_74%)] blur-3xl z-0"
      />

      <Container size="default" className="relative z-10">
        {/* Compact Header */}
        <div className="mb-10 md:mb-12 max-w-xl">
          <p
            data-tf-voices-eyebrow="true"
            className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#00B7FF] mb-2"
          >
            Client Voices
          </p>
          <h2
            id="client-voices-heading"
            aria-label="What Our Clients Say."
            className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-tight text-white leading-[1.1]"
          >
            <span className="block overflow-hidden pb-0.5">
              <span data-tf-voices-heading="true" className="block will-change-transform">
                What Our Clients Say.
              </span>
            </span>
          </h2>
        </div>

        {/* Interactive Layered 3-Slot Stage */}
        <div
          data-tf-voices-stage="true"
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-stretch"
        >
          {/* Left Preview Card (Desktop only — clickable) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Read testimonial from ${prevItem.clientName}`}
            className="hidden lg:flex lg:col-span-3 flex-col justify-between p-6 text-left border border-white/[0.07] bg-white/[0.015] opacity-40 hover:opacity-75 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
          >
            <div>
              <Quote className="w-4 h-4 text-[#1677FF]/70 mb-4" aria-hidden="true" />
              <p className="text-sm text-[#D4D4D8] leading-relaxed line-clamp-4">
                {prevItem.quote}
              </p>
            </div>
            <div className="pt-4 mt-5 border-t border-white/[0.07]">
              <span className="text-xs font-semibold text-white tracking-tight block truncate">
                {prevItem.clientName}
              </span>
            </div>
          </button>

          {/* Center Active Card (Swipeable + Animated) */}
          <div className="lg:col-span-6 relative border border-[#142B59]/80 bg-[#000000] shadow-[0_18px_50px_-24px_rgba(6,75,255,0.45)] overflow-hidden">
            {/* Subtle top electric-blue hairline */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#064BFF] via-[#1677FF] to-[#00B7FF]"
            />

            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={active.id}
                drag={count > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, x: xOffset }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -xOffset }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
                }
                aria-live="polite"
                className="p-6 sm:p-8 md:p-9 min-h-[250px] sm:min-h-[260px] flex flex-col justify-between gap-7 cursor-grab active:cursor-grabbing select-none"
              >
                <div className="flex flex-col gap-4">
                  <Quote
                    className="w-5 h-5 text-[#1677FF] shrink-0"
                    aria-hidden="true"
                  />
                  <blockquote className="text-[15.5px] sm:text-[17px] md:text-[18px] font-normal text-[#F4F4F5] leading-[1.65] tracking-[-0.005em]">
                    &ldquo;{active.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="pt-5 border-t border-white/[0.08] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <ClientBadge item={active} />
                    <div className="min-w-0">
                      <cite className="not-italic block text-sm sm:text-base font-semibold text-white tracking-tight truncate">
                        {active.clientName}
                      </cite>
                      {(active.attributionName || active.attributionRole) && (
                        <span className="block text-xs text-[#a1a1aa] truncate mt-0.5">
                          {[active.attributionName, active.attributionRole]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>

            {/* GPU-composited Auto-Advance Progress Line */}
            {!prefersReducedMotion && count > 1 && (
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-white/[0.06] overflow-hidden"
              >
                <motion.div
                  key={`prog-${active.id}-${isPaused ? "paused" : "play"}`}
                  className="h-full w-full bg-gradient-to-r from-[#064BFF] via-[#1677FF] to-[#00B7FF] origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isPaused ? 0 : 1 }}
                  transition={
                    isPaused
                      ? { duration: 0.2 }
                      : { duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }
                  }
                />
              </div>
            )}
          </div>

          {/* Right Preview Card (Desktop only — clickable) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Read testimonial from ${nextItem.clientName}`}
            className="hidden lg:flex lg:col-span-3 flex-col justify-between p-6 text-left border border-white/[0.07] bg-white/[0.015] opacity-40 hover:opacity-75 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
          >
            <div>
              <Quote className="w-4 h-4 text-[#1677FF]/70 mb-4" aria-hidden="true" />
              <p className="text-sm text-[#D4D4D8] leading-relaxed line-clamp-4">
                {nextItem.quote}
              </p>
            </div>
            <div className="pt-4 mt-5 border-t border-white/[0.07]">
              <span className="text-xs font-semibold text-white tracking-tight block truncate">
                {nextItem.clientName}
              </span>
            </div>
          </button>
        </div>
      </Container>
    </section>
  );
}
