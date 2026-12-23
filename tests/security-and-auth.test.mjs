import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import nextConfig from "../next.config.ts";

test("next.config.ts: security headers are configured and properly structured", async () => {
  assert.ok(typeof nextConfig.headers === "function", "next.config.ts must define an async headers() function");
  const headersConfig = await nextConfig.headers();
  assert.ok(Array.isArray(headersConfig), "headers() must return an array");

  const catchAll = headersConfig.find((h) => h.source === "/:path*");
  assert.ok(catchAll, "Catch-all security header rule '/:path*' must exist");

  const headerMap = new Map();
  for (const item of catchAll.headers) {
    headerMap.set(item.key, item.value);
  }

  assert.equal(headerMap.get("X-Frame-Options"), "DENY");
  assert.equal(headerMap.get("X-Content-Type-Options"), "nosniff");
  assert.equal(headerMap.get("Referrer-Policy"), "strict-origin-when-cross-origin");
  assert.equal(headerMap.get("Permissions-Policy"), "camera=(), microphone=(), geolocation=()");
  assert.equal(headerMap.get("X-DNS-Prefetch-Control"), "on");
  assert.equal(
    headerMap.get("Strict-Transport-Security"),
    "max-age=63072000; includeSubDomains; preload"
  );
  const csp = headerMap.get("Content-Security-Policy") || "";
  assert.ok(csp.includes("default-src 'self'"), "CSP must define default-src 'self'");
  assert.ok(csp.includes("frame-ancestors 'none'"), "CSP must block framing");
  assert.ok(csp.includes("object-src 'none'"), "CSP must block objects");
  assert.ok(csp.includes("https://maps.google.com"), "CSP must allow Google Maps embeds");
});

test("cms removal: no dashboard routes, auth stub, or Card CMS component remain", () => {
  const root = process.cwd();
  assert.equal(fs.existsSync(path.join(root, "src/app/(cms)")), false, "CMS route group must be removed");
  assert.equal(fs.existsSync(path.join(root, "src/actions/auth.ts")), false, "auth stub must be removed");
  assert.equal(fs.existsSync(path.join(root, "src/components/card.tsx")), false, "unused CMS Card component must be removed");
});
