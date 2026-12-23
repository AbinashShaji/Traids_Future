# Security Architecture & Current Status

Summary of security controls currently implemented in the Triads Future codebase.

## Implemented Controls
1. **HTTP Security Headers (`next.config.ts`):** `X-DNS-Prefetch-Control: on`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and `poweredByHeader: false`.
2. **Server-Side Input Validation & Escaping (`src/lib/contact-email.ts`, `src/actions/newsletter.ts`):** All contact and newsletter submissions are validated server-side with **Zod**. Contact notification HTML escapes all user-supplied fields before sending through Resend.
3. **Secret Hygiene:** `.env*` files are gitignored (only `.env.example` with placeholders is tracked). Server-only Resend credentials (`RESEND_API_KEY`, `LEAD_NOTIFICATION_EMAIL`, `LEAD_SENDER_EMAIL`) are never prefixed with `NEXT_PUBLIC_` or exposed in client bundles.
4. **CMS Surface Removed:** The former unprotected `/dashboard/**` route group, mock auth stubs (`src/actions/auth.ts`), and obsolete `DATABASE_URL`/`JWT_SECRET` `.env` file have been completely removed.
5. **Internal Draft Isolation:** Internal testimonial draft PDF resides in `docs/customer-testimonials-natural-draft.pdf` (outside `public/`), so it is not served publicly.
6. **JSON-LD Escaping:** Structured data in `src/app/insights/[slug]/page.tsx` escapes `<` as `\u003c`.
7. **Inline Script Scope:** The only inline script (`PRELOADER_BOOT_SCRIPT` in `src/app/layout.tsx`) is a static constant with zero user input.
8. **Dependency Audit:** `pnpm audit` currently reports zero known vulnerabilities.

## Remaining Pre-Launch Hardening
1. Add persistent rate limiting and bot/spam protection (e.g., edge/Redis limiter + honeypot or Turnstile) to `submitContactInquiry()`.
2. Populate and verify live Resend credentials in hosting environment variables.
3. Add `Strict-Transport-Security` (HSTS) and a tested `Content-Security-Policy` header in `next.config.ts`.
4. Add `robots: { index: false, follow: false }` on `/thank-you`.
