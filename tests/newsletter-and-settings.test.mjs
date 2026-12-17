import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { subscribeToNewsletter } from "../src/actions/newsletter.ts";
import { footerSocials, settings } from "../src/mock/settings.ts";

test("newsletter subscription: rejects empty or invalid email addresses", async () => {
  const emptyRes = await subscribeToNewsletter("");
  assert.equal(emptyRes.ok, false);
  assert.equal(emptyRes.status, "error");

  const invalidRes = await subscribeToNewsletter("not-an-email");
  assert.equal(invalidRes.ok, false);
  assert.equal(invalidRes.status, "error");
});

test("newsletter subscription: reports disabled delivery honestly without faking success when unconfigured", async () => {
  const prevWebhook = process.env.NEWSLETTER_WEBHOOK_URL;
  const prevFormspree = process.env.FORMSPREE_ENDPOINT;
  delete process.env.NEWSLETTER_WEBHOOK_URL;
  delete process.env.FORMSPREE_ENDPOINT;

  try {
    const res = await subscribeToNewsletter("founder@example.com");
    assert.equal(res.ok, false);
    assert.equal(res.status, "unconfigured");
    assert.ok(res.message.includes("info@triadsfuture.com"));
  } finally {
    if (prevWebhook !== undefined) process.env.NEWSLETTER_WEBHOOK_URL = prevWebhook;
    if (prevFormspree !== undefined) process.env.FORMSPREE_ENDPOINT = prevFormspree;
  }
});

test("settings contact details: official email, phone, and WhatsApp links match approved contact details while Instagram/X stay empty", () => {
  assert.equal(settings.email, "info@triadsfuture.com");
  assert.equal(settings.phone, "91886 10273");
  assert.equal(settings.phoneHref, "tel:+919188610273");
  assert.equal(settings.whatsapp, "919188610273");
  assert.equal(settings.socials.instagram, "");
  assert.equal(settings.socials.x, "");
  assert.equal(settings.socials.whatsapp, "");
  assert.deepEqual(
    footerSocials.map((s) => s.label),
    ["Instagram", "X", "WhatsApp"]
  );
  for (const s of footerSocials) {
    if (s.id === "whatsapp") {
      assert.ok(s.url.startsWith("https://wa.me/919188610273?text="));
    } else {
      assert.equal(s.url, "", `Expected unverified ${s.label} URL to remain empty`);
    }
  }
});

test("footer rules: removes LinkedIn completely and keeps only Instagram, X, WhatsApp, Email, and core nav", () => {
  const footerSrc = fs.readFileSync(
    path.join(process.cwd(), "src/components/footer.tsx"),
    "utf8"
  );
  assert.ok(!footerSrc.toLowerCase().includes("linkedin"));
  assert.ok(footerSrc.includes("footerSocials"));
  assert.ok(footerSrc.includes("NewsletterSubscribeForm"));
  assert.ok(footerSrc.includes('href="/privacy"'));
  assert.ok(footerSrc.includes('href="/terms"'));
});

test("insights terminology and breadcrumb: uses Article labels and removes top breadcrumb back-navigation", () => {
  const insightsContent = fs.readFileSync(
    path.join(process.cwd(), "src/app/insights/insights-page-content.tsx"),
    "utf8"
  );
  const articlePage = fs.readFileSync(
    path.join(process.cwd(), "src/app/insights/[slug]/page.tsx"),
    "utf8"
  );
  const featuredStage = fs.readFileSync(
    path.join(process.cwd(), "src/components/featured-perspective-stage.tsx"),
    "utf8"
  );

  assert.ok(!insightsContent.includes("Put Ideas to Work"));
  assert.ok(!insightsContent.includes("Read Perspective"));
  assert.ok(!featuredStage.includes("Read Perspective"));
  assert.ok(!featuredStage.includes("Lead Perspective"));
  assert.ok(articlePage.includes('aria-label="Breadcrumb"'));
  assert.ok(!articlePage.includes('href="/insights"\n                  className="inline-flex'));
});
