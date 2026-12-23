"use server";

import {
  getVisibleTestimonials,
  getTestimonialById,
  getFeaturedTestimonials as mockGetFeaturedTestimonials,
  getTestimonialByProjectSlug,
} from "../mock/testimonials";

export async function getTestimonials() {
  return getVisibleTestimonials();
}

export async function getTestimonial(id: string) {
  return getTestimonialById(id) || null;
}

export async function getFeaturedTestimonials() {
  return mockGetFeaturedTestimonials();
}

export async function getTestimonialForProject(projectSlug: string) {
  return getTestimonialByProjectSlug(projectSlug) || null;
}
