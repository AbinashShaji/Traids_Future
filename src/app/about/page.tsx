import type { Metadata } from "next";
import AboutPageContent from "./about-page-content";
import { getFAQs } from "@/actions/faq";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Digital Marketing & Creative Agency",
  description:
    "Learn about Triads Future, our mission, values, and how we help businesses grow through thoughtful strategy, creative communication, and practical digital solutions.",
  path: "/about",
});

// AboutPage renders the About page content.
// Inputs: None.
// Outputs: Renders the <AboutPageContent> component.
export default async function AboutPage() {
  const faqs = await getFAQs();
  return <AboutPageContent faqs={faqs} />;
}
