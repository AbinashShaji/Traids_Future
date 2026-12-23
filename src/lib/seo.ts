/**
 * FILE: src/lib/seo.ts
 *
 * Shared technical SEO metadata & structured-data helpers built exclusively
 * from verified Triads Future business data in `src/mock/settings.ts`.
 */

import type { Metadata } from "next";
import { settings } from "../mock/settings";
import type { Project } from "../mock/projects";

export const DEFAULT_OG_IMAGE_PATH = "/opengraph-image";
export const DEFAULT_OG_IMAGE_WIDTH = 1200;
export const DEFAULT_OG_IMAGE_HEIGHT = 630;

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://triadsfuture.com").replace(/\/$/, "");
}

export function toAbsoluteUrl(pathname: string): string {
  const base = getSiteUrl();
  if (!pathname || pathname === "/") return base;
  return `${base}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

export function safeJsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  /** Set true on homepage to avoid appending `| Triads Future` via layout template. */
  absoluteTitle?: boolean;
  keywords?: string[];
  ogType?: "website" | "article";
  ogImage?: string;
  ogImageAlt?: string;
  noindex?: boolean;
}

export function buildPageMetadata(options: PageMetadataOptions): Metadata {
  const canonicalUrl = toAbsoluteUrl(options.path);
  const fullTitle = options.absoluteTitle
    ? options.title
    : `${options.title} | ${settings.siteName}`;
  const imageUrl = options.ogImage
    ? options.ogImage.startsWith("http")
      ? options.ogImage
      : toAbsoluteUrl(options.ogImage)
    : toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH);

  return {
    title: options.absoluteTitle ? { absolute: options.title } : options.title,
    description: options.description,
    ...(options.keywords && options.keywords.length > 0
      ? { keywords: options.keywords }
      : {}),
    ...(options.noindex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {
          alternates: {
            canonical: canonicalUrl,
          },
        }),
    openGraph: {
      type: options.ogType ?? "website",
      url: canonicalUrl,
      title: fullTitle,
      description: options.description,
      siteName: settings.siteName,
      locale: "en_US",
      images: [
        {
          url: imageUrl,
          ...(options.ogImage
            ? {}
            : {
                width: DEFAULT_OG_IMAGE_WIDTH,
                height: DEFAULT_OG_IMAGE_HEIGHT,
              }),
          alt: options.ogImageAlt || `${settings.siteName} — Digital Marketing & Creative Agency`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: options.description,
      images: [imageUrl],
    },
  };
}

export function buildOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  const sameAs = [settings.socials.instagram].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.siteName,
    url: siteUrl,
    logo: toAbsoluteUrl("/icon.png"),
    email: settings.email,
    telephone: "+91-91886-10273",
    description: settings.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "NH Bypass Road, Muttathara",
      addressLocality: "Thiruvananthapuram",
      addressRegion: "Kerala",
      postalCode: "695008",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-91886-10273",
        contactType: "customer service",
        email: settings.email,
        areaServed: "IN",
      },
      {
        "@type": "ContactPoint",
        telephone: "+91-82819-59472",
        contactType: "sales",
        areaServed: "IN",
      },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildLocalBusinessJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: settings.siteName,
    url: siteUrl,
    image: toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH),
    email: settings.email,
    telephone: "+91-91886-10273",
    description: settings.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "NH Bypass Road, Muttathara",
      addressLocality: "Thiruvananthapuram",
      addressRegion: "Kerala",
      postalCode: "695008",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "State",
      name: "Kerala",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    hasMap: settings.mapUrl,
    sameAs: [settings.socials.instagram].filter(Boolean),
  };
}

export function buildCaseStudyJsonLd(project: Project) {
  const url = toAbsoluteUrl(`/work/${project.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.clientName} — ${project.serviceCategory || project.industry}`,
    headline: project.title,
    description: project.summary,
    image: toAbsoluteUrl(project.coverImage),
    url,
    about: {
      "@type": "Organization",
      name: project.clientName,
    },
    creator: {
      "@type": "Organization",
      name: settings.siteName,
      url: getSiteUrl(),
    },
    keywords: project.tags.join(", "),
  };
}
