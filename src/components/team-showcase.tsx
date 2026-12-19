/**
 * FILE: src/components/team-showcase.tsx
 *
 * Interactive two-column founder showcase matching Triads Future's bordered
 * profile-card architecture:
 * - Left: bordered profile card with TriadMark, location, member photo
 *   (with clean fallback placeholder), name, and Core Member designation.
 * - Right: Core Member label, name, italic quote, concise contribution copy,
 *   and minimal member switcher.
 */
"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "./container";
import { SectionHeading } from "./section-heading";
import { TriadMark } from "./triad-mark";
import { Reveal } from "./reveal";
import { cn } from "../utils/cn";
import {
  type TeamMember,
  teamMembers as defaultTeamMembers,
  getActiveTeamMembers,
} from "../mock/team";

export interface TeamShowcaseProps {
  members?: TeamMember[];
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  className?: string;
  showSectionHeader?: boolean;
}

function ProfileCard({
  member,
  imageFailed,
  onImageError,
}: {
  member: TeamMember;
  imageFailed: boolean;
  onImageError: () => void;
}) {
  const initials = member.name
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");

  const showPhoto = Boolean(member.image) && !imageFailed;

  return (
    <div className="w-full relative overflow-hidden border border-[#142B59]/75 bg-[#000000] flex flex-col justify-between p-6 sm:p-8 aspect-[4/5] shadow-[0_12px_36px_-12px_rgba(6,75,255,0.25)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(6,75,255,0.16)_0%,rgba(0,183,255,0.04)_45%,transparent_72%)]"
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <TriadMark size="sm" />
        <span className="font-sans text-[11px] font-semibold uppercase tracking-widest text-[#a1a1aa] text-right">
          {member.location || "Thiruvananthapuram, Kerala"}
        </span>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center my-auto py-4 sm:py-6">
        {showPhoto && member.image ? (
          <div className="w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full overflow-hidden border border-[#1677FF]/45 bg-[#000000] mb-5 shrink-0 shadow-[0_0_24px_-6px_rgba(6,75,255,0.35)]">
            <Image
              src={member.image}
              alt={`${member.name} — ${member.role}`}
              width={360}
              height={360}
              className="w-full h-full object-cover object-top"
              onError={onImageError}
            />
          </div>
        ) : (
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-[#142B59] bg-[#000000] flex items-center justify-center mb-5 shrink-0">
            <span className="font-sans text-2xl sm:text-3xl font-bold text-white">
              {initials}
            </span>
          </div>
        )}

        <span className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider text-white text-center">
          {member.name}
        </span>
        <span className="font-sans text-[11px] text-[#00B7FF] mt-1 text-center">
          {member.role}
        </span>
      </div>

      <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between font-sans text-[11px] text-[#a1a1aa]">
        <span>Triads Future</span>
        <span>{member.role}</span>
      </div>
    </div>
  );
}

export const TeamShowcase: React.FC<TeamShowcaseProps> = ({
  members: rawMembers = defaultTeamMembers,
  eyebrow = "Leadership",
  heading = "The people turning strategy into something real.",
  subheading = "We operate as active practitioners and senior partners who design, code, and deploy directly with our clients.",
  className,
  showSectionHeader = true,
}) => {
  const activeMembers = React.useMemo(
    () => getActiveTeamMembers(rawMembers),
    [rawMembers]
  );

  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({});

  const safeIndex =
    activeMembers.length > 0 ? selectedIndex % activeMembers.length : 0;
  const currentMember = activeMembers[safeIndex];

  const handlePrev = () => {
    if (activeMembers.length <= 1) return;
    setSelectedIndex((prev) => (prev - 1 + activeMembers.length) % activeMembers.length);
  };

  const handleNext = () => {
    if (activeMembers.length <= 1) return;
    setSelectedIndex((prev) => (prev + 1) % activeMembers.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (activeMembers.length <= 1) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setSelectedIndex((idx + 1) % activeMembers.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSelectedIndex((idx - 1 + activeMembers.length) % activeMembers.length);
    }
  };

  const markImageFailed = (memberId: string) => {
    setFailedImages((prev) => (prev[memberId] ? prev : { ...prev, [memberId]: true }));
  };

  return (
    <div className={cn("w-full", className)}>
      <Container>
        {/* Section Heading */}
        {showSectionHeader && (
          <div className="max-w-3xl mb-12 sm:mb-16">
            <Reveal variant="fadeUp">
              <SectionHeading tag="h2" subtitle={eyebrow} withTriadMark>
                {heading}
              </SectionHeading>
              {subheading && (
                <p className="font-sans text-[#D4D4D8] text-base md:text-lg leading-relaxed mt-4">
                  {subheading}
                </p>
              )}
            </Reveal>
          </div>
        )}

        {/* Empty State */}
        {activeMembers.length === 0 || !currentMember ? (
          <Reveal variant="fadeUp">
            <div className="border-t border-b border-white/[0.08] py-14 text-center max-w-2xl mx-auto flex flex-col items-center gap-4">
              <TriadMark size="md" />
              <h3 className="font-sans text-xl md:text-2xl font-bold text-white">
                Meet the people behind the work.
              </h3>
              <p className="font-sans text-[#D4D4D8] text-base leading-relaxed max-w-md">
                Our team information is currently being updated. Connect directly with our leadership to learn more.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-white hover:text-[#00B7FF] transition-colors"
                >
                  <span>Talk to us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        ) : (
          <Reveal variant="fadeUp">
            {/* Reference Two-Column Composition */}
            <div className="border-t border-b border-white/[0.08] py-12 md:py-16">
              <div
                key={currentMember.id}
                role="tabpanel"
                aria-live="polite"
                className="fz-spotlight-enter grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Left 5 Columns: Bordered Profile Card */}
                <div className="lg:col-span-5 w-full max-w-[420px] lg:max-w-none mx-auto">
                  <ProfileCard
                    member={currentMember}
                    imageFailed={Boolean(failedImages[currentMember.id])}
                    onImageError={() => markImageFailed(currentMember.id)}
                  />
                </div>

                {/* Right 7 Columns: Role, Name, Quote, Contribution & Minimal Switcher */}
                <div className="lg:col-span-7 flex flex-col gap-5">
                  <div>
                    <span className="font-sans text-xs font-semibold uppercase tracking-widest text-[#1677FF] block mb-2">
                      {currentMember.label || currentMember.role}
                    </span>
                    <h3 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                      {currentMember.name}
                    </h3>
                    {currentMember.statement && (
                      <p className="font-sans italic text-base sm:text-lg text-[#D4D4D8] leading-snug mt-2">
                        &ldquo;{currentMember.statement}&rdquo;
                      </p>
                    )}
                  </div>

                  <div className="space-y-4 font-sans text-sm sm:text-base text-[#a1a1aa] leading-relaxed border-t border-white/[0.08] pt-5">
                    {Array.isArray(currentMember.bio) ? (
                      currentMember.bio.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))
                    ) : (
                      <p>{currentMember.bio}</p>
                    )}
                  </div>

                  {/* Minimal Member Switcher */}
                  {activeMembers.length > 1 && (
                    <div className="pt-5 mt-1 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div
                        role="tablist"
                        aria-label="Core members"
                        className="flex flex-wrap items-center gap-x-5 gap-y-2"
                      >
                        {activeMembers.map((member, idx) => {
                          const isSelected = idx === safeIndex;
                          return (
                            <button
                              key={member.id}
                              type="button"
                              role="tab"
                              aria-selected={isSelected}
                              onClick={() => setSelectedIndex(idx)}
                              onKeyDown={(e) => handleKeyDown(e, idx)}
                              className={cn(
                                "inline-flex items-center gap-1.5 py-1 text-xs font-semibold tracking-tight border-b-2 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] motion-reduce:transition-none",
                                isSelected
                                  ? "border-[#1677FF] text-white"
                                  : "border-transparent text-[#a1a1aa] hover:text-white"
                              )}
                            >
                              <span
                                className={cn(
                                  "font-mono text-[10px]",
                                  isSelected ? "text-[#00B7FF]" : "text-[#71717a]"
                                )}
                              >
                                0{idx + 1}
                              </span>
                              <span>{member.name}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
                        <span className="font-mono text-[11px] tracking-widest text-[#71717a]">
                          <span className="text-white font-semibold">0{safeIndex + 1}</span> / 0{activeMembers.length}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Previous core member"
                            className="w-8 h-8 border border-[#142B59]/80 bg-[#000000] hover:border-[#1677FF] hover:bg-[#064BFF]/15 hover:text-[#00B7FF] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Next core member"
                            className="w-8 h-8 border border-[#142B59]/80 bg-[#000000] hover:border-[#1677FF] hover:bg-[#064BFF]/15 hover:text-[#00B7FF] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
                          >
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </Container>
    </div>
  );
};

TeamShowcase.displayName = "TeamShowcase";
