/**
 * FILE: src/components/core-members-curtain.tsx
 *
 * Rebuilt About page Core Members row using a curtain-reveal interaction:
 * - Default (closed): four equal-width tall portrait tiles side by side with
 *   grayscale + electric-blue duotone treatment and hairline border-white/10 dividers.
 *   Names sit beneath each photo on md+ and hide on mobile (< md) to stay clean at 320px.
 * - Selected (open): non-selected tiles slide & fade to zero width (500ms ease-out),
 *   selected member expands to fill the row (40% photo left / 60% bio right on md+;
 *   stacked photo top / bio below on mobile). Info fades in after a 200ms delay.
 * - Controls: real <button> tiles + 40x40 bordered X Close button; Escape and mobile
 *   swipe-down also close; focus moves to Close on open and returns to tile on close.
 * - Single state variable (`activeId: string | null`), null by default.
 */
"use client";

import * as React from "react";
import Image from "next/image";
import { MapPin, X } from "lucide-react";
import { Container } from "./container";
import { Reveal } from "./reveal";
import { cn } from "../utils/cn";

export interface CoreMember {
  id: string;
  name: string;
  eyebrow: string;
  quote?: string;
  bio: string[];
  location: string;
  image: string;
}

const CORE_MEMBERS: readonly CoreMember[] = [
  {
    id: "abin-g-achankunju",
    name: "Abin G Achankunju",
    eyebrow: "Core Member",
    quote:
      "Clear strategy starts with listening closely to what a business actually needs to solve.",
    bio: [
      "Contributes to brand direction, marketing alignment, and client growth planning at Triads Future.",
      "Works closely with businesses to connect positioning, creative communication, and measurable outreach.",
    ],
    location: "Thiruvananthapuram, Kerala",
    image: "/brand/Founders/Abin G Achankunju.jpeg",
  },
  {
    id: "rizwan-salim",
    name: "Rizwan Salim",
    eyebrow: "Core Member",
    quote:
      "When brand direction, web experience, and campaigns connect smoothly, growth becomes consistent.",
    bio: [
      "Contributes across digital campaign execution, audience communication, and performance planning.",
      "Helps align creative assets and digital channels toward clear customer engagement and enquiries.",
    ],
    location: "Thiruvananthapuram, Kerala",
    image: "/brand/Founders/Rizwan Salim.jpeg",
  },
  {
    id: "sreejil-j-kumar",
    name: "Sreejil J Kumar",
    eyebrow: "Core Member",
    quote:
      "Thoughtful design and practical digital systems remove friction for both brands and customers.",
    bio: [
      "Contributes across visual design, web development, and practical digital workflows.",
      "Helps bring creative craft and connected technical delivery together across client projects.",
    ],
    location: "Thiruvananthapuram, Kerala",
    image: "/brand/Founders/Sreejil J Kumar.jpeg",
  },
  {
    id: "ashwin-abraham-jose",
    name: "Ashwin Abraham Jose",
    eyebrow: "Core Member",
    quote:
      "Consistent teamwork and clear follow-through turn ambitious ideas into work clients can rely on.",
    bio: [
      "Contributes as a core member of the Triads Future team across ongoing planning, coordination, and project delivery.",
      "Supports a thoughtful, collaborative approach that keeps ideas aligned, communication clear, and client work moving steadily forward.",
    ],
    location: "Thiruvananthapuram, Kerala",
    image: "/brand/Founders/Ashwin Abraham jose.jpeg",
  },
];

const EXPANDED_REGION_ID = "core-member-expanded-region";

export interface CoreMembersCurtainProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  className?: string;
}

export const CoreMembersCurtain: React.FC<CoreMembersCurtainProps> = ({
  eyebrow = "The People Behind the Work",
  heading = "Strategy, creative direction and hands-on execution.",
  subheading = "Based in Thiruvananthapuram, Kerala, working directly with founders and teams to grow their brands.",
  className,
}) => {
  // Single state variable — null means all four tiles sit in the closed row.
  const [activeId, setActiveId] = React.useState<string | null>(null);

  const closeButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const tileButtonRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const lastOpenedIdRef = React.useRef<string | null>(null);
  const pendingFocusActionRef = React.useRef<"open" | "close" | null>(null);
  const touchStartRef = React.useRef<{ x: number; y: number } | null>(null);

  const handleOpen = React.useCallback((id: string) => {
    lastOpenedIdRef.current = id;
    pendingFocusActionRef.current = "open";
    setActiveId(id);
  }, []);

  const handleClose = React.useCallback(() => {
    pendingFocusActionRef.current = "close";
    setActiveId(null);
  }, []);

  // Move focus to Close button when opening; restore focus to triggering tile when closing.
  React.useEffect(() => {
    const action = pendingFocusActionRef.current;
    if (!action) return;
    pendingFocusActionRef.current = null;

    const rafId = window.requestAnimationFrame(() => {
      if (action === "open" && activeId) {
        closeButtonRef.current?.focus({ preventScroll: true });
      } else if (action === "close" && !activeId && lastOpenedIdRef.current) {
        tileButtonRefs.current[lastOpenedIdRef.current]?.focus({ preventScroll: true });
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [activeId]);

  // Escape key closes the open view and restores focus to its tile.
  React.useEffect(() => {
    if (!activeId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeId, handleClose]);

  const handleTouchStart = React.useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const handleTouchEnd = React.useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start) return;
      const touch = e.changedTouches[0];
      if (!touch) return;
      const dy = touch.clientY - start.y;
      const dx = Math.abs(touch.clientX - start.x);
      if (dy > 64 && dx < 56) {
        handleClose();
      }
    },
    [handleClose]
  );

  return (
    <div className={cn("w-full", className)}>
      <Container>
        {/* Section heading aligned with Our Core Values header style */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#00B7FF] mb-2">
            {eyebrow}
          </p>
          <h2
            data-tf-ab-team-heading="true"
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            {heading}
          </h2>
          {subheading && (
            <p className="font-sans text-[#D4D4D8] text-base md:text-lg leading-relaxed mt-4">
              {subheading}
            </p>
          )}
        </div>

        <Reveal variant="fadeUp">
          <div
            className={cn(
              "w-full lg:max-w-[1100px] lg:mx-auto flex flex-row items-stretch border-y border-white/10 overflow-hidden",
              activeId ? "gap-0" : "gap-1 md:gap-0 md:divide-x md:divide-white/10"
            )}
          >
            {CORE_MEMBERS.map((member) => {
              const isSelected = activeId === member.id;
              const isHidden = activeId !== null && !isSelected;
              const state = isSelected ? "open" : isHidden ? "closed" : "idle";

              return (
                <div
                  key={member.id}
                  data-state={state}
                  aria-hidden={isHidden || undefined}
                  className="tf-curtain-tile relative overflow-hidden"
                >
                  {isSelected ? (
                    <div
                      id={EXPANDED_REGION_ID}
                      role="region"
                      aria-label={member.name}
                      onTouchStart={handleTouchStart}
                      onTouchEnd={handleTouchEnd}
                      className="relative w-full grid grid-cols-1 md:grid-cols-[40%_1fr] bg-[#000000]"
                    >
                      {/* Square 40px bordered X Close button (top right) */}
                      <button
                        ref={closeButtonRef}
                        type="button"
                        aria-label="Close"
                        onClick={handleClose}
                        className="absolute top-3 right-3 md:top-5 md:right-5 z-20 w-10 h-10 border border-white/15 bg-[#000000]/90 text-white/80 hover:text-white hover:border-[#1677FF] hover:bg-[#064BFF]/15 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000]"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>

                      {/* Photo Column (~40% on desktop; full-width top on mobile) */}
                      <div className="relative w-full aspect-[4/5] md:aspect-[3/4] md:min-h-[420px] overflow-hidden bg-[#000000] border-b md:border-b-0 md:border-r border-white/10">
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          sizes="(max-width: 767px) 100vw, (max-width: 1024px) 40vw, 440px"
                          className="tf-curtain-img object-cover object-top"
                        />
                        <div
                          aria-hidden="true"
                          className="tf-curtain-duotone pointer-events-none absolute inset-0"
                        />
                      </div>

                      {/* Info Column (~60% on desktop; delayed fade-in after width expansion) */}
                      <div className="tf-curtain-info flex flex-col justify-center gap-5 p-6 sm:p-8 md:p-10 lg:p-12 md:pr-16">
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-widest text-[#1677FF] block mb-2.5">
                            {member.eyebrow}
                          </span>
                          <h3 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-[1.06]">
                            {member.name}
                          </h3>
                          {member.quote && (
                            <p className="italic text-base md:text-lg text-[#D4D4D8] leading-snug mt-3.5">
                              &ldquo;{member.quote}&rdquo;
                            </p>
                          )}
                        </div>

                        <div className="border-t border-white/10 pt-5 space-y-3.5 text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
                          {member.bio.map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 text-xs text-white/60 pt-1">
                          <MapPin
                            className="w-3.5 h-3.5 text-[#1677FF] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{member.location}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <button
                      ref={(el) => {
                        tileButtonRefs.current[member.id] = el;
                      }}
                      type="button"
                      tabIndex={isHidden ? -1 : 0}
                      aria-label={`Open ${member.name}`}
                      aria-expanded={false}
                      aria-controls={EXPANDED_REGION_ID}
                      onClick={() => handleOpen(member.id)}
                      className="tf-curtain-trigger w-full h-full flex flex-col items-stretch bg-[#000000] p-0 md:p-4 lg:p-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1677FF]"
                    >
                      <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#000000]">
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          sizes="(max-width: 767px) 25vw, (max-width: 1024px) 24vw, 250px"
                          className="tf-curtain-img object-cover object-top"
                        />
                        <div
                          aria-hidden="true"
                          className="tf-curtain-duotone pointer-events-none absolute inset-0"
                        />
                      </div>

                      {/* Names hidden on mobile (< md) so four tiles stay crisp at 320px */}
                      <span className="hidden md:block pt-3.5 pb-1 text-center text-xs uppercase tracking-widest text-white/70 leading-snug">
                        {member.name}
                      </span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </div>
  );
};

CoreMembersCurtain.displayName = "CoreMembersCurtain";
