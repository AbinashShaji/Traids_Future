/**
 * FILE: src/app/about/about-page-content.tsx
 *
 * About page aligned with FinZave line-border architecture and client content brief.
 * Source of truth: Triads_Future_Website_Content_Development_Brief.pdf (Section 04)
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Sparkles, ShieldCheck, Users, RefreshCw, TrendingUp } from "lucide-react";
import { Container } from "../../components/container";
import { ButtonLink } from "../../components/button-link";
import { ImageWrapper } from "../../components/image-wrapper";
import { GlobalLayout } from "../../components/global-layout";
import { TeamShowcase } from "../../components/team-showcase";
import { FAQItem } from "../../components/faq-item";
import { TriadPanel } from "../../components/triad-mark";
import { TypewriterHeroHeading } from "../../components/typewriter-hero-heading";
import { Reveal } from "../../components/reveal";
import { HeroSupport } from "../../components/hero-reveal";
import { teamMembers } from "../../mock/team";
import { type FAQ } from "@/mock/faq";
import { cn } from "../../utils/cn";

// Core Values from PDF Section 04 (Purpose, Creativity, Integrity, Collaboration, Adaptability, Impact)
const coreValues = [
  {
    num: "01",
    title: "Purpose",
    description: "Work with a clear objective. Every marketing activity, creative asset, and campaign connects directly to measurable business goals.",
    icon: Compass,
  },
  {
    num: "02",
    title: "Creativity",
    description: "Find fresh ways to communicate. Ensure design and content are clear, memorable, distinctive, and relevant to your target audience.",
    icon: Sparkles,
  },
  {
    num: "03",
    title: "Integrity",
    description: "Be completely honest about scope, timelines, deliverables, and outcomes. Transparent communication from first consultation onwards.",
    icon: ShieldCheck,
  },
  {
    num: "04",
    title: "Collaboration",
    description: "Work closely with clients and their teams. We operate as an integrated digital growth partner understanding your daily business reality.",
    icon: Users,
  },
  {
    num: "05",
    title: "Adaptability",
    description: "Learn, test, and improve. Continuous review of campaign performance and audience feedback to refine and strengthen our approach.",
    icon: RefreshCw,
  },
  {
    num: "06",
    title: "Impact",
    description: "Focus on work contributing to business goals. We prioritize strategic activities that build visibility, generate qualified leads, and support sales growth.",
    icon: TrendingUp,
  },
];

interface AboutPageContentProps {
  faqs: FAQ[];
}

export default function AboutPageContent({ faqs }: AboutPageContentProps) {
  const [openFaq, setOpenFaq] = React.useState<string | null>(null);
  const faqsForPage = faqs.slice(0, 6);

  return (
    <GlobalLayout>
      {/* 1. HERO (PDF Section 04 - About Page Headline & Opening Copy) */}
      <section className="min-h-[calc(100svh-72px)] sm:min-h-[calc(100vh-72px)] max-h-[950px] flex flex-col justify-center py-8 sm:py-12 md:py-16 lg:py-20 bg-white border-b border-[#e4e4e7] relative overflow-hidden">
        {/* Subtle Ambient Radial Glow Orb */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] md:w-[800px] h-[500px] sm:h-[700px] md:h-[800px] bg-gradient-to-tr from-[#f4f4f5] to-white rounded-full blur-[100px] -z-10 opacity-60 pointer-events-none" 
          aria-hidden="true" 
        />

        <Container size="default" className="text-center flex flex-col items-center justify-center my-auto relative z-10 px-4 sm:px-6 md:px-8">
          <TypewriterHeroHeading
            segments={[
              { text: "We Help", colorClass: "text-[#0a0a0a]" },
              { text: "Businesses Move", colorClass: "text-[#d4d4d8]" },
              { text: "Forward.", colorClass: "text-[#e11d48]" },
            ]}
            className="text-[2.25rem] min-[380px]:text-[2.75rem] min-[440px]:text-[3.25rem] sm:text-6xl md:text-7xl lg:text-[5.75rem] xl:text-[6.5rem] font-bold tracking-tighter text-[#0a0a0a] leading-[0.98] mb-5 sm:mb-6 md:mb-8 max-w-5xl mx-auto"
          />

          <HeroSupport delayMs={820} className="w-full">
            <p className="text-sm sm:text-base md:text-lg text-[#52525b] font-normal max-w-2xl mx-auto leading-relaxed mb-6 sm:mb-8 md:mb-10">
              Triads Future is a digital marketing and creative agency focused on helping businesses build a stronger presence, communicate their value and create growth opportunities.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8 w-full sm:w-auto">
              <ButtonLink href="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
                Start a Conversation
              </ButtonLink>
              <ButtonLink href="#our-approach" variant="outline" size="lg" className="w-full sm:w-auto">
                How We Work
              </ButtonLink>
            </div>
          </HeroSupport>
        </Container>
      </section>

      {/* 2. AGENCY STORY & APPROACH (PDF Section 04 - Long Copy & Approach) */}
      <section id="our-approach" className="py-20 md:py-32 bg-[#fafafa] border-b border-[#e4e4e7] scroll-mt-24">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal variant="slideLeft" className="lg:col-span-6 flex flex-col gap-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48]">
                Our Philosophy
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a] leading-tight">
                Meaningful growth starts with understanding.
              </h2>
              <p className="text-base sm:text-lg text-[#0a0a0a] font-medium leading-relaxed">
                Every business has its own audience, challenges, strengths and ambitions. Our approach is to understand these factors before recommending creative or marketing activity.
              </p>
              <p className="text-sm sm:text-base text-[#71717a] leading-relaxed">
                From content and campaigns to branding and digital platforms, we work to create connected solutions that support the bigger business objective. We combine creative thinking with practical execution. Whether your business needs to improve its social media presence, launch a targeted campaign, strengthen its brand identity, build a website or develop a lead-generation approach, Triads Future helps bring the pieces together.
              </p>
              <div className="pt-2">
                <Link 
                  href="/work" 
                  className="text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] hover:text-[#e11d48] transition-colors inline-flex items-center gap-1.5 fz-link-underline"
                >
                  <span>Explore selected work</span> <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal variant="slideRight" delay={1} className="lg:col-span-6 aspect-[4/3] relative overflow-hidden border border-[#e4e4e7] bg-white rounded-2xl">
              <ImageWrapper
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80"
                alt="Strategic digital marketing and creative planning session"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                containerClassName="w-full h-full border-none rounded-none"
                className="object-cover"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3. MISSION, VISION & TRIAD MODEL (PDF Section 04 - Mission & Vision) */}
      <section className="py-20 md:py-32 bg-white border-b border-[#e4e4e7]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal variant="slideLeft" className="lg:col-span-6">
              <TriadPanel />
            </Reveal>

            <Reveal variant="slideRight" delay={1} className="lg:col-span-6 flex flex-col gap-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2">
                  Our Mission
                </p>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0a0a0a]">
                  To help businesses grow through thoughtful strategy, creative communication and practical digital solutions that create value for brands and their customers.
                </h3>
              </div>

              <div className="border-t border-[#e4e4e7] pt-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#71717a] mb-2">
                  Our Vision
                </p>
                <p className="text-base sm:text-lg text-[#52525b] leading-relaxed">
                  To become a trusted growth partner for businesses—known for combining creativity, technology and strategic thinking to create lasting digital impact.
                </p>
              </div>

              <div className="pt-2">
                <ButtonLink href="/solutions" variant="outline" size="md">
                  Explore Our Services →
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 4. VALUES & COMMITMENTS (PDF Section 04 - Values) */}
      <section className="py-20 md:py-32 bg-[#fafafa] border-b border-[#e4e4e7]">
        <Container size="default">
          <Reveal variant="slideLeft" className="max-w-2xl mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2">
              Our Core Values
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a]">
              The principles guiding every campaign and relationship.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-b border-[#e4e4e7]">
            {coreValues.map((v, idx) => {
              const Icon = v.icon;
              return (
                <Reveal
                  key={v.num}
                  variant="fadeUp"
                  delay={(idx % 3) + 1}
                  className={cn(
                    "py-7 pl-0 pr-0 flex flex-col gap-2.5 border-[#e4e4e7]",
                    idx < 5 && "border-b",
                    idx % 2 === 0
                      ? "md:py-8 md:pl-0 md:pr-7 md:border-r"
                      : "md:py-8 md:pl-7 md:pr-0 md:border-r-0",
                    idx < 4 ? "md:border-b" : "md:border-b-0",
                    idx % 3 === 0
                      ? "lg:py-9 lg:pl-0 lg:pr-8 lg:border-r"
                      : idx % 3 === 1
                        ? "lg:py-9 lg:pl-8 lg:pr-8 lg:border-r"
                        : "lg:py-9 lg:pl-8 lg:pr-0 lg:border-r-0",
                    idx < 3 ? "lg:border-b" : "lg:border-b-0"
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#e11d48] fz-scroll-num">
                      Value {v.num}
                    </span>
                    <Icon className="w-4 h-4 text-[#71717a] shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0a0a0a] tracking-tight">
                    {v.title}
                  </h3>
                  <p className="text-sm text-[#71717a] leading-relaxed">
                    {v.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 5. TEAM & LEADERSHIP (PDF Section 04 & 05 - The People Behind the Work) */}
      <section className="py-20 md:py-32 bg-white border-b border-[#e4e4e7]">
        <TeamShowcase
          members={teamMembers}
          eyebrow="The People Behind the Work"
          heading="Strategy, creative direction and hands-on execution."
          subheading="Based in Thiruvananthapuram, Kerala, we work closely with business founders and marketing leaders to build distinct brands and measurable growth pathways."
        />
      </section>

      {/* 6. FAQ ACCORDION (PDF Section 11 - FAQ Content) */}
      <section id="faq" className="py-20 md:py-32 bg-[#fafafa] border-b border-[#e4e4e7] scroll-mt-24">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal variant="slideLeft" className="lg:col-span-5 flex flex-col gap-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48]">
                Common Questions
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a0a0a]">
                Straight answers to what clients ask most.
              </h2>
              <p className="text-base text-[#71717a] leading-relaxed">
                Clear details on how we approach marketing strategy, manage social media and ad spend, guarantee transparency, and support your growth.
              </p>
              <div className="pt-2">
                <ButtonLink href="/contact" variant="primary" size="md">
                  Have another question? Ask us directly →
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal variant="slideRight" delay={1} className="lg:col-span-7 flex flex-col gap-4">
              {faqsForPage.map((faq) => (
                <FAQItem
                  key={faq.id}
                  faq={faq}
                  isOpen={openFaq === faq.id}
                  onToggle={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                />
              ))}
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-24 md:py-36 bg-white">
        <Container size="narrow" className="text-center flex flex-col items-center">
          <Reveal variant="fadeUp" className="flex flex-col items-center text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-3">
              Start A Conversation
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#0a0a0a] leading-[1.1] max-w-2xl mb-6">
              Ready to take your digital presence forward?
            </h2>
            <p className="text-base sm:text-lg text-[#71717a] leading-relaxed max-w-xl font-normal mb-10">
              Tell us about your business goals and where you want to go. We’ll help you explore the right marketing and creative combination.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <ButtonLink href="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
                Let&apos;s Talk About Growth
              </ButtonLink>
              <ButtonLink href="/solutions" variant="outline" size="lg" className="w-full sm:w-auto">
                Explore Our Services
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </GlobalLayout>
  );
}
