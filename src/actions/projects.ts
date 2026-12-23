"use server"

import { projects, getProjectBySlug as mockGetProjectBySlug, getFeaturedProjects as mockGetFeaturedProjects } from "../mock/projects";

export async function getProjects() {
  return projects;
}

export async function getProject(id: string) {
  return projects.find(p => p.id === id) || null;
}

export async function getProjectBySlug(slug: string) {
  return mockGetProjectBySlug(slug) || null;
}

export async function getFeaturedProjects() {
  return mockGetFeaturedProjects();
}
