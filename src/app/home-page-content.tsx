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
  Sparkles,
  CheckCircle2,
  MessageCircle
} from "lucide-react";
import { Container } from "../components/container";
import { ButtonLink } from "../components/button-link";
import { ImageWrapper } from "../components/image-wrapper";
import { GlobalLayout } from "../components/global-layout";
import { HeroReveal, HeroSupport } from "../components/hero-reveal";
import { Reveal } from "../components/reveal";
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

  return (
    <GlobalLayout>
      {/* 1. HERO SECTION — Editorial Masked Line Reveal (PDF Section 03 - Hero) */}
      <section className="min-h-[calc(100svh-72px)] sm:min-h-[calc(100vh-72px)] max-h-[950px] flex flex-col justify-center py-8 sm:py-12 md:py-16 lg:py-20 bg-white border-b border-[#e4e4e7] relative overflow-hidden">
        {/* Subtle Ambient Radial Glow Orb */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] md:w-[800px] h-[500px] sm:h-[700px] md:h-[800px] bg-gradient-to-tr from-[#f4f4f5] to-white rounded-full blur-[100px] -z-10 opacity-60 pointer-events-none" 
          aria-hidden="true" 
        />

        <Container size="default" className="text-center flex flex-col items-center justify-center my-auto relative z-10 px-4 sm:px-6 md:px-8">
          {/* Editorial Line-Mask Hero Headline from Client PDF */}
          <HeroReveal
            as="h1"
            headingClassName="text-[1.85rem] min-[360px]:text-[2.1rem] min-[400px]:text-[2.4rem] min-[480px]:text-[2.85rem] sm:text-[3.75rem] md:text-[4.5rem] lg:text-[5.25rem] xl:text-[6rem] 2xl:text-[6.75rem] font-bold tracking-tighter leading-[1.04] mb-5 sm:mb-6 md:mb-8 max-w-6xl mx-auto"
            baseDelay={80}
            staggerInterval={24}
            lines={[
              { text: "Build Your Brand.", className: "text-[#0a0a0a] whitespace-nowrap" },
              { text: "Create Demand.", className: "text-[#d4d4d8] whitespace-nowrap" },
              { text: "Grow With Purpose.", className: "text-[#d4d4d8] whitespace-nowrap" },
            ]}
          />

          {/* Supporting content — coordinated entrance resolving right after headline */}
          <HeroSupport delay={780} className="flex flex-col items-center gap-6 sm:gap-8 w-full">
            <p className="text-sm sm:text-base md:text-lg text-[#52525b] font-normal max-w-[320px] sm:max-w-[420px] md:max-w-xl lg:max-w-2xl mx-auto leading-relaxed">
              We help businesses move forward with strategic marketing, compelling content, stronger branding and digital experiences built to turn attention into opportunity.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8 w-full sm:w-auto">
              <ButtonLink 
                href="/contact" 
                variant="primary" 
                size="lg" 
                className="w-auto min-w-[200px] sm:min-w-0 px-7 sm:px-9 md:px-10 py-3.5 sm:py-4 rounded-full bg-[#0a0a0a] hover:bg-[#e11d48] text-white font-medium text-sm sm:text-base shadow-lg shadow-black/10 hover:shadow-red-500/20 transition-all duration-300"
              >
                Let&apos;s Talk About Growth
              </ButtonLink>
              <Link 
                href="/solutions" 
                className="fz-link-underline text-sm sm:text-base md:text-lg font-medium text-[#0a0a0a] hover:text-[#e11d48] transition-colors py-2 px-2 inline-flex items-center"
              >
                Explore Our Services
              </Link>
            </div>
          </HeroSupport>
        </Container>
      </section>

      {/* 2. INTRO SECTION (PDF Section 03 - Intro Section) */}
      <section className="py-24 md:py-36 bg-[#fafafa] border-b border-[#e4e4e7]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 5 Columns: Reveal heading from the left */}
            <Reveal variant="slideLeft" className="lg:col-span-5 flex flex-col gap-3">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48]">
                About Triads Future
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a] leading-tight">
                Growth Is More Than Being Seen.
              </h2>
            </Reveal>

            {/* Right 7 Columns: Introductory paragraph and core messaging pillars */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <Reveal variant="slideLeft" delay={1}>
                <p className="text-lg text-[#71717a] leading-relaxed">
                  Your business deserves more than disconnected marketing activities. Triads Future brings strategy, creative execution and digital solutions together to help your brand communicate clearly, reach the right people and create meaningful opportunities. We work to understand your business first—then build the right combination of services around your goals.
                </p>
              </Reveal>

              <div className="border-t border-[#e4e4e7] divide-y divide-[#e4e4e7] mt-2">
                <Reveal variant="slideLeft" delay={2}>
                  <div className="py-4 md:py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 md:gap-8 items-baseline">
                    <span className="text-sm font-bold text-[#e11d48] sm:col-span-5 leading-snug">
                      01. Strategy Before Activity
                    </span>
                    <p className="text-sm text-[#52525b] sm:col-span-7 leading-relaxed">
                      Campaigns and content have a clear commercial purpose connected to measurable business objectives.
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="slideLeft" delay={3}>
                  <div className="py-4 md:py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 md:gap-8 items-baseline">
                    <span className="text-sm font-bold text-[#e11d48] sm:col-span-5 leading-snug">
                      02. Creativity That Communicates
                    </span>
                    <p className="text-sm text-[#52525b] sm:col-span-7 leading-relaxed">
                      Design and messaging are clear, memorable and relevant to the customers you genuinely want to attract.
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="slideLeft" delay={4}>
                  <div className="py-4 md:py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 md:gap-8 items-baseline">
                    <span className="text-sm font-bold text-[#e11d48] sm:col-span-5 leading-snug">
                      03. One Connected Digital Presence
                    </span>
                    <p className="text-sm text-[#52525b] sm:col-span-7 leading-relaxed">
                      Branding, content, website and campaigns work together as one cohesive customer acquisition engine.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>

          {/* Centered CTA below the two-column content */}
          <Reveal variant="fadeUp" delay={5} className="mt-12 sm:mt-16 flex justify-center w-full">
            <ButtonLink href="/about" variant="outline" size="sm">
              Discover Triads Future →
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      {/* 3. SERVICES OVERVIEW (PDF Section 03 - Services Overview) */}
      <section className="py-24 md:py-32 bg-[#0a0a0a] text-white border-b border-[#18181b]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Heading & Summary from left */}
            <Reveal variant="slideLeft" className="lg:col-span-5 flex flex-col gap-4">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48]">
                Services Overview
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                Everything Your Brand Needs to Move Forward.
              </h2>
              <p className="text-base sm:text-lg text-[#a1a1aa] leading-relaxed font-normal">
                From building your identity to creating campaigns and digital experiences, we bring the pieces of your growth journey together.
              </p>
              <div className="pt-4">
                <ButtonLink 
                  href="/solutions" 
                  variant="outline" 
                  size="md" 
                  className="text-white border-[#27272a] hover:bg-[#e11d48] hover:border-[#e11d48] hover:text-white"
                >
                  View All Services →
                </ButtonLink>
              </div>
            </Reveal>

            {/* Right Column: Sequenced capability rows from left */}
            <div className="lg:col-span-7 flex flex-col border-t border-[#27272a] divide-y divide-[#27272a]">
              <Reveal variant="slideLeft" delay={1}>
                <div className="py-7 flex flex-col gap-2.5">
                  <div className="flex items-center gap-3">
                    <Compass className="w-5 h-5 text-[#e11d48]" />
                    <h3 className="text-xl font-bold text-white tracking-tight">Digital Marketing Strategy</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed pl-8">
                    Plan and execute marketing activities with a clear commercial objective, aligning audience, content and campaign priorities.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="slideLeft" delay={2}>
                <div className="py-7 flex flex-col gap-2.5">
                  <div className="flex items-center gap-3">
                    <Share2 className="w-5 h-5 text-[#e11d48]" />
                    <h3 className="text-xl font-bold text-white tracking-tight">Social Media &amp; Content</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed pl-8">
                    Create content that builds awareness, trust and genuine audience connection across Instagram, LinkedIn and Facebook.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="slideLeft" delay={3}>
                <div className="py-7 flex flex-col gap-2.5">
                  <div className="flex items-center gap-3">
                    <Target className="w-5 h-5 text-[#e11d48]" />
                    <h3 className="text-xl font-bold text-white tracking-tight">Performance Advertising</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed pl-8">
                    Run targeted Meta and Google campaigns designed to generate measurable enquiries, leads and conversions with transparent ad spend.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="slideLeft" delay={4}>
                <div className="py-7 flex flex-col gap-2.5">
                  <div className="flex items-center gap-3">
                    <Search className="w-5 h-5 text-[#e11d48]" />
                    <h3 className="text-xl font-bold text-white tracking-tight">Search Engine Optimization (SEO)</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed pl-8">
                    Strengthen discoverability when customers in Kerala and beyond search for your products, services or business expertise.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="slideLeft" delay={5}>
                <div className="py-7 flex flex-col gap-2.5">
                  <div className="flex items-center gap-3">
                    <Monitor className="w-5 h-5 text-[#e11d48]" />
                    <h3 className="text-xl font-bold text-white tracking-tight">Website Design &amp; Development</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed pl-8">
                    Create responsive, useful and conversion-focused websites that explain your services, strengthen trust and capture leads.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="slideLeft" delay={6}>
                <div className="py-7 flex flex-col gap-2.5">
                  <div className="flex items-center gap-3">
                    <Cpu className="w-5 h-5 text-[#e11d48]" />
                    <h3 className="text-xl font-bold text-white tracking-tight">AI &amp; Business Automation</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed pl-8">
                    Simplify repetitive workflows, speed up customer enquiry responses, and improve daily business efficiency.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. PROCESS (PDF Section 03 & 08 - Process & Engagement Model) */}
      <section className="py-24 md:py-36 bg-white border-b border-[#e4e4e7]">
        <Container size="default">
          <Reveal variant="slideLeft" className="max-w-3xl mb-16">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2">
              Our Process
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a]">
              Clear Thinking. Creative Execution. Continuous Improvement.
            </h2>
            <p className="text-base sm:text-lg text-[#71717a] mt-4 leading-relaxed">
              From first conversation to sustained growth, our five-step process ensures clarity at every stage.
            </p>
          </Reveal>

          <div className="border-t border-[#e4e4e7]">
            {[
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
            ].map((step, idx) => (
              <Reveal key={idx} variant="fadeUp" delay={idx + 1} as="div">
                <div 
                  className="py-10 md:py-12 border-b border-[#e4e4e7] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-baseline"
                >
                  <div className="md:col-span-2">
                    <span className="text-3xl md:text-4xl font-normal text-[#71717a] fz-scroll-num">
                      {step.num}
                    </span>
                  </div>
                  <div className="md:col-span-3">
                    <h3 className="text-xl md:text-2xl font-bold text-[#0a0a0a] tracking-tight">
                      {step.title}
                    </h3>
                  </div>
                  <div className="md:col-span-7">
                    <p className="text-sm md:text-base text-[#52525b] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. WHY TRIADS FUTURE (PDF Section 03 - Why Triads Future) */}
      <section className="py-24 md:py-36 bg-[#fafafa] border-b border-[#e4e4e7]">
        <Container size="default">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
            <Reveal variant="slideLeft" className="flex flex-col gap-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48]">
                Why Triads Future
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a0a0a]">
                A Partner That Thinks Beyond the Post.
              </h2>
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

            <Reveal variant="slideRight" delay={1} className="flex flex-col md:border-l md:border-[#e4e4e7] md:pl-10 lg:pl-14 pt-8 md:pt-0 border-t md:border-t-0 border-[#e4e4e7]">
              <div className="pb-6 border-b border-[#e4e4e7] flex flex-col gap-3">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48]">
                  Our Commitment
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a0a0a] leading-tight">
                  Clear communication. Thoughtful execution.
                </h3>
              </div>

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
        </Container>
      </section>

      {/* 6. WHO WE HELP (PDF Section 03 & 06 - Who We Help / Industries) */}
      <section className="py-20 md:py-28 bg-white border-b border-[#e4e4e7]">
        <Container size="default">
          <Reveal variant="slideLeft" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-1">
                Who We Help
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0a0a0a]">
                Built for Businesses With Ambition.
              </h2>
              <p className="text-sm sm:text-base text-[#71717a] mt-2 max-w-2xl">
                We work with businesses across different industries and growth stages—from new ventures establishing their presence to established companies improving how they market and communicate.
              </p>
            </div>
            <ButtonLink href="/contact" variant="outline" size="sm">
              Find the Right Solution →
            </ButtonLink>
          </Reveal>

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
      </section>

      {/* 7. CORE CAPABILITIES (PDF Section 05 - Services Master Breakdown) */}
      <section className="py-24 md:py-36 bg-[#fafafa] border-b border-[#e4e4e7]">
        <Container size="default">
          <Reveal variant="slideLeft" className="max-w-2xl mb-16">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2">
              Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a]">
              Dedicated marketing and digital services shaped around your goals.
            </h2>
          </Reveal>

          <div className="border-t border-[#e4e4e7] divide-y divide-[#e4e4e7]">
            {[
              { Icon: Compass, title: "Digital Marketing Strategy", href: "/solutions#digital-marketing-strategy", desc: "Digital marketing plans bringing your brand, audience, content and campaign objectives into clear alignment." },
              { Icon: Share2, title: "Social Media Marketing & Management", href: "/solutions#social-media-marketing", desc: "Purposeful, consistent social media content communicating value and building active audience connection." },
              { Icon: Target, title: "Performance Advertising", href: "/solutions#performance-advertising", desc: "Targeted paid Meta and Google campaigns designed to generate measurable pathways to enquiries and sales." },
              { Icon: Search, title: "Search Engine Optimization (SEO)", href: "/solutions#search-engine-optimization", desc: "Long-term search visibility foundations through keyword research, on-page optimization, and local SEO." },
              { Icon: Video, title: "Content Marketing & Video Production", href: "/solutions#content-marketing-video", desc: "Engaging content ideas, reels, and video concepts that tell your story and give people a reason to care." },
              { Icon: Layers, title: "Branding & Creative Design", href: "/solutions#branding-creative-design", desc: "Visual identity, logo design, and marketing communications that make your brand look consistent and memorable." },
              { Icon: Monitor, title: "Website Design & Development", href: "/solutions#website-design-development", desc: "Responsive, modern websites that explain your services, strengthen trust, and convert visitors into enquiries." },
              { Icon: Cpu, title: "AI & Business Automation", href: "/solutions#ai-business-automation", desc: "Practical automation opportunities and workflows that reduce manual tasks and speed up customer responses." },
            ].map(({ Icon, title, href, desc }, idx) => (
              <Reveal key={idx} variant="slideLeft" delay={idx + 1} as="div">
                <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
                  <div className="md:col-span-4 flex items-center gap-3">
                    <Icon className="w-5 h-5 text-[#e11d48]" />
                    <h3 className="text-xl font-bold text-[#0a0a0a] tracking-tight">{title}</h3>
                  </div>
                  <p className="md:col-span-6 text-sm text-[#52525b] leading-relaxed">{desc}</p>
                  <div className="md:col-span-2 md:text-right">
                    <Link href={href} className="text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] hover:text-[#e11d48] transition-colors inline-flex items-center gap-1.5 fz-link-underline">
                      <span>Learn more</span> <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. OUR VALUES (PDF Section 04 - Values) */}
      <section className="py-24 md:py-36 bg-white border-b border-[#e4e4e7]">
        <Container size="default">
          <Reveal variant="fadeUp" className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2">
              Our Values
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a]">
              The principles guiding our work every day.
            </h2>
          </Reveal>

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
      <section className="py-24 md:py-36 bg-[#fafafa] border-b border-[#e4e4e7]">
        <Container size="default">
          <Reveal variant="slideLeft" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#e11d48] mb-2">
                Featured Work
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0a0a0a]">
                Ideas in Action.
              </h2>
              <p className="text-sm sm:text-base text-[#71717a] mt-2">
                Explore selected work showing how strategy, creativity and execution come together—without unsupported performance claims.
              </p>
            </div>
            <ButtonLink href="/work" variant="primary" size="md">
              Explore Our Work →
            </ButtonLink>
          </Reveal>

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
                    {((Array.isArray(project.results) ? project.results : []) as {metric: string, value: string}[]).slice(0, 2).map((res, rIdx) => (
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

      {/* 10. CLOSING CTA (PDF Section 03 - Closing CTA) */}
      <section className="relative py-28 md:py-40 bg-white overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[700px] h-[300px] md:h-[400px] bg-gradient-to-tr from-[#e11d48]/5 to-transparent blur-[100px] pointer-events-none -z-0" />
        <Container size="narrow" className="relative z-10 text-center flex flex-col items-center">
          <Reveal variant="fadeUp" className="flex flex-col items-center gap-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0a0a0a] leading-[1.08] max-w-2xl">
              <span className="block">Ready to Make Your</span>
              <span className="block text-[#e11d48]">Next Move?</span>
            </h2>
            <p className="text-lg text-[#52525b] leading-relaxed max-w-xl font-normal">
              Tell us where your business is today and where you want to go. We’ll help you explore the right next steps.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto">
              <ButtonLink 
                href="/contact" 
                variant="primary" 
                size="lg" 
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#0a0a0a] hover:bg-[#e11d48] text-white font-medium text-base shadow-sm"
              >
                Start a Conversation
              </ButtonLink>
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-[#e4e4e7] bg-white text-[#0a0a0a] hover:border-[#0a0a0a] hover:text-[#e11d48] font-medium text-base transition-all duration-300 shadow-sm"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </Reveal>
        </Container>
      </section>
    </GlobalLayout>
  );
}
