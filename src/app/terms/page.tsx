import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GlobalLayout } from "../../components/global-layout";
import { Container } from "../../components/container";

export const metadata: Metadata = {
  title: "Terms & Conditions — Triads Future",
  description: "Terms and commercial conditions governing Triads Future engagements.",
};

export default function TermsPage() {
  return (
    <GlobalLayout>
      <section className="pt-10 sm:pt-12 md:pt-14 pb-20 md:pb-28 bg-white">
        <Container className="max-w-3xl">
          <div className="mb-6 sm:mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-[#71717a] hover:text-[#e11d48] transition-colors fz-link-underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Home</span>
            </Link>
          </div>

          <header className="mb-12 border-b border-[#e4e4e7] pb-8">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#e11d48]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#71717a]">
                Commercial Governance
              </span>
            </div>
            <h1 className="text-[2.25rem] min-[380px]:text-[2.75rem] min-[440px]:text-[3.25rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tighter text-[#0a0a0a] leading-[1.02]">
              Terms & Conditions
            </h1>
            <p className="text-[#52525b] text-base sm:text-lg leading-relaxed mt-4 font-normal">
              Last updated: August 2026. General terms governing engagement, intellectual property, and service delivery.
            </p>
          </header>

          <article className="space-y-10 text-base text-[#71717a] leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-[#0a0a0a]">1. Engagement Model</h2>
              <p>
                Triads Future operates on structured commercial agreements defined in mutual Statements of Work (SOW). All engagements are scope- and outcome-based, delivered in structured milestones with transparent deliverables.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-[#0a0a0a]">2. 100% Client Deliverable Ownership</h2>
              <p>
                Upon final settlement of engagement fees, clients retain 100% ownership of all creative assets, branding collateral, website code, and campaign materials developed for their project.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-[#0a0a0a]">3. Professional Standards</h2>
              <p>
                We execute marketing campaigns, design systems, and digital platforms using verified industry standards to ensure long-term brand equity and sustainable growth without proprietary vendor lock-in.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-[#0a0a0a]">4. Confidentiality</h2>
              <p>
                Both parties agree to treat proprietary technical, creative, and commercial data exchanged during consultations and project delivery as strictly confidential under binding non-disclosure terms.
              </p>
            </section>

            <section className="space-y-3 border-t border-[#e4e4e7] pt-8">
              <h2 className="text-xl md:text-2xl font-bold text-[#0a0a0a]">5. Commercial Inquiries</h2>
              <p>
                For questions regarding engagement terms or specific legal agreements, please reach out to{" "}
                <a href="mailto:contact@triadsfuture.com" className="text-[#0a0a0a] font-medium underline hover:text-[#e11d48]">
                  contact@triadsfuture.com
                </a>.
              </p>
            </section>
          </article>
        </Container>
      </section>
    </GlobalLayout>
  );
}
