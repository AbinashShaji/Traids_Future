import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import {
  COOKIE_CONSENT_COOKIE_NAME,
  buildConsentCookieString,
  createConsentRecord,
  hasConsentFor,
  parseStoredConsent,
} from "../src/lib/cookie-consent.ts";
import { settings } from "../src/mock/settings.ts";

test("cookie consent helpers: enforce essential always on and reject optional by default", () => {
  assert.equal(hasConsentFor(null, "essential"), true);
  assert.equal(hasConsentFor(null, "analytics"), false);
  assert.equal(hasConsentFor(null, "marketing"), false);

  const rejected = createConsentRecord(
    { analytics: false, marketing: false },
    new Date("2026-12-23T12:00:00Z")
  );
  assert.equal(rejected.version, 1);
  assert.equal(rejected.preferences.essential, true);
  assert.equal(hasConsentFor(rejected, "analytics"), false);
  assert.equal(hasConsentFor(rejected, "marketing"), false);

  const accepted = createConsentRecord(
    { analytics: true, marketing: true },
    new Date("2026-12-23T12:00:00Z")
  );
  assert.equal(hasConsentFor(accepted, "analytics"), true);
  assert.equal(hasConsentFor(accepted, "marketing"), true);

  const parsed = parseStoredConsent(JSON.stringify(accepted));
  assert.deepEqual(parsed, accepted);
  assert.equal(parseStoredConsent("not-json"), null);
  assert.equal(
    parseStoredConsent(
      JSON.stringify({
        version: 99,
        preferences: { analytics: true, marketing: true },
        updatedAt: "2026-01-01",
      })
    ),
    null
  );
  assert.equal(
    parseStoredConsent(
      JSON.stringify({
        version: 1,
        preferences: { analytics: "yes", marketing: false },
        updatedAt: "2026-01-01",
      })
    ),
    null
  );

  const cookieHttp = buildConsentCookieString(accepted, false);
  assert.ok(cookieHttp.startsWith(`${COOKIE_CONSENT_COOKIE_NAME}=`));
  assert.ok(cookieHttp.includes("SameSite=Lax"));
  assert.ok(cookieHttp.includes("Path=/"));
  assert.ok(!cookieHttp.includes("Secure"));

  const cookieHttps = buildConsentCookieString(accepted, true);
  assert.ok(cookieHttps.includes("Secure"));
});

test("cookie consent UI & zero pre-consent trackers", () => {
  const consentSrc = fs.readFileSync(
    path.join(process.cwd(), "src/components/cookie-consent.tsx"),
    "utf8"
  );
  const footerSrc = fs.readFileSync(
    path.join(process.cwd(), "src/components/footer.tsx"),
    "utf8"
  );
  const privacySrc = fs.readFileSync(
    path.join(process.cwd(), "src/app/privacy/page.tsx"),
    "utf8"
  );
  const layoutSrc = fs.readFileSync(
    path.join(process.cwd(), "src/app/layout.tsx"),
    "utf8"
  );

  assert.ok(consentSrc.includes("Accept All"));
  assert.ok(consentSrc.includes("Reject Optional"));
  assert.ok(consentSrc.includes("Customize"));
  assert.ok(consentSrc.includes("/privacy#cookies"));
  assert.ok(footerSrc.includes("Cookie Preferences"));
  assert.ok(footerSrc.includes("openCookiePreferences"));
  assert.ok(privacySrc.includes('id="cookies"'));

  for (const tracker of [
    "googletagmanager",
    "gtag(",
    "fbevents.js",
    "fbq(",
    "clarity.ms",
    "hotjar",
  ]) {
    assert.ok(!layoutSrc.includes(tracker), `layout.tsx must not inject ${tracker}`);
    assert.ok(
      !consentSrc.includes(tracker),
      `cookie-consent.tsx must not inject ${tracker}`
    );
  }
});

test("SEO route source audit: zero duplicate brand suffixes, shared helper, OG image, and noindex", () => {
  assert.equal(
    fs.existsSync(path.join(process.cwd(), "src/app/opengraph-image.tsx")),
    true
  );
  assert.equal(settings.seo.ogImage, "/opengraph-image");

  const pages = [
    "src/app/page.tsx",
    "src/app/about/page.tsx",
    "src/app/solutions/page.tsx",
    "src/app/work/page.tsx",
    "src/app/work/[slug]/page.tsx",
    "src/app/insights/page.tsx",
    "src/app/contact/page.tsx",
    "src/app/privacy/page.tsx",
    "src/app/terms/page.tsx",
  ];

  for (const rel of pages) {
    const src = fs.readFileSync(path.join(process.cwd(), rel), "utf8");
    assert.ok(
      !/title:.*Triads Future/.test(src),
      `${rel} must not hardcode Triads Future in title (layout template appends it)`
    );
    assert.ok(
      src.includes("buildPageMetadata"),
      `${rel} should use buildPageMetadata for canonical/OG/Twitter consistency`
    );
  }

  const tySrc = fs.readFileSync(
    path.join(process.cwd(), "src/app/thank-you/page.tsx"),
    "utf8"
  );
  assert.ok(tySrc.includes("noindex: true"));

  const seoSrc = fs.readFileSync(path.join(process.cwd(), "src/lib/seo.ts"), "utf8");
  assert.ok(seoSrc.includes('replace(/</g, "\\\\u003c")'));
  assert.ok(!seoSrc.includes("aggregateRating"));
  assert.ok(seoSrc.includes("695008"));
  assert.ok(seoSrc.includes("Thiruvananthapuram"));
});

test("SEO built HTML check: verifies titles, canonicals, OG images, noindex, and JSON-LD when .next exists", () => {
  const nextAppDir = path.join(process.cwd(), ".next/server/app");
  if (!fs.existsSync(path.join(nextAppDir, "index.html"))) {
    return;
  }

  const routes = [
    { file: "index.html", expectPath: "", expectLd: true },
    { file: "about.html", expectPath: "/about" },
    { file: "solutions.html", expectPath: "/solutions" },
    { file: "work.html", expectPath: "/work" },
    {
      file: "work/ambience-interior-factory-manufacturing-showcase.html",
      expectPath: "/work/ambience-interior-factory-manufacturing-showcase",
      expectLd: true,
    },
    { file: "insights.html", expectPath: "/insights" },
    {
      file: "insights/the-future-belongs-to-businesses-that-evolve.html",
      expectPath: "/insights/the-future-belongs-to-businesses-that-evolve",
      expectLd: true,
    },
    { file: "contact.html", expectPath: "/contact", expectLd: true },
    { file: "privacy.html", expectPath: "/privacy" },
    { file: "terms.html", expectPath: "/terms" },
  ];

  for (const r of routes) {
    const html = fs.readFileSync(path.join(nextAppDir, r.file), "utf8");
    const titleMatch = /<title>([^<]+)<\/title>/.exec(html);
    assert.ok(titleMatch, `Missing <title> in ${r.file}`);
    assert.ok(
      !/Triads Future\s*\|\s*Triads Future/.test(titleMatch[1]),
      `Duplicate brand suffix in ${r.file}: ${titleMatch[1]}`
    );
    assert.ok(
      html.includes(`rel="canonical"`) &&
        html.includes(`https://triadsfuture.com${r.expectPath}`),
      `Missing/wrong canonical in ${r.file}`
    );
    assert.ok(html.includes(`property="og:image"`), `Missing og:image in ${r.file}`);
    assert.ok(
      html.includes(`name="twitter:card" content="summary_large_image"`),
      `Missing twitter:card in ${r.file}`
    );
    if (r.expectLd) {
      assert.ok(
        html.includes(`type="application/ld+json"`),
        `Missing JSON-LD in ${r.file}`
      );
    }
    assert.ok(
      !/REQUIRES CLIENT APPROVAL/.test(html),
      `Internal draft string leaked into ${r.file}`
    );
    if (r.file === "contact.html" || r.file === "insights.html") {
      assert.ok(
        /<h1\b/i.test(html),
        `${r.file} must render <h1> in initial static HTML without Suspense skeleton bailout`
      );
    }
  }

  const tyHtml = fs.readFileSync(path.join(nextAppDir, "thank-you.html"), "utf8");
  assert.ok(
    tyHtml.includes("noindex") && tyHtml.includes("nofollow"),
    "thank-you.html must render noindex, nofollow"
  );
});
