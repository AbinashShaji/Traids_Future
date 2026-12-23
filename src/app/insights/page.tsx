import type { Metadata } from "next";
import InsightsPageContent from "./insights-page-content";
import { getInsights } from "@/actions/insights";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Insights — Ideas Beyond The Ordinary",
  description:
    "Explore 15 practical editorial articles from Triads Future covering business evolution, branding, high-converting websites, SEO, customer experience, and practical AI automation.",
  path: "/insights",
});

export default async function InsightsPage() {
  const articles = await getInsights();

  return <InsightsPageContent articles={articles} />;
}
