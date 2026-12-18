import type { Faq } from "./seo-pages";

// Local blog posts. Each post belongs to one service area (AreaPage slug)
// and is written around a different oven or cooker topic, so no two posts
// say the same thing with the town name swapped.
export type BlogPost = {
  slug: string;
  area: string; // AreaPage slug
  service: string; // related service slug
  date: string; // ISO date published
  title: string; // <title>, keep under ~60 characters
  description: string; // meta description, keep under ~155 characters
  h1: string;
  lead: string;
  safety?: string;
  sections: { heading: string; body: string[] }[];
  checklist?: { heading: string; items: string[] };
  faqs: Faq[];
};
