/**
 * FILE: src/components/global-layout.tsx
 *
 * Clean global layout shell for Triads Future following FinZave architecture:
 * - Preserves top 72px spacer matching persistent fixed navigation in RootProviders
 * - Full-width main content area
 * - Full-width footer
 */
import * as React from "react";
import { Footer } from "../components/footer";
import { FloatingContactOrb } from "../components/floating-contact-orb";
import { cn } from "../utils/cn";

interface GlobalLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export const GlobalLayout: React.FC<GlobalLayoutProps> = ({
  children,
  className,
}) => {
  return (
    <div className="flex flex-col min-h-screen bg-[#000000] text-white relative z-0 overflow-x-clip">

      {/* 72px header clearance for persistent fixed Navigation in RootProviders */}
      <div className="h-[72px] w-full shrink-0" aria-hidden="true" />

      {/* Main Content Viewport & Footer (72px left clearance strictly on tablet 768px-1023px) */}
      <div className="flex-1 w-full flex flex-col md:pl-[72px] lg:pl-0">
        <main id="main-content" className={cn("flex-1 w-full flex flex-col relative z-10", className)}>
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* AssistiveTouch-style Draggable Floating Contact Orb */}
      <FloatingContactOrb />
    </div>
  );
};
