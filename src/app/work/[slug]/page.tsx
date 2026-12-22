/**
 * FILE: src/app/work/[slug]/page.tsx
 *
 * Case Study Detail Page following the PDF content sequence:
 * Hero title -> Client introduction & verified public context ->
 * The challenge -> Our approach -> What we delivered & Outcome ->
 * Visual proof / verified brand assets -> Client testimonial (omitted when
 * unapproved) -> Sequential case study navigation & enquiry CTA.
 * Styled in Triads Future's Black + White + Electric Blue system.
 */

import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ImageOff, Info, Quote } from "lucide-react";
import { GlobalLayout } from "../../../components/global-layout";
import { Container } from "../../../components/container";
import { ButtonLink } from "../../../components/button-link";
import { ImageWrapper } from "../../../components/image-wrapper";
import { WordReveal } from "../../../components/word-reveal";
import { Reveal } from "../../../components/reveal";
import { getProjects, getProjectBySlug } from "@/actions/projects";
import { getTestimonialForProject } from "@/actions/testimonials";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const project = await getProjectBySlug(resolvedParams.slug);
  if (!project) {
    return {
      title: "Project Not Found — Triads Future",
    };
  }
  return {
    title: `${project.clientName} — ${project.serviceCategory || project.industry} | Triads Future`,
    description: project.summary,
  };
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const resolvedParams = await params;
  const allProjects = await getProjects();
  const project = await getProjectBySlug(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? allProjects[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < allProjects.length - 1
      ? allProjects[currentIdx + 1]
      : null;

  const testimonial = await getTestimonialForProject(project.slug);
  const serviceLabel = project.serviceCategory || project.industry;

  return (
    <GlobalLayout>
      {/* 1. OVERVIEW HERO */}
      <section className="pt-10 sm:pt-12 md:pt-14 pb-14 sm:pb-16 md:pb-20 bg-[#000000] text-white border-b border-white/[0.08] relative overflow-hidden">
        <div
          className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] md:w-[820px] h-[500px] sm:h-[700px] md:h-[820px] bg-[radial-gradient(circle,rgba(6,75,255,0.16)_0%,rgba(0,183,255,0.05)_45%,transparent_72%)] rounded-full blur-[90px] z-0 pointer-events-none"
          aria-hidden="true"
        />

        <Container size="default" className="relative z-10 px-4 sm:px-6 md:px-8">
          <div className="mb-8 flex items-center justify-between gap-4 flex-wrap">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4D4D8] hover:text-[#00B7FF] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Case Studies</span>
            </Link>
            <span className="font-mono text-xs uppercase tracking-wider text-[#a1a1aa]">
              Case {String(currentIdx + 1).padStart(2, "0")} / {String(allProjects.length).padStart(2, "0")}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-xs font-bold uppercase tracking-wider text-[#00B7FF]">
                  {serviceLabel}
                </span>
                <span className="w-1 h-1 rounded-full bg-[#142B59]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-white">
                  {project.clientName}
                </span>
                <span className="w-1 h-1 rounded-full bg-[#142B59]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#a1a1aa]">
                  {project.industry}
                </span>
              </div>

              <WordReveal
                text={project.title}
                as="h1"
                className="tf-hero-heading-font text-[2.25rem] min-[380px]:text-[2.75rem] min-[440px]:text-[3.25rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[5rem] font-bold tracking-tighter text-white leading-[1.02]"
              />

              <p className="text-base sm:text-lg md:text-xl text-[#D4D4D8] leading-relaxed max-w-2xl font-normal">
                {project.summary}
              </p>
            </div>

            {/* Right Metadata Panel */}
            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/[0.1] pt-8 lg:pt-0 lg:pl-10 flex flex-col gap-6">
              {project.brandLogo && (
                <div className="px-5 py-3.5 bg-white/[0.96] border border-[#142B59]/50 rounded-xl inline-flex items-center justify-center w-fit shadow-[0_6px_22px_-6px_rgba(6,75,255,0.28)]">
                  <Image
                    src={project.brandLogo}
                    alt={`${project.clientName} logo`}
                    width={180}
                    height={72}
                    unoptimized
                    className="max-h-12 w-auto object-contain"
                  />
                </div>
              )}

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#a1a1aa] block mb-1">
                  Industry Context
                </span>
                <p className="text-sm font-semibold text-white">{project.businessType}</p>
                {project.location && (
                  <p className="text-xs text-[#a1a1aa] mt-0.5">{project.location}</p>
                )}
              </div>

              {project.instagramUrl && project.instagramHandle && (
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#a1a1aa] block mb-1">
                    Public Instagram Profile
                  </span>
                  <a
                    href={project.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#00B7FF] transition-colors"
                  >
                    <span>{project.instagramHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#a1a1aa] block mb-3">
                  Focus Areas
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-full bg-[#000000] border border-[#142B59]/75 text-xs font-medium text-[#D4D4D8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. CLIENT INTRODUCTION & EVIDENCE-SEPARATED BUSINESS CONTEXT */}
      <section className="py-16 md:py-20 bg-[#000000] text-white border-b border-white/[0.08]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal variant="slideLeft" className="lg:col-span-6 flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00B7FF]">
                01 / Documented Client Overview
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                About {project.clientName}
              </h2>
              <p className="text-base text-[#D4D4D8] leading-relaxed">{project.overview}</p>
            </Reveal>

            <Reveal
              variant="slideRight"
              delay={1}
              className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-white/[0.1] pt-8 lg:pt-0 lg:pl-12 flex flex-col gap-3"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#a1a1aa]">
                Public Business Observations
              </span>
              <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                {project.publicObservation}
              </p>
              {project.entityNote && (
                <div className="mt-2 p-3.5 bg-[#000000] border border-[#142B59]/70 shadow-[0_6px_20px_-8px_rgba(6,75,255,0.22)] flex items-start gap-2.5 text-xs text-[#D4D4D8] leading-relaxed">
                  <Info className="w-4 h-4 text-[#00B7FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{project.entityNote}</span>
                </div>
              )}
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3. THE CHALLENGE & OUR APPROACH */}
      <section className="relative py-20 md:py-28 bg-[#000000] text-white border-b border-white/[0.08] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[280px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.08)_0%,transparent_72%)] blur-3xl z-0"
        />
        <Container size="default" className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* The Challenge */}
            <Reveal variant="slideLeft" className="lg:col-span-6 flex flex-col gap-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00B7FF]">
                02 / The Challenge
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                What stood in the way
              </h2>
              <ul className="space-y-4 pt-2 border-t border-white/[0.08]">
                {project.challenges.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-base text-[#D4D4D8] leading-relaxed pt-2"
                  >
                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#1677FF] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Our Approach */}
            <Reveal
              variant="slideRight"
              delay={1}
              className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-white/[0.1] pt-10 lg:pt-0 lg:pl-14 flex flex-col gap-5"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#00B7FF]">
                03 / Our Approach
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                How Triads Future framed the solution
              </h2>
              <p className="text-base md:text-lg text-[#D4D4D8] leading-relaxed pt-2 border-t border-white/[0.08]">
                {project.strategy}
              </p>

              {project.relatedSolutionId && (
                <div className="pt-4">
                  <Link
                    href={`/solutions#${project.relatedSolutionId}`}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-[#00B7FF] transition-colors fz-link-underline"
                  >
                    <span>Explore {serviceLabel} Service</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 4. WHAT WE DELIVERED & PRACTICAL OUTCOME */}
      <section className="py-20 md:py-28 bg-[#000000] text-white border-b border-white/[0.08]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal variant="slideLeft" className="lg:col-span-7 flex flex-col gap-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00B7FF]">
                04 / Execution &amp; Deliverables
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                What Triads Future delivered
              </h2>
              <ul className="divide-y divide-white/[0.08] border-t border-b border-white/[0.1] bg-[#000000]">
                {project.deliverables.map((item, idx) => (
                  <li
                    key={idx}
                    className="px-5 py-4 flex items-start gap-3 text-sm sm:text-base font-medium text-white"
                  >
                    <Check
                      className="w-4 h-4 text-[#1677FF] mt-1 shrink-0 stroke-[2.5]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="slideRight" delay={1} className="lg:col-span-5 flex flex-col gap-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00B7FF]">
                05 / Outcome
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Intended business impact
              </h2>
              <div className="p-6 sm:p-8 bg-[#000000] border border-[#142B59]/70 shadow-[0_8px_28px_-10px_rgba(6,75,255,0.2)] flex flex-col gap-4">
                <p className="text-base text-[#D4D4D8] leading-relaxed">{project.outcome}</p>
                {Array.isArray(project.results) && project.results.length > 0 && (
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/[0.08]">
                    {project.results.map((result, idx) => (
                      <div key={idx} className="border-l-2 border-[#1677FF] pl-3">
                        <span className="block text-xl font-bold text-white">
                          {result.value}
                        </span>
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#a1a1aa]">
                          {result.metric}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 5. VISUAL PROOF & BRAND ASSETS */}
      <section className="py-20 md:py-28 bg-[#000000] text-white border-b border-white/[0.08]">
        <Container size="default">
          <Reveal variant="fadeUp" className="max-w-2xl mb-10">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#00B7FF] mb-2">
              06 / Visual Proof &amp; Assets
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Verified client assets &amp; media status
            </h2>
          </Reveal>

          {project.galleryImages && project.galleryImages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.galleryImages.map((img, idx) => (
                <Reveal key={idx} variant="fadeUp" delay={idx + 1}>
                  <div className="aspect-[16/10] relative overflow-hidden border border-white/[0.1] bg-[#000000]">
                    <ImageWrapper
                      src={img.url}
                      alt={img.alt || `${project.clientName} project asset ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      containerClassName="w-full h-full border-none rounded-none"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border border-[#142B59]/65 bg-[#000000] p-6 sm:p-8 items-center">
              {project.brandLogo && (
                <div className="md:col-span-4 h-36 bg-white/[0.96] border border-[#142B59]/50 rounded-xl flex items-center justify-center p-6 shadow-[0_6px_22px_-6px_rgba(6,75,255,0.25)]">
                  <Image
                    src={project.brandLogo}
                    alt={`${project.clientName} official logo`}
                    width={220}
                    height={100}
                    unoptimized
                    className="max-h-20 w-auto object-contain"
                  />
                </div>
              )}
              <div className={project.brandLogo ? "md:col-span-8" : "md:col-span-12"}>
                <div className="flex items-start gap-3">
                  <ImageOff
                    className="w-5 h-5 text-[#1677FF] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-white">
                      Project Photography &amp; Deliverables Placeholder
                    </span>
                    <p className="text-sm text-[#D4D4D8] leading-relaxed">
                      {project.visualProofPlaceholder}
                    </p>
                    {project.instagramUrl && project.instagramHandle && (
                      <a
                        href={project.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00B7FF] hover:underline mt-1 w-fit"
                      >
                        <span>View {project.instagramHandle} on Instagram</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* 6. CLIENT TESTIMONIAL */}
      {testimonial && (
        <section className="py-16 sm:py-20 bg-[#000000] text-white border-b border-white/[0.08] relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[220px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.1)_0%,transparent_72%)] blur-3xl z-0"
          />
          <Container size="default" className="relative z-10">
            <Reveal variant="fadeUp">
              <div className="max-w-3xl mx-auto p-7 sm:p-10 border border-[#142B59]/75 bg-[#000000] shadow-[0_14px_40px_-22px_rgba(6,75,255,0.4)] relative flex flex-col gap-6">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#064BFF] via-[#1677FF] to-[#00B7FF]"
                />
                <div className="flex items-center justify-between gap-4">
                  <Quote className="w-5 h-5 text-[#1677FF]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#00B7FF]">
                    Client Feedback
                  </span>
                </div>
                <blockquote className="text-base sm:text-lg md:text-[1.2rem] font-normal leading-[1.68] text-[#F4F4F5]">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="border-t border-white/[0.08] pt-5 flex items-center gap-3.5">
                  {testimonial.logoSrc && (
                    <div className="h-10 px-3 py-1.5 bg-white/[0.97] border border-[#142B59]/45 flex items-center justify-center shrink-0">
                      <Image
                        src={testimonial.logoSrc}
                        alt={testimonial.logoAlt || `${testimonial.clientName} logo`}
                        width={120}
                        height={44}
                        unoptimized
                        className="max-h-7 w-auto object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <cite className="text-sm sm:text-base font-semibold text-white not-italic block tracking-tight">
                      {testimonial.clientName}
                    </cite>
                    {(testimonial.attributionName || testimonial.attributionRole) && (
                      <span className="text-xs text-[#a1a1aa] block mt-0.5">
                        {[testimonial.attributionName, testimonial.attributionRole]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* 7. CASE STUDY NAVIGATION & FINAL CTA */}
      {(prevProject || nextProject) && (
        <section className="border-b border-white/[0.08] bg-[#000000] text-white">
          <Container size="default">
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
              <div className="py-8 sm:pr-8">
                {prevProject ? (
                  <Link
                    href={`/work/${prevProject.slug}`}
                    className="group flex flex-col gap-1.5 text-left"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#a1a1aa] group-hover:text-[#00B7FF] transition-colors">
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Previous Case Study
                    </span>
                    <span className="text-base sm:text-lg font-bold text-white group-hover:text-[#00B7FF] transition-colors">
                      {prevProject.clientName} — {prevProject.serviceCategory}
                    </span>
                  </Link>
                ) : (
                  <Link
                    href="/work"
                    className="group flex flex-col gap-1.5 text-left"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#a1a1aa] group-hover:text-[#00B7FF] transition-colors">
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Portfolio Index
                    </span>
                    <span className="text-base sm:text-lg font-bold text-white">
                      Back to All Case Studies
                    </span>
                  </Link>
                )}
              </div>

              <div className="py-8 sm:pl-8 sm:text-right">
                {nextProject && (
                  <Link
                    href={`/work/${nextProject.slug}`}
                    className="group flex flex-col gap-1.5 sm:items-end"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#a1a1aa] group-hover:text-[#00B7FF] transition-colors">
                      Next Case Study <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-base sm:text-lg font-bold text-white group-hover:text-[#00B7FF] transition-colors">
                      {nextProject.clientName} — {nextProject.serviceCategory}
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </Container>
        </section>
      )}

      <section className="relative py-24 md:py-36 bg-[#000000] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[300px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.14)_0%,transparent_72%)] blur-3xl z-0"
        />
        <Container size="narrow" className="relative z-10 text-center flex flex-col items-center">
          <Reveal variant="fadeUp" className="flex flex-col items-center text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#00B7FF] mb-3">
              Related Service: {serviceLabel}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] max-w-2xl mb-6">
              Have a similar challenge? Let&apos;s talk.
            </h2>
            <p className="text-base sm:text-lg text-[#D4D4D8] leading-relaxed max-w-xl font-normal mb-10">
              Tell us about your business, what you want to improve, and what you&apos;re planning. We will help you explore the right next steps.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <ButtonLink
                href={`/contact?interest=${encodeURIComponent(serviceLabel)}`}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Let&apos;s Talk About Your Project
              </ButtonLink>
              <ButtonLink href="/work" variant="outline" size="lg" className="w-full sm:w-auto">
                View All Case Studies
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </GlobalLayout>
  );
}
