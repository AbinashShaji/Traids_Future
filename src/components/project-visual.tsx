"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight, ImageOff } from "lucide-react";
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
 * Renders verified project media (`coverImage`), or a Triads Future architectural
 * client lockup showing the official verified client logo + visual-asset status
 * when photography/screenshots await client permission. Never uses generic stock imagery.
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
        "group relative w-full h-full bg-[#000000] flex flex-col justify-between p-5 sm:p-7 select-none overflow-hidden transition-all duration-300 hover:shadow-[inset_0_0_48px_rgba(6,75,255,0.14)]",
        className
      )}
    >
      {/* Subtle architectural hairline blueprint grid + atmospheric blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,75,255,0.14)_0%,rgba(0,183,255,0.03)_45%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(20,43,89,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,43,89,0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#064BFF] via-[#1677FF] to-[#00B7FF] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />

      {/* Top Strip: Index + Service Discipline */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3 bg-[#000000]/80 backdrop-blur-[2px]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-mono text-xs font-bold text-[#a1a1aa]">{orderLabel}</span>
          <span className="w-1 h-1 rounded-full bg-[#142B59]" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#1677FF] truncate">
            {project.serviceCategory || project.industry}
          </span>
        </div>
        <ArrowUpRight className="w-4 h-4 text-[#a1a1aa] shrink-0 transition-all duration-300 group-hover:text-[#00B7FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>

      {/* Center: Official Brand Mark or Architectural Client Plate */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-4 sm:py-5 gap-3">
        {project.brandLogo ? (
          <div className="w-full max-w-[220px] sm:max-w-[240px] h-20 sm:h-24 px-5 py-3.5 bg-white/[0.96] border border-[#142B59]/50 flex items-center justify-center shadow-[0_6px_22px_-6px_rgba(6,75,255,0.28)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
            <Image
              src={project.brandLogo}
              alt={`${project.clientName} official logo`}
              width={220}
              height={100}
              unoptimized
              className="max-h-14 sm:max-h-16 w-auto object-contain"
            />
          </div>
        ) : (
          <div className="text-center px-3">
            <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#a1a1aa] mb-1.5">
              {project.businessType}
            </span>
            <p className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white leading-[1.08]">
              {project.clientName}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Bar: Verified Handle / Asset Status Placeholder */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3 bg-[#000000]/80 backdrop-blur-[2px]">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#d4d4d8] truncate">
          <ImageOff className="w-3.5 h-3.5 text-[#1677FF] shrink-0" aria-hidden="true" />
          <span className="truncate">
            {project.instagramHandle
              ? `Visuals awaiting upload (${project.instagramHandle})`
              : "Project visuals pending client approval"}
          </span>
        </span>
        {project.location && (
          <span className="hidden sm:inline text-[10px] font-mono uppercase tracking-wider text-[#a1a1aa] shrink-0">
            Kerala
          </span>
        )}
      </div>
    </div>
  );
}
