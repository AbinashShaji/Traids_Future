/**
 * FILE: src/app/work/work-page-content.tsx
 *
 * Triads Future Portfolio — redesigned from scratch below the preserved hero.
 *
 * Craft philosophy:
 * - Warm, direct, human voice written to earn trust and start real conversations.
 * - Live launched websites (`ambienceinterio.com`, `bikispalmvilla.com`, `mukalgo.com`)
 *   presented in minimalist desktop viewport frames with real screenshots and silent
 *   4-second slow-motion scroll videos.
 * - Remaining delivered work presented as an interactive editorial index on desktop
 *   (hover or select a project to glide its visual, story, and client quote into
 *   the sticky stage) and clean stacked stories on tablet/mobile.
 * - Zero robotic metric strips, zero filter/sort clutter, clean client-ready copy.
 */
"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import { GlobalLayout } from "../../components/global-layout";
import { Container } from "../../components/container";
import { ButtonLink } from "../../components/button-link";
import { LiveSiteFrame } from "../../components/live-site-frame";
import { TypewriterHeroHeading } from "../../components/typewriter-hero-heading";
import { HeroSupport } from "../../components/hero-reveal";
import { useWorkMotion } from "../../hooks/use-subpage-motion";
import { cn } from "../../utils/cn";
import { type Project } from "@/mock/projects";
import type { Testimonial } from "@/mock/testimonials";

interface WorkPageContentProps {
  projects: Project[];
  testimonials?: Testimonial[];
}

function getDisplayDomain(url?: string): string {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function WorkPageContent({
  projects,
  testimonials = [],
}: WorkPageContentProps) {
  const prefersReducedMotion = useReducedMotion();
  const pageRef = React.useRef<HTMLDivElement>(null);
  useWorkMotion(pageRef);

  const testimonialByProjectId = React.useMemo(() => {
    const map = new Map<string, Testimonial>();
    for (const item of testimonials) {
      if (item.projectId) {
        map.set(item.projectId, item);
      }
    }
    return map;
  }, [testimonials]);

  // Split naturally: live website launches vs. identity/campaign/system partnerships
  const liveSiteProjects = React.useMemo(
    () => projects.filter((p) => Boolean(p.websiteUrl)),
    [projects]
  );
  const studioProjects = React.useMemo(
    () => projects.filter((p) => !p.websiteUrl),
    [projects]
  );

  const [activeStudioId, setActiveStudioId] = React.useState<string>(
    studioProjects[0]?.id ?? ""
  );

  const activeStudioProject = React.useMemo(
    () =>
      studioProjects.find((p) => p.id === activeStudioId) ??
      studioProjects[0] ??
      null,
    [studioProjects, activeStudioId]
  );

  const leadSite = liveSiteProjects[0] ?? null;
  const secondarySites = liveSiteProjects.slice(1);
  const leadQuote = leadSite ? testimonialByProjectId.get(leadSite.id) : undefined;
  const activeStudioQuote = activeStudioProject
    ? testimonialByProjectId.get(activeStudioProject.id)
    : undefined;

  return (
    <GlobalLayout>
      <div ref={pageRef} className="w-full flex flex-col">
      {/* 1. HERO (Preserved completely unchanged) */}
      <section className="min-h-[calc(100svh-72px)] sm:min-h-[calc(100vh-72px)] max-h-[950px] flex flex-col justify-center py-8 sm:py-12 md:py-16 lg:py-20 bg-[#000000] text-white border-b border-white/[0.08] relative overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] md:w-[820px] h-[500px] sm:h-[700px] md:h-[820px] bg-[radial-gradient(circle,rgba(6,75,255,0.16)_0%,rgba(0,183,255,0.05)_45%,transparent_72%)] rounded-full blur-[90px] z-0 pointer-events-none"
          aria-hidden="true"
        />

        <Container
          size="default"
          className="text-center flex flex-col items-center justify-center my-auto relative z-10 px-4 sm:px-6 md:px-8"
        >
          <TypewriterHeroHeading
            segments={[
              { text: "Our Work.", colorClass: "text-white" },
              { text: "Our", colorClass: "text-[#71717a]" },
              {
                text: "Impact.",
                colorClass: "text-[#1677FF]",
                asBlock: true,
                className: "min-[360px]:whitespace-nowrap",
              },
            ]}
            className="text-[2.25rem] min-[380px]:text-[2.75rem] min-[440px]:text-[3.25rem] sm:text-6xl md:text-7xl lg:text-[6.25rem] xl:text-[7.25rem] font-bold tracking-tighter text-white leading-[0.95] mb-6 sm:mb-8 md:mb-10 max-w-5xl mx-auto"
          />

          <HeroSupport delayMs={540} className="w-full">
            <p className="text-sm sm:text-base md:text-lg text-[#D4D4D8] font-normal max-w-2xl mx-auto leading-relaxed mb-6 sm:mb-8 md:mb-10">
              Explore selected work that shows how strategy, creativity and execution come together. Each project explains the challenge, the approach and the work delivered.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8 w-full sm:w-auto">
              <ButtonLink href="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
                Start a Conversation
              </ButtonLink>
              <ButtonLink href="#selected-work" variant="outline" size="lg" className="w-full sm:w-auto">
                Explore Case Studies
              </ButtonLink>
            </div>
          </HeroSupport>
        </Container>
      </section>

      {/* 2. QUIET HUMAN OPENING */}
      <section
        id="selected-work"
        className="py-16 sm:py-20 md:py-24 bg-[#000000] text-white border-b border-white/[0.08] scroll-mt-20"
      >
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00B7FF] mb-4">
                Selected Partnerships
              </p>
              <h2
                data-tf-wk-open-lit="true"
                className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-white leading-[1.2]"
              >
                Real businesses, real questions, and digital work built to earn trust from the very first impression.
              </h2>
            </div>
            <p
              data-tf-wk-open-side="true"
              className="lg:col-span-4 text-sm sm:text-base text-[#a1a1aa] leading-relaxed lg:pb-1"
            >
              From factory floors and quiet retreats to repair labs and fitness studios — every project below was shaped around the people behind the brand.
            </p>
          </div>
        </Container>
      </section>

      {/* 3. LIVE WEBSITES — CINEMATIC WALKTHROUGH SHOWCASE */}
      {leadSite && (
        <section className="relative py-20 sm:py-24 md:py-28 bg-[#000000] text-white border-b border-white/[0.08] overflow-x-clip">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-[-8%] w-[560px] h-[360px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.12)_0%,transparent_72%)] blur-3xl z-0"
          />
          <Container size="default" className="relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-16">
              <div>
                <p
                  data-tf-wk-live-eyebrow="true"
                  className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00B7FF] mb-2.5"
                >
                  Digital Presence
                </p>
                <h2
                  data-tf-wk-live-heading="true"
                  className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.08]"
                >
                  Launched &amp; lived in.
                </h2>
              </div>
              <p
                data-tf-wk-live-note="true"
                className="text-sm text-[#a1a1aa] max-w-xs sm:text-right leading-relaxed"
              >
                Hover over any preview to pause and take a closer look.
              </p>
            </div>

            {/* Flagship Lead Website */}
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 sm:pb-20 border-b border-white/[0.08]">
              <div data-tf-wk-lead-frame="true" className="lg:col-span-8">
                <LiveSiteFrame
                  href={`/work/${leadSite.slug}`}
                  title={leadSite.clientName}
                  domain={getDisplayDomain(leadSite.websiteUrl)}
                  screenshotSrc={leadSite.coverImage}
                  videoSrc={leadSite.previewVideo}
                  aspectClassName="aspect-[16/10]"
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  priority
                />
              </div>

              <div data-tf-wk-lead-copy="true" className="lg:col-span-4 flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00B7FF]">
                      {leadSite.serviceCategory}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-[1.15]">
                      <Link
                        href={`/work/${leadSite.slug}`}
                        className="hover:text-[#00B7FF] transition-colors"
                      >
                        {leadSite.clientName}
                      </Link>
                    </h3>
                    <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed mt-1">
                      {leadSite.summary}
                    </p>
                  </div>

                  {leadQuote && (
                    <figure className="pt-5 border-t border-white/[0.08] flex flex-col gap-2.5">
                      <Quote className="w-4 h-4 text-[#1677FF]" aria-hidden="true" />
                      <blockquote className="text-sm text-[#E4E4E7] leading-[1.65]">
                        &ldquo;{leadQuote.quote}&rdquo;
                      </blockquote>
                      <figcaption className="text-xs font-semibold text-[#a1a1aa]">
                        — {leadQuote.clientName}
                      </figcaption>
                    </figure>
                  )}

                  <div className="pt-2 flex items-center gap-5 flex-wrap">
                    <Link
                      href={`/work/${leadSite.slug}`}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#00B7FF] transition-colors fz-link-underline"
                    >
                      <span>Read the story</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                    {leadSite.websiteUrl && (
                      <a
                        href={leadSite.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#a1a1aa] hover:text-white transition-colors"
                      >
                        <span>Visit live site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>

            {/* Secondary Live Websites Pair */}
            {secondarySites.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 pt-16 sm:pt-20">
                {secondarySites.map((project) => {
                  const quote = testimonialByProjectId.get(project.id);
                  return (
                    <article
                      key={project.id}
                      data-tf-wk-pair-card="true"
                      className="flex flex-col gap-6 h-full justify-between"
                    >
                      <div className="flex flex-col gap-6">
                        <div data-tf-wk-pair-media="true">
                          <LiveSiteFrame
                            href={`/work/${project.slug}`}
                            title={project.clientName}
                            domain={getDisplayDomain(project.websiteUrl)}
                            screenshotSrc={project.coverImage}
                            videoSrc={project.previewVideo}
                            aspectClassName="aspect-[16/10]"
                            sizes="(max-width: 1024px) 100vw, 48vw"
                          />
                        </div>

                          <div className="flex flex-col gap-2">
                            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00B7FF]">
                              {project.serviceCategory}
                            </span>
                            <h3 className="text-2xl sm:text-[1.75rem] font-bold text-white tracking-tight leading-snug">
                              <Link
                                href={`/work/${project.slug}`}
                                className="hover:text-[#00B7FF] transition-colors"
                              >
                                {project.clientName}
                              </Link>
                            </h3>
                            <p className="text-sm sm:text-[15px] text-[#D4D4D8] leading-relaxed">
                              {project.summary}
                            </p>
                          </div>

                          {quote && (
                            <figure className="pt-4 border-t border-white/[0.08] flex flex-col gap-2">
                              <blockquote className="text-sm text-[#D4D4D8] leading-[1.6]">
                                &ldquo;{quote.quote}&rdquo;
                              </blockquote>
                              <figcaption className="text-xs font-semibold text-[#a1a1aa]">
                                — {quote.clientName}
                              </figcaption>
                            </figure>
                          )}
                        </div>

                        <div className="pt-2 flex items-center gap-5 flex-wrap">
                          <Link
                            href={`/work/${project.slug}`}
                            className="group inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#00B7FF] transition-colors fz-link-underline"
                          >
                            <span>Read the story</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                          </Link>
                          {project.websiteUrl && (
                            <a
                              href={project.websiteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#a1a1aa] hover:text-white transition-colors"
                            >
                              <span>Visit live site</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </article>
                  );
                })}
              </div>
            )}
          </Container>
        </section>
      )}

      {/* 4. BRAND, CONTENT, CAMPAIGNS & AUTOMATION — INTERACTIVE EDITORIAL INDEX */}
      {studioProjects.length > 0 && activeStudioProject && (
        <section className="relative py-20 sm:py-24 md:py-28 bg-[#000000] text-white border-b border-white/[0.08] overflow-x-clip">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-12 left-[-10%] w-[520px] h-[340px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.1)_0%,transparent_72%)] blur-3xl z-0"
          />
          <Container size="default" className="relative z-10">
            <div data-tf-wk-studio-head="true" className="max-w-2xl mb-12 md:mb-16">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00B7FF] mb-2.5">
                More Client Work
              </p>
              <h2
                data-tf-wk-studio-heading="true"
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.08]"
              >
                Stories, visuals, and systems built to last.
              </h2>
              <p className="text-sm sm:text-base text-[#a1a1aa] mt-3 leading-relaxed">
                Select any brand to preview the project and read how the partnership felt.
              </p>
            </div>

            {/* Desktop Interactive Split-View Showcase */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-12 xl:gap-16 items-start">
              {/* Left: Calm Interactive Project List */}
              <div
                role="tablist"
                aria-label="Browse delivered client projects"
                className="lg:col-span-5 border-t border-white/[0.12] divide-y divide-white/[0.08]"
              >
                {studioProjects.map((project) => {
                  const isActive = project.id === activeStudioProject.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      data-tf-wk-studio-tab="true"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveStudioId(project.id)}
                      onFocus={() => setActiveStudioId(project.id)}
                      onClick={() => setActiveStudioId(project.id)}
                      className={cn(
                        "group relative w-full text-left py-6 pr-4 pl-5 border-l-2 transition-[background-color,border-color,color] duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1677FF]",
                        isActive
                          ? "border-l-[#1677FF] bg-[#064BFF]/[0.06]"
                          : "border-l-transparent hover:bg-white/[0.02]"
                      )}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex flex-col gap-1.5 min-w-0">
                          <span
                            className={cn(
                              "text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors",
                              isActive ? "text-[#00B7FF]" : "text-[#a1a1aa]"
                            )}
                          >
                            {project.serviceCategory}
                          </span>
                          <span
                            className={cn(
                              "text-xl font-bold tracking-tight transition-colors",
                              isActive ? "text-white" : "text-[#D4D4D8] group-hover:text-white"
                            )}
                          >
                            {project.clientName}
                          </span>
                          <span className="text-sm text-[#a1a1aa] leading-snug line-clamp-2">
                            {project.title}
                          </span>
                        </div>
                        <ArrowRight
                          className={cn(
                            "w-4 h-4 shrink-0 mt-1 transition-all duration-300",
                            isActive
                              ? "text-[#00B7FF] translate-x-0.5"
                              : "text-white/25 group-hover:text-white/60"
                          )}
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                })}
                <div aria-hidden="true" className="h-px w-full bg-white/[0.12]" />
              </div>

              {/* Right: Sticky Live Preview Stage */}
              <div data-tf-wk-studio-stage="true" className="lg:col-span-7 lg:sticky lg:top-28">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.article
                    key={activeStudioProject.id}
                    initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="flex flex-col gap-6"
                  >
                    <Link
                      href={`/work/${activeStudioProject.slug}`}
                      className="group relative aspect-[16/10] w-full overflow-hidden border border-white/[0.12] bg-[#000000] block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
                    >
                      <Image
                        src={activeStudioProject.coverImage}
                        alt={`${activeStudioProject.clientName} — ${activeStudioProject.serviceCategory}`}
                        fill
                        sizes="(max-width: 1280px) 55vw, 680px"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/70 via-transparent to-[#000000]/15"
                      />
                      {activeStudioProject.brandLogo && (
                        <div className="absolute bottom-5 left-5 h-10 px-3.5 py-1.5 bg-white/[0.96] flex items-center justify-center shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)]">
                          <Image
                            src={activeStudioProject.brandLogo}
                            alt={`${activeStudioProject.clientName} logo`}
                            width={120}
                            height={44}
                            unoptimized
                            className="max-h-7 w-auto object-contain"
                          />
                        </div>
                      )}
                      <span className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#000000]/60 backdrop-blur-md border border-white/[0.16] flex items-center justify-center text-white transition-all duration-300 group-hover:bg-[#064BFF] group-hover:border-[#1677FF]">
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </Link>

                    <div className="flex flex-col gap-4">
                      <p className="text-base text-[#D4D4D8] leading-relaxed">
                        {activeStudioProject.summary}
                      </p>

                      {activeStudioQuote && (
                        <figure className="pt-4 border-t border-white/[0.08] flex items-start gap-3">
                          <Quote
                            className="w-4 h-4 text-[#1677FF] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <div>
                            <blockquote className="text-sm sm:text-[15px] text-[#E4E4E7] leading-[1.6]">
                              &ldquo;{activeStudioQuote.quote}&rdquo;
                            </blockquote>
                            <figcaption className="text-xs font-semibold text-[#a1a1aa] mt-2">
                              — {activeStudioQuote.clientName}
                            </figcaption>
                          </div>
                        </figure>
                      )}

                      <div className="pt-2 flex items-center justify-between gap-4">
                        <Link
                          href={`/work/${activeStudioProject.slug}`}
                          className="group inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#00B7FF] transition-colors fz-link-underline"
                        >
                          <span>Explore {activeStudioProject.clientName}</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                        {activeStudioProject.location && (
                          <span className="text-xs text-[#a1a1aa]">
                            {activeStudioProject.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile & Tablet Clean Vertical Editorial Stack */}
            <div className="flex flex-col divide-y divide-white/[0.08] border-t border-b border-white/[0.1] lg:hidden">
              {studioProjects.map((project) => {
                const quote = testimonialByProjectId.get(project.id);
                return (
                  <article key={project.id} data-tf-wk-mobile-card="true" className="py-10 flex flex-col gap-5">
                    <Link
                      href={`/work/${project.slug}`}
                      className="relative aspect-[16/10] w-full overflow-hidden border border-white/[0.1] bg-[#000000] block"
                    >
                      <Image
                        src={project.coverImage}
                        alt={`${project.clientName} — ${project.serviceCategory}`}
                        fill
                        sizes="100vw"
                        className="object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/65 via-transparent to-transparent"
                      />
                      {project.brandLogo && (
                        <div className="absolute bottom-3.5 left-3.5 h-9 px-3 py-1 bg-white/[0.96] flex items-center justify-center">
                          <Image
                            src={project.brandLogo}
                            alt={`${project.clientName} logo`}
                            width={110}
                            height={36}
                            unoptimized
                            className="max-h-6 w-auto object-contain"
                          />
                        </div>
                      )}
                    </Link>

                    <div className="flex flex-col gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#00B7FF]">
                        {project.serviceCategory}
                      </span>
                      <h3 className="text-2xl font-bold text-white tracking-tight leading-snug">
                        <Link
                          href={`/work/${project.slug}`}
                          className="hover:text-[#00B7FF] transition-colors"
                        >
                          {project.clientName}
                        </Link>
                      </h3>
                      <p className="text-sm text-[#D4D4D8] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    {quote && (
                      <figure className="pt-4 border-t border-white/[0.08] flex flex-col gap-1.5">
                        <blockquote className="text-sm text-[#E4E4E7] leading-[1.6]">
                          &ldquo;{quote.quote}&rdquo;
                        </blockquote>
                        <figcaption className="text-xs font-semibold text-[#a1a1aa]">
                          — {quote.clientName}
                        </figcaption>
                      </figure>
                    )}

                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#00B7FF] transition-colors fz-link-underline w-fit"
                    >
                      <span>Explore case study</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* 5. HUMAN LEAD-GENERATION CLOSING */}
      <section data-tf-wk-close="true" className="relative py-24 sm:py-28 md:py-32 bg-[#000000] text-white overflow-x-clip">
        <div
          aria-hidden="true"
          data-tf-wk-close-orb="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[300px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.16)_0%,rgba(0,183,255,0.04)_52%,transparent_76%)] blur-3xl z-0"
        />
        <Container size="narrow" className="relative z-10 text-center flex flex-col items-center">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.08] max-w-2xl mb-5 overflow-hidden pb-1">
              <span data-tf-wk-close-line="true" className="block will-change-transform">
                Have something worth building?
              </span>
            </h2>
            <p
              data-tf-wk-close-body="true"
              className="text-base sm:text-lg text-[#D4D4D8] leading-relaxed max-w-xl font-normal mb-10"
            >
              Tell us where your business is today and where you want to take it. We&apos;ll share honest thoughts and a clear next step — no pitch deck required.
            </p>
            <div
              data-tf-wk-close-actions="true"
              className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 w-full sm:w-auto"
            >
              <ButtonLink href="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
                Start a Conversation
              </ButtonLink>
              <Link
                href="/solutions"
                className="text-sm font-semibold text-[#D4D4D8] hover:text-white transition-colors fz-link-underline py-1"
              >
                See how we work →
              </Link>
            </div>
          </div>
        </Container>
      </section>
      </div>
    </GlobalLayout>
  );
}
