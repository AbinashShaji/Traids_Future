/**
 * FILE: src/app/insights/[slug]/page.tsx
 *
 * Swiss-gallery editorial reading view aligned with Triads Future's case study
 * architecture (/work/[slug]): crisp white paper canvas, subtle ambient radial glow,
 * framed 16:9 lead photograph, sticky 12-column reading sidebar on desktop, sticky
 * compact outline bar on mobile, and clean Prev/Next + Continue Reading navigation.
 */

import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { GlobalLayout } from "../../../components/global-layout";
import { Container } from "../../../components/container";
import { ButtonLink } from "../../../components/button-link";
import { ImageWrapper } from "../../../components/image-wrapper";
import { ReadingProgressBar } from "../../../components/reading-progress-bar";
import {
  PerspectiveMobileReadingBar,
  PerspectiveDesktopOutline,
} from "../../../components/perspective-reading-rail";
import { ArticleReadingShell } from "./article-reading-shell";
import {
  getInsights,
  getInsightBySlug,
  getRelatedInsights,
  getAdjacentInsights,
} from "@/actions/insights";
import { settings } from "@/mock/settings";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://triadsfuture.com").replace(/\/$/, "");

export async function generateMetadata({
  params,
}: ArticleDetailPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const article = await getInsightBySlug(resolvedParams.slug);
  if (!article) {
    return {
      title: "Perspective Not Found",
    };
  }

  const canonicalUrl = `${siteUrl}/insights/${article.slug}`;
  const ogImageUrl = article.featuredImage.startsWith("http")
    ? article.featuredImage
    : `${siteUrl}${article.featuredImage}`;

  return {
    title: article.seoTitle,
    description: article.seoDescription,
    keywords: article.tags,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: article.seoTitle,
      description: article.seoDescription,
      siteName: settings.siteName,
      section: article.category,
      tags: article.tags,
      images: [
        {
          url: ogImageUrl,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.seoDescription,
      images: [ogImageUrl],
    },
  };
}

export async function generateStaticParams() {
  const articles = await getInsights();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const resolvedParams = await params;
  const article = await getInsightBySlug(resolvedParams.slug);

  if (!article) {
    notFound();
  }

  const [relatedArticles, adjacent] = await Promise.all([
    getRelatedInsights(article.category, article.slug, 2),
    getAdjacentInsights(article.slug),
  ]);

  const ogImageUrl = article.featuredImage.startsWith("http")
    ? article.featuredImage
    : `${siteUrl}${article.featuredImage}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.seoDescription,
    image: ogImageUrl,
    articleSection: article.category,
    keywords: article.tags.join(", "),
    url: `${siteUrl}/insights/${article.slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/insights/${article.slug}`,
    },
    publisher: {
      "@type": "Organization",
      name: settings.siteName,
      url: siteUrl,
    },
  };

  return (
    <GlobalLayout>
      <ReadingProgressBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ArticleReadingShell>
        {/* 1. WHITE-GALLERY EDITORIAL HERO (COHESIVE WITH /work/[slug]) */}
        <header className="relative bg-white border-b border-[#e4e4e7] pt-6 sm:pt-10 md:pt-12 pb-8 sm:pb-12 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[480px] sm:w-[760px] h-[480px] sm:h-[760px] bg-gradient-to-tr from-[#f4f4f5] to-white rounded-full blur-[100px] opacity-70"
          />

          <Container size="default" className="relative z-10">
            <div
              data-tf-art-meta="true"
              className="flex flex-wrap items-center justify-between gap-2.5 pb-4 mb-5 sm:mb-7 border-b border-[#e4e4e7] text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] text-[#71717a]"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-1.5 text-[#0a0a0a] font-semibold hover:text-[#e11d48] transition-colors py-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Insights
                </Link>
                <span className="text-[#d4d4d8]" aria-hidden="true">
                  /
                </span>
                <Link
                  href={`/insights?category=${encodeURIComponent(article.category)}`}
                  className="text-[#e11d48] font-bold hover:underline py-1"
                >
                  {article.category}
                </Link>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="text-[#0a0a0a] font-bold">Perspective {article.number}</span>
                <span className="text-[#d4d4d8]" aria-hidden="true">
                  &middot;
                </span>
                <span className="inline-flex items-center gap-1 text-[#52525b]">
                  <Clock className="w-3 h-3 text-[#e11d48]" aria-hidden="true" />
                  {article.readingTime} min read
                </span>
              </div>
            </div>

            <div className="max-w-4xl flex flex-col gap-4 sm:gap-5 mb-7 sm:mb-10">
              <h1
                data-tf-art-title="true"
                className="text-[2rem] min-[380px]:text-[2.25rem] sm:text-5xl lg:text-[3.65rem] font-bold tracking-tighter text-[#0a0a0a] leading-[1.06]"
              >
                {article.title}
              </h1>

              <p
                data-tf-art-deck="true"
                className="text-[15.5px] sm:text-lg lg:text-xl text-[#52525b] leading-relaxed border-l-2 border-[#e11d48] pl-4 sm:pl-5 max-w-3xl font-normal"
              >
                {article.excerpt}
              </p>
            </div>

            <figure className="w-full">
              <div
                data-tf-art-hero-media="true"
                className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[540px] overflow-hidden border border-[#e4e4e7] bg-[#fafafa]"
              >
                <div className="absolute inset-0">
                  <ImageWrapper
                    src={article.featuredImage}
                    alt={article.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 1200px"
                    containerClassName="w-full h-full border-none rounded-none"
                    className="object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-2.5 sm:mt-3 text-xs text-[#71717a] max-w-2xl leading-relaxed">
                {article.imageCaption}
              </figcaption>
            </figure>
          </Container>
        </header>

        {/* 2. MOBILE & TABLET STICKY UTILITY BAR */}
        <PerspectiveMobileReadingBar
          articleNumber={article.number}
          sections={article.sections.map((s) => ({ id: s.id, heading: s.heading }))}
        />

        {/* 3. 12-COLUMN EDITORIAL SPLIT (STICKY OUTLINE RAIL + SERENE 65CH PROSE) */}
        <article className="py-8 sm:py-16 md:py-20 bg-white border-b border-[#e4e4e7]">
          <Container size="default">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
              {/* Left 4 Columns: Quick Summary + Sticky Desktop Chapter Outline + Capability */}
              <aside className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28">
                <div
                  id="quick-summary"
                  className="scroll-mt-32 border-l-2 border-[#e11d48] bg-[#fafafa] px-4 py-3.5"
                >
                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-[0.16em] text-[#e11d48] block mb-1.5">
                    The Short Version
                  </span>
                  <p className="text-sm sm:text-[15px] font-medium text-[#0a0a0a] leading-relaxed">
                    {article.quickSummary}
                  </p>
                </div>

                <PerspectiveDesktopOutline
                  sections={article.sections.map((s) => ({ id: s.id, heading: s.heading }))}
                />

                <div className="hidden lg:flex flex-col gap-2 border-t border-[#e4e4e7] pt-6">
                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-[0.16em] text-[#71717a]">
                    Related Capability
                  </span>
                  <p className="text-sm font-bold text-[#0a0a0a]">{article.relatedService.label}</p>
                  <p className="text-xs text-[#52525b] leading-relaxed">
                    {article.relatedService.description}
                  </p>
                  <Link
                    href={article.relatedService.href}
                    className="mt-1 inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#e11d48] hover:underline"
                  >
                    Explore Solution <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </aside>

              {/* Right 8 Columns: Long-Form Reading Measure (~65ch) */}
              <div className="lg:col-span-8 lg:border-l lg:border-[#e4e4e7] lg:pl-12 xl:pl-16">
                <div className="max-w-[65ch]">
                  <div className="space-y-4 sm:space-y-5">
                    {article.intro.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className={
                          idx === 0
                            ? "text-[17.5px] sm:text-[19.5px] text-[#0a0a0a] leading-[1.7] font-medium"
                            : "text-[16px] sm:text-[18px] text-[#27272a] leading-[1.78] font-normal"
                        }
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {article.sections.map((section, secIdx) => (
                    <section
                      key={section.id}
                      id={section.id}
                      className="scroll-mt-32 mt-9 sm:mt-11 pt-7 sm:pt-8 border-t border-[#e4e4e7]"
                    >
                      <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#e11d48] block mb-1.5">
                        {String(secIdx + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-[1.35rem] sm:text-[1.75rem] font-bold tracking-tight text-[#0a0a0a] leading-[1.22] mb-3.5 sm:mb-4">
                        {section.heading}
                      </h2>

                      <div className="space-y-4">
                        {section.paragraphs.map((paragraph, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-[16px] sm:text-[17.5px] text-[#27272a] leading-[1.76] sm:leading-[1.82] font-normal"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>

                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="my-5 sm:my-6 space-y-2.5 sm:space-y-3 border-l border-[#e4e4e7] pl-4 sm:pl-5">
                          {section.bullets.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="relative pl-4 text-[15.5px] sm:text-[17px] text-[#27272a] leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:w-1.5 before:h-1.5 before:bg-[#e11d48]"
                            >
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.callout && (
                        <blockquote className="my-7 sm:my-8 border-l-2 border-[#e11d48] bg-[#fafafa] px-4 sm:px-5 py-4 text-[15.5px] sm:text-lg text-[#0a0a0a] font-medium leading-relaxed">
                          <span
                            className="block text-xl leading-none font-serif text-[#e11d48] mb-1"
                            aria-hidden="true"
                          >
                            &ldquo;
                          </span>
                          {section.callout}
                        </blockquote>
                      )}
                    </section>
                  ))}

                  <div
                    id="conclusion"
                    className="scroll-mt-32 mt-9 sm:mt-11 pt-7 sm:pt-8 border-t border-[#e4e4e7]"
                  >
                    <span className="text-[10.5px] font-mono font-bold uppercase tracking-[0.16em] text-[#71717a] block mb-2">
                      Closing Takeaway
                    </span>
                    <p className="text-[16.5px] sm:text-[18.5px] text-[#0a0a0a] leading-[1.76] font-normal">
                      {article.conclusion}
                    </p>
                  </div>

                  {article.tags && article.tags.length > 0 && (
                    <div className="mt-7 flex flex-wrap items-center gap-2">
                      {article.tags.map((tag) => (
                        <Link
                          key={tag}
                          href={`/insights?category=${encodeURIComponent(article.category)}`}
                          className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-[0.12em] bg-[#fafafa] border border-[#e4e4e7] text-[#52525b] hover:border-[#0a0a0a] hover:text-[#0a0a0a] transition-colors"
                        >
                          {tag}
                        </Link>
                      ))}
                    </div>
                  )}

                  {/* Mobile Related Capability Card */}
                  <div className="lg:hidden mt-8 border border-[#e4e4e7] bg-[#fafafa] p-5 flex flex-col gap-3">
                    <div>
                      <span className="text-[10.5px] font-mono font-bold uppercase tracking-[0.16em] text-[#e11d48] block mb-1">
                        Related Capability
                      </span>
                      <p className="text-base font-bold text-[#0a0a0a]">
                        {article.relatedService.label}
                      </p>
                      <p className="text-xs text-[#52525b] mt-0.5 leading-relaxed">
                        {article.relatedService.description}
                      </p>
                    </div>
                    <ButtonLink
                      href={article.relatedService.href}
                      variant="outline"
                      size="sm"
                      className="w-full justify-center min-h-[44px]"
                    >
                      Explore Solution <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </article>

        {/* 4. SEQUENTIAL PREVIOUS / NEXT PERSPECTIVE NAVIGATION */}
        <section className="bg-white border-b border-[#e4e4e7]">
          <Container size="default">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#e4e4e7]">
              <div className="py-5 sm:py-8 md:pr-8">
                {adjacent.prev ? (
                  <Link href={`/insights/${adjacent.prev.slug}`} className="group block py-1">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#71717a] inline-flex items-center gap-1.5 mb-1.5">
                      <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                      Previous Perspective ({adjacent.prev.number})
                    </span>
                    <p className="text-base sm:text-lg font-bold text-[#0a0a0a] group-hover:text-[#e11d48] transition-colors">
                      {adjacent.prev.title}
                    </p>
                  </Link>
                ) : (
                  <Link href="/insights" className="group block py-1">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#71717a] inline-flex items-center gap-1.5 mb-1.5">
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Directory
                    </span>
                    <p className="text-base sm:text-lg font-bold text-[#0a0a0a] group-hover:text-[#e11d48] transition-colors">
                      Explore All Insights
                    </p>
                  </Link>
                )}
              </div>

              <div className="py-5 sm:py-8 md:pl-8 md:text-right">
                {adjacent.next ? (
                  <Link href={`/insights/${adjacent.next.slug}`} className="group block py-1">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#71717a] inline-flex items-center gap-1.5 md:justify-end mb-1.5">
                      Next Perspective ({adjacent.next.number})
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <p className="text-base sm:text-lg font-bold text-[#0a0a0a] group-hover:text-[#e11d48] transition-colors">
                      {adjacent.next.title}
                    </p>
                  </Link>
                ) : (
                  <Link href="/insights" className="group block py-1">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#71717a] inline-flex items-center gap-1.5 md:justify-end mb-1.5">
                      End of Series
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <p className="text-base sm:text-lg font-bold text-[#0a0a0a] group-hover:text-[#e11d48] transition-colors">
                      Browse All 15 Perspectives
                    </p>
                  </Link>
                )}
              </div>
            </div>
          </Container>
        </section>

        {/* 5. CONTINUE READING (2 CURATED PERSPECTIVES) */}
        {relatedArticles.length > 0 && (
          <section className="py-12 sm:py-20 bg-[#fafafa] border-b border-[#e4e4e7]">
            <Container size="default">
              <div className="flex items-baseline justify-between gap-4 pb-4 mb-8 border-b border-[#e4e4e7]">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a0a0a]">
                  Continue Reading
                </h2>
                <Link
                  href="/insights"
                  className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#0a0a0a] hover:text-[#e11d48] transition-colors inline-flex items-center gap-1"
                >
                  All Perspectives <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#e4e4e7]">
                {relatedArticles.map((rel, idx) => (
                  <article
                    key={rel.id}
                    className={
                      idx === 0
                        ? "group py-6 md:py-2 md:pr-8 lg:pr-10 flex flex-col justify-between gap-4"
                        : "group py-6 md:py-2 md:pl-8 lg:pl-10 flex flex-col justify-between gap-4"
                    }
                  >
                    <div className="flex flex-col gap-3.5">
                      <Link
                        href={`/insights/${rel.slug}`}
                        className="relative aspect-[16/10] w-full overflow-hidden border border-[#e4e4e7] bg-white block"
                      >
                        <div className="absolute inset-0">
                          <ImageWrapper
                            src={rel.coverImage}
                            alt={rel.imageAlt}
                            fill
                            sizes="(max-width: 768px) 100vw, 48vw"
                            containerClassName="w-full h-full border-none rounded-none"
                            className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                      </Link>

                      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em]">
                        <span className="font-bold text-[#e11d48]">{rel.category}</span>
                        <span className="text-[#71717a]">{rel.readingTime} min read</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-[#0a0a0a] tracking-tight leading-snug">
                        <Link
                          href={`/insights/${rel.slug}`}
                          className="hover:text-[#e11d48] transition-colors"
                        >
                          {rel.title}
                        </Link>
                      </h3>

                      <p className="text-xs sm:text-sm text-[#52525b] leading-relaxed line-clamp-2">
                        {rel.excerpt}
                      </p>
                    </div>

                    <Link
                      href={`/insights/${rel.slug}`}
                      className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#0a0a0a] group-hover:text-[#e11d48] transition-colors inline-flex items-center gap-1.5 pt-2"
                    >
                      <span>Read Perspective</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </Link>
                  </article>
                ))}
              </div>
            </Container>
          </section>
        )}

        {/* 6. FOOTER CONVERSATION CALL */}
        <section className="py-12 sm:py-20 bg-white">
          <Container size="narrow" className="text-center flex flex-col items-center">
            <p className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#e11d48] mb-2">
              Start a Conversation
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0a0a0a] mb-3.5 sm:mb-4">
              Want to apply this to your business?
            </h2>
            <p className="text-sm sm:text-base text-[#52525b] leading-relaxed max-w-lg mb-6 sm:mb-7">
              Tell us where things stand today. We&apos;ll help map practical steps across brand,
              web, campaigns, and automation.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <ButtonLink
                href="/contact"
                variant="primary"
                size="md"
                className="w-full sm:w-auto justify-center min-h-[44px]"
              >
                Start a Conversation
              </ButtonLink>
              <ButtonLink
                href="/insights"
                variant="outline"
                size="md"
                className="w-full sm:w-auto justify-center min-h-[44px]"
              >
                Back to Insights
              </ButtonLink>
            </div>
          </Container>
        </section>
      </ArticleReadingShell>
    </GlobalLayout>
  );
}
