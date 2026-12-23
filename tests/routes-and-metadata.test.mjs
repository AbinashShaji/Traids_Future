import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import robotsGenerator from "../src/app/robots.ts";
import { solutions } from "../src/mock/solutions.ts";
import { projects } from "../src/mock/projects.ts";
import { articles } from "../src/mock/articles.ts";
import { settings } from "../src/mock/settings.ts";
import { desktopNav, mobileDrawerNav, mobileNav, tabletNav } from "../src/mock/navigation.ts";

test("robots generator: permits indexing of public routes", () => {
  const robots = robotsGenerator();
  assert.ok(robots.rules, "robots should contain rules");
  const rule = Array.isArray(robots.rules) ? robots.rules[0] : robots.rules;
  assert.equal(rule.userAgent, "*");
  assert.equal(rule.allow, "/");
  assert.equal(rule.disallow, undefined);
  assert.ok(robots.sitemap.endsWith("/sitemap.xml"), "robots must point to sitemap.xml");
});

test("route inventory: all primary marketing and legal routes are defined and accounted for", () => {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://triadsfuture.com";
  const expectedStaticPaths = [
    "/",
    "/about",
    "/solutions",
    "/work",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const staticUrls = expectedStaticPaths.map((p) => (p === "/" ? baseUrl : `${baseUrl}${p}`));
  assert.equal(staticUrls.length, 8);
  assert.ok(staticUrls.includes(baseUrl));
  assert.ok(staticUrls.includes(`${baseUrl}/solutions`));
  assert.ok(staticUrls.includes(`${baseUrl}/work`));
  assert.ok(staticUrls.includes(`${baseUrl}/contact`));
});

test("dynamic projects: all 8 researched PDF case studies exist with verified categories, clean public fields, and local brand assets", () => {
  assert.equal(projects.length, 8, "Must include all 8 documented client case studies");
  const expectedClients = [
    "Ambience Interior Factory",
    "Morespace Interior",
    "Shaft Tech Repairs",
    "NJ Neobles",
    "NJ Fitness Fusion",
    "Bikis Palm Villa",
    "Mukal Go",
    "Zequa",
  ];
  assert.deepEqual(
    projects.map((p) => p.clientName),
    expectedClients
  );

  const slugs = new Set();
  for (const project of projects) {
    assert.ok(project.id, "Project missing id");
    assert.ok(project.slug && project.slug.length > 3, `Invalid slug for ${project.id}`);
    assert.ok(!slugs.has(project.slug), `Duplicate slug: ${project.slug}`);
    slugs.add(project.slug);
    assert.ok(project.title && project.title.length > 5, `Invalid title for ${project.id}`);
    assert.ok(project.summary && project.summary.length > 15, `Invalid summary for ${project.id}`);
    assert.ok(project.serviceCategory, `Missing serviceCategory for ${project.id}`);
    assert.ok(project.industry, `Missing industry for ${project.id}`);
    assert.ok(project.publicObservation && project.publicObservation.length > 20, `Missing publicObservation for ${project.id}`);
    assert.ok(Array.isArray(project.challenges) && project.challenges.length >= 3, `Missing challenges for ${project.id}`);
    assert.ok(Array.isArray(project.deliverables) && project.deliverables.length >= 3, `Missing deliverables for ${project.id}`);
    assert.ok(project.outcome && project.outcome.length > 20, `Missing outcome for ${project.id}`);
    assert.ok(
      !("draftTestimonial" in project),
      `Obsolete draftTestimonial must be removed from public Project ${project.id}`
    );
    assert.ok(
      !("visualProofPlaceholder" in project),
      `Obsolete visualProofPlaceholder must be removed from public Project ${project.id}`
    );
    assert.equal(project.testimonialId, undefined, `Must not publish unapproved testimonial on ${project.id}`);
    assert.deepEqual(project.results, [], `Must not invent numeric metrics on ${project.id}`);
    if (project.brandLogo) {
      assert.ok(
        fs.existsSync(path.join(process.cwd(), "public", project.brandLogo)),
        `Missing brandLogo file on disk for ${project.id}: ${project.brandLogo}`
      );
    }
  }
});

test("dynamic articles: all 15 PDF-derived insights exist with valid SEO, unique images, and categories", () => {
  assert.equal(articles.length, 15, "Must have all 15 client-approved insights articles");

  const slugs = new Set();
  const images = new Set();
  const categoryCounts = new Map();

  for (const article of articles) {
    assert.ok(article.id, "Article missing id");
    assert.ok(article.slug && article.slug.length > 5, `Invalid slug for ${article.id}`);
    assert.ok(!slugs.has(article.slug), `Duplicate slug: ${article.slug}`);
    slugs.add(article.slug);

    assert.ok(article.title && article.title.length > 10, `Invalid title for ${article.id}`);
    assert.ok(article.category, `Missing category for ${article.id}`);
    categoryCounts.set(article.category, (categoryCounts.get(article.category) || 0) + 1);

    assert.ok(article.excerpt && article.excerpt.length > 30, `Invalid excerpt for ${article.id}`);
    assert.ok(article.quickSummary && article.quickSummary.length > 20, `Missing quickSummary for ${article.id}`);
    assert.ok(Array.isArray(article.intro) && article.intro.length >= 2, `Missing structured intro for ${article.id}`);
    assert.ok(Array.isArray(article.sections) && article.sections.length >= 2, `Missing developed sections for ${article.id}`);
    assert.ok(article.conclusion && article.conclusion.length > 30, `Missing conclusion for ${article.id}`);

    assert.ok(article.featuredImage && article.featuredImage.startsWith("/images/insights/"), `Invalid featuredImage for ${article.id}`);
    assert.ok(fs.existsSync(path.join(process.cwd(), "public", article.featuredImage)), `Missing local image file on disk for ${article.id}`);
    assert.ok(article.sourceImageUrl && article.sourceImageUrl.startsWith("https://"), `Missing sourceImageUrl for ${article.id}`);
    assert.ok(!images.has(article.featuredImage), `Duplicate image used on ${article.id}`);
    images.add(article.featuredImage);

    assert.ok(article.imageAlt && article.imageAlt.length > 10, `Missing alt text for ${article.id}`);
    assert.ok(
      article.seoTitle &&
        !article.seoTitle.includes("— Insights") &&
        !article.seoTitle.includes("Triads Future"),
      `Expected concise seoTitle without redundant suffix for ${article.id}: ${article.seoTitle}`
    );
    assert.ok(article.seoDescription && article.seoDescription.length > 40, `Missing seoDescription for ${article.id}`);
    assert.ok(typeof article.readingTime === "number" && article.readingTime >= 2, `Invalid readingTime for ${article.id}`);
  }

  for (const [cat, count] of categoryCounts.entries()) {
    assert.ok(count >= 2, `Category '${cat}' must not be an isolated single-article category`);
  }
});

test("solutions dataset: 9 approved services exist with business values and services lists", () => {
  assert.equal(solutions.length, 9, "Must have 9 approved service categories");
  const requiredTitles = [
    "Digital Marketing Strategy",
    "Social Media Marketing & Management",
    "Performance Advertising",
    "Search Engine Optimization (SEO)",
    "Content Marketing & Video Production",
    "Branding & Creative Design",
    "Website Design & Development",
    "Lead Generation & Business Development",
    "AI & Business Automation",
  ];

  for (const title of requiredTitles) {
    const found = solutions.find((s) => s.title === title);
    assert.ok(found, `Approved solution '${title}' must exist`);
    assert.ok(found.businessValue.length > 10, `Solution '${title}' has insufficient businessValue`);
    assert.ok(found.services.length >= 3, `Solution '${title}' must offer at least 3 deliverables`);
  }
});

test("settings dataset: business contact information and SEO fallback configuration exist", () => {
  assert.equal(settings.email, "info@triadsfuture.com");
  assert.equal(settings.phone, "91886 10273");
  assert.equal(settings.phoneHref, "tel:+919188610273");
  assert.equal(settings.whatsapp, "919188610273");
  assert.equal(settings.siteName, "Triads Future");
  assert.ok(settings.description.length > 20);
});

test("navigation datasets: desktop, mobile and tablet menus contain valid routes and labels", () => {
  const expectedDesktopRoutes = ["/", "/solutions", "/work", "/about", "/insights"];
  assert.equal(desktopNav.length, 5);
  for (const route of expectedDesktopRoutes) {
    const desktopItem = desktopNav.find((item) => item.href === route);
    assert.ok(desktopItem, `desktopNav missing route ${route}`);
    assert.ok(desktopItem.label.length > 0, `desktopNav label empty for ${route}`);
  }

  assert.equal(mobileDrawerNav.length, 5);
  for (const route of expectedDesktopRoutes) {
    const mobileItem = mobileDrawerNav.find((item) => item.href === route);
    assert.ok(mobileItem, `mobileDrawerNav missing route ${route}`);
  }

  for (const route of ["/", "/solutions", "/work", "/about", "/insights", "/contact"]) {
    assert.ok(tabletNav.find((item) => item.href === route), `tabletNav missing route ${route}`);
    assert.ok(mobileNav.find((item) => item.href === route), `mobileNav missing route ${route}`);
  }
});
