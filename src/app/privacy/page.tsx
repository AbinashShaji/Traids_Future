import * as React from "react";
import type { Metadata } from "next";
import { GlobalLayout } from "../../components/global-layout";
import { Container } from "../../components/container";
import { settings } from "../../mock/settings";

export const metadata: Metadata = {
  title: "Privacy Policy — Triads Future",
  description: "Privacy policy and data handling principles for Triads Future.",
};

export default function PrivacyPage() {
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
                Legal & Governance
              </span>
            </div>
            <h1 className="tf-hero-heading-font text-[2.25rem] min-[380px]:text-[2.75rem] min-[440px]:text-[3.25rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tighter text-white leading-[1.02]">
              Privacy Policy
            </h1>
            <p className="text-[#D4D4D8] text-base sm:text-lg leading-relaxed mt-4 font-normal">
              Last updated: August 2026. We are committed to safeguarding the personal and commercial data entrusted to us.
            </p>
          </header>

          <article className="space-y-10 text-base text-[#D4D4D8] leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">1. Information We Collect</h2>
              <p>
                We collect information you provide directly when requesting a strategy consultation, submitting enquiries, or communicating with our team. This includes your name, business email address, phone number, company name, and project requirements.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">2. How We Use Information</h2>
              <p>
                We use collected information solely to evaluate potential partnerships, deliver scheduled consultations, provide our digital marketing and creative services, and maintain administrative records. We do not sell, rent, or monetize your data.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">3. Client IP & Confidentiality</h2>
              <p>
                All proprietary client information, brand assets, campaign data, and business insights shared during engagements are held under strict confidentiality and protected by our client IP ownership standard.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-white">4. Data Retention & Security</h2>
              <p>
                We retain personal data only as long as necessary to fulfill business engagements and regulatory obligations. Technical and operational measures are maintained to protect your data against unauthorized access, alteration, or disclosure.
              </p>
            </section>

            <section className="space-y-3 border-t border-white/[0.1] pt-8">
              <h2 className="text-xl md:text-2xl font-bold text-white">5. Contact Us</h2>
              <p>
                For privacy-related enquiries or data requests, contact us directly at{" "}
                <a href={`mailto:${settings.email}`} className="text-[#00B7FF] font-medium underline hover:text-white">
                  {settings.email}
                </a>.
              </p>
            </section>
          </article>
        </Container>
      </section>
    </GlobalLayout>
  );
}
