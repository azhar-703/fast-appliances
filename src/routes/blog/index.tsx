import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { SITE_URL } from "@/lib/seo-pages";
import { GUIDES } from "@/lib/seo-brands";
import { BLOG_POSTS, isSeasonal, type BlogPost } from "@/lib/blog-posts";

const TITLE = "Appliance Repair Advice & Fault Guides | Fast Appliances";
const DESCRIPTION =
  "Plain advice from our repair engineers: fault guides for washing machines, fridges, ovens, dishwashers and dryers, plus oven and cooker tips.";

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

function PostGrid({ title, posts }: { title: string; posts: BlogPost[] }) {
  return (
    <section className="mt-12">
      <h2 className="display text-2xl sm:text-3xl">{title}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {posts.map((p) => (
          <a
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
          >
            <span className="font-semibold leading-snug">{p.h1}</span>
            <span className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description}</span>
            <span className="mt-3 flex items-center gap-1 text-sm font-medium text-accent-ink">
              Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function BlogIndex() {
  return (
    <SeoPageLayout
      closing={{ title: "Rather have someone look at it?", text: "Call us, tell us what's wrong, and we'll arrange a visit." }}
      h1="Appliance repair advice from our engineers"
      lead="Start with a fault guide if something has stopped working. Below those you'll find our oven and cooker articles."
      crumbs={[{ name: "Blog", href: "/blog" }]}
      faqs={[]}
      jsonLd={[]}
    >
      <LinkGrid
        title="Fault guides"
        links={GUIDES.map((g) => ({ href: `/guides/${g.slug}`, label: g.h1.split(":")[0] }))}
      />
      <PostGrid title="Oven and cooker advice" posts={BLOG_POSTS.filter((p) => !isSeasonal(p))} />
      <PostGrid title="Christmas cooking" posts={BLOG_POSTS.filter(isSeasonal)} />
    </SeoPageLayout>
  );
}
