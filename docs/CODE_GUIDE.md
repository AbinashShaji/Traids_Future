# Code Guide

Developer reference for working in the current Triads Future codebase. *(Supersedes the older historical `docs/CODEBASE-GUIDE.md`.)*

## Where Things Live

| What | Where |
|------|-------|
| **Pages & Routes** | `src/app/` (e.g., `src/app/about/page.tsx`) |
| **UI & Section Components** | `src/components/` |
| **Layout & Global Providers** | `src/app/layout.tsx`, `src/providers/`, `src/components/global-layout.tsx` |
| **Content Data Modules** | `src/mock/` (`articles.ts`, `faq.ts`, `navigation.ts`, `projects.ts`, `settings.ts`, `solutions.ts`, `testimonials.ts`) |
| **Core Members Data** | `src/components/core-members-curtain.tsx` |
| **Server Actions & Email Lib** | `src/actions/` and `src/lib/contact-email.ts` |
| **Scroll-Scrubbed Motion Hooks** | `src/hooks/` (`use-homepage-motion.ts`, `use-subpage-motion.ts`, `use-insights-motion.ts`, `use-hero-to-about-transition.ts`, `motion-text-utils.ts`) |
| **Utilities** | `src/utils/cn.ts`, `src/utils/typewriter.tsx` |
| **Global Styles & Tokens** | `src/app/globals.css` |
| **Public Static Assets** | `public/brand/` and `public/images/{team,work,insights}/` |
| **Internal Reference Docs & PDFs** | `docs/` (never publicly served) |
| **Automated Tests** | `tests/*.test.mjs` |

## Common Tasks

### Add or Edit Content
- Update the corresponding module in `src/mock/` (keeping TypeScript interfaces intact).
- Place any new client logo or project media in `public/brand/clients/` or `public/images/work/<client-slug>/` using lowercase kebab-case filenames.
- Store internal draft documents in `docs/`, never inside `public/`.

### Run Verification
```bash
pnpm exec tsc --noEmit
pnpm exec eslint .
pnpm test
pnpm build
```
*Note: On Windows/OneDrive, stop `next dev` before running `pnpm build` if `.next` hits an `EPERM` file lock.*
