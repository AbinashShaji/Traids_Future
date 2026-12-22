/**
 * FILE: src/mock/testimonials.ts
 *
 * Customer testimonials for Triads Future.
 * Primary source on disk:
 *   public/brand/Triads_Future_Customer_Testimonials_Natural_Draft.pdf
 *   ("A Few Words from Our Clients")
 *
 * NOTE: The PDF contains a review note indicating these 8 statements are
 * conversational drafts prepared for client sign-off (no separate verified
 * screenshot/review files exist in `public/brand/`). The wording and client
 * names below match the supplied PDF verbatim with:
 * - Zero fabricated star ratings
 * - Zero invented spokesperson names or job titles
 * - Zero stock photography
 * Replace any `quote` or set `display: false` as clients confirm or revise.
 */

export type TestimonialSourceStatus = "pdf_draft" | "client_confirmed";

export interface Testimonial {
  id: string;
  order: number;
  clientName: string;
  quote: string;
  sourceFile: "public/brand/Triads_Future_Customer_Testimonials_Natural_Draft.pdf";
  sourceStatus: TestimonialSourceStatus;
  display: boolean;
  attributionName?: string;
  attributionRole?: string;
  projectId?: string;
  projectSlug?: string;
  logoSrc?: string;
  logoAlt?: string;
  logoNote?: string;
  featured?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: "test-001",
    order: 1,
    clientName: "Shaftech",
    quote:
      "Working with the Triads Future team has been a good experience. They understood what we wanted to communicate and helped us present our business more clearly. Communication was smooth, and we appreciated the effort they put into the work.",
    sourceFile: "public/brand/Triads_Future_Customer_Testimonials_Natural_Draft.pdf",
    sourceStatus: "pdf_draft",
    display: true,
    projectId: "proj-003",
    projectSlug: "shaft-tech-repairs-performance-marketing",
    logoSrc: "/brand/clients/shaftech-repairs.png",
    logoAlt: "ShaF Tech Repairs logo",
    featured: true,
  },
  {
    id: "test-002",
    order: 2,
    clientName: "Mukalgo",
    quote:
      "We had a nice experience working with Triads Future. The team was approachable, listened to our ideas and helped bring them together in a way that suited our brand. Overall, the process felt easy and comfortable.",
    sourceFile: "public/brand/Triads_Future_Customer_Testimonials_Natural_Draft.pdf",
    sourceStatus: "pdf_draft",
    display: true,
    projectId: "proj-007",
    projectSlug: "mughalgo-seo-search-marketing",
    logoSrc: "/brand/clients/mukal-go.webp",
    logoAlt: "MukalGo logo",
    featured: true,
  },
  {
    id: "test-003",
    order: 3,
    clientName: "Bikis",
    quote:
      "Triads Future helped us look at our online presence in a better way. They were easy to communicate with and open to our suggestions. We liked that they took time to understand what we needed instead of making things complicated.",
    sourceFile: "public/brand/Triads_Future_Customer_Testimonials_Natural_Draft.pdf",
    sourceStatus: "pdf_draft",
    display: true,
    projectId: "proj-006",
    projectSlug: "biki-spa-lm-villa-website-design-development",
    featured: false,
  },
  {
    id: "test-004",
    order: 4,
    clientName: "NJ Neobliss",
    quote:
      "Our experience with Triads Future has been positive. They took the time to understand our business and helped us communicate what we offer more clearly. The team was friendly, responsive and easy to work with.",
    sourceFile: "public/brand/Triads_Future_Customer_Testimonials_Natural_Draft.pdf",
    sourceStatus: "pdf_draft",
    display: true,
    projectId: "proj-004",
    projectSlug: "nj-neobles-content-creation-video-production",
    featured: false,
  },
  {
    id: "test-005",
    order: 5,
    clientName: "NJ Fitness Fusion",
    quote:
      "The team at Triads Future was friendly and understood the kind of image we wanted for our fitness brand. They listened to our ideas and helped us present things in a more engaging way. It was a smooth experience working with them.",
    sourceFile: "public/brand/Triads_Future_Customer_Testimonials_Natural_Draft.pdf",
    sourceStatus: "pdf_draft",
    display: true,
    projectId: "proj-005",
    projectSlug: "nj-fitness-fusion-branding-creative-design",
    featured: false,
  },
  {
    id: "test-006",
    order: 6,
    clientName: "NJ Skin Care Clinic",
    quote:
      "We wanted our clinic to have a clear and professional online presence, and the Triads Future team understood that. They were patient with our inputs, communicated well and helped us present our services in a simple, approachable way.",
    sourceFile: "public/brand/Triads_Future_Customer_Testimonials_Natural_Draft.pdf",
    sourceStatus: "pdf_draft",
    display: true,
    logoSrc: "/brand/clients/nj-beauty-clinic.svg",
    logoAlt: "NJ Beauty Clinic logo",
    logoNote: "Confirm supplied nj-beauty-clinic.svg matches NJ Skin Care Clinic before launch.",
    featured: false,
  },
  {
    id: "test-007",
    order: 7,
    clientName: "Morespace Interior",
    quote:
      "Working with Triads Future was a comfortable experience. They understood the kind of work we do and helped us showcase our interior projects and services more clearly. We could share our ideas freely, and the team was supportive throughout.",
    sourceFile: "public/brand/Triads_Future_Customer_Testimonials_Natural_Draft.pdf",
    sourceStatus: "pdf_draft",
    display: true,
    projectId: "proj-002",
    projectSlug: "morespace-interior-design-solutions",
    logoSrc: "/brand/clients/morespace-interior.svg",
    logoAlt: "Morespace Interior logo",
    featured: true,
  },
  {
    id: "test-008",
    order: 8,
    clientName: "Ambience Interior Factory",
    quote:
      "The Triads Future team took time to understand our factory and the services we provide. They helped us explain our work in a way that is easier for customers to understand. Communication was good, and they were open to our feedback.",
    sourceFile: "public/brand/Triads_Future_Customer_Testimonials_Natural_Draft.pdf",
    sourceStatus: "pdf_draft",
    display: true,
    projectId: "proj-001",
    projectSlug: "ambience-interior-factory-manufacturing-showcase",
    featured: true,
  },
];

export const getVisibleTestimonials = (
  list: readonly Testimonial[] = testimonials
): Testimonial[] =>
  [...list]
    .filter((item) => item.display && item.quote.trim().length > 0)
    .sort((a, b) => a.order - b.order);

export const getFeaturedTestimonials = (): Testimonial[] =>
  getVisibleTestimonials().filter((t) => t.featured);

export const getTestimonialById = (id: string): Testimonial | undefined =>
  getVisibleTestimonials().find((t) => t.id === id);

export const getTestimonialByProjectId = (
  projectId: string
): Testimonial | undefined =>
  getVisibleTestimonials().find((t) => t.projectId === projectId);

export const getTestimonialByProjectSlug = (
  projectSlug: string
): Testimonial | undefined =>
  getVisibleTestimonials().find((t) => t.projectSlug === projectSlug);
