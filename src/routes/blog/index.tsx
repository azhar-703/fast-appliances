import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SeoPageLayout } from "@/components/SeoPageLayout";
import { SITE_URL, findArea } from "@/lib/seo-pages";
import { BLOG_POSTS } from "@/lib/blog-posts";

const TITLE = "Oven & Cooker Repair Blog: Local Christmas Tips | Fast Appliances";
const DESCRIPTION =
  "Festive oven and cooker advice from our engineers for every town we cover, from Staines and Ashford to Reading, Watford and Guildford.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/blog` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/blog` }],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <SeoPageLayout
      h1="Festive oven and cooker advice, town by town"
      lead="Christmas is the busiest week of the year for ovens. Our engineers have written a practical guide for every area we cover, each one on a different fault or question we get asked."
      crumbs={[{ name: "Blog", href: "/blog" }]}
      faqs={[]}
      jsonLd={[]}
      bookHref="/?book=oven-cooker-repair"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {BLOG_POSTS.map((p) => (
          <a
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
          >
            <span className="text-xs font-medium uppercase tracking-wide text-accent">{findArea(p.area)?.name}</span>
            <span className="mt-1 font-semibold leading-snug">{p.h1}</span>
            <span className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description}</span>
            <span className="mt-3 flex items-center gap-1 text-sm font-medium text-accent">
              Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </a>
        ))}
      </div>
    </SeoPageLayout>
  );
}
