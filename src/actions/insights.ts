"use server";

import {
  articles,
  getFeaturedArticle as findFeaturedArticle,
  getHomeInsights as findHomeInsights,
  getInsightBySlug as findInsightBySlug,
  getRelatedInsights as findRelatedInsights,
  getAdjacentInsights as findAdjacentInsights,
} from "../mock/articles";

export async function getInsights() {
  return articles;
}

export async function getInsight(id: string) {
  return articles.find((a) => a.id === id) || null;
}

export async function getInsightBySlug(slug: string) {
  return findInsightBySlug(slug) || null;
}

export async function getRelatedInsights(category: string, excludeSlug: string, limit = 2) {
  return findRelatedInsights(category, excludeSlug, limit);
}

export async function getAdjacentInsights(slug: string) {
  return findAdjacentInsights(slug);
}

export async function getFeaturedArticle() {
  return findFeaturedArticle() || null;
}

export async function getHomeInsights(limit = 3) {
  return findHomeInsights(limit);
}

export async function createInsight(_formData: FormData) {
  // Mock mode: no-op. Backend will be implemented in the next phase.
  console.log("[MOCK] createInsight called — no backend connected.");
}

export async function updateInsight(_id: string, _formData: FormData) {
  // Mock mode: no-op. Backend will be implemented in the next phase.
  console.log("[MOCK] updateInsight called — no backend connected.");
}

export async function deleteInsight(_id: string) {
  // Mock mode: no-op. Backend will be implemented in the next phase.
  console.log("[MOCK] deleteInsight called — no backend connected.");
}
