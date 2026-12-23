import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { subscribeToNewsletter } from "../src/actions/newsletter.ts";
import { footerSocials, getWhatsAppUrl, settings } from "../src/mock/settings.ts";

test("newsletter subscription: rejects empty or invalid email addresses", async () => {
  const emptyRes = await subscribeToNewsletter("");
  assert.equal(emptyRes.ok, false);
  assert.equal(emptyRes.status, "error");

  const invalidRes = await subscribeToNewsletter("not-an-email");
  assert.equal(invalidRes.ok, false);
  assert.equal(invalidRes.status, "error");
});

test("newsletter subscription: displays maintenance notice without faking success when unconfigured", async () => {
  const prevWebhook = process.env.NEWSLETTER_WEBHOOK_URL;
  const prevFormspree = process.env.FORMSPREE_ENDPOINT;
  delete process.env.NEWSLETTER_WEBHOOK_URL;
  delete process.env.FORMSPREE_ENDPOINT;

  try {
    const res = await subscribeToNewsletter("founder@example.com");
    assert.equal(res.ok, false);
    assert.equal(res.status, "unconfigured");
    assert.equal(
      res.message,
      "Newsletter subscription is currently undergoing maintenance. We'll be back soon!"
    );

    const formSrc = fs.readFileSync(
      path.join(process.cwd(), "src/components/newsletter-subscribe-form.tsx"),
      "utf8"
    );
    assert.ok(formSrc.includes("For more information or enquiries, contact us at:"));
    assert.ok(formSrc.includes("href={`mailto:${settings.email}`}"));
    assert.ok(!formSrc.includes("Article Updates Request"));
  } finally {
    if (prevWebhook !== undefined) process.env.NEWSLETTER_WEBHOOK_URL = prevWebhook;
    if (prevFormspree !== undefined) process.env.FORMSPREE_ENDPOINT = prevFormspree;
  }
});

test("newsletter subscription: silently accepts honeypot bot and rejects non-HTTPS webhook", async () => {
  const prevWebhook = process.env.NEWSLETTER_WEBHOOK_URL;
  try {
    process.env.NEWSLETTER_WEBHOOK_URL = "http://insecure.example.com/hook";
    const botRes = await subscribeToNewsletter("bot@example.com", {
      website: "https://spam.example",
    });
    assert.equal(botRes.ok, true);
    assert.equal(botRes.status, "subscribed");

    const insecureRes = await subscribeToNewsletter("founder@example.com");
    assert.equal(insecureRes.ok, false);
    assert.equal(insecureRes.status, "unconfigured");
  } finally {
    if (prevWebhook !== undefined) process.env.NEWSLETTER_WEBHOOK_URL = prevWebhook;
    else delete process.env.NEWSLETTER_WEBHOOK_URL;
  }
});

test("settings contact details: official email, phone, WhatsApp, and Instagram links match approved details", () => {
  assert.equal(settings.email, "info@triadsfuture.com");
  assert.equal(settings.phone, "91886 10273");
  assert.equal(settings.phoneHref, "tel:+919188610273");
  assert.equal(settings.secondaryPhone, "+91 82819 59472");
  assert.equal(settings.secondaryPhoneHref, "tel:+918281959472");
  assert.equal(settings.whatsapp, "919188610273");
  assert.equal(settings.whatsappHref, "https://wa.me/919188610273");
  assert.equal(
    getWhatsAppUrl(),
    `https://wa.me/919188610273?text=${encodeURIComponent(settings.whatsappPrefilledMessage)}`
  );
  assert.equal(
    settings.socials.instagram,
    "https://www.instagram.com/triadsfuture?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw=="
  );
  assert.equal(settings.socials.whatsapp, "");
  assert.deepEqual(
    footerSocials.map((s) => s.label),
    ["Instagram", "WhatsApp"]
  );
  for (const s of footerSocials) {
    if (s.id === "whatsapp") {
      assert.ok(s.url.startsWith("https://wa.me/919188610273?text="));
    } else if (s.id === "instagram") {
      assert.equal(
        s.url,
        "https://www.instagram.com/triadsfuture?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw=="
      );
    }
  }
});

test("footer rules: removes LinkedIn and X completely and keeps Instagram, WhatsApp, Email, and core nav", () => {
  const footerSrc = fs.readFileSync(
    path.join(process.cwd(), "src/components/footer.tsx"),
    "utf8"
  );
  assert.ok(!footerSrc.toLowerCase().includes("linkedin"));
  assert.ok(!footerSrc.includes('case "x"'));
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
