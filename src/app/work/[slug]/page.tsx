/**
 * FILE: src/app/work/[slug]/page.tsx
 *
 * Thin Server Component rendering the bespoke Case Study Experience.
 */

import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GlobalLayout } from "../../../components/global-layout";
import { CaseStudyExperience } from "../../../components/case-study-experience";
import { getProjects, getProjectBySlug } from "@/actions/projects";
import { getTestimonialForProject } from "@/actions/testimonials";
import {
  buildCaseStudyJsonLd,
  buildPageMetadata,
  safeJsonLdString,
} from "@/lib/seo";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const project = await getProjectBySlug(resolvedParams.slug);
  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }
  return buildPageMetadata({
    title: `${project.clientName} — ${project.serviceCategory || project.industry}`,
    description: project.summary,
    path: `/work/${project.slug}`,
    ogType: "article",
    ogImage: project.coverImage,
    ogImageAlt: `${project.clientName} — ${project.serviceCategory || project.industry}`,
    keywords: project.tags,
  });
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const resolvedParams = await params;
  const [allProjects, project] = await Promise.all([
    getProjects(),
    getProjectBySlug(resolvedParams.slug),
  ]);

  if (!project) {
    notFound();
  }

  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  const testimonial = await getTestimonialForProject(project.slug);
  const jsonLd = buildCaseStudyJsonLd(project);

  return (
    <GlobalLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdString(jsonLd) }}
      />
      <CaseStudyExperience
        project={project}
        testimonial={testimonial}
        prevProject={prevProject}
        nextProject={nextProject}
        currentIndex={currentIndex}
        totalCount={allProjects.length}
      />
    </GlobalLayout>
  );
}
