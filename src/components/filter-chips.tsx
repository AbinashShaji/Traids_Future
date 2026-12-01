/**
 * FILE: src/components/filter-chips.tsx
 *
 * Shared faceted filter bar used on Work (/work) and Insights (/insights) directories.
 */
"use client";

import * as React from "react";
import { cn } from "../utils/cn";

export interface FilterChipsProps {
  items: string[];
  selected: string | null;
  onSelect: (value: string | null) => void;
  allLabel: string;
  className?: string;
}

const CHIP_BASE_CLASS =
  "px-4 py-2 rounded-tl-[6px] rounded-tr-[2px] rounded-br-[6px] rounded-bl-[2px] text-xs font-semibold tracking-wider uppercase transition-all duration-200 border cursor-pointer";
const CHIP_ACTIVE_CLASS =
  "bg-[#0a0a0a] text-white border-[#0a0a0a] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]";
const CHIP_IDLE_CLASS =
  "bg-white/80 backdrop-blur-sm text-[#71717a] border-[#e4e4e7] hover:border-[#0a0a0a] hover:text-[#0a0a0a]";

export const FilterChips: React.FC<FilterChipsProps> = ({
  items,
  selected,
  onSelect,
  allLabel,
  className,
}) => {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      <button
        type="button"
        onClick={() => onSelect(null)}
        aria-pressed={selected === null}
        className={cn(CHIP_BASE_CLASS, selected === null ? CHIP_ACTIVE_CLASS : CHIP_IDLE_CLASS)}
      >
        {allLabel}
      </button>
      {items.map((item) => {
        const isActive = selected === item;
        return (
          <button
            key={item}
            type="button"
            onClick={() => onSelect(item)}
            aria-pressed={isActive}
            className={cn(CHIP_BASE_CLASS, isActive ? CHIP_ACTIVE_CLASS : CHIP_IDLE_CLASS)}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
};

FilterChips.displayName = "FilterChips";
