import { guideClosing } from "@/lib/closing";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ShieldAlert, CheckCircle2, Gift } from "lucide-react";
import { OvenSymbols } from "@/components/OvenSymbols";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { xmasOfferOn, XMAS_DISCOUNT } from "@/components/ChristmasOffer";
import { BUSINESS_ID, SITE_URL, comboHref, findArea, findService, isComboPage } from "@/lib/seo-pages";
import { BLOG_POSTS, findPost } from "@/lib/blog-posts";

export const Route = createFileRoute("/blog/$post")({
  loader: ({ params }) => {
    const page = findPost(params.post);
    if (!page) throw notFound();
    return { slug: page.slug, title: page.title, description: page.description };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const url = `${SITE_URL}/blog/${loaderData.slug}`;
    return {
      meta: [
        { title: loaderData.title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: BlogPostView,
});

function BlogPostView() {
  const { slug } = Route.useLoaderData();
  const page = findPost(slug)!;
  const area = findArea(page.area);
  const service = findService(page.service);
  const url = `${SITE_URL}/blog/${page.slug}`;
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: page.h1,
    description: page.description,
    url,
    mainEntityOfPage: url,
    datePublished: page.date,
    dateModified: page.date,
    author: { "@type": "Person", name: "Muhammad Azhar Iqbal", worksFor: { "@id": BUSINESS_ID }, url: `${SITE_URL}/about` },
    publisher: { "@id": BUSINESS_ID },
    ...(area ? { about: { "@type": "Place", name: area.name } } : {}),
  };
  const serviceHref =
    service && area && isComboPage(service.slug, area.slug) ? comboHref(service.slug, area.slug) : service ? `/${service.slug}` : "/";
  // The next six posts in list order (wrapping round), so every post gets links from others.
  const idx = BLOG_POSTS.findIndex((p) => p.slug === page.slug);
  const more = Array.from({ length: Math.min(6, BLOG_POSTS.length - 1) }, (_, i) => BLOG_POSTS[(idx + 1 + i) % BLOG_POSTS.length]);

  return (
    <SeoPageLayout
      closing={guideClosing(page.service)}
      h1={page.h1}
      lead={page.lead}
      crumbs={[
        { name: "Blog", href: "/blog" },
        { name: page.h1, href: `/blog/${page.slug}` },
      ]}
      faqs={page.faqs}
      jsonLd={[articleLd]}
      bookHref={`/?book=${page.service}`}
    >
      <p className="text-sm text-muted-foreground">
        Published {new Date(page.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} by Muhammad Azhar Iqbal,
        Fast Appliances Repair 4U Ltd{area ? ` · ${area.name}` : ""}
      </p>

      {xmasOfferOn() && (
        <div className="mt-6 flex gap-3 rounded-xl border border-[#B3261E]/30 bg-[#B3261E]/5 p-5 text-sm leading-relaxed">
          <Gift className="mt-0.5 h-5 w-5 shrink-0 text-[#B3261E]" />
          <p>
            <strong>Christmas offer:</strong> £{XMAS_DISCOUNT} off all appliance repairs until 6 January, so a freestanding cooker repair
            is £{75 - XMAS_DISCOUNT} and a built-in oven £{90 - XMAS_DISCOUNT} (parts extra, agreed with you first).
          </p>
        </div>
      )}

      {page.safety && (
        <div className="mt-6 flex gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-5 text-sm leading-relaxed">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <p><strong>Safety first:</strong> {page.safety}</p>
        </div>
      )}

      {page.slug === "new-oven-settings-symbols-explained-watford" && <OvenSymbols />}

      {page.sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="display text-2xl sm:text-3xl">{s.heading}</h2>
          {s.body.map((p) => (
            <p key={p} className="mt-3 leading-relaxed text-muted-foreground">{p}</p>
          ))}
        </section>
      ))}

      {page.checklist && (
        <section className="mt-10 rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold tracking-tight">{page.checklist.heading}</h2>
          <ul className="mt-4 space-y-2">
            {page.checklist.items.map((i) => (
              <li key={i} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {i}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12 rounded-xl border border-accent/30 bg-accent/5 p-6">
        <h2 className="text-xl font-semibold tracking-tight">Oven or cooker playing up{area ? ` in ${area.short}` : ""}?</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          We repair electric ovens, cookers and hobs (not gas). Fixed price £75 for a freestanding cooker or £90 for a built-in oven,
          covering the visit, diagnosis and labour on most repairs, with a 60-day parts warranty. Call before 9pm and we can often visit the same day.{" "}
          <a href={serviceHref} className="font-medium text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink">
            Oven and cooker repair{area ? ` in ${area.short}` : ""}
          </a>
          {area && (
            <>
              {" · "}
              <a href={`/areas/${area.slug}`} className="font-medium text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink">
                All appliance repairs in {area.short}
              </a>
            </>
          )}
        </p>
      </section>

      <LinkGrid
        title="More from the blog"
        links={more.map((p) => ({ href: `/blog/${p.slug}`, label: p.h1 }))}
      />
    </SeoPageLayout>
  );
}
