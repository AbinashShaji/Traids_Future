"use client";

import * as React from "react";
import { RotateCcw, House, Mail } from "lucide-react";
import { GlobalLayout } from "../components/global-layout";
import { Container } from "../components/container";
import { Button } from "../components/button";
import { ButtonLink } from "../components/button-link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("[app] Unhandled route error.", error.digest ?? "no-digest");
  }, [error]);

  return (
    <GlobalLayout>
      <section className="min-h-[calc(100svh-72px)] sm:min-h-[calc(100vh-72px)] flex flex-col justify-center py-12 sm:py-16 md:py-20 bg-[#000000] text-white relative overflow-x-clip">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-[radial-gradient(circle,rgba(6,75,255,0.16)_0%,rgba(0,183,255,0.05)_45%,transparent_72%)] rounded-full blur-[90px] z-0 pointer-events-none"
          aria-hidden="true"
        />

        <Container className="max-w-3xl text-center flex flex-col items-center gap-6 relative z-10 px-4 sm:px-6 md:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#00B7FF]">
            Something Went Wrong
          </p>

          <h1 className="tf-hero-heading-font text-[2.25rem] min-[380px]:text-[2.75rem] sm:text-5xl md:text-6xl font-bold tracking-tighter text-white leading-[1.02]">
            <span className="block sm:inline">We hit an </span>
            <span className="block sm:inline text-[#1677FF]">unexpected error</span>
          </h1>

          <p className="text-[#D4D4D8] text-sm sm:text-base md:text-lg leading-relaxed max-w-md font-normal">
            This page couldn&apos;t finish loading. You can try again, return to the homepage, or reach out to our team if the issue persists.
          </p>

          {error.digest && (
            <p className="text-xs font-mono text-[#71717a] tracking-wide">
              Reference ID: {error.digest}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full justify-center">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={reset}
              className="gap-2"
            >
              <RotateCcw className="w-4 h-4 stroke-[2]" />
              <span>Try Again</span>
            </Button>
            <ButtonLink href="/" variant="secondary" size="md" className="gap-2">
              <House className="w-4 h-4 stroke-[2]" />
              <span>Return to Home</span>
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="md" className="gap-2">
              <Mail className="w-4 h-4 stroke-[2]" />
              <span>Contact Us</span>
            </ButtonLink>
          </div>
        </Container>
      </section>
    </GlobalLayout>
  );
}
