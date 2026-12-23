# Triads Future

Official website for **Triads Future** — a digital marketing, creative, web development, and smart automation agency based in Thiruvananthapuram, Kerala, India. Built with **Next.js 16** (App Router, Turbopack), **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Prerequisites

- **Node.js** `>=20.9.0`
- **pnpm** (`npm install -g pnpm` if not installed)
- **Git**

## Local Setup

```bash
git clone https://github.com/AbinashShaji/Triads_future.git
cd Triads_future
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Purpose |
| :--- | :--- |
| `pnpm dev` | Start the development server (`http://localhost:3000`) |
| `pnpm build` | Compile and generate the production build into `.next/` |
| `pnpm start` | Serve the production build locally after `pnpm build` |
| `pnpm lint` | Run ESLint across the repository |
| `pnpm test` | Run automated Node test suites (`tests/*.test.mjs`) |

## Key Features & Architecture

- **Public Routes:** `/`, `/about`, `/solutions`, `/work`, `/work/[slug]` (8 case studies), `/insights`, `/insights/[slug]` (15 articles), `/contact`, `/thank-you` (`noindex`), `/privacy` (`#cookies`), `/terms`, plus `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/icon.png`, `/apple-icon.png`, `/favicon.ico`, and `/opengraph-image`.
- **Contact Form & Anti-Abuse (`src/actions/contact.ts`, `src/lib/contact-email.ts`, `src/lib/contact-protection.ts`):** Server-side Zod validation, HTML escaping, Resend email delivery, honeypot/fill-time/URL-flood filtering, and atomic Upstash Redis REST persistent rate limiting + duplicate locks (with bounded local fallback when Redis is unset).
- **Newsletter (`src/actions/newsletter.ts`):** Server-side Zod validation, HTTPS-only webhook check, honeypot, and rate limiting. Displays a maintenance notice with direct email fallback when no webhook URL is configured.
- **Cookie Consent (`src/lib/cookie-consent.ts`, `src/components/cookie-consent.tsx`):** Enterprise bottom notice bar + Privacy Preference Center modal (`Accept All`, `Reject Optional`, `Customize Preferences`). Zero analytics or marketing trackers execute before explicit opt-in; preferences persist in `localStorage` + `SameSite=Lax` cookie and can be reopened from the Footer.
- **SEO & Brand Metadata (`src/lib/seo.ts`, `src/app/manifest.ts`):** Canonical URLs, Open Graph / Twitter cards, dynamic `1200×630` OG image, verified `Organization`, `ProfessionalService`, `CreativeWork`, and `BlogPosting` JSON-LD, square favicons, Apple Touch Icon, and `themeColor`.
- **Typography:** `Evil Empire` (local OTF by Tup Wanders, CC BY — credited on `/terms`), `Instrument Serif`, `Schibsted Grotesk`, and `Hanken Grotesk` loaded via `next/font`.
- **Error Handling:** Branded `src/app/error.tsx`, `src/app/global-error.tsx`, and `src/app/not-found.tsx`.

## Client Production Environment Configuration

Copy `.env.example` to `.env.local` for local testing and configure the same keys in your hosting provider (e.g., Vercel Project Settings → Environment Variables):

- **Site URL:** `NEXT_PUBLIC_SITE_URL` (exact live HTTPS domain for canonicals, OG URLs, `sitemap.xml`, and `robots.txt`).
- **Contact Email (Resend, server-only):** `RESEND_API_KEY`, `LEAD_NOTIFICATION_EMAIL`, `LEAD_SENDER_EMAIL` (`onboarding@resend.dev` for initial testing; switch to a verified custom domain sender for production).
- **Persistent Rate Limiting (Upstash Redis REST, server-only):** `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, optional `RATE_LIMIT_SALT`, `CONTACT_RATE_LIMIT_MAX_10M`, `CONTACT_RATE_LIMIT_MAX_24H`, `CONTACT_RATE_LIMIT_GLOBAL_24H`, and `REQUIRE_PERSISTENT_RATE_LIMIT="true"`.
- **Newsletter (optional, server-only):** `NEWSLETTER_WEBHOOK_URL` or `FORMSPREE_ENDPOINT` (must be `https://`).

> Never prefix secret credentials with `NEXT_PUBLIC_` and never commit `.env.local`.

## Project Structure

- `src/app/` — App Router pages, metadata, icons, manifest, sitemap, robots, and error boundaries.
- `src/actions/` — Server Actions (`contact`, `newsletter`, `faq`, `insights`, `projects`, `testimonials`).
- `src/components/` — UI primitives, layout, navigation, footer, cookie consent, case study, and motion components.
- `src/lib/` — Server helpers (`contact-email`, `contact-protection`, `cookie-consent`, `seo`).
- `src/mock/` — Structured static content datasets (projects, articles, solutions, testimonials, FAQs, settings).
- `src/hooks/` & `src/providers/` — Scroll-scrubbed motion hooks, Lenis, preloader context, and root providers.
- `public/` — Organized brand logos, team portraits, project visuals/videos, and insight imagery.
- `tests/` — Automated unit, security, SEO, cookie consent, and route tests.
