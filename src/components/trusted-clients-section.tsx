"use client";

import * as React from "react";
import Image from "next/image";
import { Container } from "./container";
import { cn } from "../utils/cn";

export interface ClientLogoAsset {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  isVector: boolean;
  sizeClassName: string;
}

export const TRUSTED_CLIENT_LOGOS: readonly ClientLogoAsset[] = [
  {
    id: "morespace-interior",
    name: "Morespace Interior",
    src: "/brand/clients/morespace-interior.svg",
    width: 838,
    height: 1088,
    isVector: true,
    sizeClassName: "h-11 sm:h-13 md:h-14",
  },
  {
    id: "herbalife",
    name: "Herbalife",
    src: "/brand/clients/herbalife.svg",
    width: 698,
    height: 564,
    isVector: true,
    sizeClassName: "h-10 sm:h-12 md:h-13",
  },
  {
    id: "blackbirth",
    name: "Black Birth Auto Den",
    src: "/brand/clients/blackbirth.svg",
    width: 454,
    height: 434,
    isVector: true,
    sizeClassName: "h-10 sm:h-12 md:h-13",
  },
  {
    id: "mukal-go",
    name: "MukalGo",
    src: "/brand/clients/mukal-go.webp",
    width: 430,
    height: 133,
    isVector: false,
    sizeClassName: "h-8 sm:h-10 md:h-11",
  },
  {
    id: "nj-beauty-clinic",
    name: "NJ Beauty Clinic",
    src: "/brand/clients/nj-beauty-clinic.svg",
    width: 474,
    height: 530,
    isVector: true,
    sizeClassName: "h-10 sm:h-12 md:h-13",
  },
  {
    id: "shaftech-repairs",
    name: "ShaF Tech Repairs",
    src: "/brand/clients/shaftech-repairs.png",
    width: 703,
    height: 681,
    isVector: false,
    sizeClassName: "h-12 sm:h-14 md:h-15",
  },
  {
    id: "highphones",
    name: "HighPhones",
    src: "/brand/clients/highphones.svg",
    width: 288,
    height: 112,
    isVector: true,
    sizeClassName: "h-8 sm:h-9 md:h-10",
  },
  {
    id: "endura-gym",
    name: "Endura Gym",
    src: "/brand/clients/endura-gym.png",
    width: 426,
    height: 369,
    isVector: false,
    sizeClassName: "h-11 sm:h-13 md:h-14",
  },
  {
    id: "zequa",
    name: "Zequa",
    src: "/brand/clients/zequa.svg",
    width: 611,
    height: 385,
    isVector: true,
    sizeClassName: "h-9 sm:h-11 md:h-12",
  },
];

function MarqueeTrack({
  ariaHidden = false,
}: {
  ariaHidden?: boolean;
}) {
  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className={cn(
        "tf-marquee-set flex shrink-0 items-center gap-12 sm:gap-16 md:gap-20 lg:gap-24 pr-12 sm:pr-16 md:pr-20 lg:pr-24",
        ariaHidden && "tf-marquee-clone"
      )}
    >
      {TRUSTED_CLIENT_LOGOS.map((logo) => (
        <div
          key={`${ariaHidden ? "clone" : "primary"}-${logo.id}`}
          data-tf-client-logo={ariaHidden ? undefined : logo.id}
          tabIndex={ariaHidden ? undefined : 0}
          className="group relative flex items-center justify-center shrink-0 select-none outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]/60 rounded-xl px-4 py-2.5 bg-white/[0.96] border border-[#142B59]/45 shadow-[0_4px_16px_-4px_rgba(6,75,255,0.16)]"
        >
          <Image
            src={logo.src}
            alt={ariaHidden ? "" : logo.name}
            width={logo.width}
            height={logo.height}
            unoptimized
            loading="eager"
            draggable={false}
            className={cn(
              "w-auto object-contain opacity-90 transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:scale-[1.04] group-focus-visible:opacity-100 motion-reduce:transition-none",
              logo.sizeClassName
            )}
          />
        </div>
      ))}
    </div>
  );
}

export const TrustedClientsSection: React.FC = () => {
  return (
    <section
      id="trusted-clients"
      aria-labelledby="trusted-clients-heading"
      className="relative py-16 sm:py-20 md:py-24 bg-[#000000] border-b border-white/[0.08] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[280px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.12)_0%,rgba(0,183,255,0.03)_50%,transparent_75%)] blur-3xl z-0"
      />
      <Container size="default" className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 mb-10 sm:mb-12">
          <div>
            <p
              data-tf-clients-eyebrow="true"
              className="text-sm font-semibold uppercase tracking-wider text-[#1677FF] mb-2"
            >
              Partnerships
            </p>
            <h2
              id="trusted-clients-heading"
              aria-label="Trusted Clients"
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
            >
              <span className="block overflow-hidden pb-1">
                <span data-tf-clients-heading="true" className="block will-change-transform">
                  Trusted Clients
                </span>
              </span>
            </h2>
          </div>

          <p
            data-tf-clients-intro="true"
            className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed max-w-md md:text-right"
          >
            Businesses across industries partnering with us for strategy, identity, and sustained
            digital growth.
          </p>
        </div>

        <div
          data-tf-clients-rule="true"
          className="h-px w-full bg-white/[0.08] mb-10 sm:mb-12"
        />
      </Container>

      {/* Seamless GPU-composited horizontal logo marquee with dark edge fade masks */}
      <div
        data-tf-clients-marquee="true"
        className="tf-marquee-root relative w-full overflow-hidden py-3 sm:py-4"
        role="region"
        aria-label="Trusted client brand logos"
      >
        {/* Pure black edge gradients matching #000000 section background */}
        <div
          aria-hidden="true"
          data-tf-marquee-fade="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 md:w-32 bg-gradient-to-r from-[#000000] via-[#000000]/85 to-transparent z-10"
        />
        <div
          aria-hidden="true"
          data-tf-marquee-fade="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 md:w-32 bg-gradient-to-l from-[#000000] via-[#000000]/85 to-transparent z-10"
        />

        <div className="tf-marquee-track flex w-max items-center will-change-transform">
          <MarqueeTrack />
          <MarqueeTrack ariaHidden />
        </div>
      </div>
    </section>
  );
};
