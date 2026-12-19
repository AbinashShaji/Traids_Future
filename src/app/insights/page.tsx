import { Suspense } from "react";
import type { Metadata } from "next";
import InsightsPageContent from "./insights-page-content";
import { getInsights } from "@/actions/insights";
import { GlobalLayout } from "../../components/global-layout";
import { Container } from "../../components/container";
import { settings } from "@/mock/settings";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://triadsfuture.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Insights — Ideas Beyond The Ordinary",
  description:
    "Explore 15 practical editorial articles from Triads Future covering business evolution, branding, high-converting websites, SEO, customer experience, and practical AI automation.",
  alternates: {
    canonical: `${siteUrl}/insights`,
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/insights`,
    title: "Insights — Ideas Beyond The Ordinary | Triads Future",
    description:
      "Practical editorial articles on business growth, branding, digital presence, SEO, customer experience, and automation.",
    siteName: settings.siteName,
  },
};

export default async function InsightsPage() {
  const articles = await getInsights();

  return (
    <Suspense
      fallback={
        <GlobalLayout>
          <div className="bg-[#000000] border-b border-white/[0.08] pt-8 pb-10 sm:pt-12 sm:pb-14">
            <Container size="default">
              <div className="max-w-3xl flex flex-col gap-3 animate-pulse">
                <div className="h-3 w-40 bg-[#000000] border border-[#142B59]/45" />
                <div className="h-12 w-72 sm:w-[28rem] bg-[#000000] border border-[#142B59]/45" />
                <div className="h-4 w-full max-w-md bg-[#000000] border border-[#142B59]/45" />
              </div>
            </Container>
          </div>
          <div className="bg-[#000000] py-10">
            <Container size="default">
              <div className="h-72 sm:h-96 w-full bg-[#000000] border border-[#142B59]/45 animate-pulse" />
            </Container>
          </div>
        </GlobalLayout>
      }
    >
      <InsightsPageContent articles={articles} />
    </Suspense>
  );
}
