/**
 * FILE: src/app/home-page-content.tsx
 *
 * Home page following editorial line-border architecture, balanced mobile/desktop copy,
 * and section-specific studio motion choreography.
 */
"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Layers,
  Compass,
  Target,
  Search,
  Monitor,
  Cpu,
  Share2,
  Video,
  ShieldCheck,
  Users,
  Sparkles,
} from "lucide-react";
import { Container } from "../components/container";
import { ButtonLink } from "../components/button-link";
import { ImageWrapper } from "../components/image-wrapper";
import { ProjectVisual } from "../components/project-visual";
import { GlobalLayout } from "../components/global-layout";
import { HeroSection } from "../components/hero-section";
import {
  InteractiveDarkList,
  getDarkRowTextClasses,
  getShowcaseRowTextClasses,
} from "../components/interactive-dark-showcase";
import { ClosingCtaSection } from "../components/closing-cta-section";
import { TrustedClientsSection } from "../components/trusted-clients-section";
import { useSectionPolarityTransitions } from "../hooks/use-hero-to-about-transition";
import { useHomepageMotion } from "../hooks/use-homepage-motion";
import { cn } from "../utils/cn";
import { type Project } from "@/mock/projects";
import { type Article as BlogPost } from "@/mock/articles";
import { settings } from "@/mock/settings";

interface HomePageContentProps {
  featuredProjects?: Project[];
  articles?: BlogPost[];
}

export default function HomePageContent(props: HomePageContentProps) {
  const projects = props.featuredProjects || [];
  const homeArticles = props.articles || [];
  const whatsappUrl = settings.whatsapp
    ? `https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(settings.whatsappPrefilledMessage)}`
    : `https://wa.me/?text=${encodeURIComponent(settings.whatsappPrefilledMessage)}`;

  const sectionsRootRef = React.useRef<HTMLDivElement>(null);
  useSectionPolarityTransitions(sectionsRootRef);
  useHomepageMotion(sectionsRootRef);

  return (
    <GlobalLayout>
      <div ref={sectionsRootRef} className="w-full flex flex-col">
        {/* 1. HERO SECTION (#FFFFFF -> #0A0A0A Polarity Bridge) */}
        <HeroSection />

        {/* 2. ABOUT SECTION — Asymmetric Architectural Line Mask & Divider Draw (#0A0A0A -> #FFFFFF Bridge) */}
        <section
          id="about-triads-future"
          className="relative py-20 sm:py-24 md:py-36 bg-[#0a0a0a] text-white overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 inset-x-0 h-[1px] bg-[#18181b] z-[1]"
          />
          <div
            aria-hidden="true"
            data-tf-about-veil="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-transparent via-white/80 via-45% to-white to-82% will-change-[opacity]"
          />
          <div className="tf-about-handoff-stage relative z-10 will-change-[transform,opacity]">
            <Container size="default">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                {/* Left 5 Columns: Eyebrow + Two-Line Mask Heading */}
                <div className="lg:col-span-5 flex flex-col gap-3">
                  <p
                    data-tf-about-eyebrow="true"
                    className="text-sm font-semibold uppercase tracking-wider text-[#e11d48]"
                  >
                    About Triads Future
                  </p>
                  <h2
                    aria-label="Growth Is More Than Being Seen."
                    className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.1]"
                  >
                    <span className="block overflow-hidden pb-1">
                      <span data-tf-about-line="true" className="block will-change-transform">
                        Growth Is More
                      </span>
                    </span>
                    <span className="block overflow-hidden pb-1">
                      <span data-tf-about-line="true" className="block will-change-transform">
                        Than Being Seen.
                      </span>
                    </span>
                  </h2>
                </div>

                {/* Right 7 Columns: Concise Lead + Architectural Hairline Pillars */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  <p
                    data-tf-about-lead="true"
                    className="text-base sm:text-lg text-[#d4d4d8] leading-relaxed"
                  >
                    Marketing shouldn&apos;t feel disconnected. We unite strategy, creative
                    execution, and digital systems so every touchpoint moves your business forward.
                  </p>

                  <div className="mt-2">
                    {[
                      {
                        label: "01. Strategy Before Activity",
                        copy: "Every campaign connects directly to real commercial goals.",
                      },
                      {
                        label: "02. Creativity That Communicates",
                        copy: "Clear, memorable design built for the customers you want to win.",
                      },
                      {
                        label: "03. Connected Digital Presence",
                        copy: "Brand, content, web, and ads working together as one system.",
                      },
                    ].map((pillar) => (
                      <React.Fragment key={pillar.label}>
                        <div
                          data-tf-about-divider="true"
                          className="h-px w-full bg-[#27272a]"
                        />
                        <div
                          data-tf-about-pillar="true"
                          className="py-4 md:py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 md:gap-8 items-baseline"
                        >
                          <span className="text-sm font-bold text-[#e11d48] sm:col-span-5 leading-snug">
                            {pillar.label}
                          </span>
                          <p className="text-sm text-[#a1a1aa] sm:col-span-7 leading-relaxed">
                            {pillar.copy}
                          </p>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div
                data-tf-about-cta="true"
                className="mt-10 sm:mt-16 flex justify-center w-full"
              >
                <ButtonLink
                  href="/about"
                  variant="secondary"
                  size="sm"
                  className="bg-white text-[#0a0a0a] border-white hover:bg-[#e11d48] hover:text-white hover:border-[#f43f5e] shadow-[0_4px_18px_rgba(255,255,255,0.08)] hover:shadow-[0_6px_22px_-2px_rgba(225,29,72,0.45)]"
                >
                  Discover Triads Future →
                </ButtonLink>
              </div>
            </Container>
          </div>
        </section>

        {/* 3. OUR PROCESS — Editorial Horizontal Aperture + Metric Row Cascade */}
        <section
          id="our-process"
          className="py-20 sm:py-24 md:py-36 bg-white text-[#0a0a0a] border-b border-[#e4e4e7] overflow-x-clip"
        >
          <Container size="default">
            <div className="max-w-3xl mb-12 md:mb-16">
              <p
                data-tf-process-eyebrow="true"
                className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2"
              >
                Our Process
              </p>
              <h2
                data-tf-process-heading="true"
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a] leading-tight"
              >
                Clear Thinking. Creative Execution. Continuous Improvement.
              </h2>
              <p
                data-tf-process-subtitle="true"
                className="text-base sm:text-lg text-[#52525b] mt-4 leading-relaxed font-normal"
              >
                Five focused stages from discovery to measurable growth.
              </p>
            </div>
          </Container>

          <div data-tf-process-list="true">
            <InteractiveDarkList
              fullBleed
              disableReveal
              surface="light"
              activeTheme="crimson"
              rowTestIdPrefix="process"
              items={[
                {
                  num: "01",
                  title: "Understand",
                  desc: "Map your business model, audience, and commercial priorities.",
                },
                {
                  num: "02",
                  title: "Plan",
                  desc: "Define channel focus, deliverables, milestones, and metrics.",
                },
                {
                  num: "03",
                  title: "Create",
                  desc: "Build campaigns, content, brand identity, and web experiences.",
                },
                {
                  num: "04",
                  title: "Launch",
                  desc: "Deploy with tested tracking, setup, and final quality checks.",
                },
                {
                  num: "05",
                  title: "Improve",
                  desc: "Refine performance using live audience feedback and campaign data.",
                },
              ]}
              getKey={(step) => step.num}
              renderRow={(step, _idx, isActive) => {
                const textCls = getShowcaseRowTextClasses(isActive, {
                  surface: "light",
                  activeTheme: "crimson",
                });
                return (
                  <Container size="default" className="relative z-10">
                    <div className="py-7 sm:py-9 md:py-11 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start md:items-baseline">
                      <div className="md:col-span-2 overflow-hidden">
                        <span
                          data-tf-process-index="true"
                          className={cn("inline-block", textCls.num)}
                        >
                          {step.num}
                        </span>
                      </div>
                      <div className="md:col-span-3">
                        <h3 className={cn("text-xl md:text-2xl font-bold tracking-tight", textCls.title)}>
                          {step.title}
                        </h3>
                      </div>
                      <div className="md:col-span-7">
                        <p className={cn("text-sm md:text-base leading-relaxed", textCls.body)}>
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </Container>
                );
              }}
            />
          </div>
        </section>

        {/* 4. WHY TRIADS FUTURE — Centered Spine Draw + Bilateral Converge */}
        <section
          id="why-triads-future"
          className="py-20 sm:py-24 md:py-36 bg-[#fafafa] border-b border-[#e4e4e7] overflow-x-clip"
        >
          <Container size="default">
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">
              <div
                aria-hidden="true"
                data-tf-why-spine="true"
                className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[#e4e4e7]"
              />

              <div className="flex flex-col gap-5 md:pr-4 lg:pr-6">
                <div data-tf-why-left-head="true" className="flex flex-col gap-2">
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48]">
                    Why Triads Future
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a0a0a]">
                    A Partner That Thinks Beyond the Post.
                  </h2>
                </div>
                <p
                  data-tf-why-left-lead="true"
                  className="text-base text-[#52525b] leading-relaxed"
                >
                  We start with your business reality, then assemble only the capabilities your
                  stage actually requires.
                </p>
                <ul className="space-y-3.5 pt-1">
                  {[
                    {
                      title: "Business-first thinking",
                      desc: "Commercial goals shape every recommendation before tactics begin.",
                    },
                    {
                      title: "Connected execution",
                      desc: "Branding, content, campaigns, and websites built to work together.",
                    },
                    {
                      title: "Practical collaboration",
                      desc: "Honest scopes, clear timelines, and predictable next steps.",
                    },
                    {
                      title: "Adaptable scope",
                      desc: "Structured around your growth stage, team, and realistic budget.",
                    },
                  ].map((item) => (
                    <li
                      key={item.title}
                      data-tf-why-bullet="true"
                      className="flex items-start gap-3 text-sm text-[#0a0a0a]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e11d48] mt-2 shrink-0" />
                      <div>
                        <strong className="font-bold">{item.title}</strong> —{" "}
                        <span className="text-[#52525b]">{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col md:pl-8 lg:pl-12 pt-8 md:pt-0 border-t md:border-t-0 border-[#e4e4e7]">
                <div
                  data-tf-why-right-head="true"
                  className="pb-6 border-b border-[#e4e4e7] flex flex-col gap-2.5"
                >
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48]">
                    Our Commitment
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a0a0a] leading-tight">
                    Clear communication. Thoughtful execution.
                  </h3>
                </div>

                <div data-tf-why-right-body="true" className="py-6">
                  <p className="text-base text-[#52525b] leading-relaxed">
                    No jargon or vanity activity. We make every recommendation, deliverable, and
                    next step transparent from day one.
                  </p>
                </div>

                <div data-tf-why-right-body="true" className="pt-6 border-t border-[#e4e4e7]">
                  <ButtonLink href="/contact" variant="primary" size="md">
                    Discuss Your Growth Goals →
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 5. WHO WE HELP — Header Clip Rise + Crisp Grid Stagger (#FFFFFF -> #0A0A0A Bridge) */}
        <section
          id="who-we-help"
          className="relative py-20 md:py-28 bg-white overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 inset-x-0 h-[1px] bg-[#e4e4e7] z-[1]"
          />
          <div
            aria-hidden="true"
            data-tf-who-veil="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-transparent via-[#0a0a0a]/80 via-45% to-[#0a0a0a] to-82% will-change-[opacity]"
          />
          <div className="tf-who-handoff-stage relative z-10 will-change-[transform,opacity]">
            <Container size="default">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
                <div>
                  <p
                    data-tf-who-eyebrow="true"
                    className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-1.5"
                  >
                    Who We Help
                  </p>
                  <h2
                    aria-label="Built for Businesses With Ambition."
                    className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0a0a0a] leading-[1.12]"
                  >
                    <span className="block overflow-hidden pb-0.5">
                      <span data-tf-who-line="true" className="block will-change-transform">
                        Built for Businesses
                      </span>
                    </span>
                    <span className="block overflow-hidden pb-0.5">
                      <span data-tf-who-line="true" className="block will-change-transform">
                        With Ambition.
                      </span>
                    </span>
                  </h2>
                  <p
                    data-tf-who-intro="true"
                    className="text-sm sm:text-base text-[#71717a] mt-3 max-w-xl"
                  >
                    From emerging brands building foundations to established companies scaling demand.
                  </p>
                </div>
                <div data-tf-who-cta="true">
                  <ButtonLink
                    href="/contact"
                    variant="primary"
                    size="sm"
                    className="bg-[#0a0a0a] hover:bg-[#e11d48] text-white"
                  >
                    Find the Right Solution →
                  </ButtonLink>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#e4e4e7] divide-y sm:divide-y-0 sm:divide-x divide-[#e4e4e7] py-6 md:py-8">
                {[
                  {
                    audience: "Manufacturing & Industrial",
                    detail: "Showcase factory capabilities, product quality, and B2B authority.",
                  },
                  {
                    audience: "Interior, Construction & Home",
                    detail: "Turn finished spaces and craftsmanship into qualified local enquiries.",
                  },
                  {
                    audience: "Professional & Local Services",
                    detail: "Clarify expertise, build trust, and capture high-intent local search.",
                  },
                  {
                    audience: "Retail & E-commerce",
                    detail: "Drive sales with product storytelling, catalogues, and conversion web.",
                  },
                ].map((sector, idx) => (
                  <div
                    key={sector.audience}
                    data-tf-who-sector="true"
                    className="py-4 sm:py-0 px-1 sm:px-6 flex flex-col gap-2"
                  >
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#e11d48]">
                      Sector 0{idx + 1}
                    </span>
                    <span className="text-base font-bold text-[#0a0a0a]">{sector.audience}</span>
                    <span className="text-xs text-[#71717a] leading-relaxed">{sector.detail}</span>
                  </div>
                ))}
              </div>
            </Container>
          </div>
        </section>

        {/* 6. CORE CAPABILITIES — Depth Lift + Icon-Led Row Wave (#0A0A0A -> #FFFFFF Bridge) */}
        <section
          id="our-capabilities"
          className="relative py-20 sm:py-24 md:py-36 bg-[#0a0a0a] text-white overflow-x-clip"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 inset-x-0 h-[1px] bg-[#18181b] z-[1]"
          />
          <div
            aria-hidden="true"
            data-tf-capabilities-veil="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-b from-transparent via-white/80 via-48% to-white to-84% will-change-[opacity]"
          />
          <div className="tf-capabilities-handoff-stage relative z-10 will-change-[transform,opacity]">
            <Container size="default">
              <div className="max-w-2xl mb-12 md:mb-16">
                <p
                  data-tf-cap-eyebrow="true"
                  className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2"
                >
                  Capabilities
                </p>
                <h2
                  data-tf-cap-heading="true"
                  className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight"
                >
                  Dedicated marketing and digital services shaped around your goals.
                </h2>
              </div>
            </Container>

            <div data-tf-cap-list="true">
              <InteractiveDarkList
                fullBleed
                disableReveal
                activeTheme="crimsonSilver"
                rowTestIdPrefix="capability"
                items={[
                  {
                    Icon: Compass,
                    title: "Digital Marketing Strategy",
                    href: "/solutions#digital-marketing-strategy",
                    desc: "Aligned plans uniting brand positioning, audience, and campaign goals.",
                  },
                  {
                    Icon: Share2,
                    title: "Social Media Marketing & Management",
                    href: "/solutions#social-media-marketing",
                    desc: "Consistent storytelling and content calendars built for real engagement.",
                  },
                  {
                    Icon: Target,
                    title: "Performance Advertising",
                    href: "/solutions#performance-advertising",
                    desc: "Targeted Meta and Google campaigns focused on qualified leads and sales.",
                  },
                  {
                    Icon: Search,
                    title: "Search Engine Optimization (SEO)",
                    href: "/solutions#search-engine-optimization",
                    desc: "Technical, on-page, and local search visibility built for lasting demand.",
                  },
                  {
                    Icon: Video,
                    title: "Content Marketing & Video Production",
                    href: "/solutions#content-marketing-video",
                    desc: "Short-form reels, brand films, and stories people genuinely watch.",
                  },
                  {
                    Icon: Layers,
                    title: "Branding & Creative Design",
                    href: "/solutions#branding-creative-design",
                    desc: "Distinctive visual identities and design systems that stay memorable.",
                  },
                  {
                    Icon: Monitor,
                    title: "Website Design & Development",
                    href: "/solutions#website-design-development",
                    desc: "Fast, modern websites engineered to build trust and convert visitors.",
                  },
                  {
                    Icon: Cpu,
                    title: "AI & Business Automation",
                    href: "/solutions#ai-business-automation",
                    desc: "Smart workflows that cut manual work and speed up customer replies.",
                  },
                ]}
                getKey={(item) => item.href}
                renderRow={({ Icon, title, href, desc }, _idx, isActive) => {
                  const textCls = getDarkRowTextClasses(isActive, "crimsonSilver");
                  return (
                    <Container size="default" className="relative z-10">
                      <div className="py-6 sm:py-7 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-baseline">
                        <div className="md:col-span-4 flex items-center gap-3">
                          <span data-tf-cap-icon="true" className="inline-flex shrink-0">
                            <Icon className={textCls.icon} />
                          </span>
                          <h3 className={cn("text-lg sm:text-xl font-bold tracking-tight", textCls.title)}>
                            {title}
                          </h3>
                        </div>
                        <p className={cn("md:col-span-6 text-sm leading-relaxed", textCls.body)}>
                          {desc}
                        </p>
                        <div className="md:col-span-2 md:text-right">
                          <Link href={href} className={textCls.link}>
                            <span>Learn more</span> <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </Container>
                  );
                }}
              />
            </div>
          </div>
        </section>

        {/* 7. OUR VALUES — Symmetric Center Equilibrium */}
        <section
          id="our-values"
          className="py-20 sm:py-24 md:py-36 bg-white border-b border-[#e4e4e7] overflow-x-clip"
        >
          <Container size="default">
            <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
              <p
                data-tf-values-eyebrow="true"
                className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2"
              >
                Our Values
              </p>
              <h2
                data-tf-values-heading="true"
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a]"
              >
                The principles guiding our work every day.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#e4e4e7] divide-y lg:divide-y-0 lg:divide-x divide-[#e4e4e7] py-6 md:py-8">
              {[
                {
                  Icon: Target,
                  title: "Purpose",
                  desc: "Every campaign and creative asset serves a clear commercial goal.",
                },
                {
                  Icon: Sparkles,
                  title: "Creativity",
                  desc: "Fresh, purposeful ideas that make your brand stand out clearly.",
                },
                {
                  Icon: ShieldCheck,
                  title: "Integrity",
                  desc: "Upfront scopes, honest timelines, and transparent expectations.",
                },
                {
                  Icon: Users,
                  title: "Collaboration",
                  desc: "Work closely alongside your team at your pace and stage.",
                },
              ].map(({ Icon, title, desc }) => (
                <div
                  key={title}
                  data-tf-values-card="true"
                  className="py-5 lg:py-0 px-2 lg:px-6 flex flex-col gap-3"
                >
                  <Icon className="w-5 h-5 text-[#e11d48]" />
                  <h3 className="text-base font-bold text-[#0a0a0a]">{title}</h3>
                  <p className="text-xs sm:text-sm text-[#52525b] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 8. TRUSTED CLIENTS — Credibility Bridge Before Portfolio */}
        <TrustedClientsSection />

        {/* 9. FEATURED WORK — Editorial Shutter Mask + Passive Scroll Image Parallax */}
        <section
          id="featured-work"
          className="py-20 sm:py-24 md:py-36 bg-[#fafafa] border-b border-[#e4e4e7] overflow-x-clip"
        >
          <Container size="default">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
              <div className="max-w-xl">
                <p
                  data-tf-work-eyebrow="true"
                  className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2"
                >
                  Featured Work
                </p>
                <h2
                  aria-label="Ideas in Action."
                  className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a]"
                >
                  <span className="block overflow-hidden pb-1">
                    <span data-tf-work-heading="true" className="block will-change-transform">
                      Ideas in Action.
                    </span>
                  </span>
                </h2>
                <p
                  data-tf-work-intro="true"
                  className="text-sm sm:text-base text-[#71717a] mt-2"
                >
                  Selected work uniting strategy, design, and digital execution.
                </p>
              </div>
              <div className="shrink-0">
                <ButtonLink href="/work" variant="primary" size="md" className="whitespace-nowrap">
                  Explore Our Work →
                </ButtonLink>
              </div>
            </div>

            <div className="divide-y divide-[#e4e4e7] border-t border-b border-[#e4e4e7]">
              {projects.slice(0, 2).map((project, idx) => (
                <div
                  key={project.id}
                  data-tf-work-card="true"
                  className="py-12 sm:py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-14 items-center"
                >
                  <div
                    data-tf-work-media="true"
                    className={`lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden border border-[#e4e4e7] bg-white ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <Link href={`/work/${project.slug}`} className="block absolute inset-0">
                      <div data-tf-work-zoom="true" className="relative w-full h-full">
                        <div
                          data-tf-work-parallax="true"
                          className="relative -top-[8%] w-full h-[116%]"
                        >
                          <ProjectVisual
                            project={project}
                            index={idx}
                            sizes="(max-width: 1024px) 100vw, 50vw"
                          />
                        </div>
                      </div>
                    </Link>
                  </div>
                  <div
                    className={`lg:col-span-6 flex flex-col gap-4 sm:gap-5 ${
                      idx % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <div data-tf-work-meta="true" className="flex items-center gap-3">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#71717a]">
                        {project.clientName}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-[#d4d4d8]" />
                      <span className="text-xs font-bold uppercase tracking-wider text-[#e11d48]">
                        {project.industry}
                      </span>
                    </div>

                    <h3
                      data-tf-work-meta="true"
                      className="text-2xl md:text-3xl font-bold text-[#0a0a0a] tracking-tight"
                    >
                      <Link
                        href={`/work/${project.slug}`}
                        className="hover:text-[#e11d48] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p
                      data-tf-work-meta="true"
                      className="text-sm sm:text-base text-[#71717a] leading-relaxed line-clamp-2 sm:line-clamp-none"
                    >
                      {project.summary}
                    </p>

                    {Array.isArray(project.results) && project.results.length > 0 ? (
                      <div
                        data-tf-work-meta="true"
                        className="grid grid-cols-2 gap-4 py-4 border-y border-[#e4e4e7]"
                      >
                        {project.results.slice(0, 2).map((res, rIdx) => (
                          <div key={rIdx} className="flex flex-col">
                            <span className="text-xl sm:text-2xl font-bold text-[#0a0a0a] tracking-tight">
                              {res.value}
                            </span>
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#71717a] mt-0.5">
                              {res.metric}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : project.deliverables && project.deliverables.length > 0 ? (
                      <div
                        data-tf-work-meta="true"
                        className="py-3.5 border-y border-[#e4e4e7]"
                      >
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717a] block mb-2">
                          Key Deliverables
                        </span>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                          {project.deliverables.slice(0, 2).map((item, dIdx) => (
                            <li
                              key={dIdx}
                              className="text-xs sm:text-sm font-medium text-[#0a0a0a] leading-snug"
                            >
                              • {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <div data-tf-work-meta="true" className="pt-1 sm:pt-2">
                      <ButtonLink href={`/work/${project.slug}`} variant="primary" size="md">
                        View Case Study <ArrowRight className="w-4 h-4 ml-1.5" />
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 10. LATEST INSIGHTS — Concise Editorial Publication Preview */}
        {homeArticles.length > 0 && (
          <section
            id="latest-insights"
            className="py-20 sm:py-24 md:py-32 bg-white border-b border-[#e4e4e7] overflow-x-clip"
          >
            <Container size="default">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
                <div className="max-w-xl">
                  <p
                    data-tf-insights-eyebrow="true"
                    className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2"
                  >
                    Insights &amp; Articles
                  </p>
                  <h2
                    aria-label="Ideas That Move Businesses Forward."
                    className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a] leading-[1.1]"
                  >
                    <span className="block overflow-hidden pb-1">
                      <span data-tf-insights-heading="true" className="block will-change-transform">
                        Ideas That Move Businesses Forward.
                      </span>
                    </span>
                  </h2>
                  <p
                    data-tf-insights-intro="true"
                    className="text-sm sm:text-base text-[#52525b] mt-3 leading-relaxed"
                  >
                    Practical thinking on branding, websites, search visibility, and workflow
                    automation for modern teams.
                  </p>
                </div>
                <div data-tf-insights-cta="true" className="shrink-0">
                  <ButtonLink
                    href="/insights"
                    variant="outline"
                    size="md"
                    className="whitespace-nowrap"
                  >
                    Explore All Insights →
                  </ButtonLink>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#e4e4e7] divide-y md:divide-y-0 md:divide-x divide-[#e4e4e7]">
                {homeArticles.slice(0, 3).map((article) => (
                  <article
                    key={article.id}
                    data-tf-insights-card="true"
                    className="py-8 md:py-10 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-5 group"
                  >
                    <div className="flex flex-col gap-4">
                      <Link
                        href={`/insights/${article.slug}`}
                        className="relative aspect-[16/10] w-full overflow-hidden border border-[#e4e4e7] bg-[#fafafa] block"
                      >
                        <div className="absolute inset-0">
                          <ImageWrapper
                            src={article.coverImage}
                            alt={article.imageAlt}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            containerClassName="w-full h-full border-none rounded-none"
                            className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                          />
                        </div>
                      </Link>

                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold uppercase tracking-wider text-[#e11d48] truncate">
                          {article.category}
                        </span>
                        <span className="text-[#71717a] font-medium whitespace-nowrap shrink-0">
                          {article.readingTime} min read
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-[#0a0a0a] tracking-tight leading-snug">
                        <Link
                          href={`/insights/${article.slug}`}
                          className="hover:text-[#e11d48] transition-colors"
                        >
                          {article.title}
                        </Link>
                      </h3>

                      <p className="text-sm text-[#52525b] leading-relaxed line-clamp-2 sm:line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#f4f4f5]">
                      <Link
                        href={`/insights/${article.slug}`}
                        className="text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] group-hover:text-[#e11d48] transition-colors inline-flex items-center gap-1.5"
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
        )}

        {/* 11. CLOSING CTA — Focal Radial Glow + Layered Line Mask Arrival */}
        <ClosingCtaSection whatsappUrl={whatsappUrl} />
      </div>
    </GlobalLayout>
  );
}
