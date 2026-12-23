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
