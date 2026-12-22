import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import {
  testimonials,
  getVisibleTestimonials,
  getFeaturedTestimonials,
  getTestimonialById,
  getTestimonialByProjectId,
  getTestimonialByProjectSlug,
} from "../src/mock/testimonials.ts";
import { projects } from "../src/mock/projects.ts";

const EXPECTED_CLIENTS = [
  "Shaftech",
  "Mukalgo",
  "Bikis",
  "NJ Neobliss",
  "NJ Fitness Fusion",
  "NJ Skin Care Clinic",
  "Morespace Interior",
  "Ambience Interior Factory",
];

test("testimonials dataset: preserves all 8 PDF clients verbatim with zero fake ratings or invented roles", () => {
  assert.equal(testimonials.length, 8);
  assert.deepEqual(
    testimonials.map((t) => t.clientName),
    EXPECTED_CLIENTS
  );

  for (const item of testimonials) {
    assert.equal(item.display, true);
    assert.equal(
      item.sourceFile,
      "public/brand/Triads_Future_Customer_Testimonials_Natural_Draft.pdf"
    );
    assert.ok(item.quote.length > 60, `Expected full quote text for ${item.clientName}`);
    assert.equal("rating" in item, false, `Must not include fabricated rating on ${item.id}`);
    assert.equal("photo" in item, false, `Must not include stock photo on ${item.id}`);
    assert.equal(item.attributionName, undefined, `Must not invent name on ${item.id}`);
    assert.equal(item.attributionRole, undefined, `Must not invent role on ${item.id}`);
  }
});

test("testimonials assets & project links: local brand logos exist and mapped case studies resolve", () => {
  let linkedCount = 0;
  for (const item of testimonials) {
    if (item.logoSrc) {
      assert.ok(item.logoSrc.startsWith("/brand/clients/"));
      assert.ok(
        fs.existsSync(path.join(process.cwd(), "public", item.logoSrc)),
        `Missing logo file on disk for ${item.id}: ${item.logoSrc}`
      );
    }

    if (item.projectId || item.projectSlug) {
      linkedCount += 1;
      const matched = projects.find(
        (p) => p.id === item.projectId && p.slug === item.projectSlug
      );
      assert.ok(
        matched,
        `Project link mismatch on ${item.id}: ${item.projectId} / ${item.projectSlug}`
      );
    }
  }
  assert.equal(linkedCount, 7, "Expected 7 testimonials linked to documented case studies");
});

test("testimonial selectors: expose visible quotes for Home, Work, and project detail pages", () => {
  const all = getVisibleTestimonials();
  assert.equal(all.length, 8);

  const featured = getFeaturedTestimonials();
  assert.equal(featured.length, 4);

  assert.equal(getTestimonialById("test-001")?.clientName, "Shaftech");
  assert.equal(getTestimonialByProjectId("proj-001")?.clientName, "Ambience Interior Factory");
  assert.equal(
    getTestimonialByProjectSlug("morespace-interior-design-solutions")?.clientName,
    "Morespace Interior"
  );
  assert.equal(
    getVisibleTestimonials([{ ...all[0], display: false }]).length,
    0
  );
});

test("UI components audit: removes directory/approval counters, separate Work dump, star ratings, and stock images", () => {
  const files = [
    "src/components/client-voices-section.tsx",
    "src/components/case-study-experience.tsx",
    "src/app/work/work-page-content.tsx",
    "src/app/work/[slug]/page.tsx",
  ];

  for (const relPath of files) {
    const src = fs.readFileSync(path.join(process.cwd(), relPath), "utf8");
    assert.ok(!/DRAFTS UNPUBLISHED/i.test(src), `${relPath} must not show draft counter`);
    assert.ok(!/APPROVED QUOTES/i.test(src), `${relPath} must not show approval counter`);
    assert.ok(!/IN REVIEW/i.test(src), `${relPath} must not show in-review directory text`);
    assert.ok(!/\bStar\b/.test(src), `${relPath} must not render star icons`);
    assert.ok(!/unsplash\.com/i.test(src), `${relPath} must not reference stock Unsplash imagery`);
  }

  const workSrc = fs.readFileSync(
    path.join(process.cwd(), "src/app/work/work-page-content.tsx"),
    "utf8"
  );
  assert.ok(!workSrc.includes("WorkClientVoices"), "work page must embed quotes inside project presentations, not a separate section");
  assert.ok(workSrc.includes("LiveSiteFrame"), "work page must render live website viewport frames");
  assert.ok(workSrc.includes("activeStudioQuote.quote"), "work page interactive showcase must render linked client quote");
  assert.ok(!/approval|placeholder|pending|fake/i.test(workSrc), "work page UI must not show draft/approval/placeholder wording");
});
