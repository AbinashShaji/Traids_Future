"use client";

import * as React from "react";
import { Reveal } from "./reveal";
import { cn } from "../utils/cn";

export type ShowcaseSurface = "dark" | "light";
export type DarkShowcaseActiveTheme = "white" | "crimsonSilver" | "crimson";

/** Shared styling tokens ensuring Our Process & Our Capabilities keep identical contrast and motion curves */
export const DARK_ROW_TEXT_TRANSITION =
  "transition-[color,text-shadow,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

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
  const { surface = "dark", activeTheme = "white" } = options;

  if (surface === "light" && activeTheme === "crimson") {
    return {
      num: cn(
        "text-3xl md:text-4xl font-normal",
        DARK_ROW_TEXT_TRANSITION,
        isActive ? "text-white tf-liquid-text-crimson-title" : "text-[#e11d48]"
      ),
      icon: cn(
        "w-5 h-5 shrink-0",
        DARK_ROW_TEXT_TRANSITION,
        isActive
          ? "text-white drop-shadow-[0_2px_8px_rgba(136,19,55,0.28)]"
          : "text-[#e11d48]"
      ),
      title: cn(
        DARK_ROW_TEXT_TRANSITION,
        isActive ? "text-white tf-liquid-text-crimson-title" : "text-[#0a0a0a]"
      ),
      body: cn(
        DARK_ROW_TEXT_TRANSITION,
        isActive ? "text-white tf-liquid-text-crimson-body" : "text-[#0a0a0a]"
      ),
      link: cn(
        "text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 fz-link-underline",
        DARK_ROW_TEXT_TRANSITION,
        isActive
          ? "text-white hover:text-white/90 tf-liquid-text-crimson-title"
          : "text-[#0a0a0a] hover:text-[#e11d48]"
      ),
    };
  }

  const isCrimsonSilver = activeTheme === "crimsonSilver";
  const bodyGlassClass = isCrimsonSilver ? "tf-liquid-text-body-silver" : "tf-liquid-text-body";
  const titleGlassClass = isCrimsonSilver ? "tf-liquid-text-title-silver" : "tf-liquid-text-title";

  return {
    num: cn(
      "text-3xl md:text-4xl font-normal",
      DARK_ROW_TEXT_TRANSITION,
      isActive ? "text-[#e11d48] tf-liquid-text-num" : "text-[#71717a]"
    ),
    icon: cn(
      "w-5 h-5 shrink-0",
      DARK_ROW_TEXT_TRANSITION,
      isActive
        ? "text-[#be123c] drop-shadow-[0_4px_10px_rgba(225,29,72,0.22)]"
        : "text-[#e11d48]"
    ),
    title: cn(
      DARK_ROW_TEXT_TRANSITION,
      isActive ? cn("text-[#0a0a0a]", titleGlassClass) : "text-white"
    ),
    body: cn(
      DARK_ROW_TEXT_TRANSITION,
      isActive ? cn("text-[#0a0a0a]", bodyGlassClass) : "text-[#a1a1aa]"
    ),
    link: cn(
      "text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 fz-link-underline",
      DARK_ROW_TEXT_TRANSITION,
      isActive
        ? cn(
          isCrimsonSilver ? "text-[#0a0a0a] hover:text-[#be123c]" : "text-[#0a0a0a] hover:text-[#e11d48]",
          titleGlassClass
        )
        : "text-white hover:text-[#e11d48]"
    ),
  };
}

export function getDarkRowTextClasses(
  isActive: boolean,
  theme: DarkShowcaseActiveTheme = "white"
): ShowcaseRowTextClasses {
  return getShowcaseRowTextClasses(isActive, {
    surface: theme === "crimson" ? "light" : "dark",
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
  /** Base rest surface theme ("dark" for Capabilities, "light" for Our Process) */
  surface?: ShowcaseSurface;
  /** Surface palette when a row is active ("white" or "crimsonSilver" on dark; "crimson" on light) */
  activeTheme?: DarkShowcaseActiveTheme;
  /** Bypass default IntersectionObserver Reveal wrapper when a parent GSAP timeline orchestrates row motion */
  disableReveal?: boolean;
  renderRow: (item: T, index: number, isActive: boolean) => React.ReactNode;
}

/**
 * Shared interactive list container for editorial sections ("Our Process" & "Capabilities").
 * - Supports dark surface (#0a0a0a -> white/silver active) and light surface (#ffffff -> crimson #e11d48 active).
 * - Full-width edge-to-edge active panel + liquid-glass sheen.
 * - Desktop fine pointer: smooth hover enter/leave; Mobile/touch: reliable pointerup/click tap toggle with outside dismissal.
 */
export function InteractiveDarkList<T>({
  items,
  getKey,
  revealVariant = "fadeUp",
  listClassName,
  rowTestIdPrefix,
  fullBleed = false,
  surface = "dark",
  activeTheme = "white",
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

  return (
    <div
      ref={containerRef}
      className={cn(
        "border-t",
        surface === "light" ? "border-[#e4e4e7]" : "border-[#27272a]",
        listClassName
      )}
      onMouseLeave={() => {
        if (supportsFineHover() && !isTouchInteraction()) {
          setActiveIndex(null);
        }
      }}
    >
      {items.map((item, idx) => {
        const isActive = activeIndex === idx;
        const inactiveBorder = surface === "light" ? "z-0 border-[#e4e4e7]" : "z-0 border-[#27272a]";
        const rowBorderClass = cn(
          "relative border-b transition-colors duration-300",
          isActive ? "z-20 border-transparent" : inactiveBorder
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
                "focus-visible:ring-2 focus-visible:ring-[#e11d48]",
                fullBleed
                  ? cn(
                    "w-full overflow-hidden rounded-none",
                    "transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive
                      ? activeTheme === "crimson"
                        ? "bg-[#e11d48] text-white shadow-[0_24px_56px_-14px_rgba(225,29,72,0.38),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-1px_0_rgba(159,18,57,0.35)]"
                        : activeTheme === "crimsonSilver"
                          ? "bg-[#e4e4e7] text-[#0a0a0a] shadow-[0_24px_56px_-14px_rgba(225,29,72,0.22),inset_0_1px_0_rgba(255,255,255,0.92),inset_0_-1px_0_rgba(225,29,72,0.32)]"
                          : "bg-white text-[#0a0a0a] shadow-[0_22px_55px_-14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_0_rgba(228,228,231,0.9)]"
                      : surface === "light"
                        ? "bg-white text-[#0a0a0a] shadow-none"
                        : "bg-[#0a0a0a] text-white shadow-none"
                  )
                  : cn(
                    "rounded-xl px-4 sm:px-6 md:px-8",
                    "transition-[transform,background-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive
                      ? "bg-white text-[#0a0a0a] [transform:scale(1.018)] sm:[transform:scale(1.024)] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]"
                      : surface === "light"
                        ? "bg-white text-[#0a0a0a] [transform:scale(1)] shadow-none"
                        : "bg-[#0a0a0a] text-white [transform:scale(1)] shadow-none"
                  )
              )}
            >
              {fullBleed && (
                <>
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      activeTheme === "crimson"
                        ? "bg-[linear-gradient(108deg,rgba(159,18,57,0.14)_6%,rgba(255,255,255,0.05)_36%,rgba(255,255,255,0.1)_50%,rgba(159,18,57,0.12)_66%,rgba(136,19,55,0.16)_92%)]"
                        : activeTheme === "crimsonSilver"
                          ? "bg-[linear-gradient(110deg,rgba(225,29,72,0.12)_0%,rgba(244,244,245,0.92)_34%,rgba(228,228,231,0.94)_64%,rgba(212,212,216,0.96)_86%,rgba(225,29,72,0.1)_100%)]"
                          : "bg-[linear-gradient(108deg,rgba(255,255,255,0)_12%,rgba(244,244,245,0.6)_40%,rgba(255,255,255,0.92)_50%,rgba(225,29,72,0.03)_58%,rgba(255,255,255,0)_84%)]",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {activeTheme === "crimsonSilver" && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#f43f5e] via-[#e11d48] to-[#be123c] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                        isActive ? "opacity-100" : "opacity-0"
                      )}
                    />
                  )}
                </>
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
