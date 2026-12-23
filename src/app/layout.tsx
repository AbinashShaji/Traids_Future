/**
 * FILE: src/app/layout.tsx
 *
 * WHAT THIS DOES:
 * The root HTML shell that wraps every single page on the Triads Future website.
 *
 * WHERE IT IS USED:
 * - Automatically called by Next.js around every route in the `src/app/` folder.
 *
 * HOW IT WORKS:
 * 1. Loads the 4-font typography system anchored by Evil Empire:
 *    - Evil Empire (local OTF by Tup Wanders, CC BY — main hero headings across all pages)
 *    - Instrument Serif Italic (homepage hero rotating blue highlight word)
 *    - Schibsted Grotesk (section headings & subheadings)
 *    - Hanken Grotesk (body copy, descriptions, UI & navigation)
 * 2. Injects global stylesheet (`globals.css`).
 * 3. Sets default SEO metadata (page title and search engine description).
 * 4. Mounts `<RootProviders>` (device detection + popup toaster).
 * 5. Mounts `<CustomCursor>` (the interactive mouse ring).
 * 6. Renders the active page's components inside `{children}`.
 *
 * ⚠️ BEGINNER WARNING:
 * This is the very foundation of the entire app. Any mistakes here will break the whole website!
 */

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import {
  Instrument_Serif,
  Schibsted_Grotesk,
  Hanken_Grotesk,
} from "next/font/google";
import "./globals.css";
import { RootProviders } from "../providers/root-providers";

const evilEmpire = localFont({
  src: "../fonts/evil-empire/Evil Empire.otf",
  weight: "400",
  style: "normal",
  variable: "--font-evil-empire",
  display: "swap",
  fallback: ["Impact", "Arial Narrow", "sans-serif"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-instrument-serif",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal"],
  variable: "--font-schibsted-grotesk",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal"],
  variable: "--font-hanken-grotesk",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#000000",
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://triadsfuture.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Triads Future — Digital Marketing & Creative Agency in Kerala",
    template: "%s | Triads Future",
  },
  description: "A digital marketing and creative agency helping businesses grow through strategy, content, branding, web development and smart automation. Based in Thiruvananthapuram, Kerala, India.",
  openGraph: {
    title: "Triads Future — Digital Marketing & Creative Agency in Kerala",
    description: "A digital marketing and creative agency helping businesses grow through strategy, content, branding, web development and smart automation. Based in Thiruvananthapuram, Kerala, India.",
    url: siteUrl,
    siteName: "Triads Future",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Triads Future — Digital Marketing & Creative Agency in Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Triads Future — Digital Marketing & Creative Agency in Kerala",
    description: "A digital marketing and creative agency helping businesses grow through strategy, content, branding, web development and smart automation. Based in Thiruvananthapuram, Kerala, India.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const PRELOADER_BOOT_SCRIPT = `(function(){try{if(window.location.pathname==="/"&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("data-tf-preloader","active");document.documentElement.setAttribute("data-tf-nav","hidden");window.setTimeout(function(){document.documentElement.removeAttribute("data-tf-preloader");},21000);window.setTimeout(function(){document.documentElement.removeAttribute("data-tf-nav");},24000);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${evilEmpire.variable} ${instrumentSerif.variable} ${schibstedGrotesk.variable} ${hankenGrotesk.variable} ${hankenGrotesk.className}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRELOADER_BOOT_SCRIPT }} />
      </head>
      <body
        suppressHydrationWarning
        className={`${hankenGrotesk.className} min-h-full flex flex-col bg-[#000000] text-white selection:bg-[#064BFF] selection:text-white`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[#000000] focus:text-white focus:border focus:border-[#1677FF] focus:rounded-full focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF] text-xs font-semibold uppercase tracking-wider"
        >
          Skip to main content
        </a>
        <RootProviders>
          {children}
        </RootProviders>
      </body>
    </html>
  );
}
