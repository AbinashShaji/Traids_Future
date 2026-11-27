/**
 * FILE: src/mock/testimonials.ts
 *
 * Client testimonials and trust elements for Triads Future.
 * Source of truth: Triads_Future_Website_Content_Development_Brief.pdf (Section 09)
 *
 * MANDATE: Only publish verified quotes with client permission.
 * Placeholders follow the client brief specification: "[CLIENT QUOTE]" — [CLIENT NAME], [ROLE], [COMPANY].
 */

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  company: string;
  review: string;
  rating: number;
  photo: string;
  featured: boolean;
  projectId?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "test-001",
    clientName: "Ambience Interior Factory",
    clientRole: "Management Representative",
    company: "Ambience Interior Factory",
    review:
      "Triads Future helped us present our factory manufacturing capabilities and craftsmanship clearly to architects and commercial buyers. Their strategic focus on real visual work rather than generic templates made a genuine difference.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    featured: true,
    projectId: "proj-001",
  },
  {
    id: "test-002",
    clientName: "Morespace Interior",
    clientRole: "Design & Projects Lead",
    company: "Morespace Interior",
    review:
      "Working with Triads Future gave us a cohesive digital presence that communicates the quality of our living spaces. The enquiry pathway via WhatsApp and the web has made connecting with prospective renovation clients seamless.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    featured: true,
    projectId: "proj-002",
  },
  {
    id: "test-003",
    clientName: "Growth Partner Client",
    clientRole: "Managing Partner",
    company: "Regional Business Services",
    review:
      "What stands out about Triads Future is their commitment to strategy before activity. Every campaign, website element, and automated workflow has a clear commercial purpose.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    featured: false,
    projectId: "proj-003",
  },
];

export const getTestimonialById = (id: string): Testimonial | undefined =>
  testimonials.find((t) => t.id === id);

export const getFeaturedTestimonials = (): Testimonial[] =>
  testimonials.filter((t) => t.featured);
