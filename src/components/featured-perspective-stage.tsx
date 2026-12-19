"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Article } from "@/mock/articles";
import { cn } from "../utils/cn";

export interface FeaturedPerspectiveStageProps {
  articles: Article[];
  activeFilterLabel: string | null;
  rotationMs?: number;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => { };
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * Swiss-gallery asymmetric Featured Perspective spread aligned with Triads Future's
 * light architectural paper canvas, hairline structural rules, and crimson accents.
 */
export function FeaturedPerspectiveStage({
  articles,
  activeFilterLabel,
  rotationMs = 5500,
}: FeaturedPerspectiveStageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isManualHold, setIsManualHold] = useState(false);

  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const holdTimeoutRef = useRef<number | null>(null);
  const hasMountedRef = useRef(false);
  const directionRef = useRef<1 | -1>(1);

  const count = articles.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const activeArticle = articles[safeIndex];

  const isAutoEligible = count > 1 && !isReducedMotion;
  const isPaused = !isAutoEligible || isHovered || isFocused || isManualHold;

  const engageManualHold = useCallback(() => {
    setIsManualHold(true);
    if (holdTimeoutRef.current !== null) {
      window.clearTimeout(holdTimeoutRef.current);
    }
    holdTimeoutRef.current = window.setTimeout(() => {
      setIsManualHold(false);
      holdTimeoutRef.current = null;
    }, 10000);
  }, []);

  useEffect(() => {
    return () => {
      if (holdTimeoutRef.current !== null) {
        window.clearTimeout(holdTimeoutRef.current);
      }
    };
  }, []);

  const handlePrev = useCallback(() => {
    if (count <= 1) return;
    directionRef.current = -1;
    engageManualHold();
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count, engageManualHold]);

  const handleNext = useCallback(() => {
    if (count <= 1) return;
    directionRef.current = 1;
    engageManualHold();
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count, engageManualHold]);

  const handleSelectPreview = useCallback(
    (targetIdx: number) => {
      if (count <= 1 || targetIdx === safeIndex) {
        engageManualHold();
        return;
      }
      directionRef.current = targetIdx > safeIndex ? 1 : -1;
      engageManualHold();
      setActiveIndex(targetIdx);
    },
    [count, safeIndex, engageManualHold]
  );

  // Authoritative rotation timer + subtle crimson hairline indicator
  useEffect(() => {
    const progressEl = progressRef.current;

    if (!isAutoEligible || isPaused) {
      if (progressEl) {
        gsap.killTweensOf(progressEl);
        gsap.set(progressEl, {
          scaleX: count <= 1 || isReducedMotion ? 1 : 0,
          transformOrigin: "left center",
        });
      }
      return;
    }

    if (progressEl) {
      gsap.killTweensOf(progressEl);
      gsap.fromTo(
        progressEl,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: rotationMs / 1000,
          ease: "none",
          overwrite: true,
        }
      );
    }

    const timerId = window.setTimeout(() => {
      directionRef.current = 1;
      setActiveIndex((prev) => (prev + 1) % count);
    }, rotationMs);

    return () => {
      window.clearTimeout(timerId);
      if (progressEl) {
        gsap.killTweensOf(progressEl);
      }
    };
  }, [activeIndex, count, isAutoEligible, isPaused, isReducedMotion, rotationMs]);

  // Smooth GSAP image wipe + subtle typographic settle between stories
  useLayoutEffect(() => {
    if (!activeArticle) return;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (isReducedMotion) return;

    const mediaEl = mediaRef.current;
    const zoomEl = zoomRef.current;
    const copyEl = copyRef.current;
    const dir = directionRef.current;

    const ctx = gsap.context(() => {
      if (mediaEl) {
        gsap.fromTo(
          mediaEl,
          {
            clipPath: dir >= 0 ? "inset(0 0 0 8%)" : "inset(0 8% 0 0)",
            opacity: 0.8,
          },
          {
            clipPath: "inset(0 0% 0 0%)",
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
          }
        );
      }

      if (zoomEl) {
        gsap.fromTo(
          zoomEl,
          { scale: 1.035 },
          {
            scale: 1,
            duration: 0.78,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }

      if (copyEl) {
        const items = copyEl.querySelectorAll("[data-tf-stage-anim]");
        if (items.length > 0) {
          gsap.fromTo(
            items,
            { y: 10, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.48,
              stagger: 0.04,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }
      }
    }, stageRef);

    return () => ctx.revert();
  }, [activeArticle, isReducedMotion]);

  if (!activeArticle) return null;

  // Deterministic window of up to 4 stories aligned to active index
  const maxVisiblePreviews = 4;
  const windowStart =
    count <= maxVisiblePreviews
      ? 0
      : Math.min(Math.max(0, safeIndex - 1), count - maxVisiblePreviews);
  const previewItems = articles
    .slice(windowStart, windowStart + maxVisiblePreviews)
    .map((item, offset) => ({
      article: item,
      index: windowStart + offset,
    }));

  return (
    <div
      ref={stageRef}
      data-tf-featured-stage="true"
      data-active-slug={activeArticle.slug}
      data-active-category={activeArticle.category}
      data-paused={isPaused ? "true" : "false"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
      onTouchStart={engageManualHold}
      className="w-full"
    >
      {/* Clean hairline spread header + electric-blue rotation track */}
      <div className="relative flex items-center justify-between gap-3 pb-3 sm:pb-4 border-b border-white/[0.1]">
        <div
          data-tf-featured-badge="true"
          className="flex items-center gap-2 text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.16em] min-w-0"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF] shrink-0" aria-hidden="true" />
          <span className="text-white font-bold shrink-0">
            <span className="sm:hidden">Featured</span>
            <span className="hidden sm:inline">Featured Article</span>
          </span>
          {activeFilterLabel && (
            <>
              <span className="text-[#52525b] shrink-0" aria-hidden="true">
                /
              </span>
              <span className="text-[#00B7FF] font-semibold truncate">{activeFilterLabel}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {count > 1 && (
            <span
              data-tf-featured-status="true"
              className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-[0.16em] text-[#a1a1aa]"
            >
              {isReducedMotion ? "Manual" : isPaused ? "Paused" : "Auto"}
            </span>
          )}
          <span
            data-tf-featured-counter="true"
            className="text-[11px] font-mono font-semibold tabular-nums tracking-[0.14em] text-white"
          >
            {String(safeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          {count > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous featured article"
                className="inline-flex h-9 w-9 sm:h-8 sm:w-8 items-center justify-center border border-[#142B59]/80 bg-[#000000] text-[#D4D4D8] hover:text-white hover:border-[#1677FF] hover:bg-[#064BFF]/15 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next featured article"
                className="inline-flex h-9 w-9 sm:h-8 sm:w-8 items-center justify-center border border-[#142B59]/80 bg-[#000000] text-[#D4D4D8] hover:text-white hover:border-[#1677FF] hover:bg-[#064BFF]/15 transition-colors cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Hairline 2px active rotation bar */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 -bottom-px h-[1.5px] overflow-hidden pointer-events-none"
        >
          <div
            ref={progressRef}
            data-tf-featured-progress="true"
            className="h-full w-full bg-gradient-to-r from-[#064BFF] via-[#1677FF] to-[#00B7FF] origin-left"
            style={{
              transform: count <= 1 || isReducedMotion ? "scaleX(1)" : "scaleX(0)",
            }}
          />
        </div>
      </div>

      {/* 12-Column Asymmetric Swiss Gallery Spread */}
      <div className="pt-5 sm:pt-7 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
        {/* Left 7 Columns: Lead Story Image + Typography */}
        <article className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
          <div
            ref={mediaRef}
            className="relative aspect-[16/10] w-full overflow-hidden border border-white/[0.12] bg-[#000000]"
          >
            <Link
              href={`/insights/${activeArticle.slug}`}
              className="group block relative w-full h-full"
              aria-label={`Read featured article: ${activeArticle.title}`}
            >
              <div ref={zoomRef} className="w-full h-full absolute inset-0">
                <Image
                  key={activeArticle.featuredImage || activeArticle.coverImage}
                  src={activeArticle.featuredImage || activeArticle.coverImage}
                  alt={activeArticle.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
              </div>
            </Link>
          </div>

          <div ref={copyRef} className="flex flex-col gap-3 sm:gap-3.5">
            <div
              data-tf-stage-anim="meta"
              className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono uppercase tracking-[0.16em]"
            >
              <span className="font-bold text-[#a1a1aa]">Article {activeArticle.number}</span>
              <span className="text-[#52525b]" aria-hidden="true">
                /
              </span>
              <span className="font-bold text-[#00B7FF]">{activeArticle.category}</span>
              <span className="text-[#52525b]" aria-hidden="true">
                /
              </span>
              <span className="text-[#a1a1aa]">{activeArticle.readingTime} min read</span>
            </div>

            <h2
              data-tf-stage-anim="title"
              className="text-[1.5rem] sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-white leading-[1.13]"
            >
              <Link
                href={`/insights/${activeArticle.slug}`}
                className="hover:text-[#00B7FF] transition-colors"
              >
                {activeArticle.title}
              </Link>
            </h2>

            <p
              data-tf-stage-anim="excerpt"
              className="text-[14.5px] sm:text-base lg:text-[17px] text-[#D4D4D8] leading-relaxed max-w-2xl"
            >
              {activeArticle.excerpt}
            </p>

            <div
              data-tf-stage-anim="cta"
              className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08]"
            >
              <Link
                href={`/insights/${activeArticle.slug}`}
                className="group inline-flex items-center gap-2 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white hover:text-[#00B7FF] transition-colors"
              >
                <span>Read Article</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#a1a1aa]">
                {activeArticle.relatedService.label}
              </span>
            </div>
          </div>
        </article>

        {/* Right 5 Columns: Hairline Companion Edition Index OR Single-Story Context */}
        <aside className="lg:col-span-5 lg:border-l lg:border-white/[0.1] lg:pl-8 xl:pl-10 flex flex-col">
          {previewItems.length > 1 ? (
            <>
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.1]">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#a1a1aa]">
                  {activeFilterLabel ? `In ${activeFilterLabel}` : "Edition Highlights"}
                </span>
                <span className="text-[11px] font-mono text-[#71717a]">Select to preview</span>
              </div>

              <div className="divide-y divide-white/[0.08]" aria-label="Featured articles index">
                {previewItems.map(({ article, index }) => {
                  const isCurrent = index === safeIndex;
                  return (
                    <button
                      key={article.slug}
                      type="button"
                      data-tf-featured-preview={index}
                      aria-pressed={isCurrent}
                      onClick={() => handleSelectPreview(index)}
                      className={cn(
                        "group relative w-full text-left py-4 sm:py-4.5 pl-3.5 pr-1 transition-colors cursor-pointer grid grid-cols-[1fr_72px] gap-3.5 items-center",
                        isCurrent ? "bg-[#064BFF]/[0.12]" : "hover:bg-[#064BFF]/[0.06]"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute left-0 top-3 bottom-3 w-[2px] transition-colors",
                          isCurrent ? "bg-gradient-to-b from-[#064BFF] to-[#00B7FF]" : "bg-transparent group-hover:bg-[#142B59]"
                        )}
                      />

                      <div className="flex flex-col gap-1 min-w-0">
                        <div className="flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.14em]">
                          <span className={isCurrent ? "font-bold text-[#00B7FF]" : "text-[#71717a]"}>
                            {article.number}
                          </span>
                          <span className="text-[#52525b]" aria-hidden="true">
                            &middot;
                          </span>
                          <span className="text-[#a1a1aa] truncate">{article.category}</span>
                          <span className="text-[#a1a1aa] shrink-0">
                            &middot; {article.readingTime}m
                          </span>
                        </div>
                        <p
                          className={cn(
                            "text-sm sm:text-[15px] font-bold leading-snug line-clamp-2 transition-colors",
                            isCurrent
                              ? "text-white"
                              : "text-[#D4D4D8] group-hover:text-white"
                          )}
                        >
                          {article.title}
                        </p>
                      </div>

                      <div className="relative w-[72px] h-[54px] overflow-hidden border border-white/[0.12] bg-[#000000] shrink-0">
                        <Image
                          src={article.coverImage}
                          alt={article.imageAlt}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-5 py-2 border-t lg:border-t-0 border-white/[0.1]">
              <div className="border-l-2 border-[#1677FF] pl-4 py-1">
                <span className="text-[10.5px] font-mono font-bold uppercase tracking-[0.16em] text-[#00B7FF] block mb-1.5">
                  The Short Version
                </span>
                <p className="text-sm sm:text-base text-white font-medium leading-relaxed">
                  {activeArticle.quickSummary}
                </p>
              </div>
              <div className="pt-4 border-t border-white/[0.1] flex flex-col gap-2">
                <span className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#a1a1aa]">
                  Related Capability
                </span>
                <p className="text-sm font-bold text-white">
                  {activeArticle.relatedService.label}
                </p>
                <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                  {activeArticle.relatedService.description}
                </p>
                <Link
                  href={activeArticle.relatedService.href}
                  className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#00B7FF] hover:underline"
                >
                  Explore Solution <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
