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
 * Renders either verified client photography/screenshots (`coverImage`) or a
 * crisp Triads Future typographic & verified-logo architectural frame when no
 * project photography exists yet, avoiding generic stock imagery.
 */
export function ProjectVisual({
  project,
  index = 0,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  className,
}: ProjectVisualProps) {
  if (project.coverImage) {
    return (
      <ImageWrapper
        src={project.coverImage}
        alt={project.clientName ? `${project.clientName} — ${project.serviceCategory}` : project.title}
        fill
        sizes={sizes}
        containerClassName={cn("w-full h-full border-none rounded-none", className)}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  const orderLabel = String(index + 1).padStart(2, "0");

  return (
    <div
      className={cn(
        "group relative w-full h-full bg-[#fafafa] flex flex-col justify-between p-6 sm:p-8 select-none overflow-hidden transition-colors duration-300 hover:bg-white",
        className
      )}
    >
      {/* Subtle architectural hairline accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e4e4e7 1px, transparent 1px), linear-gradient(to bottom, #e4e4e7 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#e11d48]/80 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />

      {/* Top Metadata Strip */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#e4e4e7] pb-3.5 bg-[#fafafa]/85 backdrop-blur-[2px]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-mono text-xs font-bold text-[#71717a]">{orderLabel}</span>
          <span className="w-1 h-1 rounded-full bg-[#d4d4d8]" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#e11d48] truncate">
            {project.serviceCategory || project.industry}
          </span>
        </div>
        <ArrowUpRight className="w-4 h-4 text-[#a1a1aa] shrink-0 transition-all duration-300 group-hover:text-[#e11d48] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>

      {/* Center Verified Logo or Crisp Client Lockup */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-4 sm:py-6">
        {project.brandLogo ? (
          <div className="w-full max-w-[220px] sm:max-w-[250px] h-24 sm:h-28 px-6 py-4 bg-white border border-[#e4e4e7] flex items-center justify-center shadow-[0_1px_2px_rgba(10,10,10,0.03)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
            <Image
              src={project.brandLogo}
              alt={`${project.clientName} logo`}
              width={240}
              height={120}
              unoptimized
              className="max-h-16 sm:max-h-20 w-auto object-contain"
            />
          </div>
        ) : (
          <div className="text-center px-4">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#71717a] mb-2">
              Client Case Study
            </span>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0a0a0a] leading-[1.05]">
              {project.clientName}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Scope Tagline */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-t border-[#e4e4e7] pt-3.5 bg-[#fafafa]/85 backdrop-blur-[2px]">
        <span className="text-xs font-medium text-[#52525b] truncate">
          {project.clientName}
        </span>
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717a] shrink-0">
          Case Study
        </span>
      </div>
    </div>
  );
}
