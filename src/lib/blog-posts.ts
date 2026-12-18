import type { BlogPost } from "./blog-types";
import { BLOG_POSTS_1 } from "./blog-posts-1";
import { BLOG_POSTS_2 } from "./blog-posts-2";
import { BLOG_POSTS_3 } from "./blog-posts-3";
import { BLOG_POSTS_4 } from "./blog-posts-4";

export type { BlogPost };

// One festive oven and cooker post per service area, each on a different topic.
export const BLOG_POSTS: BlogPost[] = [...BLOG_POSTS_1, ...BLOG_POSTS_2, ...BLOG_POSTS_3, ...BLOG_POSTS_4];

export const findPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);
export const findPostForArea = (areaSlug: string) => BLOG_POSTS.find((p) => p.area === areaSlug);
