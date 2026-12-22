/**
 * FILE: src/app/not-found.tsx
 *
 * Custom 404 screen with clean typography and line borders.
 */

import * as React from "react";
import { House, LayoutGrid, BriefcaseBusiness } from "lucide-react";
import { GlobalLayout } from "../components/global-layout";
import { Container } from "../components/container";
import { ButtonLink } from "../components/button-link";

export default function NotFound() {
  return (
    <GlobalLayout>
      <section className="min-h-[calc(100svh-72px)] sm:min-h-[calc(100vh-72px)] max-h-[950px] flex flex-col justify-center py-8 sm:py-12 md:py-16 lg:py-20 bg-[#000000] text-white relative overflow-hidden">
        {/* Subtle Electric-Blue Ambient Radial Lighting */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] md:w-[820px] h-[500px] sm:h-[700px] md:h-[820px] bg-[radial-gradient(circle,rgba(6,75,255,0.16)_0%,rgba(0,183,255,0.05)_45%,transparent_72%)] rounded-full blur-[90px] z-0 pointer-events-none"
          aria-hidden="true"
        />

        <Container className="max-w-3xl text-center flex flex-col items-center gap-6 my-auto relative z-10 px-4 sm:px-6 md:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#00B7FF]">
            Page Not Found
          </p>

          <h1 className="tf-hero-heading-font text-[2.25rem] min-[380px]:text-[2.75rem] min-[440px]:text-[3.25rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tighter text-white leading-[1.02]">
            <span className="block sm:inline">This page </span>
            <span className="block sm:inline text-[#D4D4D8]">could not </span>
            <span className="block text-[#1677FF]">be found</span>
          </h1>

          <p className="text-[#D4D4D8] text-sm sm:text-base md:text-lg leading-relaxed max-w-md font-normal">
            The page you are looking for does not exist, was moved, or is no longer available. You can navigate back using the links below.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full justify-center">
            <ButtonLink
              href="/"
              variant="primary"
              size="md"
              className="gap-2"
            >
              <House className="w-4 h-4 stroke-[2]" />
              <span>Return to Home</span>
            </ButtonLink>
            <ButtonLink
              href="/solutions"
              variant="secondary"
              size="md"
              className="gap-2"
            >
              <LayoutGrid className="w-4 h-4 stroke-[2]" />
              <span>Explore Solutions</span>
            </ButtonLink>
            <ButtonLink
              href="/work"
              variant="secondary"
              size="md"
              className="gap-2"
            >
              <BriefcaseBusiness className="w-4 h-4 stroke-[2]" />
              <span>See Completed Projects</span>
            </ButtonLink>
          </div>
        </Container>
      </section>
    </GlobalLayout>
  );
}
