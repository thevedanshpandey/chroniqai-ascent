import { ResourcePost } from "./types";

export const RESOURCE_POSTS: ResourcePost[] = [];

export function getAllPosts(): ResourcePost[] {
  return RESOURCE_POSTS;
}

export function getPostBySlug(slug: string): ResourcePost | undefined {
  return RESOURCE_POSTS.find((p) => p.slug === slug);
}

export function getAllCategories(): string[] {
  return ["All"];
}

export function getRelatedPosts(currentSlug: string, limit = 2): ResourcePost[] {
  return RESOURCE_POSTS.filter((p) => p.slug !== currentSlug).slice(0, limit);
}
