import * as React from "react";
import type { Metadata } from "next";
import { GlobalLayout } from "../../components/global-layout";
import { Container } from "../../components/container";
import { settings } from "../../mock/settings";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description: "Terms and commercial conditions governing Triads Future engagements.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <GlobalLayout>
      <section className="relative pt-12 sm:pt-16 md:pt-20 pb-20 md:pb-28 bg-[#000000] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[260px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.1)_0%,transparent_72%)] blur-3xl z-0"
        />
        <Container className="max-w-3xl relative z-10">
          <header className="mb-12 border-b border-white/[0.1] pb-8">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#1677FF]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#00B7FF]">
                Commercial Governance
              </span>
            </div>
            <h1 className="tf-hero-heading-font text-[2.25rem] min-[380px]:text-[2.75rem] min-[440px]:text-[3.25rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tighter text-white leading-[1.02]">
              Terms & Conditions
            </h1>
            <p className="text-[#D4D4D8] text-base sm:text-lg leading-relaxed mt-4 font-normal">
              Last updated: August 2026. General terms governing engagement, intellectual property, and service delivery.
            </p>
          </header>

          <article className="space-y-10 text-base text-[#D4D4D8] leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">1. Engagement Model</h2>
              <p>
                Triads Future operates on structured commercial agreements defined in mutual Statements of Work (SOW). All engagements are scope- and outcome-based, delivered in structured milestones with transparent deliverables.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">2. 100% Client Deliverable Ownership</h2>
              <p>
                Upon final settlement of engagement fees, clients retain 100% ownership of all creative assets, branding collateral, website code, and campaign materials developed for their project.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">3. Professional Standards</h2>
              <p>
                We execute marketing campaigns, design systems, and digital platforms using verified industry standards to ensure long-term brand equity and sustainable growth without proprietary vendor lock-in.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">4. Confidentiality</h2>
              <p>
                Both parties agree to treat proprietary technical, creative, and commercial data exchanged during consultations and project delivery as strictly confidential under binding non-disclosure terms.
              </p>
            </section>

            <section className="space-y-3 border-t border-white/[0.1] pt-8">
              <h2 className="text-xl md:text-2xl font-bold text-white">5. Commercial Inquiries</h2>
              <p>
                For questions regarding engagement terms or specific legal agreements, please reach out to{" "}
                <a href={`mailto:${settings.email}`} className="text-[#00B7FF] font-medium underline hover:text-white">
                  {settings.email}
                </a>.
              </p>
              <p className="text-xs text-[#a1a1aa] pt-3">
                Typography credit: &ldquo;Evil Empire&rdquo; display typeface by Tup Wanders (used under Creative Commons Attribution).
              </p>
            </section>
          </article>
        </Container>
      </section>
    </GlobalLayout>
  );
}
