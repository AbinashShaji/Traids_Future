/**
 * FILE: src/app/thank-you/page.tsx
 *
 * Confirmation screen displayed after booking a discovery call.
 * Clean line borders and clear, trustworthy copy.
 */

import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, House, LayoutGrid, BookOpen } from "lucide-react";
import { GlobalLayout } from "../../components/global-layout";
import { Container } from "../../components/container";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Thank You — Inquiry Received",
  description: "Confirmation page following a contact inquiry submission to Triads Future.",
  path: "/thank-you",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <GlobalLayout>
      <section className="min-h-[calc(100svh-72px)] sm:min-h-[calc(100vh-72px)] flex flex-col justify-center pt-10 pb-16 sm:py-14 md:py-16 lg:py-20 bg-[#000000] text-white relative overflow-x-clip">
        {/* Subtle Electric-Blue Ambient Radial Lighting */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] md:w-[820px] h-[500px] sm:h-[700px] md:h-[820px] bg-[radial-gradient(circle,rgba(6,75,255,0.16)_0%,rgba(0,183,255,0.05)_45%,transparent_72%)] rounded-full blur-[90px] z-0 pointer-events-none"
          aria-hidden="true"
        />

        <Container className="max-w-3xl text-center flex flex-col items-center gap-6 relative z-10 px-4 sm:px-6 md:px-8">
          <div className="w-16 h-16 shrink-0 rounded-full bg-[#000000] border border-[#142B59] flex items-center justify-center mb-1 shadow-[0_0_28px_rgba(6,75,255,0.34)]">
            <CheckCircle className="w-8 h-8 text-[#00B7FF] stroke-[2]" />
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#00B7FF]">
              Request Received
            </p>
            <h1 className="tf-hero-heading-font text-[2.25rem] min-[380px]:text-[2.75rem] min-[440px]:text-[3.25rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tighter text-white leading-[1.02]">
              <span className="block sm:inline">Thank you </span>
              <span className="block sm:inline text-[#D4D4D8]">for reaching </span>
              <span className="block text-[#1677FF]">out</span>
            </h1>
          </div>

          <p className="text-[#D4D4D8] text-sm sm:text-base md:text-lg leading-relaxed max-w-lg font-normal">
            We have received your details. A senior partner will review your business context and reach out within 24 business hours with available meeting times.
          </p>

          <div className="w-full text-left py-8 border-t border-b border-white/[0.1] mt-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#00B7FF] block mb-6">
              What Happens Next
            </span>

            <ul className="space-y-6">
              <li className="flex gap-4 items-start">
                <span className="text-xs font-bold text-[#00B7FF] w-8 h-8 rounded-full bg-[#000000] border border-[#142B59] flex items-center justify-center shrink-0">
                  01
                </span>
                <div>
                  <h2 className="text-base font-bold text-white">Brief Review</h2>
                  <p className="text-sm text-[#D4D4D8] mt-0.5 leading-relaxed">
                    We take a quick look at your website and business workflows before we meet.
                  </p>
                </div>
              </li>

              <li className="flex gap-4 items-start">
                <span className="text-xs font-bold text-[#00B7FF] w-8 h-8 rounded-full bg-[#000000] border border-[#142B59] flex items-center justify-center shrink-0">
                  02
                </span>
                <div>
                  <h2 className="text-base font-bold text-white">Calendar Invitation</h2>
                  <p className="text-sm text-[#D4D4D8] mt-0.5 leading-relaxed">
                    You will receive a Google Meet invitation with a confirmed time that works for you.
                  </p>
                </div>
              </li>

              <li className="flex gap-4 items-start">
                <span className="text-xs font-bold text-[#00B7FF] w-8 h-8 rounded-full bg-[#000000] border border-[#142B59] flex items-center justify-center shrink-0">
                  03
                </span>
                <div>
                  <h2 className="text-base font-bold text-white">Discovery Call</h2>
                  <p className="text-sm text-[#D4D4D8] mt-0.5 leading-relaxed">
                    A relaxed 30-minute conversation to discuss what you need and how we can help.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#064BFF] via-[#1677FF] to-[#00B7FF] text-white font-medium hover:shadow-[0_6px_22px_rgba(6,75,255,0.4)] transition-all duration-300 text-sm"
            >
              <House className="w-4 h-4 stroke-[2]" />
              <span>Return to Home</span>
            </Link>
            <Link
              href="/solutions"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#142B59] bg-[#000000] text-white font-medium hover:border-[#1677FF] hover:bg-[#064BFF]/15 transition-all duration-300 text-sm"
            >
              <LayoutGrid className="w-4 h-4 stroke-[2]" />
              <span>Explore Solutions</span>
            </Link>
            <Link
              href="/insights"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#142B59] bg-[#000000] text-white font-medium hover:border-[#1677FF] hover:bg-[#064BFF]/15 transition-all duration-300 text-sm"
            >
              <BookOpen className="w-4 h-4 stroke-[2]" />
              <span>Read Guides</span>
            </Link>
          </div>
        </Container>
      </section>
    </GlobalLayout>
  );
}
