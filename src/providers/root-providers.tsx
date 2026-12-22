/**
 * FILE: src/providers/root-providers.tsx
 *
 * WHAT THIS DOES:
 * Wraps the entire website in global background tools and managers.
 *
 * WHERE IT IS USED:
 * - Mounted in `src/app/layout.tsx` around all page contents (`{children}`).
 *
 * HOW IT WORKS:
 * 1. <ScrollObserver>: Manages native scroll-spy number transitions.
 * 2. <Toaster>: A popup notification tool (Sonner) that displays subtle alerts
 *    in the bottom-right corner when actions happen (like booking a call).
 *
 * ⚠️ BEGINNER NOTE:
 * Providers act like "invisible atmosphere" — they make information available
 * to all child components without having to pass props through every single layer!
 */
"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Toaster } from "sonner";
import { ScrollObserver } from "../components/scroll-observer";
import { PreloaderProvider } from "./preloader-context";
import { LenisProvider } from "./lenis-provider";
import { CinematicPreloader } from "../components/cinematic-preloader";
import { Navigation } from "../components/navigation";
import { TriadsCursor } from "../components/triads-cursor";

export const RootProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const isCms = pathname?.startsWith("/dashboard");

  return (
    <PreloaderProvider>
      <LenisProvider>
        <CinematicPreloader />
        <ScrollObserver />
        {!isCms && <Navigation />}
        {!isCms && <TriadsCursor />}
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#000000",
              color: "#ffffff",
              border: "1px solid rgba(22, 119, 255, 0.35)",
              boxShadow: "0 12px 36px -8px rgba(6, 75, 255, 0.32)",
              borderRadius: "12px",
              fontFamily: "var(--font-sans)",
              fontSize: "14px",
            },
          }}
        />
      </LenisProvider>
    </PreloaderProvider>
  );
};

