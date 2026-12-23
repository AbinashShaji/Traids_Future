# Architecture Overview

## Current Stack
- **Framework:** Next.js `16.5.3` (App Router, Turbopack)
- **UI Library:** React `19.2.4`
- **Language:** TypeScript `5` (`strict: true`)
- **Styling:** Tailwind CSS `4.3.3`
- **Motion & Scroll:** GSAP (`ScrollTrigger`) + Lenis (`autoRaf: false`, driven by GSAP ticker) + Framer Motion
- **Forms & Validation:** React Hook Form + Zod (`4.x`)
- **Lead Email Delivery:** Resend Node.js SDK (`resend@6.50.0`) via server action
- **Notifications & Icons:** Sonner + Lucide React

## Application Structure
The website is a public-facing marketing and portfolio application. The former unfinished CMS/dashboard route group (`/dashboard/**`) and Prisma/auth stubs have been removed.

- `src/app/`: App Router pages, dynamic routes (`/work/[slug]`, `/insights/[slug]`), `loading.tsx`, `not-found.tsx`, `robots.ts`, `sitemap.ts`, and `globals.css`.
- `src/components/`: Reusable UI and section components (`Navigation`, `Footer`, `GlobalLayout`, `LiveSiteFrame`, `CaseStudyExperience`, `CoreMembersCurtain`, `ClientVoicesSection`, `TriadsCursor`, etc.).
- `src/hooks/`: Scroll-scrubbed GSAP motion hooks (`use-homepage-motion.ts`, `use-subpage-motion.ts`, `use-insights-motion.ts`, `use-hero-to-about-transition.ts`) and shared DOM text helper (`motion-text-utils.ts`).
- `src/providers/`: `RootProviders`, `LenisProvider`, and `PreloaderProvider`.
- `src/actions/`: Server Actions — read helpers for content (`faq.ts`, `insights.ts`, `projects.ts`, `testimonials.ts`), live Resend contact submission (`contact.ts`), and webhook-backed newsletter handler (`newsletter.ts`).
- `src/lib/`: `contact-email.ts` (Zod schema, Resend email builder & HTML escaping, deduplication key helper).
- `src/mock/`: Structured static content modules (`articles.ts`, `faq.ts`, `navigation.ts`, `projects.ts`, `settings.ts`, `solutions.ts`, `testimonials.ts`).
- `src/utils/`: `cn.ts` (`clsx` + `tailwind-merge`) and `typewriter.tsx`.
- `public/`: Organised static assets (`brand/identity/`, `brand/clients/`, `brand/clients/originals/`, `images/team/`, `images/work/<client-slug>/`, `images/insights/`).
- `docs/`: Internal documentation and draft source PDFs (kept outside `public/`).
- `tests/`: Automated Node test suite (`node --test --experimental-strip-types tests/*.test.mjs`).

## Key Architectural Notes
- **Typography:** 4-font system loaded in `src/app/layout.tsx` (`Evil Empire` local OTF, `Instrument Serif Italic`, `Schibsted Grotesk`, `Hanken Grotesk`).
- **Smooth Scroll & Motion:** `LenisProvider` integrates strictly with GSAP's ticker; all scroll-scrubbed motion hooks honor `prefers-reduced-motion: reduce`.
- **Internal Drafts:** Customer testimonial source PDFs live under `docs/` so they are never publicly served under `public/`.
