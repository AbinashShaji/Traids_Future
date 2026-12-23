/**
 * FILE: src/app/solutions/page.tsx
 *
 * Solutions page aligned with FinZave line-border architecture and clear business language.
 * - Removed pill badges and bracket tags.
 * - Hairline row dividers replacing heavy rounded cards.
 * - Plain-English explanations understandable by non-technical founders.
 * - Lightweight observe-me scroll transitions.
 */

import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { 
  ArrowRight, 
  Check, 
  Megaphone,
  Share2,
  Target,
  Search,
  Video,
  Palette,
  Globe,
  UserCheck,
  Bot,
  ArrowUpRight 
} from "lucide-react";
import { GlobalLayout } from "../../components/global-layout";
import { Container } from "../../components/container";
import { ButtonLink } from "../../components/button-link";
import { TypewriterHeroHeading } from "../../components/typewriter-hero-heading";
import { Reveal } from "../../components/reveal";
import { HeroSupport } from "../../components/hero-reveal";
import { solutions } from "../../mock/solutions";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Services — Digital Marketing, Web & Automation",
  description:
    "Comprehensive digital marketing, social media marketing, paid ads, SEO, branding, web development, and AI business automation in Kerala.",
  path: "/solutions",
});

const serviceIcons = [Megaphone, Share2, Target, Search, Video, Palette, Globe, UserCheck, Bot];

export default function SolutionsPage() {
  return (
    <GlobalLayout>
      {/* 1. HERO */}
      <section className="min-h-[calc(100svh-72px)] sm:min-h-[calc(100vh-72px)] max-h-[950px] flex flex-col justify-center py-8 sm:py-12 md:py-16 lg:py-20 bg-[#000000] text-white border-b border-white/[0.08] relative overflow-hidden">
        {/* Subtle Electric-Blue Ambient Radial Lighting */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] md:w-[820px] h-[500px] sm:h-[700px] md:h-[820px] bg-[radial-gradient(circle,rgba(6,75,255,0.16)_0%,rgba(0,183,255,0.05)_45%,transparent_72%)] rounded-full blur-[90px] z-0 pointer-events-none"
          aria-hidden="true"
        />
        <Container size="default" className="text-center flex flex-col items-center justify-center my-auto relative z-10 px-4 sm:px-6 md:px-8">
          <TypewriterHeroHeading
            segments={[
              { text: "Everything your brand", colorClass: "text-white" },
              { text: "needs to move", colorClass: "text-[#71717a]" },
              { text: "forward.", colorClass: "text-[#1677FF]" },
            ]}
            className="text-[2.25rem] min-[380px]:text-[2.75rem] min-[440px]:text-[3.25rem] sm:text-6xl md:text-7xl lg:text-[5.75rem] xl:text-[6.5rem] font-bold tracking-tighter text-white leading-[0.98] mb-5 sm:mb-6 md:mb-8 max-w-5xl mx-auto"
          />

          <HeroSupport delayMs={1020} className="w-full">
            <p className="text-sm sm:text-base md:text-lg text-[#D4D4D8] font-normal max-w-2xl mx-auto leading-relaxed mb-6 sm:mb-8 md:mb-10">
              Branding, marketing, websites, and automation—connected to move your business forward.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8 w-full sm:w-auto">
              <ButtonLink href="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
                Let&apos;s Talk About Your Project
              </ButtonLink>
              <ButtonLink href="#solutions-list" variant="outline" size="lg" className="w-full sm:w-auto">
                Explore Services
              </ButtonLink>
            </div>
          </HeroSupport>
        </Container>
      </section>

      {/* 2. SERVICES DIRECTORY (Clean Lined Rows) */}
      <section id="solutions-list" className="relative py-16 md:py-24 bg-[#000000] text-white border-b border-white/[0.08] scroll-mt-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[300px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.09)_0%,transparent_72%)] blur-3xl z-0"
        />
        <Container size="default" className="relative z-10">
          <Reveal variant="slideLeft" className="max-w-3xl mb-10 md:mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#00B7FF] mb-2">
              What We Offer
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Services built around your needs.
            </h2>
            <p className="text-base sm:text-lg text-[#D4D4D8] mt-4 leading-relaxed">
              Choose a full marketing rollout or focused support in one area. We match the scope to your stage.
            </p>
          </Reveal>

          <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.1]">
            {solutions.map((sol, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              return (
                <Reveal
                  key={sol.id}
                  variant="clipUp"
                  delay={(index % 2) + 1}
                >
                  <div
                    id={sol.id}
                    className="py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start scroll-mt-24"
                  >
                    {/* Left Column (5 cols): Number, Title, Overview */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm font-mono font-bold text-[#1677FF] fz-scroll-num">
                          {index + 1 < 10 ? `0${index + 1}` : index + 1}
                        </span>
                        <Icon className="w-4 h-4 text-[#00B7FF]" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#a1a1aa]">
                          Service
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                        {sol.title}
                      </h3>

                      <p className="text-base text-[#D4D4D8] leading-relaxed">
                        {sol.description}
                      </p>

                      <div className="pt-2 border-l-2 border-[#1677FF] pl-4 my-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#00B7FF] block mb-1">
                          How this helps your business:
                        </span>
                        <p className="text-sm text-[#D4D4D8] leading-relaxed">
                          {sol.businessValue}
                        </p>
                      </div>

                      <div className="pt-2">
                        <ButtonLink href={`/contact?interest=${encodeURIComponent(sol.title)}`} variant="primary" size="md">
                          {sol.ctaText || "Talk to Us About This"} <ArrowUpRight className="w-4 h-4 ml-1.5" />
                        </ButtonLink>
                      </div>
                    </div>

                    {/* Right Column (7 cols): What is delivered & Ideal For */}
                    <div className="lg:col-span-7 flex flex-col gap-6 pt-2">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#00B7FF] mb-4">
                          What is included
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {sol.services.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                              <Check className="w-4 h-4 text-[#1677FF] mt-0.5 shrink-0 stroke-[2.5]" />
                              <span className="font-medium text-white">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#a1a1aa] block mb-1">
                            Best Suited For
                          </span>
                          <p className="text-sm font-medium text-white">
                            {sol.idealFor}
                          </p>
                        </div>
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#a1a1aa] block mb-1">
                            How We Work
                          </span>
                          <p className="text-sm font-medium text-white">
                            Clear milestones, honest scope, and regular progress reviews.
                          </p>
                        </div>
                      </div>

                      <div className="pt-2">
                        <Link
                          href="/work"
                          className="text-xs font-semibold uppercase tracking-wider text-white hover:text-[#00B7FF] transition-colors inline-flex items-center gap-1.5 fz-link-underline"
                        >
                          <span>See our work in action</span> <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. COMMON BOTTLENECKS (Clean Lined Grid - No Box Cards) */}
      <section className="py-16 md:py-24 bg-[#000000] text-white border-b border-white/[0.08]">
        <Container size="default">
          <Reveal variant="maskRise" className="max-w-2xl mb-10 md:mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#00B7FF] mb-2">
              Common Growth Bottlenecks
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Where most growing businesses get stuck.
            </h2>
            <p className="text-base text-[#D4D4D8] mt-3">
              Scattered marketing, quiet social channels, or slow websites cost enquiries. We fix those gaps.
            </p>
          </Reveal>

          <div className="border-t border-b border-white/[0.1] divide-y md:divide-y-0 md:divide-x divide-white/[0.08] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                id: "01",
                label: "Disconnected Marketing",
                problem: "Ads and social posts running without a shared strategy.",
                solution: "One cohesive plan linking messaging, campaigns, and lead capture.",
              },
              {
                id: "02",
                label: "Inconsistent Social Presence",
                problem: "Random posting with low reach and few business enquiries.",
                solution: "Consistent content themes and short video built for your audience.",
              },
              {
                id: "03",
                label: "Low Website Inquiries",
                problem: "Slow or outdated sites that lose visitors before they contact you.",
                solution: "Fast, mobile-ready pages designed around clear calls to action.",
              },
              {
                id: "04",
                label: "Wasted Advertising Spend",
                problem: "Ad spend going to empty clicks instead of qualified leads.",
                solution: "Targeted Meta and Google campaigns tuned for real enquiries.",
              },
            ].map((item, idx) => (
              <Reveal key={item.id} variant="scaleIn" delay={idx + 1} className="h-full">
                <div className="py-8 md:py-10 px-6 sm:px-8 flex flex-col justify-between bg-[#000000] h-full hover:bg-[#064BFF]/[0.05] transition-colors">
                  <div>
                    <span className="text-xs font-mono font-bold text-[#1677FF] fz-scroll-num block mb-2">{item.id}</span>
                    <h3 className="text-lg font-bold text-white mb-4">{item.label}</h3>

                    <div className="space-y-4">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#a1a1aa] block">The Headache</span>
                        <p className="text-xs sm:text-sm text-[#D4D4D8] mt-1 leading-relaxed">{item.problem}</p>
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#00B7FF] block">Our Fix</span>
                        <p className="text-xs sm:text-sm text-white font-medium mt-1 leading-relaxed">{item.solution}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. FINAL CTA */}
      <section className="relative py-20 md:py-28 bg-[#000000] text-white overflow-hidden">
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
              Ready for your next step?
            </h2>
            <p className="text-base sm:text-lg text-[#D4D4D8] leading-relaxed max-w-xl font-normal mb-10">
              Share what you want to improve. We will help plan the right starting point.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <ButtonLink href="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
                Let&apos;s Talk About What&apos;s Next
              </ButtonLink>
              <ButtonLink href="/work" variant="outline" size="lg" className="w-full sm:w-auto">
                Explore Selected Work
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </GlobalLayout>
  );
}
