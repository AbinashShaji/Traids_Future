/**
 * FILE: src/app/home-page-content.tsx
 *
 * Home page following FinZave line-border architecture and client content brief.
 * Source of truth: Triads_Future_Website_Content_Development_Brief.pdf (Section 03)
 *
 * - Strict preservation of existing layout, components, responsive classes and animations.
 * - All copy, headlines, CTAs, and sections aligned with the client brief.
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
  Sparkles
} from "lucide-react";
import { Container } from "../components/container";
import { ButtonLink } from "../components/button-link";
import { ImageWrapper } from "../components/image-wrapper";
import { GlobalLayout } from "../components/global-layout";
import { HeroSection } from "../components/hero-section";
import { Reveal } from "../components/reveal";
import {
  InteractiveDarkList,
  getDarkRowTextClasses,
  getShowcaseRowTextClasses,
} from "../components/interactive-dark-showcase";
import { ClosingCtaSection } from "../components/closing-cta-section";
import { TypewriterHeading } from "../components/typewriter-heading";
import { ReversibleRevealProvider } from "../providers/reversible-reveal-context";
import { useSectionPolarityTransitions } from "../hooks/use-hero-to-about-transition";
import { useSectionReversibleReveals } from "../hooks/use-section-reversible-reveals";
import { cn } from "../utils/cn";
import { type Project } from "@/mock/projects";
import { type Testimonial } from "@/mock/testimonials";
import { type Article as BlogPost } from "@/mock/articles";
import { settings } from "@/mock/settings";

interface HomePageContentProps {
  featuredProjects?: Project[];
  featuredTestimonials?: Testimonial[];
  featuredArticle?: BlogPost | null;
  projects?: Project[];
  testimonials?: Testimonial[];
  articles?: BlogPost[];
}

export default function HomePageContent(props: HomePageContentProps) {
  const projects = props.featuredProjects || props.projects || [];
  const whatsappUrl = settings.whatsapp
    ? `https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(settings.whatsappPrefilledMessage)}`
    : `https://wa.me/?text=${encodeURIComponent(settings.whatsappPrefilledMessage)}`;

  const sectionsRootRef = React.useRef<HTMLDivElement>(null);
  useSectionPolarityTransitions(sectionsRootRef);
  useSectionReversibleReveals(sectionsRootRef);

  return (
    <GlobalLayout>
      <div ref={sectionsRootRef} className="w-full flex flex-col">
        {/* 1. HERO SECTION (#FFFFFF -> #0A0A0A Polarity Bridge) */}
        <HeroSection />

        <ReversibleRevealProvider>
          {/* 2. INTRO SECTION — Dark Theme (#0A0A0A -> #FFFFFF Polarity Bridge into Our Process) */}
          <section
            id="about-triads-future"
            data-tf-rev-section="true"
            className="relative py-24 md:py-36 bg-[#0a0a0a] text-white overflow-hidden"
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
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left 5 Columns: Eyebrow + Typewriter Heading */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                <Reveal variant="slideLeft">
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48]">
                    About Triads Future
                  </p>
                </Reveal>
                <TypewriterHeading
                  text="Growth Is More Than Being Seen."
                  className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight"
                />
              </div>

              {/* Right 7 Columns: Introductory paragraph and core messaging pillars */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <Reveal variant="slideLeft" delay={1}>
                  <p className="text-lg text-[#d4d4d8] leading-relaxed">
                    Your business deserves more than disconnected marketing activities. Triads Future brings strategy, creative execution and digital solutions together to help your brand communicate clearly, reach the right people and create meaningful opportunities. We work to understand your business first—then build the right combination of services around your goals.
                  </p>
                </Reveal>

                <div className="border-t border-[#27272a] divide-y divide-[#27272a] mt-2">
                  <Reveal variant="slideLeft" delay={2}>
                    <div className="py-4 md:py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 md:gap-8 items-baseline">
                      <span className="text-sm font-bold text-[#e11d48] sm:col-span-5 leading-snug">
                        01. Strategy Before Activity
                      </span>
                      <p className="text-sm text-[#a1a1aa] sm:col-span-7 leading-relaxed">
                        Campaigns and content have a clear commercial purpose connected to measurable business objectives.
                      </p>
                    </div>
                  </Reveal>

                  <Reveal variant="slideLeft" delay={3}>
                    <div className="py-4 md:py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 md:gap-8 items-baseline">
                      <span className="text-sm font-bold text-[#e11d48] sm:col-span-5 leading-snug">
                        02. Creativity That Communicates
                      </span>
                      <p className="text-sm text-[#a1a1aa] sm:col-span-7 leading-relaxed">
                        Design and messaging are clear, memorable and relevant to the customers you genuinely want to attract.
                      </p>
                    </div>
                  </Reveal>

                  <Reveal variant="slideLeft" delay={4}>
                    <div className="py-4 md:py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 md:gap-8 items-baseline">
                      <span className="text-sm font-bold text-[#e11d48] sm:col-span-5 leading-snug">
                        03. One Connected Digital Presence
                      </span>
                      <p className="text-sm text-[#a1a1aa] sm:col-span-7 leading-relaxed">
                        Branding, content, website and campaigns work together as one cohesive customer acquisition engine.
                      </p>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>

            {/* Centered CTA below the two-column content */}
            <Reveal variant="fadeUp" delay={5} className="mt-12 sm:mt-16 flex justify-center w-full">
              <ButtonLink
                href="/about"
                variant="secondary"
                size="sm"
                className="bg-white text-[#0a0a0a] border-white hover:bg-[#e11d48] hover:text-white hover:border-[#f43f5e] shadow-[0_4px_18px_rgba(255,255,255,0.08)] hover:shadow-[0_6px_22px_-2px_rgba(225,29,72,0.45)]"
              >
                Discover Triads Future →
              </ButtonLink>
            </Reveal>
            </Container>
          </div>
        </section>

      {/* 3. PROCESS (PDF Section 03 & 08 - Process & Engagement Model — Light Theme #FFFFFF + Full-Width Crimson #E11D48 Hover/Tap) */}
      <section
        id="our-process"
        data-tf-rev-section="true"
        className="py-24 md:py-36 bg-white text-[#0a0a0a] border-b border-[#e4e4e7] overflow-x-clip"
      >
        <Container size="default">
          <div className="max-w-3xl mb-16">
            <Reveal variant="slideLeft">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2">
                Our Process
              </p>
            </Reveal>
            <TypewriterHeading
              text="Clear Thinking. Creative Execution. Continuous Improvement."
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a] leading-tight"
            />
            <Reveal variant="fadeUp" delay={1}>
              <p className="text-base sm:text-lg text-[#52525b] mt-4 leading-relaxed font-normal">
                From first conversation to sustained growth, our five-step process ensures clarity at every stage.
              </p>
            </Reveal>
          </div>
        </Container>

        <InteractiveDarkList
          fullBleed
          surface="light"
          activeTheme="crimson"
          revealVariant="fadeUp"
          rowTestIdPrefix="process"
          items={[
            {
              num: "01",
              title: "Understand",
              desc: "Learn about your business, target audience, current marketing channels and commercial goals.",
            },
            {
              num: "02",
              title: "Plan",
              desc: "Define the strategy, deliverables, timeline, milestones, channel priorities and success measures.",
            },
            {
              num: "03",
              title: "Create",
              desc: "Develop strategic campaigns, content calendars, distinctive brand assets, or digital web experiences.",
            },
            {
              num: "04",
              title: "Launch",
              desc: "Publish, deploy or activate the work with agreed setup, quality checks and client approvals.",
            },
            {
              num: "05",
              title: "Improve",
              desc: "Review campaign performance, audience feedback, and available data to identify continuous refinements.",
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
                <div className="py-9 md:py-11 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-baseline">
                  <div className="md:col-span-2">
                    <span className={textCls.num}>{step.num}</span>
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
      </section>

      {/* 5. WHY TRIADS FUTURE (PDF Section 03 - Why Triads Future) */}
      <section
        id="why-triads-future"
        data-tf-rev-section="true"
        className="py-24 md:py-36 bg-[#fafafa] border-b border-[#e4e4e7]"
      >
        <Container size="default">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="flex flex-col gap-5">
              <Reveal variant="slideLeft">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48]">
                  Why Triads Future
                </p>
              </Reveal>
              <TypewriterHeading
                text="A Partner That Thinks Beyond the Post."
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a0a0a]"
              />
              <Reveal variant="slideLeft" delay={1} className="flex flex-col gap-5">
                <p className="text-base text-[#52525b] leading-relaxed">
                  We work to understand your business first—then build the right combination of services around your goals.
                </p>
                <ul className="space-y-4 pt-2">
                  {[
                    { title: "Business-first thinking", desc: "We start with your commercial goals, audience, and challenges before recommending tactics." },
                    { title: "Connected execution", desc: "Branding, content, campaigns and website work together as one cohesive system." },
                    { title: "Creative with purpose", desc: "Every creative asset communicates something meaningful and relevant to your customer." },
                    { title: "Practical collaboration", desc: "Clear process, honest communication, transparent scopes, and predictable next steps." },
                    { title: "Adaptable solutions", desc: "Services shaped around your business stage, team capabilities, and realistic budget." },
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#0a0a0a]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e11d48] mt-2 shrink-0" />
                      <div>
                        <strong className="font-bold">{item.title}</strong> — <span className="text-[#52525b]">{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="flex flex-col md:border-l md:border-[#e4e4e7] md:pl-10 lg:pl-14 pt-8 md:pt-0 border-t md:border-t-0 border-[#e4e4e7]">
              <div className="pb-6 border-b border-[#e4e4e7] flex flex-col gap-3">
                <Reveal variant="slideRight">
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48]">
                    Our Commitment
                  </p>
                </Reveal>
                <TypewriterHeading
                  as="h3"
                  text="Clear communication. Thoughtful execution."
                  stepSec={0.068}
                  charDurationSec={0.15}
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a0a0a] leading-tight"
                />
              </div>

              <Reveal variant="slideRight" delay={1}>
                <div className="py-6 space-y-4">
                  <p className="text-base text-[#52525b] leading-relaxed">
                    Clear communication, defined scope and thoughtful execution are central to how we work. We aim to make every project understandable—from what we recommend to what we deliver and what happens next.
                  </p>
                  <p className="text-sm text-[#52525b] leading-relaxed">
                    Whether your business needs to improve its social media presence, launch a targeted campaign, strengthen its brand identity, build a website or develop a lead-generation approach, Triads Future helps bring the pieces together.
                  </p>
                </div>

                <div className="pt-6 border-t border-[#e4e4e7]">
                  <ButtonLink href="/contact" variant="primary" size="md">
                    Discuss Your Growth Goals →
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. WHO WE HELP (#FFFFFF -> #0A0A0A Polarity Bridge into Capabilities) */}
      <section
        id="who-we-help"
        data-tf-rev-section="true"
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
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <Reveal variant="slideLeft">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-1">
                  Who We Help
                </p>
              </Reveal>
              <TypewriterHeading
                text="Built for Businesses With Ambition."
                className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0a0a0a]"
              />
              <Reveal variant="fadeUp" delay={1}>
                <p className="text-sm sm:text-base text-[#71717a] mt-2 max-w-2xl">
                  We work with businesses across different industries and growth stages—from new ventures establishing their presence to established companies improving how they market and communicate.
                </p>
              </Reveal>
            </div>
            <Reveal variant="fadeUp" delay={1}>
              <ButtonLink
                href="/contact"
                variant="primary"
                size="sm"
                className="bg-[#0a0a0a] hover:bg-[#e11d48] text-white"
              >
                Find the Right Solution →
              </ButtonLink>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#e4e4e7] divide-y sm:divide-y-0 sm:divide-x divide-[#e4e4e7] py-8">
            {[
              { audience: "Manufacturing & Industrial", detail: "Show factory capabilities, products, processes, quality, and B2B commercial value." },
              { audience: "Interior, Construction & Home", detail: "Showcase finished projects, craftsmanship, transformations, and local enquiry campaigns." },
              { audience: "Professional & Local Services", detail: "Clarify service value, build credibility, explain expertise, and improve local discovery." },
              { audience: "Retail & E-commerce", detail: "Product storytelling, promotions, catalogues, paid campaigns, and conversion web experiences." },
            ].map((p, idx) => (
              <Reveal key={idx} variant="fadeUp" delay={idx + 1} className="py-4 sm:py-0 px-4 sm:px-6 flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#e11d48]">Sector 0{idx + 1}</span>
                <span className="text-base font-bold text-[#0a0a0a]">{p.audience}</span>
                <span className="text-xs text-[#71717a] leading-relaxed">{p.detail}</span>
              </Reveal>
            ))}
          </div>
          </Container>
        </div>
      </section>

      {/* 7. CORE CAPABILITIES (#0A0A0A -> #FFFFFF Polarity Bridge into Our Values) */}
      <section
        id="our-capabilities"
        data-tf-rev-section="true"
        className="relative py-24 md:py-36 bg-[#0a0a0a] text-white overflow-x-clip"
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
          <div className="max-w-2xl mb-16">
            <Reveal variant="slideLeft">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2">
                Capabilities
              </p>
            </Reveal>
            <TypewriterHeading
              text="Dedicated marketing and digital services shaped around your goals."
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight"
            />
          </div>
        </Container>

        <InteractiveDarkList
          fullBleed
          activeTheme="crimsonSilver"
          revealVariant="slideLeft"
          rowTestIdPrefix="capability"
          items={[
            { Icon: Compass, title: "Digital Marketing Strategy", href: "/solutions#digital-marketing-strategy", desc: "Digital marketing plans bringing your brand, audience, content and campaign objectives into clear alignment." },
            { Icon: Share2, title: "Social Media Marketing & Management", href: "/solutions#social-media-marketing", desc: "Purposeful, consistent social media content communicating value and building active audience connection." },
            { Icon: Target, title: "Performance Advertising", href: "/solutions#performance-advertising", desc: "Targeted paid Meta and Google campaigns designed to generate measurable pathways to enquiries and sales." },
            { Icon: Search, title: "Search Engine Optimization (SEO)", href: "/solutions#search-engine-optimization", desc: "Long-term search visibility foundations through keyword research, on-page optimization, and local SEO." },
            { Icon: Video, title: "Content Marketing & Video Production", href: "/solutions#content-marketing-video", desc: "Engaging content ideas, reels, and video concepts that tell your story and give people a reason to care." },
            { Icon: Layers, title: "Branding & Creative Design", href: "/solutions#branding-creative-design", desc: "Visual identity, logo design, and marketing communications that make your brand look consistent and memorable." },
            { Icon: Monitor, title: "Website Design & Development", href: "/solutions#website-design-development", desc: "Responsive, modern websites that explain your services, strengthen trust, and convert visitors into enquiries." },
            { Icon: Cpu, title: "AI & Business Automation", href: "/solutions#ai-business-automation", desc: "Practical automation opportunities and workflows that reduce manual tasks and speed up customer responses." },
          ]}
          getKey={(item) => item.href}
          renderRow={({ Icon, title, href, desc }, _idx, isActive) => {
            const textCls = getDarkRowTextClasses(isActive, "crimsonSilver");
            return (
              <Container size="default" className="relative z-10">
                <div className="py-7 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
                  <div className="md:col-span-4 flex items-center gap-3">
                    <Icon className={textCls.icon} />
                    <h3 className={cn("text-xl font-bold tracking-tight", textCls.title)}>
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
      </section>

      {/* 8. OUR VALUES (PDF Section 04 - Values) */}
      <section
        id="our-values"
        data-tf-rev-section="true"
        className="py-24 md:py-36 bg-white border-b border-[#e4e4e7]"
      >
        <Container size="default">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Reveal variant="fadeUp">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2">
                Our Values
              </p>
            </Reveal>
            <TypewriterHeading
              text="The principles guiding our work every day."
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#e4e4e7] divide-y lg:divide-y-0 lg:divide-x divide-[#e4e4e7] py-8">
            {[
              { Icon: Target, title: "Purpose", desc: "Work with a clear objective. Every campaign, asset, and initiative connects to commercial goals." },
              { Icon: Sparkles, title: "Creativity", desc: "Find fresh ways to communicate. Make design and messaging clear, memorable, and relevant." },
              { Icon: ShieldCheck, title: "Integrity", desc: "Be completely honest about scope, timelines, transparent fees, and expected outcomes." },
              { Icon: Users, title: "Collaboration", desc: "Work closely with client teams, adapting solutions to their business stage and real needs." },
            ].map(({ Icon, title, desc }, idx) => (
              <Reveal key={idx} variant="fadeUp" delay={idx + 1} className="py-6 lg:py-0 px-4 lg:px-6 flex flex-col gap-3">
                <Icon className="w-5 h-5 text-[#e11d48]" />
                <h3 className="text-base font-bold text-[#0a0a0a]">{title}</h3>
                <p className="text-xs text-[#52525b] leading-relaxed">{desc}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. FEATURED WORK (PDF Section 03 & 07 - Featured Work / Ideas in Action) */}
      <section
        id="featured-work"
        data-tf-rev-section="true"
        className="py-24 md:py-36 bg-[#fafafa] border-b border-[#e4e4e7]"
      >
        <Container size="default">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-xl">
              <Reveal variant="slideLeft">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2">
                  Featured Work
                </p>
              </Reveal>
              <TypewriterHeading
                text="Ideas in Action."
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a]"
              />
              <Reveal variant="fadeUp" delay={1}>
                <p className="text-sm sm:text-base text-[#71717a] mt-2">
                  Explore selected work showing how strategy, creativity and execution come together—without unsupported performance claims.
                </p>
              </Reveal>
            </div>
            <Reveal variant="fadeUp" delay={1}>
              <ButtonLink href="/work" variant="primary" size="md">
                Explore Our Work →
              </ButtonLink>
            </Reveal>
          </div>

          <div className="divide-y divide-[#e4e4e7] border-t border-b border-[#e4e4e7]">
            {projects.slice(0, 2).map((project, idx) => (
              <div key={project.id} className="py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-center">
                <Reveal
                  variant={idx % 2 === 1 ? "slideRight" : "slideLeft"}
                  delay={1}
                  className={`lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden border border-[#e4e4e7] bg-white ${idx % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <Link href={`/work/${project.slug}`}>
                    <ImageWrapper
                      src={project.coverImage || ""}
                      alt={project.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      containerClassName="w-full h-full border-none rounded-none"
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                </Reveal>
                <Reveal
                  variant={idx % 2 === 1 ? "slideLeft" : "slideRight"}
                  delay={2}
                  className={`lg:col-span-6 flex flex-col gap-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#71717a]">{project.clientName}</span>
                    <span className="w-1 h-1 rounded-full bg-[#d4d4d8]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#e11d48]">{project.industry}</span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-[#0a0a0a] tracking-tight">
                    <Link href={`/work/${project.slug}`} className="hover:text-[#e11d48] transition-colors">
                      {project.title}
                    </Link>
                  </h3>

                  <p className="text-base text-[#71717a] leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#e4e4e7]">
                    {((Array.isArray(project.results) ? project.results : []) as { metric: string, value: string }[]).slice(0, 2).map((res, rIdx) => (
                      <div key={rIdx} className="flex flex-col">
                        <span className="text-xl sm:text-2xl font-bold text-[#0a0a0a] tracking-tight">{res.value}</span>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#71717a] mt-0.5">{res.metric}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <ButtonLink href={`/work/${project.slug}`} variant="primary" size="md">
                      Read Project Story <ArrowRight className="w-4 h-4 ml-1.5" />
                    </ButtonLink>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </section>
        </ReversibleRevealProvider>

      {/* 10. CLOSING CTA (PDF Section 03 - Closing CTA with Viewport Typewriter — Excluded from Reversible Scroll Reveals) */}
      <ClosingCtaSection whatsappUrl={whatsappUrl} />
      </div>
    </GlobalLayout>
  );
}
