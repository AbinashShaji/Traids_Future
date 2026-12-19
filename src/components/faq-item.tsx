/**
 * FILE: src/components/faq-item.tsx
 *
 * Single expandable FAQ row with clean line-border architecture.
 * Clean, minimal, zero card boxes.
 */
"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../utils/cn";
import { type FAQ } from "@/mock/faq";

export interface FAQItemProps {
  faq: FAQ;
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

export const FAQItem: React.FC<FAQItemProps> = ({
  faq,
  isOpen,
  onToggle,
  className,
}) => {
  return (
    <div
      className={cn(
        "border-b border-white/[0.1] bg-transparent transition-all duration-300",
        className
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-5 flex items-center justify-between gap-4 text-left font-sans font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
      >
        <span className={cn("text-base md:text-lg leading-snug transition-colors", isOpen ? "text-[#1677FF]" : "text-white hover:text-[#00B7FF]")}>
          {faq.question}
        </span>
        <ChevronDown
          className={cn(
            "w-5 h-5 transition-transform duration-300 shrink-0",
            isOpen ? "rotate-180 text-[#00B7FF]" : "text-[#a1a1aa]"
          )}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="pb-6 font-sans text-sm sm:text-base text-[#d4d4d8] leading-relaxed">
            {faq.answer}
          </div>
        </div>
      </div>
    </div>
  );
};

FAQItem.displayName = "FAQItem";
