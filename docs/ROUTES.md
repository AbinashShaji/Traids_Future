# Application Routes

Current public routes served by the Triads Future Next.js App Router application (`src/app/`). The former unfinished `/dashboard/**` CMS routes have been removed.

## Public Routes

| Route | Source | Purpose | Data Source |
|-------|--------|---------|-------------|
| `/` | `src/app/page.tsx` | Homepage (Hero, About, Process, Why, Who, Capabilities, Values, Clients, Featured Work, Testimonials, Insights, Closing CTA) | `projects`, `articles`, `testimonials` |
| `/about` | `src/app/about/page.tsx` | Agency philosophy, Triad model, core values, Core Members curtain, FAQ | `src/components/core-members-curtain.tsx`, `faq` |
| `/solutions` | `src/app/solutions/page.tsx` | 9 approved service categories and deliverables | `src/mock/solutions.ts` |
| `/work` | `src/app/work/page.tsx` | Live launched site previews + interactive studio project showcase | `projects`, `testimonials` |
| `/work/[slug]` | `src/app/work/[slug]/page.tsx` | Editorial case study pages (`generateStaticParams`, 8 projects) | `projects`, `testimonials` |
| `/insights` | `src/app/insights/page.tsx` | Searchable, filterable journal directory (15 articles) | `articles` |
| `/insights/[slug]` | `src/app/insights/[slug]/page.tsx` | Article reading view with sticky rail & `BlogPosting` JSON-LD (15 articles) | `articles` |
| `/contact` | `src/app/contact/page.tsx` | Consultation form (Resend), direct channels, dark Google Map, FAQ | `settings`, `faq`, `src/actions/contact.ts` |
| `/thank-you` | `src/app/thank-you/page.tsx` | Post-submission confirmation screen | Static |
| `/privacy` | `src/app/privacy/page.tsx` | Privacy policy | `settings` |
| `/terms` | `src/app/terms/page.tsx` | Terms & conditions | `settings` |

## Metadata & System Files

| Route / File | Source | Purpose |
|--------------|--------|---------|
| `/robots.txt` | `src/app/robots.ts` | Allows indexing of public routes and links `/sitemap.xml` |
| `/sitemap.xml` | `src/app/sitemap.ts` | Lists 8 static routes, 8 projects, and 15 articles |
| Loading | `src/app/loading.tsx` | Global loading overlay |
| 404 | `src/app/not-found.tsx` | Branded not-found page |
| Icon | `src/app/icon.png` | Application icon |
