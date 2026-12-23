import { Suspense } from "react";
import type { Metadata } from "next";
import WorkPageContent from "./work-page-content";
import { getProjects } from "@/actions/projects";
import { getTestimonials } from "@/actions/testimonials";
import { GlobalLayout } from "../../components/global-layout";
import { SectionWrapper } from "../../components/section-wrapper";
import { Container } from "../../components/container";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Work — Ideas in Action",
  description:
    "Explore selected client projects, brand campaigns, and digital platforms delivered by Triads Future for growing businesses.",
  path: "/work",
});

export default async function WorkPage() {
  const [projects, allTestimonials] = await Promise.all([
    getProjects(),
    getTestimonials(),
  ]);
  const projectTestimonials = allTestimonials
    .filter((item) => Boolean(item.projectSlug))
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.order - b.order);

  return (
    <Suspense
      fallback={
        <GlobalLayout>
          <SectionWrapper className="pt-24 pb-12 md:pt-32 md:pb-16">
            <Container>
              <div className="max-w-3xl flex flex-col gap-4 animate-pulse">
                <div className="h-4 w-32 bg-[#000000] border border-[#142B59]/45 rounded-full" />
                <div className="h-10 w-full max-w-xl bg-[#000000] border border-[#142B59]/45 rounded-xl" />
                <div className="h-5 w-full max-w-lg bg-[#000000] border border-[#142B59]/45 rounded-xl" />
              </div>
            </Container>
          </SectionWrapper>
        </GlobalLayout>
      }
    >
      <WorkPageContent
        projects={projects}
        testimonials={projectTestimonials}
      />
    </Suspense>
  );
}
