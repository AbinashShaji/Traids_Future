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
  "relative inline-flex items-center justify-center font-sans font-medium tracking-[0.01em] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48] focus-visible:ring-offset-2 select-none cursor-pointer overflow-hidden group motion-reduce:transition-none motion-reduce:transform-none";

const PRIMARY_GLASS_STYLES =
  "rounded-tl-[8px] rounded-tr-[3px] rounded-br-[8px] rounded-bl-[3px] bg-[#0a0a0a]/92 backdrop-blur-md text-white border border-white/[0.14] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25),_inset_0_-1px_0_0_rgba(0,0,0,0.4),_0_4px_14px_rgba(0,0,0,0.12)] hover:bg-[#e11d48] hover:border-[#f43f5e] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),_0_6px_22px_-2px_rgba(225,29,72,0.45)] hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/[0.14] before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-out pointer-events-auto";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: PRIMARY_GLASS_STYLES,
  secondary:
    "rounded-tl-[8px] rounded-tr-[3px] rounded-br-[8px] rounded-bl-[3px] bg-white/80 backdrop-blur-md text-[#0a0a0a] border border-[#e4e4e7] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.95),_0_2px_8px_rgba(0,0,0,0.04)] hover:bg-white hover:border-[#0a0a0a] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,1),_0_6px_18px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-black/[0.05] before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-out pointer-events-auto",
  outline:
    "rounded-tl-[8px] rounded-tr-[3px] rounded-br-[8px] rounded-bl-[3px] bg-white/20 backdrop-blur-sm text-[#0a0a0a] border border-[#e4e4e7] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.6)] hover:border-[#e11d48] hover:bg-[#e11d48]/8 hover:text-[#e11d48] hover:shadow-[0_4px_14px_-2px_rgba(225,29,72,0.18)] hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/[0.15] before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-out pointer-events-auto",
  text:
    "rounded-none bg-transparent text-[#0a0a0a] border-none p-0 relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-[2px] after:bg-[#e11d48] after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left focus-visible:after:scale-x-100 focus-visible:after:origin-left hover:text-[#e11d48] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:ring-offset-4",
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
