"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ImageWrapper } from "./image-wrapper";
import { type Project } from "@/mock/projects";
import { cn } from "../utils/cn";

interface ProjectVisualProps {
  project: Project;
  index?: number;
  sizes?: string;
  className?: string;
}

/**
 * Renders verified project media (`coverImage`) with refined editorial lighting
 * and subtle hover zoom, or an architectural Triads Future brand lockup showcasing
 * the official client logo / monumental typography when photography is pending.
 */
export function ProjectVisual({
  project,
  index = 0,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  className,
}: ProjectVisualProps) {
  const orderLabel = String(index + 1).padStart(2, "0");

  if (project.coverImage) {
    return (
      <div
        className={cn(
          "group relative w-full h-full overflow-hidden bg-[#000000] select-none",
          className
        )}
      >
        <ImageWrapper
          src={project.coverImage}
          alt={
            project.clientName
              ? `${project.clientName} — ${project.serviceCategory}`
              : project.title
          }
          fill
          sizes={sizes}
          containerClassName="w-full h-full border-none rounded-none"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />

        {/* Subtle cinematic edge vignette for dark-ground cohesion */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/75 via-[#000000]/12 to-[#000000]/28 transition-opacity duration-500 group-hover:opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(6,75,255,0.18)_0%,transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />

        {/* Top electric-blue hover aperture line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#064BFF] via-[#1677FF] to-[#00B7FF] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />

        {/* Restrained corner metadata overlay */}
        <div className="pointer-events-none absolute inset-x-0 top-0 p-4 sm:p-5 flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-white/90 bg-[#000000]/55 backdrop-blur-md border border-white/[0.14] px-2.5 py-1">
            {orderLabel}
          </span>
          <span className="w-9 h-9 rounded-full bg-[#000000]/55 backdrop-blur-md border border-white/[0.16] flex items-center justify-center text-white transition-all duration-300 group-hover:bg-[#064BFF] group-hover:border-[#1677FF] group-hover:scale-105">
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </div>

        {/* Bottom brand caption strip */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
            {project.clientName}
          </span>
          {project.brandLogo && (
            <div className="h-8 px-2.5 py-1 bg-white/[0.95] border border-white/20 flex items-center justify-center shrink-0">
              <Image
                src={project.brandLogo}
                alt={`${project.clientName} logo`}
                width={100}
                height={32}
                unoptimized
                className="max-h-5 w-auto object-contain"
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  // Refined architectural brand plate (when client photography awaits delivery)
  const paletteAngle = index % 2 === 0 ? "135deg" : "225deg";

  return (
    <div
      className={cn(
        "group relative w-full h-full bg-[#000000] flex flex-col justify-between p-6 sm:p-8 select-none overflow-hidden transition-shadow duration-500 hover:shadow-[inset_0_0_72px_rgba(6,75,255,0.18)]",
        className
      )}
    >
      {/* Subtle architectural directional gradient + blueprint hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          backgroundImage: `linear-gradient(${paletteAngle}, rgba(6,75,255,0.14) 0%, rgba(0,183,255,0.03) 40%, rgba(0,0,0,0) 76%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.26] group-hover:opacity-[0.42] transition-opacity duration-500"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(22,119,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,119,255,0.28) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#064BFF] via-[#1677FF] to-[#00B7FF] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />

      {/* Top Row */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#a1a1aa] border border-white/[0.1] px-2.5 py-1 bg-[#000000]/60">
          {orderLabel}
        </span>
        <span className="w-9 h-9 rounded-full border border-white/[0.14] bg-[#000000]/60 flex items-center justify-center text-[#D4D4D8] transition-all duration-300 group-hover:bg-[#064BFF] group-hover:border-[#1677FF] group-hover:text-white group-hover:scale-105">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </div>

      {/* Center: Official Brand Mark or Monumental Client Wordmark */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-6 gap-4">
        {project.brandLogo ? (
          <div className="w-full max-w-[240px] sm:max-w-[260px] h-24 sm:h-28 px-6 py-4 bg-white/[0.97] border border-[#142B59]/45 flex items-center justify-center shadow-[0_12px_36px_-12px_rgba(6,75,255,0.42)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
            <Image
              src={project.brandLogo}
              alt={`${project.clientName} official logo`}
              width={240}
              height={108}
              unoptimized
              className="max-h-16 sm:max-h-[4.5rem] w-auto object-contain"
            />
          </div>
        ) : (
          <div className="text-center px-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
            <span className="block text-[10px] font-mono uppercase tracking-[0.26em] text-[#00B7FF] mb-2">
              {project.serviceCategory || project.industry}
            </span>
            <p className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white leading-[1.04]">
              {project.clientName}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Subtle Hairline Caption */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#a1a1aa]">
        <span className="truncate">{project.businessType}</span>
        {project.location && (
          <span className="hidden sm:inline shrink-0 text-[#00B7FF]/90">
            Kerala
          </span>
        )}
      </div>
    </div>
  );
}
