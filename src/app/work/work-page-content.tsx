/**
 * FILE: src/app/work/work-page-content.tsx
 *
 * Triads Future Portfolio & Case Studies landing page.
 * Built around the 8 PDF-documented case studies with verified public business
 * context, service-category filtering, clean hairline geometry, and Black + Electric Blue identity.
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Quote } from "lucide-react";
import { GlobalLayout } from "../../components/global-layout";
import { Container } from "../../components/container";
import { ButtonLink } from "../../components/button-link";
import { ProjectVisual } from "../../components/project-visual";
import { TypewriterHeroHeading } from "../../components/typewriter-hero-heading";
import { Reveal } from "../../components/reveal";
import { HeroSupport } from "../../components/hero-reveal";
import { FilterChips } from "../../components/filter-chips";
import { cn } from "../../utils/cn";
import { type Project } from "@/mock/projects";
import type { Testimonial } from "@/mock/testimonials";

interface WorkPageContentProps {
  projects: Project[];
  testimonials?: Testimonial[];
}

export default function WorkPageContent({
  projects,
  testimonials = [],
}: WorkPageContentProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);
  const [expandedQuoteId, setExpandedQuoteId] = React.useState<string | null>(null);

  const testimonialByProjectId = React.useMemo(() => {
    const map = new Map<string, Testimonial>();
    for (const item of testimonials) {
      if (item.projectId) {
        map.set(item.projectId, item);
      }
    }
    return map;
  }, [testimonials]);

  const categories = React.useMemo(
    () =>
      Array.from(
        new Set(
          projects
            .map((p) => p.serviceCategory || p.industry)
            .filter(Boolean)
        )
      ) as string[],
    [projects]
  );

  const filteredProjects = React.useMemo(
    () =>
      selectedCategory
        ? projects.filter(
            (p) => (p.serviceCategory || p.industry) === selectedCategory
          )
        : projects,
    [projects, selectedCategory]
  );

  const indexById = React.useMemo(() => {
    const map = new Map<string, number>();
    projects.forEach((p, i) => map.set(p.id, i));
    return map;
  }, [projects]);

  return (
    <GlobalLayout>
      {/* 1. HERO */}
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
              <ButtonLink href="#cases" variant="outline" size="lg" className="w-full sm:w-auto">
                Explore Case Studies
              </ButtonLink>
            </div>
          </HeroSupport>
        </Container>
      </section>

      {/* 2. PORTFOLIO SCOPE SNAPSHOT (Clean 3-Col Hairline Bar) */}
      <section className="py-12 md:py-16 bg-[#000000] text-white border-b border-white/[0.08]">
        <Container size="default">
          <Reveal variant="maskRise">
            <div className="border-t border-b border-white/[0.1] divide-y md:divide-y-0 md:divide-x divide-white/[0.08] grid grid-cols-1 md:grid-cols-3">
              <div className="py-6 px-6 sm:px-8 flex flex-col justify-center bg-[#000000]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#00B7FF] mb-1">
                  {String(projects.length).padStart(2, "0")} Client Engagements
                </span>
                <p className="text-sm text-[#D4D4D8] font-medium leading-relaxed">
                  Manufacturing, interiors, specialized electronics repair, healthcare, fitness, hospitality, travel, and automation.
                </p>
              </div>
              <div className="py-6 px-6 sm:px-8 flex flex-col justify-center bg-[#000000]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#00B7FF] mb-1">
                  {String(categories.length).padStart(2, "0")} Core Disciplines
                </span>
                <p className="text-sm text-[#D4D4D8] font-medium leading-relaxed">
                  Strategy, social management, paid media, video content, branding, websites, SEO, and practical AI workflows.
                </p>
              </div>
              <div className="py-6 px-6 sm:px-8 flex flex-col justify-center bg-[#000000]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#00B7FF] mb-1">
                  Verified Scopes Only
                </span>
                <p className="text-sm text-[#D4D4D8] font-medium leading-relaxed">
                  Every case study documents actual objectives, challenges, and deliverables without inflated claims.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 3. CASE STUDIES DIRECTORY (Responsive 2-Column Architectural Matrix) */}
      <section id="cases" className="relative py-20 md:py-28 bg-[#000000] text-white border-b border-white/[0.08] scroll-mt-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.09)_0%,rgba(0,183,255,0.03)_50%,transparent_75%)] blur-3xl z-0"
        />
        <Container size="default" className="relative z-10">
          {/* Directory Header + Service Filter */}
          <Reveal
            variant="maskRise"
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-14"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#00B7FF] mb-2">
                Case Study Archive
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                Work structured around business challenges.
              </h2>
            </div>

            <div className="flex flex-col lg:items-end gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-[#a1a1aa]">
                Showing {String(filteredProjects.length).padStart(2, "0")} of{" "}
                {String(projects.length).padStart(2, "0")} Projects
              </span>
              <FilterChips
                items={categories}
                selected={selectedCategory}
                onSelect={setSelectedCategory}
                allLabel="All Services"
              />
            </div>
          </Reveal>

          {/* Symmetric 2-Column Hairline Card Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/[0.1]">
            {filteredProjects.map((project, idx) => {
              const absoluteIdx = indexById.get(project.id) ?? idx;
              const linkedQuote = testimonialByProjectId.get(project.id);
              return (
                <Reveal
                  key={project.id}
                  variant="scaleIn"
                  delay={(idx % 2) + 1}
                  className="h-full"
                >
                  <article className="h-full border-r border-b border-white/[0.1] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 bg-[#000000] hover:bg-[#064BFF]/[0.06] tf-card-interactive">
                    <div className="flex flex-col gap-5">
                      {/* Visual Plate */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/[0.1] bg-[#000000]">
                        <Link
                          href={`/work/${project.slug}`}
                          className="block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
                          aria-label={`View case study: ${project.clientName}`}
                        >
                          <ProjectVisual
                            project={project}
                            index={absoluteIdx}
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </Link>
                      </div>

                      {/* Metadata Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono text-xs font-bold text-[#a1a1aa]">
                            {String(absoluteIdx + 1).padStart(2, "0")}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-[#142B59]" />
                          <span className="text-xs font-bold uppercase tracking-wider text-[#00B7FF]">
                            {project.serviceCategory || project.industry}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-[#a1a1aa] truncate">
                          {project.businessType}
                        </span>
                      </div>

                      {/* Client + Headline */}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a1a1aa] mb-1.5">
                          {project.clientName}
                        </p>
                        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                          <Link
                            href={`/work/${project.slug}`}
                            className="hover:text-[#00B7FF] transition-colors"
                          >
                            {project.title}
                          </Link>
                        </h3>
                      </div>

                      {/* Concise Client Intro */}
                      <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                        {project.summary}
                      </p>

                      {/* Key Deliverables Snapshot */}
                      {project.deliverables && project.deliverables.length > 0 && (
                        <div className="pt-4 border-t border-white/[0.08]">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#a1a1aa] block mb-2.5">
                            Documented Scope Highlights
                          </span>
                          <ul className="space-y-1.5">
                            {project.deliverables.slice(0, 2).map((item, dIdx) => (
                              <li
                                key={dIdx}
                                className="flex items-start gap-2 text-xs sm:text-sm font-medium text-[#D4D4D8] leading-snug"
                              >
                                <Check
                                  className="w-3.5 h-3.5 text-[#1677FF] mt-0.5 shrink-0 stroke-[2.5]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Client Testimonial (Inside Its Respective Project Card) */}
                      {linkedQuote && (() => {
                        const isExpanded = expandedQuoteId === linkedQuote.id;
                        return (
                          <div className="pt-4 border-t border-[#142B59]/70 flex flex-col gap-2">
                            <div className="flex items-start gap-2.5">
                              <Quote
                                className="w-3.5 h-3.5 text-[#1677FF] shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <div className="min-w-0 flex-1">
                                <blockquote
                                  className={cn(
                                    "text-[13px] sm:text-sm text-[#D4D4D8] leading-relaxed",
                                    !isExpanded && "line-clamp-2"
                                  )}
                                >
                                  &ldquo;{linkedQuote.quote}&rdquo;
                                </blockquote>
                                <div className="mt-2 flex items-center justify-between gap-2">
                                  <cite className="not-italic text-xs font-semibold text-white truncate">
                                    — {linkedQuote.clientName}
                                  </cite>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setExpandedQuoteId(isExpanded ? null : linkedQuote.id)
                                    }
                                    aria-expanded={isExpanded}
                                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#00B7FF] hover:text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:underline"
                                  >
                                    <span>{isExpanded ? "Show less" : "Read more"}</span>
                                    <ChevronDown
                                      className={cn(
                                        "w-3 h-3 transition-transform duration-200",
                                        isExpanded && "rotate-180"
                                      )}
                                      aria-hidden="true"
                                    />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                    {/* Action Footer */}
                    <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
                      <ButtonLink href={`/work/${project.slug}`} variant="primary" size="md">
                        View Case Study <ArrowRight className="w-4 h-4 ml-1.5" />
                      </ButtonLink>
                      {project.instagramHandle && (
                        <span className="text-xs font-mono text-[#a1a1aa] truncate">
                          {project.instagramHandle}
                        </span>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. FINAL CTA */}
      <section className="relative py-24 md:py-36 bg-[#000000] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[300px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.14)_0%,transparent_72%)] blur-3xl z-0"
        />
        <Container size="narrow" className="relative z-10 text-center flex flex-col items-center">
          <Reveal variant="fadeUp" className="flex flex-col items-center text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#00B7FF] mb-3">
              Start A Conversation
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] max-w-2xl mb-6">
              Have a similar challenge? Let&apos;s talk.
            </h2>
            <p className="text-base sm:text-lg text-[#D4D4D8] leading-relaxed max-w-xl font-normal mb-10">
              Tell us about your business, what you want to improve, and what you&apos;re planning. We will help you explore the right next steps.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <ButtonLink href="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
                Let&apos;s Talk About Your Project
              </ButtonLink>
              <ButtonLink href="/solutions" variant="outline" size="lg" className="w-full sm:w-auto">
                Explore Services
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </GlobalLayout>
  );
}
