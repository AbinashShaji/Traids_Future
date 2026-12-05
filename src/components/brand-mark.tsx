/**
 * FILE: src/components/brand-mark.tsx
 *
 * Renders the Triads Future company logo.
 * Features:
 * - Full logo state at the top: standalone triangle + divider + TRIADS FUTURE wordmark (including final "E" on mobile)
 * - Scroll-responsive compact state: wordmark collapses smoothly, standalone triangle traces into place
 * - Zero residual divider or artifacts in compact state
 * - Premium crimson (#e11d48) hover & focus transitions
 * - Full accessibility and prefers-reduced-motion support
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "../utils/cn";
import {
  BRAND_MARK_PATH,
  BRAND_WORDMARK_DIVIDER_PATH,
  BRAND_WORDMARK_GLYPHS,
  TRIANGLE_STROKE_TRACE_PATH,
} from "./brand-assets";

interface BrandMarkProps {
  className?: string;
  imageClassName?: string;
  ariaLabel?: string;
  asLink?: boolean;
  inverted?: boolean;
  variant?: "auto" | "full" | "mark";
  compact?: boolean;
  size?: "nav" | "preloader";
  traceStroke?: boolean;
  edgeGlow?: boolean;
  pulseGlow?: boolean;
  disableHoverColor?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className,
  imageClassName,
  ariaLabel = "Triads Future home",
  asLink = false,
  inverted = false,
  variant = "auto",
  compact = false,
  size = "nav",
  traceStroke = true,
  edgeGlow = false,
  pulseGlow = false,
  disableHoverColor = false,
}) => {
  const showMarkOnly = variant === "mark";
  const isPreloader = size === "preloader";
  const glowFilterId = React.useId();

  // Base and hover/focus text colors driving fill="currentColor" & stroke="currentColor"
  const colorClasses = disableHoverColor
    ? inverted
      ? "text-white"
      : "text-[#191917]"
    : inverted
      ? "text-white group-hover:text-[#e11d48] hover:text-[#e11d48] group-focus-visible:text-[#e11d48] focus-visible:text-[#e11d48]"
      : "text-[#191917] group-hover:text-[#e11d48] hover:text-[#e11d48] group-focus-visible:text-[#e11d48] focus-visible:text-[#e11d48]";

  const transitionClasses = "transition-colors duration-300 ease-in-out motion-reduce:transition-none";

  // Standalone triangle mark element (used in both standalone mode and as the anchored symbol)
  const triangleElement = (
    <div
      className={cn(
        "tf-brand-triangle relative aspect-[281/242] shrink-0 flex items-center justify-center",
        isPreloader ? "w-[48px] sm:w-[60px] md:w-[68px]" : "w-[34px] sm:w-[38px]"
      )}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 281 242"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        focusable="false"
        className={cn(
          "w-full h-full fill-current pointer-events-none select-none overflow-visible",
          transitionClasses,
          colorClasses,
          imageClassName
        )}
      >
        {isPreloader && (
          <defs>
            <filter id={glowFilterId} x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.8" result="outerHalo" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="0.9" result="tightRim" />
              <feMerge>
                <feMergeNode in="outerHalo" />
                <feMergeNode in="tightRim" />
              </feMerge>
            </filter>
          </defs>
        )}

        {/* Stage 3 Continuous Slow-Motion Crimson Edge Glow — single gradual intensify -> hold -> fade lighting arc */}
        {isPreloader && (
          <motion.g
            data-tf-glow-layer="true"
            initial={{ opacity: 0 }}
            animate={
              pulseGlow
                ? {
                  opacity: [0, 1, 1, 0.18],
                }
                : { opacity: edgeGlow ? 1 : 0 }
            }
            transition={
              pulseGlow
                ? {
                  duration: 2.0,
                  times: [0, 0.43, 0.69, 1],
                  ease: [0.37, 0, 0.63, 1],
                }
                : { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
            }
            className="motion-reduce:transition-none"
          >
            {/* Outer crimson outline hugging the official triangle SVG path */}
            <path
              d={BRAND_MARK_PATH}
              fill="none"
              stroke="#e11d48"
              strokeWidth="5.2"
              strokeLinejoin="round"
              filter={`url(#${glowFilterId})`}
              opacity="0.95"
            />
            {/* Crisp inner luminous crimson-rose rim */}
            <path
              d={BRAND_MARK_PATH}
              fill="none"
              stroke="#fb7185"
              strokeWidth="2.1"
              strokeLinejoin="round"
              opacity="0.9"
            />
            {/* Slow continuous perimeter trace stroke along SVG outline (0.5x speed) */}
            <path
              d={TRIANGLE_STROKE_TRACE_PATH}
              fill="none"
              stroke="#e11d48"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter={`url(#${glowFilterId})`}
              style={{
                strokeDasharray: 725,
                strokeDashoffset: edgeGlow || pulseGlow ? 0 : 725,
                opacity: edgeGlow || pulseGlow ? 0.92 : 0,
                transition:
                  "stroke-dashoffset 1000ms cubic-bezier(0.37, 0, 0.63, 1), opacity 750ms cubic-bezier(0.37, 0, 0.63, 1)",
              }}
              className="motion-reduce:transition-none"
            />
          </motion.g>
        )}

        {/* Base Solid Triangle Artwork — stays crisp pure white on top */}
        <path
          fill="currentColor"
          d={BRAND_MARK_PATH}
        />

        {/* Geometric Stroke-Draw Trace Overlay (Animates along perimeter on scroll transition - no vertical divider) */}
        {traceStroke && (
          <path
            d={TRIANGLE_STROKE_TRACE_PATH}
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: 725,
              strokeDashoffset: compact ? 0 : 725,
              opacity: compact ? 0.85 : 0,
              transition:
                "stroke-dashoffset 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="motion-reduce:transition-none"
          />
        )}
      </svg>
    </div>
  );

  const content = showMarkOnly ? (
    triangleElement
  ) : (
    <div
      className={cn(
        "relative flex items-center transition-[width] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        isPreloader ? "duration-[1000ms]" : "duration-500",
        edgeGlow ? "overflow-visible" : "overflow-hidden",
        isPreloader
          ? compact
            ? "w-[48px] sm:w-[60px] md:w-[68px]"
            : "w-[260px] sm:w-[325px] md:w-[368px]"
          : compact
            ? "w-[34px] sm:w-[38px]"
            : "w-[185px] sm:w-[195px] md:w-[200px] lg:w-[205px]"
      )}
    >
      {/* 1. Anchored Triangle Symbol (Never jumps, shifts, or rotates) */}
      {triangleElement}

      {/* 2. Collapsible Wordmark (divider line + TRIADS FUTURE wordmark - completely hidden in compact state) */}
      <div
        className={cn(
          "tf-brand-wordmark shrink-0 flex items-center overflow-hidden transition-all ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isPreloader
            ? compact
              ? "duration-[1000ms] delay-0"
              : "duration-[1000ms] delay-[180ms]"
            : "duration-500",
          isPreloader ? "h-[48px] sm:h-[60px] md:h-[68px]" : "h-[34px] sm:h-[38px]",
          compact
            ? "max-w-0 opacity-0 pointer-events-none invisible ml-0"
            : isPreloader
              ? "max-w-[205px] sm:max-w-[255px] md:max-w-[288px] opacity-100 translate-x-0 ml-3 sm:ml-4 visible"
              : "max-w-[155px] sm:max-w-[170px] opacity-100 translate-x-0 ml-2.5 sm:ml-3 visible"
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "h-full w-auto flex items-center pointer-events-none select-none",
            transitionClasses,
            colorClasses,
            imageClassName
          )}
          style={{ aspectRatio: "2026 / 530" }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="736 497 109 530"
            preserveAspectRatio="none"
            className="tf-brand-wordmark-divider h-full w-auto fill-current block shrink-0"
            style={{ aspectRatio: "109 / 530" }}
          >
            <path fill="currentColor" d={BRAND_WORDMARK_DIVIDER_PATH} />
          </svg>
          <div
            className="relative h-full w-auto shrink-0"
            style={{ aspectRatio: "1917 / 530" }}
          >
            {BRAND_WORDMARK_GLYPHS.map((glyph, idx) => (
              <span
                key={`brand-wm-glyph-${idx}`}
                className="tf-brand-wm-char absolute top-0 bottom-0 inline-block"
                style={{
                  left: `${((glyph.x0 - 845) / 1917) * 100}%`,
                  width: `${(glyph.width / 1917) * 100}%`,
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox={`${glyph.x0} 497 ${glyph.width} 530`}
                  preserveAspectRatio="none"
                  className="w-full h-full fill-current block"
                >
                  <path fill="currentColor" d={glyph.d} />
                </svg>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  if (asLink) {
    return (
      <Link
        href="/"
        aria-label={ariaLabel}
        className={cn(
          "group inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48] rounded-md transition-colors motion-reduce:transition-none",
          className
        )}
      >
        {content}
      </Link>
    );
  }

  return (
    <div className={cn("group inline-flex items-center", className)}>
      {content}
    </div>
  );
};
