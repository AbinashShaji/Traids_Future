# Security Architecture & Current Status

Summary of security controls implemented in the Triads Future codebase.

## Implemented Controls
1. **HTTP Security Headers (`next.config.ts`):** `poweredByHeader: false`, `X-DNS-Prefetch-Control: on`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, and a production-scoped `Content-Security-Policy` permitting only self, required inline hydration/JSON-LD styles & scripts, Google Maps embeds/tiles, Google Fonts static files, and configured image origins (with `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, and `frame-ancestors 'none'`).
2. **Contact Form Abuse & Rate-Limit Protection (`src/actions/contact.ts`, `src/lib/contact-protection.ts`):** Honeypot (`website`), minimum fill-time check (`< 1500ms`), URL-flood limit (`> 4` URLs), validated client IP extraction, salted SHA-256 IP hashing (raw IPs are never stored or logged), and atomic **Upstash Redis REST `/pipeline`** limits (`120s` duplicate lock, `3/10m` per-IP burst, `10/24h` per-IP cap, `80/24h` global breaker), with optional fail-closed mode (`REQUIRE_PERSISTENT_RATE_LIMIT="true"`) and bounded local fallback when Redis is unset.
3. **Server-Side Input Validation & Escaping (`src/lib/contact-email.ts`, `src/actions/newsletter.ts`):** All contact and newsletter submissions are validated server-side with **Zod**. Contact email HTML escapes all user-supplied fields before sending through Resend.
4. **Newsletter Protection (`src/actions/newsletter.ts`):** Enforces HTTPS-only webhook URLs (`NEWSLETTER_WEBHOOK_URL` / `FORMSPREE_ENDPOINT`), offscreen honeypot filtering, request timeouts, and persistent/fallback rate limiting (`5/10m`, `15/24h` per hashed IP) while preserving the transparent maintenance fallback when unconfigured.
5. **Secret Hygiene:** `.env*` files are gitignored (only `.env.example` with placeholders is tracked). Server-only Resend, Upstash Redis, and newsletter credentials are never prefixed with `NEXT_PUBLIC_` or exposed in client bundles.
6. **Public Payload & Internal Asset Isolation:** Legacy `/dashboard/**` CMS routes, mock auth stubs, and obsolete `draftTestimonial`/`visualProofPlaceholder` fields on `Project` objects have been completely removed so no internal drafts leak into public HTML/RSC payloads. Internal draft PDFs reside in `docs/` outside `public/`.
7. **JSON-LD & Inline Script Safety:** Structured data uses `safeJsonLdString()` (escaping `<` as `\u003c`). The static `PRELOADER_BOOT_SCRIPT` in `src/app/layout.tsx` contains zero user input.
8. **Indexing Hygiene:** Utility confirmation page `/thank-you` explicitly emits `robots: { index: false, follow: false }` and is excluded from `sitemap.xml`.
9. **Cookie Consent Gate (`src/lib/cookie-consent.ts`):** Zero analytics, advertising, or tracking scripts load prior to explicit visitor opt-in.
10. **Dependency Audit:** `pnpm audit` reports zero known vulnerabilities across all dependencies.

## Client Deployment Checklist
1. Populate live **Resend** credentials (`RESEND_API_KEY`, `LEAD_NOTIFICATION_EMAIL`, `LEAD_SENDER_EMAIL`) and verify your custom sending domain in Resend DNS settings.
2. Provision **Upstash Redis** (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, random `RATE_LIMIT_SALT`) and optionally set `REQUIRE_PERSISTENT_RATE_LIMIT="true"`.
3. Set `NEXT_PUBLIC_SITE_URL` to the exact production HTTPS domain before deploying.
4. Optionally configure an HTTPS `NEWSLETTER_WEBHOOK_URL` or `FORMSPREE_ENDPOINT` when newsletter dispatch is ready.
