"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Check, ChevronDown, List, Share2 } from "lucide-react";
import { Container } from "./container";
import { useLenis } from "../providers/lenis-provider";
import { cn } from "../utils/cn";

export interface PerspectiveOutlineSection {
  id: string;
  heading: string;
}

function useActiveSectionId(outlineIds: string[]) {
  const [activeId, setActiveId] = React.useState<string>(outlineIds[0] || "quick-summary");

  React.useEffect(() => {
    const elements = outlineIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-140px 0px -65% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [outlineIds]);

  return [activeId, setActiveId] as const;
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}

interface SharedProps {
  articleNumber: string;
  sections: PerspectiveOutlineSection[];
}

/** Mobile & tablet sticky utility bar with quick return, collapsible outline, and copy-link share */
export function PerspectiveMobileReadingBar({ articleNumber, sections }: SharedProps) {
  const { scrollTo } = useLenis();
  const [isOpen, setIsOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const barRef = React.useRef<HTMLDivElement>(null);

  const outlineItems = React.useMemo(
    () => [
      { id: "quick-summary", label: "The Short Version", index: "00" },
      ...sections.map((s, idx) => ({
        id: s.id,
        label: s.heading,
        index: String(idx + 1).padStart(2, "0"),
      })),
      { id: "conclusion", label: "Closing Takeaway", index: String(sections.length + 1).padStart(2, "0") },
    ],
    [sections]
  );

  const outlineIds = React.useMemo(() => outlineItems.map((i) => i.id), [outlineItems]);
  const [activeId, setActiveId] = useActiveSectionId(outlineIds);

  React.useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [isOpen]);

  const handleShare = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const currentItem = outlineItems.find((i) => i.id === activeId) || outlineItems[0];

  return (
    <div
      ref={barRef}
      data-tf-reader-bar="true"
      className="lg:hidden sticky top-[72px] z-30 bg-[#000000]/95 backdrop-blur-md border-b border-white/[0.1]"
    >
      <Container size="default">
        <div className="flex items-center justify-between gap-2 h-12">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#00B7FF] transition-colors py-1.5 shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Articles</span>
            </Link>
            <span className="text-[#52525b] hidden sm:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#D4D4D8] truncate">
              <span className="font-mono font-bold text-[#00B7FF]">{articleNumber}</span>
              <span className="truncate">{currentItem.label}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-expanded={isOpen}
              aria-controls="perspective-mobile-outline"
              data-tf-reader-contents-btn="true"
              className={cn(
                "inline-flex items-center gap-1.5 px-3 min-h-[36px] text-xs font-semibold border transition-colors cursor-pointer",
                isOpen
                  ? "bg-gradient-to-r from-[#064BFF] to-[#1677FF] text-white border-[#1677FF]"
                  : "bg-[#000000] text-white border-[#142B59]/80 hover:border-[#1677FF]"
              )}
            >
              <List className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sections</span>
              <ChevronDown
                className={cn("w-3.5 h-3.5 transition-transform duration-200", isOpen && "rotate-180")}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={handleShare}
              aria-label={copied ? "Link copied" : "Copy link"}
              className="inline-flex items-center gap-1.5 px-2.5 min-h-[36px] text-xs font-semibold border border-[#142B59]/80 bg-[#000000] text-[#D4D4D8] hover:text-white hover:border-[#1677FF] transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#00B7FF]" aria-hidden="true" />
              ) : (
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {isOpen && (
          <nav
            id="perspective-mobile-outline"
            data-lenis-prevent
            aria-label="In this article"
            className="border-t border-white/[0.1] py-3 pb-4 bg-[#000000] max-h-[65vh] overflow-y-auto"
          >
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {outlineItems.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        setActiveId(item.id);
                        const target = document.getElementById(item.id);
                        if (target) {
                          scrollTo(target, { offset: -128 });
                        } else {
                          scrollToSection(item.id);
                        }
                      }}
                      className={cn(
                        "w-full text-left px-3 py-2.5 text-xs flex items-center gap-2.5 border transition-colors cursor-pointer",
                        isActive
                          ? "bg-[#064BFF]/15 text-white border-[#1677FF]"
                          : "bg-[#000000] text-[#D4D4D8] border-white/[0.08] hover:border-[#142B59] hover:text-white"
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-[11px] font-bold shrink-0",
                          isActive ? "text-[#00B7FF]" : "text-[#1677FF]"
                        )}
                      >
                        {item.index}
                      </span>
                      <span className="truncate font-medium">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </Container>
    </div>
  );
}

/** Desktop sticky editorial outline inside the 12-column reading sidebar */
export function PerspectiveDesktopOutline({ sections }: { sections: PerspectiveOutlineSection[] }) {
  const { scrollTo } = useLenis();
  const [copied, setCopied] = React.useState(false);

  const outlineItems = React.useMemo(
    () => [
      ...sections.map((s, idx) => ({
        id: s.id,
        label: s.heading,
        index: String(idx + 1).padStart(2, "0"),
      })),
      { id: "conclusion", label: "Closing Takeaway", index: String(sections.length + 1).padStart(2, "0") },
    ],
    [sections]
  );

  const outlineIds = React.useMemo(() => outlineItems.map((i) => i.id), [outlineItems]);
  const [activeId, setActiveId] = useActiveSectionId(outlineIds);

  const handleShare = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="hidden lg:flex flex-col gap-5 border-t border-white/[0.1] pt-6">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#a1a1aa]">
          In This Article
        </span>
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#D4D4D8] hover:text-[#00B7FF] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-[#00B7FF]" aria-hidden="true" />
              <span className="text-[#00B7FF]">Copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-3 h-3" aria-hidden="true" />
              <span>Copy Link</span>
            </>
          )}
        </button>
      </div>

      <nav aria-label="Article sections">
        <ul className="divide-y divide-white/[0.08] border-t border-b border-white/[0.1]">
          {outlineItems.map((item) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(item.id);
                    const target = document.getElementById(item.id);
                    if (target) {
                      scrollTo(target, { offset: -96 });
                    } else {
                      scrollToSection(item.id);
                    }
                  }}
                  className={cn(
                    "w-full text-left py-2.5 flex items-baseline gap-2.5 text-xs transition-colors cursor-pointer",
                    isActive ? "text-white font-bold" : "text-[#a1a1aa] hover:text-white"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[10.5px] shrink-0",
                      isActive ? "text-[#00B7FF] font-bold" : "text-[#71717a]"
                    )}
                  >
                    {item.index}
                  </span>
                  <span className="leading-snug">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
