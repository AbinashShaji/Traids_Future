/**
 * FILE: src/app/insights/insights-page-content.tsx
 *
 * Triads Future Insights — Swiss-gallery editorial publication cohesive with
 * the main website's crisp white paper, #fafafa surface shifts, #0a0a0a obsidian
 * showcase index, 1px #e4e4e7 structural hairlines, and three-tone typography.
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { GlobalLayout } from "../../components/global-layout";
import { Container } from "../../components/container";
import { ImageWrapper } from "../../components/image-wrapper";
import { FeaturedPerspectiveStage } from "../../components/featured-perspective-stage";
import { NewsletterSubscribeForm } from "../../components/newsletter-subscribe-form";
import { useInsightsLandingMotion } from "../../hooks/use-insights-motion";
import { INSIGHT_CATEGORIES, type Article as BlogPost } from "@/mock/articles";
import { cn } from "../../utils/cn";

interface InsightsPageContentProps {
  articles: BlogPost[];
}

export default function InsightsPageContent({ articles }: InsightsPageContentProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const pageRef = React.useRef<HTMLDivElement>(null);
  const tablistRef = React.useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = React.useState("");

  const paramCat = searchParams.get("category");
  const selectedCategory =
    paramCat && INSIGHT_CATEGORIES.includes(paramCat as (typeof INSIGHT_CATEGORIES)[number])
      ? paramCat
      : null;

  const handleSelectCategory = (category: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category) {
      params.set("category", category);
    } else {
      params.delete("category");
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  // Smoothly center active topic inside mobile horizontal rail without scrolling viewport vertically
  React.useEffect(() => {
    const rail = tablistRef.current;
    if (!rail || rail.scrollWidth <= rail.clientWidth) return;
    const activeTab = rail.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!activeTab) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetLeft =
      activeTab.offsetLeft - Math.max(0, (rail.clientWidth - activeTab.offsetWidth) / 2);
    rail.scrollTo({ left: Math.max(0, targetLeft), behavior: reduced ? "auto" : "smooth" });
  }, [selectedCategory]);

  const categories = React.useMemo(
    () =>
      INSIGHT_CATEGORIES.filter((cat) =>
        articles.some((article) => article.category === cat)
      ),
    [articles]
  );

  const featuredArticle = React.useMemo(
    () => articles.find((a) => a.featured) || articles[0],
    [articles]
  );

  const isFilteredView = Boolean(selectedCategory || searchQuery.trim());

  const searchMatchedArticles = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return articles;
    return articles.filter(
      (article) =>
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.quickSummary.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.tags.some((t) => t.toLowerCase().includes(query))
    );
  }, [articles, searchQuery]);

  const filteredArticles = React.useMemo(() => {
    if (!selectedCategory) return searchMatchedArticles;
    return searchMatchedArticles.filter((article) => article.category === selectedCategory);
  }, [searchMatchedArticles, selectedCategory]);

  const remaining = React.useMemo(
    () => articles.filter((a) => !featuredArticle || a.id !== featuredArticle.id),
    [articles, featuredArticle]
  );

  const featuredPool = React.useMemo(() => {
    if (isFilteredView) return filteredArticles;
    return featuredArticle ? [featuredArticle, ...remaining] : articles;
  }, [isFilteredView, filteredArticles, featuredArticle, remaining, articles]);

  const duoArticles = remaining.slice(0, 2); // Articles 02-03
  const playbookRows = remaining.slice(2, 8); // Articles 04-09 (Obsidian archive)
  const featurePairArticles = remaining.slice(8, 10); // Articles 10-11
  const archiveLedgerArticles = remaining.slice(10); // Articles 12-15

  const filterKey = `${selectedCategory ?? "all"}:${searchQuery.trim().toLowerCase()}`;
  useInsightsLandingMotion(pageRef, isFilteredView ? "filtered" : "all");

  return (
    <GlobalLayout>
      <div ref={pageRef} className="w-full flex flex-col">
        {/* 1. TRIADS FUTURE WHITE-GALLERY EDITORIAL MASTHEAD */}
        <section className="relative bg-white border-b border-[#e4e4e7] pt-5 pb-6 sm:pt-10 sm:pb-11 lg:pt-12 lg:pb-12 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[480px] sm:w-[760px] h-[480px] sm:h-[760px] bg-gradient-to-tr from-[#f4f4f5] to-white rounded-full blur-[100px] opacity-70"
          />

          <Container size="default" className="relative z-10">
            <div
              data-tf-ins-hero-bar="true"
              className="flex flex-wrap items-center justify-between gap-2 pb-3 sm:pb-4 mb-4 sm:mb-7 border-b border-[#e4e4e7] text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#71717a]"
            >
              <span className="inline-flex items-center gap-2 text-[#0a0a0a] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e11d48]" />
                Triads Future // Journal
              </span>
              <span>
                {articles.length} Articles &middot; {categories.length} Themes
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-7 lg:gap-12 items-end">
              <div className="lg:col-span-8">
                <h1
                  aria-label="Ideas beyond the ordinary."
                  className="text-[2.15rem] min-[380px]:text-[2.45rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tighter text-[#0a0a0a] leading-[0.98]"
                >
                  <span className="block overflow-hidden pb-0.5 sm:pb-1">
                    <span data-tf-ins-hero-line="true" className="block will-change-transform">
                      Ideas <span className="text-[#d4d4d8]">beyond the</span>
                    </span>
                  </span>
                  <span className="block overflow-hidden pb-0.5 sm:pb-1 text-[#e11d48]">
                    <span data-tf-ins-hero-line="true" className="block will-change-transform">
                      ordinary.
                    </span>
                  </span>
                </h1>
              </div>

              <div
                data-tf-ins-hero-deck="true"
                className="lg:col-span-4 lg:border-l border-l-2 lg:border-l border-[#e11d48] lg:border-[#e4e4e7] pl-3.5 sm:pl-5 lg:pl-8"
              >
                <p className="text-[13.5px] sm:text-sm lg:text-base text-[#52525b] leading-snug sm:leading-relaxed font-normal">
                  Clear thinking on business evolution, branding, websites, search visibility, and
                  practical automation—written for owners, not textbooks.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* 2. STICKY BORDERLESS EDITORIAL INDEX BAR (UNDERLINE TABS + INLINE SEARCH) */}
        <section
          id="articles"
          className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-[#e4e4e7]"
        >
          <Container size="default">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 lg:gap-6">
              {/* Mobile/Tablet Search + Filter Count Row OR Desktop Right-Aligned Search */}
              <div className="order-1 lg:order-2 flex items-center justify-between gap-3 pt-2.5 lg:pt-0 lg:w-44 xl:w-52 shrink-0 border-b border-[#e4e4e7] focus-within:border-[#0a0a0a] transition-colors">
                <div className="relative flex-1 flex items-center">
                  <Search
                    className="w-4 h-4 text-[#71717a] absolute left-0 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="insights-search"
                    type="text"
                    aria-label="Search articles"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-9 sm:h-10 pl-6 pr-7 bg-transparent text-xs sm:text-sm text-[#0a0a0a] placeholder:text-[#a1a1aa] outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-0 p-1.5 text-[#71717a] hover:text-[#0a0a0a] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {isFilteredView && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      handleSelectCategory(null);
                    }}
                    className="lg:hidden text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#e11d48] whitespace-nowrap py-1.5 cursor-pointer"
                  >
                    Reset ({filteredArticles.length})
                  </button>
                )}
              </div>

              {/* Borderless Underline Topic Navigation */}
              <div className="order-2 lg:order-1 relative -mx-4 px-4 sm:mx-0 sm:px-0 min-w-0 flex-1">
                <div
                  ref={tablistRef}
                  role="tablist"
                  aria-label="Article categories"
                  className="flex md:flex-wrap items-center gap-5 md:gap-5 lg:gap-4 xl:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pr-6 md:pr-0"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!selectedCategory}
                    onClick={() => handleSelectCategory(null)}
                    className={cn(
                      "relative inline-flex items-baseline gap-1.5 min-h-[44px] py-2.5 text-xs sm:text-[13px] whitespace-nowrap shrink-0 snap-start transition-colors cursor-pointer",
                      !selectedCategory
                        ? "font-bold text-[#0a0a0a] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#e11d48]"
                        : "font-medium text-[#71717a] hover:text-[#0a0a0a]"
                    )}
                  >
                    <span>All</span>
                    <span
                      className={cn(
                        "font-mono text-[10.5px] tabular-nums",
                        !selectedCategory ? "text-[#e11d48]" : "text-[#a1a1aa]"
                      )}
                    >
                      {searchMatchedArticles.length}
                    </span>
                  </button>

                  {categories.map((cat) => {
                    const isActive = selectedCategory === cat;
                    const catCount = searchMatchedArticles.filter(
                      (article) => article.category === cat
                    ).length;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleSelectCategory(isActive ? null : cat)}
                        className={cn(
                          "relative inline-flex items-baseline gap-1.5 min-h-[44px] py-2.5 text-xs sm:text-[13px] whitespace-nowrap shrink-0 snap-start transition-colors cursor-pointer",
                          isActive
                            ? "font-bold text-[#0a0a0a] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#e11d48]"
                            : "font-medium text-[#71717a] hover:text-[#0a0a0a]"
                        )}
                      >
                        <span>{cat}</span>
                        <span
                          className={cn(
                            "font-mono text-[10.5px] tabular-nums",
                            isActive ? "text-[#e11d48]" : "text-[#a1a1aa]"
                          )}
                        >
                          {catCount}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-white to-transparent md:hidden"
                />
              </div>
            </div>
          </Container>
        </section>

        {/* 3. ASYMMETRIC FEATURE SPREAD (CATEGORY & SEARCH SYNCHRONIZED) */}
        {featuredPool.length > 0 && (
          <section className="bg-white py-6 sm:py-10 lg:py-12 border-b border-[#e4e4e7]">
            <Container size="default">
              <FeaturedPerspectiveStage
                key={filterKey}
                articles={featuredPool}
                activeFilterLabel={selectedCategory}
                rotationMs={5500}
              />
            </Container>
          </section>
        )}

        {/* 4. FILTERED DISCOVERY ARCHIVE OR 3-ACT EDITORIAL PUBLICATION */}
        {isFilteredView ? (
          <section className="py-8 sm:py-14 bg-[#fafafa] border-b border-[#e4e4e7]">
            <Container size="default">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-2 border-b border-[#e4e4e7]">
                <p className="text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#52525b]">
                  Showing {filteredArticles.length}{" "}
                  {filteredArticles.length === 1 ? "article" : "articles"}
                  {selectedCategory ? ` in ${selectedCategory}` : ""}
                  {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ""}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    handleSelectCategory(null);
                  }}
                  className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#e11d48] hover:underline cursor-pointer"
                >
                  View Full Publication
                </button>
              </div>

              {filteredArticles.length === 0 ? (
                <div
                  data-tf-ins-empty="true"
                  className="py-14 sm:py-20 px-5 text-center border-b border-[#e4e4e7] bg-white"
                >
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#e11d48] mb-2">
                    No Results Found
                  </p>
                  <p className="text-sm sm:text-base text-[#52525b] max-w-md mx-auto mb-6">
                    No articles matched your current filter
                    {searchQuery.trim() ? ` for “${searchQuery.trim()}”` : ""}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      handleSelectCategory(null);
                    }}
                    className="px-6 py-3 min-h-[44px] bg-[#0a0a0a] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#e11d48] transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-[#e4e4e7] bg-white border-b border-[#e4e4e7]">
                  {filteredArticles.map((article) => (
                    <article
                      key={article.id}
                      data-tf-ins-card={article.slug}
                      className="group px-4 sm:px-6 py-5 sm:py-7 hover:bg-[#fafafa]/80 transition-colors"
                    >
                      <div className="grid grid-cols-[1fr_88px] md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center">
                        <div className="md:col-span-1 hidden md:block">
                          <span className="text-base font-mono font-bold text-[#a1a1aa] group-hover:text-[#e11d48] transition-colors">
                            {article.number}
                          </span>
                        </div>

                        <div className="col-start-1 row-start-1 md:col-start-2 md:col-span-7 flex flex-col gap-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[10.5px] sm:text-xs font-mono uppercase tracking-[0.14em]">
                            <span className="md:hidden font-bold text-[#a1a1aa]">
                              {article.number}
                            </span>
                            <span className="font-bold text-[#e11d48]">{article.category}</span>
                            <span className="text-[#d4d4d8]">&middot;</span>
                            <span className="text-[#71717a]">{article.readingTime} min read</span>
                          </div>
                          <h3 className="text-base sm:text-xl md:text-2xl font-bold text-[#0a0a0a] tracking-tight leading-snug">
                            <Link
                              href={`/insights/${article.slug}`}
                              className="hover:text-[#e11d48] transition-colors"
                            >
                              {article.title}
                            </Link>
                          </h3>
                          <p className="text-xs sm:text-sm text-[#52525b] leading-relaxed line-clamp-2 max-w-2xl">
                            {article.excerpt}
                          </p>
                          <div className="pt-1">
                            <Link
                              href={`/insights/${article.slug}`}
                              className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#0a0a0a] group-hover:text-[#e11d48] inline-flex items-center gap-1.5 transition-colors"
                            >
                              Read Article <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>

                        <Link
                          href={`/insights/${article.slug}`}
                          aria-label={`Read article: ${article.title}`}
                          className="col-start-2 row-start-1 md:col-start-9 md:col-span-4 relative w-[88px] h-[72px] md:w-full md:h-auto md:aspect-[16/10] overflow-hidden border border-[#e4e4e7] bg-[#fafafa] block shrink-0"
                        >
                          <div className="absolute inset-0">
                            <ImageWrapper
                              src={article.coverImage}
                              alt={article.imageAlt}
                              fill
                              sizes="(max-width: 768px) 120px, 33vw"
                              containerClassName="w-full h-full border-none rounded-none"
                              className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                            />
                          </div>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </Container>
          </section>
        ) : (
          <>
            {/* ACT I — CURATED ARTICLES: CENTERED HAIRLINE SPLIT (Articles 02–03) */}
            <section className="bg-[#fafafa] border-b border-[#e4e4e7]">
              <Container size="default">
                <div className="py-5 sm:py-7 border-b border-[#e4e4e7] flex items-center justify-between gap-4">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#e11d48]">
                    Selected Dispatches
                  </span>
                  <span className="text-[11px] font-mono text-[#71717a]">02 — 03</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#e4e4e7]">
                  {duoArticles.map((article, idx) => (
                    <article
                      key={article.id}
                      data-tf-ins-duo-card="true"
                      data-tf-ins-card={article.slug}
                      className={cn(
                        "group py-8 sm:py-11 flex flex-col justify-between gap-4 sm:gap-5",
                        idx === 0 ? "md:pr-8 lg:pr-12" : "md:pl-8 lg:pl-12"
                      )}
                    >
                      <div className="flex flex-col gap-3.5 sm:gap-4">
                        <Link
                          href={`/insights/${article.slug}`}
                          className="relative aspect-[16/10] w-full overflow-hidden border border-[#e4e4e7] bg-white block"
                        >
                          <div className="absolute inset-0">
                            <ImageWrapper
                              src={article.coverImage}
                              alt={article.imageAlt}
                              fill
                              sizes="(max-width: 768px) 100vw, 48vw"
                              containerClassName="w-full h-full border-none rounded-none"
                              className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                            />
                          </div>
                        </Link>

                        <div className="flex items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.14em] pt-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-[#a1a1aa]">{article.number}</span>
                            <button
                              type="button"
                              onClick={() => handleSelectCategory(article.category)}
                              className="font-bold text-[#e11d48] hover:underline cursor-pointer"
                            >
                              {article.category}
                            </button>
                          </div>
                          <span className="text-[#71717a]">{article.readingTime} min read</span>
                        </div>

                        <h2 className="text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-[#0a0a0a] tracking-tight leading-[1.2]">
                          <Link
                            href={`/insights/${article.slug}`}
                            className="hover:text-[#e11d48] transition-colors"
                          >
                            {article.title}
                          </Link>
                        </h2>

                        <p className="text-sm sm:text-[15px] text-[#52525b] leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="pt-2">
                        <Link
                          href={`/insights/${article.slug}`}
                          className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#0a0a0a] group-hover:text-[#e11d48] transition-colors inline-flex items-center gap-1.5 py-1"
                        >
                          <span>Read Article</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </Container>
            </section>

            {/* ACT II — ESSENTIAL PLAYBOOKS: OBSIDIAN INTERACTIVE EDITORIAL INDEX (Articles 04–09) */}
            <section className="py-12 sm:py-20 bg-[#0a0a0a] text-white">
              <Container size="default">
                <div className="flex flex-wrap items-end justify-between gap-4 pb-5 sm:pb-6 mb-2 border-b border-[#27272a]">
                  <div>
                    <p className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#e11d48] mb-1.5">
                      Essential Playbooks
                    </p>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                      Web, Data, Automation &amp; Growth.
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-[#71717a]">04 — 09</span>
                </div>

                <div className="divide-y divide-[#27272a]">
                  {playbookRows.map((article) => (
                    <article
                      key={article.id}
                      data-tf-ins-row="true"
                      data-tf-ins-card={article.slug}
                      className="group relative pl-3 sm:pl-4 pr-1 py-5 sm:py-8 grid grid-cols-[1fr_84px] md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center border-l-2 border-transparent hover:border-[#e11d48] hover:bg-white/[0.025] transition-colors"
                    >
                      <div className="md:col-span-1 hidden md:block">
                        <span className="text-base font-mono font-bold text-[#71717a] group-hover:text-[#e11d48] transition-colors">
                          {article.number}
                        </span>
                      </div>

                      <div className="md:col-span-7 flex flex-col gap-1.5 sm:gap-2 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[10.5px] sm:text-xs font-mono uppercase tracking-[0.14em]">
                          <span className="md:hidden font-bold text-[#e11d48]">
                            {article.number}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleSelectCategory(article.category)}
                            className="font-bold text-[#ff4d6d] hover:underline text-left cursor-pointer"
                          >
                            {article.category}
                          </button>
                          <span className="text-[#3f3f46]">&middot;</span>
                          <span className="text-[#a1a1aa]">{article.readingTime} min read</span>
                        </div>

                        <h3 className="text-[16px] sm:text-xl md:text-2xl font-bold text-white tracking-tight leading-snug">
                          <Link
                            href={`/insights/${article.slug}`}
                            className="group-hover:text-white/90 hover:text-[#ff4d6d] transition-colors"
                          >
                            {article.title}
                          </Link>
                        </h3>

                        <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed line-clamp-2 max-w-2xl">
                          {article.excerpt}
                        </p>
                      </div>

                      <Link
                        href={`/insights/${article.slug}`}
                        aria-label={`Read article: ${article.title}`}
                        className="md:col-span-4 relative w-[84px] h-[68px] md:w-full md:h-auto md:aspect-[16/9] overflow-hidden border border-[#27272a] bg-[#18181b] block shrink-0"
                      >
                        <div className="absolute inset-0">
                          <ImageWrapper
                            src={article.coverImage}
                            alt={article.imageAlt}
                            fill
                            sizes="(max-width: 768px) 100px, 33vw"
                            containerClassName="w-full h-full border-none rounded-none bg-[#18181b]"
                            className="object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                          />
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              </Container>
            </section>

            {/* ACT III — CUSTOMER VALUE & TOMORROW: FEATURE PAIR + ARCHITECTURAL LEDGER (Articles 10–15) */}
            <section className="py-12 sm:py-20 bg-white border-b border-[#e4e4e7]">
              <Container size="default">
                <div className="flex flex-wrap items-end justify-between gap-4 pb-5 sm:pb-6 mb-8 sm:mb-10 border-b border-[#e4e4e7]">
                  <div>
                    <p className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#e11d48] mb-1.5">
                      Visibility &amp; Customer Value
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a0a0a]">
                      Being Found, Earned Trust &amp; What Comes Next.
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-[#71717a]">10 — 15</span>
                </div>

                {/* Top Editorial Feature Duet (10–11) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 pb-10 sm:pb-12 border-b border-[#e4e4e7]">
                  {featurePairArticles.map((article) => (
                    <article
                      key={article.id}
                      data-tf-ins-duo-card="true"
                      data-tf-ins-card={article.slug}
                      className="group flex flex-col justify-between gap-4"
                    >
                      <div className="flex flex-col gap-3.5">
                        <Link
                          href={`/insights/${article.slug}`}
                          className="relative aspect-[16/10] w-full overflow-hidden border border-[#e4e4e7] bg-[#fafafa] block"
                        >
                          <div className="absolute inset-0">
                            <ImageWrapper
                              src={article.coverImage}
                              alt={article.imageAlt}
                              fill
                              sizes="(max-width: 768px) 100vw, 48vw"
                              containerClassName="w-full h-full border-none rounded-none"
                              className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                            />
                          </div>
                        </Link>

                        <div className="flex items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.14em]">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-[#a1a1aa]">{article.number}</span>
                            <button
                              type="button"
                              onClick={() => handleSelectCategory(article.category)}
                              className="font-bold text-[#e11d48] hover:underline cursor-pointer"
                            >
                              {article.category}
                            </button>
                          </div>
                          <span className="text-[#71717a]">{article.readingTime} min read</span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-[#0a0a0a] tracking-tight leading-snug">
                          <Link
                            href={`/insights/${article.slug}`}
                            className="hover:text-[#e11d48] transition-colors"
                          >
                            {article.title}
                          </Link>
                        </h3>

                        <p className="text-sm text-[#52525b] leading-relaxed line-clamp-2">
                          {article.excerpt}
                        </p>
                      </div>

                      <Link
                        href={`/insights/${article.slug}`}
                        className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#0a0a0a] group-hover:text-[#e11d48] transition-colors inline-flex items-center gap-1.5 pt-1"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </article>
                  ))}
                </div>

                {/* Hairline 2x2 Archive Ledger (12–15) */}
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 border-b border-[#e4e4e7]">
                  {archiveLedgerArticles.map((article, idx) => (
                    <article
                      key={article.id}
                      data-tf-ins-closing-card="true"
                      data-tf-ins-card={article.slug}
                      className={cn(
                        "group py-6 sm:py-8 grid grid-cols-[80px_1fr] sm:grid-cols-[140px_1fr] gap-4 sm:gap-5 items-start",
                        idx % 2 === 0 ? "md:pr-8 lg:pr-10 md:border-r md:border-[#e4e4e7]" : "md:pl-8 lg:pl-10",
                        idx >= 2 ? "md:border-t md:border-[#e4e4e7]" : ""
                      )}
                    >
                      <Link
                        href={`/insights/${article.slug}`}
                        className="relative w-[80px] h-[66px] sm:w-[140px] sm:h-[104px] shrink-0 overflow-hidden border border-[#e4e4e7] bg-[#fafafa] block"
                      >
                        <div className="absolute inset-0">
                          <ImageWrapper
                            src={article.coverImage}
                            alt={article.imageAlt}
                            fill
                            sizes="(max-width: 640px) 100px, 160px"
                            containerClassName="w-full h-full border-none rounded-none"
                            className="object-cover group-hover:scale-[1.05] transition-transform duration-500 ease-out"
                          />
                        </div>
                      </Link>

                      <div className="flex flex-col gap-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[10.5px] sm:text-xs font-mono uppercase tracking-[0.14em]">
                          <span className="font-bold text-[#a1a1aa]">{article.number}</span>
                          <button
                            type="button"
                            onClick={() => handleSelectCategory(article.category)}
                            className="font-bold text-[#e11d48] hover:underline text-left cursor-pointer"
                          >
                            {article.category}
                          </button>
                          <span className="text-[#71717a]">&middot; {article.readingTime}m</span>
                        </div>

                        <h3 className="text-[15.5px] sm:text-lg font-bold text-[#0a0a0a] tracking-tight leading-snug">
                          <Link
                            href={`/insights/${article.slug}`}
                            className="hover:text-[#e11d48] transition-colors"
                          >
                            {article.title}
                          </Link>
                        </h3>

                        <p className="text-xs sm:text-sm text-[#52525b] leading-relaxed line-clamp-2">
                          {article.excerpt}
                        </p>

                        <Link
                          href={`/insights/${article.slug}`}
                          className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#0a0a0a] group-hover:text-[#e11d48] transition-colors inline-flex items-center gap-1 pt-0.5"
                        >
                          <span>Read Article</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </Container>
            </section>
          </>
        )}

        {/* 5. EDITORIAL NEWSLETTER SUBSCRIPTION SECTION */}
        <section
          aria-labelledby="insights-newsletter-heading"
          className="py-14 sm:py-20 bg-[#fafafa] border-b border-[#e4e4e7]"
        >
          <Container size="default">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col gap-3">
                <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#e11d48]">
                  Newsletter Dispatch
                </p>
                <h2
                  id="insights-newsletter-heading"
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0a0a0a] leading-[1.12]"
                >
                  New articles, delivered when published.
                </h2>
                <p className="text-sm sm:text-base text-[#52525b] leading-relaxed max-w-xl">
                  Subscribe with your email to receive practical Triads Future articles on branding,
                  websites, search visibility, and business automation.
                </p>
              </div>

              <div className="lg:col-span-6 lg:border-l lg:border-[#e4e4e7] lg:pl-10">
                <NewsletterSubscribeForm
                  variant="light"
                  idPrefix="insights-newsletter"
                  submitLabel="Subscribe"
                  placeholder="Enter your work email address"
                />
              </div>
            </div>
          </Container>
        </section>
      </div>
    </GlobalLayout>
  );
}
