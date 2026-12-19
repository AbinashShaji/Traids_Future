"use client";

import * as React from "react";
import { Reveal } from "./reveal";
import { cn } from "../utils/cn";

export type ShowcaseSurface = "dark" | "light";
export type ShowcaseRestTone = "deep" | "surface";
export type DarkShowcaseActiveTheme = "white" | "crimsonSilver" | "crimson" | "electricBlue" | "blueSurface";

/** Shared transition tokens ensuring Our Process & Capabilities keep identical motion curves */
export const DARK_ROW_TEXT_TRANSITION =
  "transition-[color,text-shadow,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

const ELECTRIC_BLUE_CONTAINER_TRANSITION =
  "transition-[box-shadow,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

const ELECTRIC_BLUE_GRADIENT_TRANSITION =
  "transition-[opacity,background-position] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

const ELECTRIC_BLUE_AMBIENT_GLOW =
  "shadow-[0_12px_36px_-8px_rgba(6,75,255,0.42),0_0_24px_-6px_rgba(0,183,255,0.22),inset_0_1px_0_rgba(0,183,255,0.42),inset_0_-1px_0_rgba(22,119,255,0.35)]";

export interface ShowcaseRowTextClasses {
  num: string;
  icon: string;
  title: string;
  body: string;
  link: string;
}

export function getShowcaseRowTextClasses(
  isActive: boolean,
  options: {
    surface?: ShowcaseSurface;
    activeTheme?: DarkShowcaseActiveTheme;
  } = {}
): ShowcaseRowTextClasses {
  const { activeTheme = "electricBlue" } = options;
  const isUnifiedBlue =
    activeTheme === "electricBlue" ||
    activeTheme === "blueSurface" ||
    activeTheme === "crimson" ||
    activeTheme === "crimsonSilver";

  const titleClass = isUnifiedBlue ? "tf-liquid-text-title-silver" : "tf-liquid-text-title";
  const bodyClass = isUnifiedBlue ? "tf-liquid-text-body-silver" : "tf-liquid-text-body";

  return {
    num: cn(
      "text-3xl md:text-4xl font-normal",
      DARK_ROW_TEXT_TRANSITION,
      isActive ? "text-[#00B7FF] tf-liquid-text-num" : "text-[#71717a]"
    ),
    icon: cn(
      "w-5 h-5 shrink-0",
      DARK_ROW_TEXT_TRANSITION,
      isActive
        ? "text-[#00B7FF] drop-shadow-[0_2px_10px_rgba(0,183,255,0.45)]"
        : "text-[#1677FF]"
    ),
    title: cn(
      DARK_ROW_TEXT_TRANSITION,
      isActive ? cn("text-white", titleClass) : "text-white"
    ),
    body: cn(
      DARK_ROW_TEXT_TRANSITION,
      isActive ? cn("text-[#E4E4E7]", bodyClass) : "text-[#a1a1aa]"
    ),
    link: cn(
      "text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 fz-link-underline",
      DARK_ROW_TEXT_TRANSITION,
      isActive
        ? cn("text-[#00B7FF] hover:text-white", titleClass)
        : "text-white hover:text-[#00B7FF]"
    ),
  };
}

export function getDarkRowTextClasses(
  isActive: boolean,
  theme: DarkShowcaseActiveTheme = "electricBlue"
): ShowcaseRowTextClasses {
  return getShowcaseRowTextClasses(isActive, {
    surface: "dark",
    activeTheme: theme,
  });
}

export interface InteractiveDarkListProps<T> {
  items: readonly T[];
  getKey?: (item: T, index: number) => React.Key;
  revealVariant?: "fadeUp" | "fadeIn" | "slideLeft" | "slideRight";
  listClassName?: string;
  rowTestIdPrefix?: string;
  /** When true, rows span full container/section width edge-to-edge as sharp panels rather than boxed cards */
  fullBleed?: boolean;
  /** Legacy prop preserved for compatibility; dark rest tone should be selected via restTone */
  surface?: ShowcaseSurface;
  /** Optional legacy tone selector (unified pure black #000000 resting surface) */
  restTone?: ShowcaseRestTone;
  /** Surface palette when a row is active */
  activeTheme?: DarkShowcaseActiveTheme;
  /** Bypass default IntersectionObserver Reveal wrapper when a parent GSAP timeline orchestrates row motion */
  disableReveal?: boolean;
  renderRow: (item: T, index: number, isActive: boolean) => React.ReactNode;
}

/**
 * Shared interactive list container for editorial sections ("Our Process" & "Capabilities").
 * - Unified Electric-Blue gradient (#064BFF -> #1677FF -> #00B7FF), soft blue ambient glow,
 *   and blue border highlight across both sections.
 * - Smooth animated gradient reveal (opacity + horizontal position glide).
 * - Desktop fine pointer: hover enter/leave; Mobile/touch: tap toggle with outside dismissal; Keyboard: focus-visible + Enter/Space/Escape.
 */
export function InteractiveDarkList<T>({
  items,
  getKey,
  revealVariant = "fadeUp",
  listClassName,
  rowTestIdPrefix,
  fullBleed = false,
  restTone = "surface",
  activeTheme = "electricBlue",
  disableReveal = false,
  renderRow,
}: InteractiveDarkListProps<T>) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const lastPointerTypeRef = React.useRef<string>("mouse");
  const pointerDownPosRef = React.useRef<{ x: number; y: number } | null>(null);
  const justToggledViaPointerRef = React.useRef<number>(0);

  // Dismiss touch-selected row cleanly when user taps outside the list
  React.useEffect(() => {
    if (activeIndex === null) return;

    const handleOutsidePointerDown = (event: PointerEvent) => {
      if (
        lastPointerTypeRef.current === "touch" &&
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setActiveIndex(null);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown, { passive: true });
    return () => document.removeEventListener("pointerdown", handleOutsidePointerDown);
  }, [activeIndex]);

  const supportsFineHover = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const isTouchInteraction = () =>
    lastPointerTypeRef.current === "touch" ||
    lastPointerTypeRef.current === "pen" ||
    !supportsFineHover();

  const restBgClass = "bg-[#000000]";
  void restTone;
  const isUnifiedBlue =
    activeTheme === "electricBlue" ||
    activeTheme === "blueSurface" ||
    activeTheme === "crimson" ||
    activeTheme === "crimsonSilver";

  return (
    <div
      ref={containerRef}
      className={cn("border-t border-white/[0.08]", listClassName)}
      onMouseLeave={() => {
        if (supportsFineHover() && !isTouchInteraction()) {
          setActiveIndex(null);
        }
      }}
    >
      {items.map((item, idx) => {
        const isActive = activeIndex === idx;
        const rowBorderClass = cn(
          "relative border-b transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isActive ? "z-20 border-[#1677FF]/60" : "z-0 border-white/[0.08]"
        );
        const rowKey = getKey ? getKey(item, idx) : idx;
        const innerContent = (
          <div
            data-tf-dark-row={rowTestIdPrefix ? `${rowTestIdPrefix}-${idx}` : undefined}
            data-active={isActive ? "true" : "false"}
              tabIndex={0}
              onPointerDown={(e) => {
                lastPointerTypeRef.current = e.pointerType || "mouse";
                pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerUp={(e) => {
                if ((e.target as HTMLElement).closest("a")) return;
                if (e.pointerType !== "mouse" || !supportsFineHover()) {
                  const down = pointerDownPosRef.current;
                  const moved = down ? Math.hypot(e.clientX - down.x, e.clientY - down.y) : 0;
                  pointerDownPosRef.current = null;
                  if (moved < 12) {
                    justToggledViaPointerRef.current = performance.now();
                    setActiveIndex((prev) => (prev === idx ? null : idx));
                  }
                }
              }}
              onPointerCancel={() => {
                pointerDownPosRef.current = null;
              }}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse" && supportsFineHover()) {
                  lastPointerTypeRef.current = "mouse";
                  setActiveIndex(idx);
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse" && supportsFineHover()) {
                  setActiveIndex((prev) => (prev === idx ? null : prev));
                }
              }}
              onClick={(e) => {
                // Allow inner navigation links (e.g. Capabilities "Learn more") to navigate directly
                if ((e.target as HTMLElement).closest("a")) {
                  return;
                }
                if (performance.now() - justToggledViaPointerRef.current < 450) {
                  return;
                }
                if (isTouchInteraction()) {
                  setActiveIndex((prev) => (prev === idx ? null : idx));
                } else {
                  setActiveIndex(idx);
                }
              }}
              onFocus={(e) => {
                // Only activate via focus for keyboard navigation (:focus-visible),
                // preventing touch taps from firing focus->idx then click->null double-toggles
                if (e.currentTarget.matches(":focus-visible")) {
                  setActiveIndex(idx);
                }
              }}
              onBlur={(e) => {
                const next = e.relatedTarget as Node | null;
                if (!next || !e.currentTarget.contains(next)) {
                  setActiveIndex((prev) => (prev === idx ? null : prev));
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setActiveIndex(null);
                  e.currentTarget.blur();
                } else if ((e.key === "Enter" || e.key === " ") && !(e.target as HTMLElement).closest("a")) {
                  e.preventDefault();
                  setActiveIndex((prev) => (prev === idx ? null : idx));
                }
              }}
              className={cn(
                "relative select-none cursor-pointer outline-none",
                "motion-reduce:transition-none motion-reduce:[transform:none]",
                "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00B7FF]",
                fullBleed
                  ? cn(
                    "w-full rounded-none",
                    ELECTRIC_BLUE_CONTAINER_TRANSITION,
                    restBgClass,
                    "text-white",
                    isActive
                      ? isUnifiedBlue
                        ? ELECTRIC_BLUE_AMBIENT_GLOW
                        : "bg-[#000000] shadow-[0_22px_55px_-14px_rgba(6,75,255,0.26),inset_0_1px_0_rgba(255,255,255,0.14)]"
                      : "shadow-none"
                  )
                  : cn(
                    "rounded-xl px-4 sm:px-6 md:px-8 border",
                    ELECTRIC_BLUE_CONTAINER_TRANSITION,
                    restBgClass,
                    "text-white",
                    isActive
                      ? cn("border-[#1677FF]/60", ELECTRIC_BLUE_AMBIENT_GLOW)
                      : "border-white/[0.08] shadow-none"
                  )
              )}
            >
              {fullBleed && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                  {/* Animated Electric-Blue Gradient Reveal (#064BFF -> #1677FF -> #00B7FF) */}
                  <div
                    className={cn(
                      "absolute inset-0 [background-size:185%_100%]",
                      ELECTRIC_BLUE_GRADIENT_TRANSITION,
                      isUnifiedBlue
                        ? "bg-[linear-gradient(108deg,rgba(6,75,255,0.28)_0%,rgba(22,119,255,0.22)_36%,rgba(0,183,255,0.16)_64%,rgba(22,119,255,0.22)_84%,rgba(6,75,255,0.28)_100%)]"
                        : "bg-[linear-gradient(108deg,rgba(17,19,24,0)_12%,rgba(6,75,255,0.1)_50%,rgba(0,183,255,0.1)_62%,rgba(17,19,24,0)_88%)]",
                      isActive
                        ? "opacity-100 [background-position:100%_50%]"
                        : "opacity-0 [background-position:0%_50%]"
                    )}
                  />
                  {/* Top Highlight Horizon Hairline */}
                  {isUnifiedBlue && (
                    <span
                      className={cn(
                        "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#064BFF]/70 via-[#00B7FF]/90 to-[#1677FF]/70",
                        ELECTRIC_BLUE_GRADIENT_TRANSITION,
                        isActive ? "opacity-100" : "opacity-0"
                      )}
                    />
                  )}
                  {/* Left Electric-Blue Spectrum Anchor Rail */}
                  {isUnifiedBlue && (
                    <span
                      className={cn(
                        "absolute left-0 inset-y-0 w-[3px] bg-gradient-to-b from-[#064BFF] via-[#1677FF] to-[#00B7FF]",
                        ELECTRIC_BLUE_GRADIENT_TRANSITION,
                        isActive ? "opacity-100" : "opacity-0"
                      )}
                    />
                  )}
                </div>
              )}
              {renderRow(item, idx, isActive)}
            </div>
        );
        if (disableReveal) {
          return (
            <div key={rowKey} data-tf-motion-row="true" className={rowBorderClass}>
              {innerContent}
            </div>
          );
        }
        return (
          <Reveal
            key={rowKey}
            variant={revealVariant}
            delay={idx + 1}
            as="div"
            className={rowBorderClass}
          >
            {innerContent}
          </Reveal>
        );
      })}
    </div>
  );
}
