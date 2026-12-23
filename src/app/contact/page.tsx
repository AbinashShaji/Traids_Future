import type { Metadata } from "next";
import { ContactPageContent } from "./contact-page-content";
import { getFAQs } from "@/actions/faq";
import {
  buildLocalBusinessJsonLd,
  buildPageMetadata,
  safeJsonLdString,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Consultation",
  description:
    "Get in touch with Triads Future in Thiruvananthapuram, Kerala to discuss digital marketing, branding, web development, or growth strategy for your business.",
  path: "/contact",
});

export default async function ContactPage() {
  const faqs = await getFAQs();
  const jsonLd = buildLocalBusinessJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdString(jsonLd) }}
      />
      <ContactPageContent faqs={faqs} />
    </>
  );
}
