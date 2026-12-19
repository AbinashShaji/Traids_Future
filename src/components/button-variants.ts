/**
 * FILE: src/components/button-variants.ts
 *
 * Shared Liquid Glass button style tokens for Button and ButtonLink primitives.
 * Single source of truth for geometric chassis, glass refraction, and size scales.
 */

import { cn } from "../utils/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "text" | "cobalt";
export type ButtonSize = "sm" | "md" | "lg";

const BASE_STYLES =
  "relative inline-flex items-center justify-center font-sans font-medium tracking-[0.01em] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000] select-none cursor-pointer overflow-hidden group motion-reduce:transition-none motion-reduce:transform-none";

const PRIMARY_GLASS_STYLES =
  "rounded-tl-[8px] rounded-tr-[3px] rounded-br-[8px] rounded-bl-[3px] bg-gradient-to-r from-[#064BFF] via-[#1677FF] to-[#00B7FF] text-white border border-[#1677FF]/70 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.32),_0_6px_24px_-4px_rgba(6,75,255,0.48)] hover:brightness-110 hover:border-[#00B7FF]/90 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),_0_10px_30px_-2px_rgba(0,183,255,0.45)] hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/[0.2] before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-out pointer-events-auto";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: PRIMARY_GLASS_STYLES,
  secondary:
    "rounded-tl-[8px] rounded-tr-[3px] rounded-br-[8px] rounded-bl-[3px] bg-[#000000] backdrop-blur-md text-white border border-[#142B59]/80 shadow-[inset_0_1px_0_0_rgba(0,183,255,0.14),_0_4px_16px_rgba(6,75,255,0.18)] hover:bg-[#064BFF]/15 hover:border-[#1677FF]/80 hover:shadow-[inset_0_1px_0_0_rgba(0,183,255,0.28),_0_8px_24px_-4px_rgba(6,75,255,0.38)] hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/[0.08] before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-out pointer-events-auto",
  outline:
    "rounded-tl-[8px] rounded-tr-[3px] rounded-br-[8px] rounded-bl-[3px] bg-white/[0.03] backdrop-blur-sm text-[#D4D4D8] border border-[#142B59] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:border-[#1677FF] hover:bg-[#064BFF]/15 hover:text-white hover:shadow-[0_6px_20px_-4px_rgba(6,75,255,0.32)] hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/[0.1] before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-out pointer-events-auto",
  text:
    "rounded-none bg-transparent text-white border-none p-0 relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-[2px] after:bg-gradient-to-r after:from-[#064BFF] after:via-[#1677FF] after:to-[#00B7FF] after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left focus-visible:after:scale-x-100 focus-visible:after:origin-left hover:text-[#00B7FF] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:ring-offset-4",
  cobalt: PRIMARY_GLASS_STYLES,
};

const SIZE_STYLES: Record<ButtonSize, { default: string; text: string }> = {
  sm: { default: "text-xs px-5 py-2.5", text: "text-xs py-0.5" },
  md: { default: "text-sm px-6 py-3", text: "text-sm py-1" },
  lg: { default: "text-base px-8 py-3.5 font-semibold", text: "text-base py-1" },
};

export function getButtonClassNames({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}): string {
  const sizeClass = variant === "text" ? SIZE_STYLES[size].text : SIZE_STYLES[size].default;
  return cn(BASE_STYLES, VARIANT_STYLES[variant], sizeClass, className);
}
