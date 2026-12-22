/**
 * FILE: src/components/case-study-experience.tsx
 *
 * Bespoke editorial case study experience for `/work/[slug]`.
 *
 * Designed as one cohesive, natural reading monograph rather than stacked
 * wireframe row/column sections:
 * - Compact hero anchored immediately into the full-width visual stage.
 * - Calm single-column story spine with interactive Challenge / Approach /
 *   Delivered chapter switcher (`layoutId` animated indicator + `AnimatePresence`).
 * - Click-to-zoom interactive Gallery Lightbox (`Escape` / ArrowLeft / ArrowRight)
 *   shown whenever additional imagery exists beyond the opening hero frame.
 * - Open-canvas, borderless human client quote (no boxed card template).
 * - Tailored, compact lead-conversion moment + visual Previous / Next switcher.
 */
"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Expand,
  X,
} from "lucide-react";
import { Container } from "./container";
import { ButtonLink } from "./button-link";
import { LiveSiteFrame } from "./live-site-frame";
import { cn } from "../utils/cn";
import type { Project } from "@/mock/projects";
import type { Testimonial } from "@/mock/testimonials";

interface CaseStudyExperienceProps {
  project: Project;
  testimonial: Testimonial | null;
  prevProject: Project | null;
  nextProject: Project | null;
  currentIndex: number;
  totalCount: number;
}

type ChapterKey = "challenge" | "approach" | "delivered";

function cleanInlineText(text: string): string {
  return text.replace(/`/g, "").replace(/\*\*/g, "").trim();
}

function getDisplayDomain(url?: string): string {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function CaseStudyExperience({
  project,
  testimonial,
  prevProject,
  nextProject,
  currentIndex,
  totalCount,
}: CaseStudyExperienceProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeChapter, setActiveChapter] =
    React.useState<ChapterKey>("challenge");
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  const serviceLabel = project.serviceCategory || project.industry;

  // Keep gallery distinct from the hero cover so no visual is duplicated on the page
  const galleryItems = React.useMemo(
    () =>
      (project.galleryImages || []).filter(
        (img) => img.url && img.url !== project.coverImage
      ),
    [project.galleryImages, project.coverImage]
  );

  // Keyboard navigation + scroll lock while gallery lightbox is open
  React.useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryItems.length) % galleryItems.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, galleryItems.length]);

  const chapters: Array<{ key: ChapterKey; label: string }> = [
    { key: "challenge", label: "The Challenge" },
    { key: "approach", label: "How We Approached It" },
    { key: "delivered", label: "What We Delivered" },
  ];

  const activeLightbox =
    lightboxIndex !== null ? galleryItems[lightboxIndex] ?? null : null;

  return (
    <article className="relative bg-[#000000] text-white overflow-x-clip">
      {/* Subtle Ambient Blue Top Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[680px] sm:w-[980px] h-[380px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.14)_0%,rgba(0,183,255,0.04)_48%,transparent_74%)] blur-3xl z-0"
      />

      {/* 1. COMPACT, NATURAL OPENING */}
      <header className="relative z-10 pt-8 sm:pt-10 pb-8 sm:pb-10">
        <Container size="default" className="px-5 sm:px-8">
          {/* Top Breadcrumb Bar */}
          <div className="flex items-center justify-between gap-4 mb-8 sm:mb-10">
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#a1a1aa] hover:text-white transition-colors"
            >
              <ArrowLeft
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>All Work</span>
            </Link>

            <div className="flex items-center gap-4">
              {project.websiteUrl && (
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#00B7FF] hover:text-white transition-colors"
                >
                  <span>{getDisplayDomain(project.websiteUrl)}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              <span className="font-mono text-xs tracking-[0.14em] text-[#71717a]">
                {String(currentIndex + 1).padStart(2, "0")} /{" "}
                {String(totalCount).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Client Identity + Flowing Headline */}
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              {project.brandLogo && (
                <div className="h-8 px-2.5 py-1 bg-white/[0.97] flex items-center justify-center shrink-0">
                  <Image
                    src={project.brandLogo}
                    alt={`${project.clientName} logo`}
                    width={110}
                    height={36}
                    unoptimized
                    className="max-h-5 w-auto object-contain"
                  />
                </div>
              )}
              <span className="text-sm font-semibold text-white">
                {project.clientName}
              </span>
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <span className="text-sm text-[#00B7FF] font-medium">
                {serviceLabel}
              </span>
              {project.location && (
                <>
                  <span
                    className="hidden sm:inline text-white/25"
                    aria-hidden="true"
                  >
                    /
                  </span>
                  <span className="hidden sm:inline text-sm text-[#a1a1aa]">
                    {project.location}
                  </span>
                </>
              )}
            </div>

            <h1 className="tf-hero-heading-font text-[2.2rem] min-[390px]:text-[2.65rem] sm:text-5xl md:text-[3.5rem] lg:text-[4.2rem] font-normal tracking-[0.015em] text-white leading-[1.06] text-balance">
              {project.title}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#D4D4D8] leading-[1.65] max-w-[60ch]">
              {project.summary}
            </p>

            {/* Quiet Action Row */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={`/contact?interest=${encodeURIComponent(serviceLabel)}`}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#00B7FF] hover:text-white transition-colors fz-link-underline"
              >
                <span>Start a similar project</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              {project.instagramUrl && project.instagramHandle && (
                <a
                  href={project.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#a1a1aa] hover:text-white transition-colors"
                >
                  <span>{project.instagramHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </Container>
      </header>

      {/* 2. HERO VISUAL — IMMEDIATELY ANCHORED BELOW TITLE */}
      <section className="relative z-10 pb-12 sm:pb-16">
        <Container size="wide" className="px-4 sm:px-8">
          {project.websiteUrl ? (
            <LiveSiteFrame
              href={`/work/${project.slug}`}
              title={project.clientName}
              screenshotSrc={project.coverImage}
              videoSrc={project.previewVideo}
              aspectClassName="aspect-[16/9]"
              sizes="(max-width: 1400px) 100vw, 1340px"
              priority
              disableLink
            />
          ) : project.coverImage ? (
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/[0.1] bg-[#000000]">
              <Image
                src={project.coverImage}
                alt={`${project.clientName} — ${serviceLabel}`}
                fill
                sizes="(max-width: 1400px) 100vw, 1340px"
                priority
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/35 via-transparent to-transparent"
              />
            </div>
          ) : null}
        </Container>
      </section>

      {/* 3. CALM, NATURAL SINGLE-SPINE NARRATIVE + INTERACTIVE CHAPTERS */}
      <section className="relative z-10 py-10 sm:py-14">
        <Container size="default" className="px-5 sm:px-8">
          <div className="max-w-[760px] mx-auto">
            {/* Story Opening */}
            <div className="space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00B7FF]">
                The Story
              </p>
              <p className="text-lg sm:text-[1.22rem] text-[#F4F4F5] leading-[1.7] font-normal">
                {project.overview}
              </p>
              {project.publicObservation && (
                <p className="text-sm sm:text-[15.5px] text-[#a1a1aa] leading-[1.72]">
                  {cleanInlineText(project.publicObservation)}
                </p>
              )}
            </div>

            {/* Interactive Chapter Switcher (Replaces 3 Repetitive Static Blocks) */}
            <div className="mt-12 sm:mt-14">
              <div
                role="tablist"
                aria-label="Explore project story"
                className="flex items-center gap-5 sm:gap-8 border-b border-white/[0.12] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {chapters.map((ch) => {
                  const isActive = activeChapter === ch.key;
                  return (
                    <button
                      key={ch.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveChapter(ch.key)}
                      className={cn(
                        "relative pb-3.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:text-[#00B7FF]",
                        isActive
                          ? "text-white"
                          : "text-[#a1a1aa] hover:text-[#E4E4E7]"
                      )}
                    >
                      {ch.label}
                      {isActive && (
                        <motion.span
                          layoutId="tf-case-chapter-rule"
                          aria-hidden="true"
                          className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-gradient-to-r from-[#064BFF] via-[#1677FF] to-[#00B7FF]"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 34 }
                          }
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-7 min-h-[190px]">
                <AnimatePresence mode="wait" initial={false}>
                  {activeChapter === "challenge" && (
                    <motion.div
                      key="challenge"
                      role="tabpanel"
                      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="space-y-4"
                    >
                      {project.challenges.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-4 text-[15px] sm:text-base text-[#E4E4E7] leading-[1.65]"
                        >
                          <span className="font-mono text-xs text-[#00B7FF] pt-1.5 shrink-0 w-5">
                            0{idx + 1}
                          </span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeChapter === "approach" && (
                    <motion.div
                      key="approach"
                      role="tabpanel"
                      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="space-y-5"
                    >
                      <p className="text-base sm:text-lg text-[#F4F4F5] leading-[1.72]">
                        {project.strategy}
                      </p>
                      <p className="text-sm sm:text-[15px] text-[#a1a1aa] leading-[1.7]">
                        {project.solution}
                      </p>
                      {project.relatedSolutionId && (
                        <Link
                          href={`/solutions#${project.relatedSolutionId}`}
                          className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#00B7FF] hover:text-white transition-colors fz-link-underline pt-1"
                        >
                          <span>Explore {serviceLabel}</span>
                          <ArrowRight
                            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      )}
                    </motion.div>
                  )}

                  {activeChapter === "delivered" && (
                    <motion.div
                      key="delivered"
                      role="tabpanel"
                      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="space-y-3.5"
                    >
                      {project.deliverables.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3.5 text-[15px] sm:text-base text-[#E4E4E7] leading-[1.6]"
                        >
                          <Check
                            className="w-4 h-4 text-[#1677FF] mt-1 shrink-0 stroke-[2.5]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Outcome Pull-Statement (Always Visible, Borderless Left Rule) */}
            <div className="mt-10 sm:mt-12 pl-5 sm:pl-6 border-l-2 border-[#1677FF]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00B7FF] mb-2">
                Outcome
              </p>
              <p className="text-lg sm:text-xl md:text-[1.35rem] font-medium text-white leading-[1.52] tracking-[-0.01em]">
                {project.outcome}
              </p>
            </div>

            {/* Quiet Focus Tags */}
            {project.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#a1a1aa]">
                {project.tags.map((tag, i) => (
                  <React.Fragment key={tag}>
                    {i > 0 && (
                      <span className="text-white/20" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span>{tag}</span>
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* 4. INTERACTIVE VISUAL GALLERY (With Fullscreen Lightbox) */}
      {galleryItems.length > 0 && (
        <section className="relative z-10 py-10 sm:py-14">
          <Container size="wide" className="px-4 sm:px-8">
            <div className="flex items-end justify-between gap-4 mb-6 px-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00B7FF]">
                Gallery
              </p>
              <span className="text-xs text-[#a1a1aa]">
                Click any image to view larger
              </span>
            </div>

            <div
              className={cn(
                "grid gap-4 sm:gap-5",
                galleryItems.length === 1
                  ? "grid-cols-1"
                  : galleryItems.length === 2
                    ? "grid-cols-1 md:grid-cols-2"
                    : "grid-cols-1 md:grid-cols-12"
              )}
            >
              {galleryItems.map((img, idx) => (
                <button
                  key={img.url}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open larger view: ${img.alt || project.clientName}`}
                  className={cn(
                    "group relative block w-full overflow-hidden border border-white/[0.1] bg-[#000000] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]",
                    galleryItems.length >= 3 && idx === 0
                      ? "md:col-span-7 aspect-[16/10]"
                      : galleryItems.length >= 3
                        ? "md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[260px]"
                        : "aspect-[16/10]"
                  )}
                >
                  <Image
                    src={img.url}
                    alt={img.alt || `${project.clientName} gallery ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#000000]/0 group-hover:bg-[#000000]/22 transition-colors duration-300"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-[#000000]/65 backdrop-blur-md border border-white/[0.18] flex items-center justify-center text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </button>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 5. OPEN-CANVAS HUMAN CLIENT TESTIMONIAL (No Box!) */}
      {testimonial && (
        <section className="relative z-10 py-14 sm:py-18 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[220px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.1)_0%,transparent_72%)] blur-3xl -z-10"
          />
          <Container size="default" className="px-5 sm:px-8">
            <div className="max-w-[740px] mx-auto relative">
              <span
                aria-hidden="true"
                className="block font-[family-name:var(--font-hero-accent)] italic text-6xl sm:text-7xl leading-[0.5] text-[#1677FF]/60 select-none mb-3"
              >
                &ldquo;
              </span>
              <blockquote className="text-xl sm:text-2xl md:text-[1.68rem] font-normal text-white/95 leading-[1.52] tracking-[-0.012em]">
                {testimonial.quote}
              </blockquote>

              <div className="mt-7 flex items-center gap-3.5">
                {testimonial.logoSrc && (
                  <div className="h-9 px-2.5 py-1 bg-white/[0.97] flex items-center justify-center shrink-0">
                    <Image
                      src={testimonial.logoSrc}
                      alt={testimonial.logoAlt || `${testimonial.clientName} logo`}
                      width={110}
                      height={36}
                      unoptimized
                      className="max-h-6 w-auto object-contain"
                    />
                  </div>
                )}
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <cite className="not-italic text-sm sm:text-base font-semibold text-white">
                    {testimonial.clientName}
                  </cite>
                  <span className="text-xs text-[#a1a1aa]">
                    {project.businessType}
                  </span>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* 6. COMPACT, WARM LEAD CONVERSION */}
      <section className="relative z-10 py-12 sm:py-16 border-t border-white/[0.08]">
        <Container size="default" className="px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-7">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl md:text-[2.1rem] font-bold tracking-tight text-white leading-[1.16]">
                Planning something similar for your business?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
                Tell us what you&apos;re working on. We&apos;ll share honest thoughts and practical next steps.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <ButtonLink
                href={`/contact?interest=${encodeURIComponent(serviceLabel)}`}
                variant="primary"
                size="lg"
              >
                Start a Conversation
              </ButtonLink>
              {project.websiteUrl && (
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4D4D8] hover:text-white transition-colors px-2 py-2"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* 7. VISUAL PREVIOUS / NEXT PROJECT SWITCHER */}
      {(prevProject || nextProject) && (
        <nav
          aria-label="More case studies"
          className="relative z-10 border-t border-white/[0.08]"
        >
          <Container size="wide" className="px-4 sm:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
              <div className="py-7 sm:pr-8">
                {prevProject ? (
                  <Link
                    href={`/work/${prevProject.slug}`}
                    className="group flex items-center gap-4"
                  >
                    {prevProject.coverImage && (
                      <div className="relative w-20 h-14 overflow-hidden border border-white/[0.1] shrink-0 bg-[#000000]">
                        <Image
                          src={prevProject.coverImage}
                          alt={prevProject.clientName}
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#a1a1aa] group-hover:text-[#00B7FF] transition-colors">
                        <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                        Previous
                      </span>
                      <span className="block text-base sm:text-lg font-bold text-white truncate mt-0.5 group-hover:text-[#00B7FF] transition-colors">
                        {prevProject.clientName}
                      </span>
                    </div>
                  </Link>
                ) : (
                  <Link
                    href="/work"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[#D4D4D8] hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Explore all projects</span>
                  </Link>
                )}
              </div>

              <div className="py-7 sm:pl-8 flex sm:justify-end">
                {nextProject && (
                  <Link
                    href={`/work/${nextProject.slug}`}
                    className="group flex items-center gap-4 sm:flex-row-reverse sm:text-right"
                  >
                    {nextProject.coverImage && (
                      <div className="relative w-20 h-14 overflow-hidden border border-white/[0.1] shrink-0 bg-[#000000]">
                        <Image
                          src={nextProject.coverImage}
                          alt={nextProject.clientName}
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#a1a1aa] group-hover:text-[#00B7FF] transition-colors sm:justify-end">
                        Next
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span className="block text-base sm:text-lg font-bold text-white truncate mt-0.5 group-hover:text-[#00B7FF] transition-colors">
                        {nextProject.clientName}
                      </span>
                    </div>
                  </Link>
                )}
              </div>
            </div>
          </Container>
        </nav>
      )}

      {/* FULLSCREEN GALLERY LIGHTBOX */}
      <AnimatePresence>
        {activeLightbox && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightbox.alt || project.clientName}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[120] bg-[#000000]/94 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery"
              className="absolute top-5 right-5 w-11 h-11 rounded-full border border-white/[0.2] bg-white/[0.04] text-white flex items-center justify-center hover:border-[#1677FF] hover:text-[#00B7FF] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-[16/10] max-h-[78vh] overflow-hidden border border-white/[0.12] bg-[#000000]"
            >
              <Image
                src={activeLightbox.url}
                alt={activeLightbox.alt || project.clientName}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 w-full max-w-5xl flex items-center justify-between gap-4 text-sm text-[#D4D4D8]"
            >
              <p className="truncate">{activeLightbox.alt}</p>
              {galleryItems.length > 1 && (
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs text-[#a1a1aa]">
                    {lightboxIndex + 1} / {galleryItems.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + galleryItems.length) %
                          galleryItems.length
                      )
                    }
                    className="w-9 h-9 rounded-full border border-white/[0.18] flex items-center justify-center hover:border-[#1677FF] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % galleryItems.length)
                    }
                    className="w-9 h-9 rounded-full border border-white/[0.18] flex items-center justify-center hover:border-[#1677FF] cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
