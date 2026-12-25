import type { BlogPost } from "./blog-types";
import { BLOG_POSTS_1 } from "./blog-posts-1";
import { BLOG_POSTS_2 } from "./blog-posts-2";
import { BLOG_POSTS_3 } from "./blog-posts-3";
import { BLOG_POSTS_4 } from "./blog-posts-4";

export type { BlogPost };

// The December 2026 oven and cooker posts, one per service area.
// Don't add more town-by-town posts: near-identical local posts can hold the site
// back on Google. Write a fuller fault guide based on real repairs instead
// (GUIDES in seo-brands.ts).
export const BLOG_POSTS: BlogPost[] = [...BLOG_POSTS_1, ...BLOG_POSTS_2, ...BLOG_POSTS_3, ...BLOG_POSTS_4];

export const findPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);
export const findPostForArea = (areaSlug: string) => BLOG_POSTS.find((p) => p.area === areaSlug);

// Posts that only make sense in the run-up to Christmas. The blog page lists them last.
const SEASONAL_SLUGS = new Set([
  "how-we-handle-christmas-oven-callouts-stanwell",
  "cooking-for-a-crowd-double-oven-harrow",
  "book-oven-repair-before-christmas-reading",
  "christmas-dinner-without-an-oven-harlow",
  "landlord-oven-repair-christmas-uxbridge-west-drayton",
  "turkey-cooking-unevenly-fan-oven-ashford",
  "oven-not-heating-christmas-staines",
]);
export const isSeasonal = (p: BlogPost) => SEASONAL_SLUGS.has(p.slug);
