/**
 * FILE: src/components/live-site-frame.tsx
 *
 * Minimalist desktop viewport frame that auto-plays a silent 4-second
 * slow-motion scroll preview when visible in the viewport and pauses on hover
 * (resuming when the cursor leaves). Respects `prefers-reduced-motion`.
 */
"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "../utils/cn";

interface LiveSiteFrameProps {
  href: string;
  title: string;
  domain?: string;
  screenshotSrc: string;
  videoSrc?: string;
  aspectClassName?: string;
  sizes?: string;
  priority?: boolean;
  disableLink?: boolean;
  className?: string;
}

export function LiveSiteFrame({
  href,
  title,
  screenshotSrc,
  videoSrc,
  aspectClassName = "aspect-[16/10]",
  sizes = "(max-width: 1024px) 100vw, 55vw",
  priority = false,
  disableLink = false,
  className,
}: LiveSiteFrameProps) {
  const frameRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [inView, setInView] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const [videoReady, setVideoReady] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  React.useEffect(() => {
    const el = frameRef.current;
    if (!el || !videoSrc) return;
    if (typeof IntersectionObserver === "undefined") {
      const rafId = window.requestAnimationFrame(() => setInView(true));
      return () => window.cancelAnimationFrame(rafId);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [videoSrc]);

  // Auto-play when visible, pause cleanly when hovered or offscreen
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    if (reducedMotion || !inView || isHovered) {
      video.pause();
      return;
    }

    video.play().catch(() => {
      // Autoplay gracefully falls back to the crisp static screenshot if blocked.
    });
  }, [inView, isHovered, reducedMotion, videoSrc]);

  const mediaContent = (
    <>
      <Image
        src={screenshotSrc}
        alt={`${title} website screenshot`}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-top"
      />
      {videoSrc && !reducedMotion && (
        <video
          ref={videoRef}
          src={videoSrc}
          poster={screenshotSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          aria-hidden="true"
          className={cn(
            "absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            videoReady ? "opacity-100" : "opacity-0"
          )}
        />
      )}
    </>
  );

  return (
    <div
      ref={frameRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "group relative flex flex-col overflow-hidden border border-white/[0.12] bg-[#000000] transition-colors duration-500 hover:border-[#1677FF]/60",
        className
      )}
    >
      {disableLink ? (
        <div
          className={cn(
            "relative block w-full overflow-hidden bg-[#000000]",
            aspectClassName
          )}
        >
          {mediaContent}
        </div>
      ) : (
        <Link
          href={href}
          aria-label={`Open case study for ${title}`}
          className={cn(
            "relative block w-full overflow-hidden bg-[#000000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1677FF]",
            aspectClassName
          )}
        >
          {mediaContent}
        </Link>
      )}
    </div>
  );
}
