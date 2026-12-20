import { createFileRoute, notFound } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { findPostForArea } from "@/lib/blog-posts";
import { GUIDES } from "@/lib/seo-brands";
import { AREAS, PROVIDER_REF, SERVICES, SITE_URL, comboHref, findArea, isComboPage } from "@/lib/seo-pages";

export const Route = createFileRoute("/areas/$area")({
  loader: ({ params }) => {
    const page = findArea(params.area);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const url = `${SITE_URL}/areas/${loaderData.slug}`;
    return {
      meta: [
        { title: loaderData.title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.description },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: AreaPageView,
});

function AreaPageView() {
  const page = Route.useLoaderData();
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Appliance repair in ${page.name}`,
    serviceType: "Domestic appliance repair",
    url: `${SITE_URL}/areas/${page.slug}`,
    provider: PROVIDER_REF,
    areaServed: { "@type": "Place", name: page.name },
  };
  return (
    <SeoPageLayout
      h1={page.h1}
      lead={page.intro[0]}
      crumbs={[
        { name: "Areas", href: "/areas" },
        { name: page.name, href: `/areas/${page.slug}` },
      ]}
      faqs={page.faqs}
      jsonLd={[serviceLd]}
    >
      {page.intro.slice(1).map((p) => (
        <p key={p} className="text-lg leading-relaxed text-foreground/90">{p}</p>
      ))}

      <section className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="flex items-center gap-2 font-semibold">
            <MapPin className="h-4 w-4 text-accent" /> Postcodes covered
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {page.postcodes.join(", ")}: {page.distance}.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="font-semibold">Neighbourhoods</h2>
          <p className="mt-2 text-sm text-muted-foreground">{page.neighbourhoods.join(", ")}.</p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="display text-2xl">{page.local.heading}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{page.local.body}</p>
      </section>

      {page.more?.map((s) => (
        <section key={s.heading} className="mt-12">
          <h2 className="display text-2xl">{s.heading}</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
        </section>
      ))}

      {(() => {
        const post = findPostForArea(page.slug);
        return post ? (
          <a
            href={`/blog/${post.slug}`}
            className="mt-8 block rounded-2xl border border-accent/30 bg-accent/5 p-6 transition-colors hover:border-accent/60"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-accent">From our {page.short} blog</span>
            <span className="mt-1 block text-lg font-semibold">{post.h1}</span>
            <span className="mt-1 block text-sm text-muted-foreground">{post.description}</span>
          </a>
        ) : null;
      })()}

      <section className="mt-12">
        <h2 className="display text-2xl">Repair prices in {page.short}</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            { label: "Freestanding appliances", price: 75 },
            { label: "Integrated appliances", price: 90 },
            { label: "American-style fridge freezers", price: 110 },
          ].map((p) => (
            <div key={p.label} className="rounded-xl border border-border bg-card p-6">
              <p className="text-3xl font-semibold">£{p.price}</p>
              <p className="mt-1 text-sm text-muted-foreground">{p.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Our fixed price covers the visit, diagnosis and labour. If a replacement part is needed, we will tell you the price and ask for your agreement before fitting it. Parts are charged separately. The fixed price is paid at the start of the visit. If you decide not to go ahead with a part, you only pay the fixed price. All repairs carry a 60-day warranty on parts.
        </p>
      </section>

      <LinkGrid
        title={`Appliances we repair in ${page.short}`}
        links={SERVICES.map((s) => ({
          href: isComboPage(s.slug, page.slug) ? comboHref(s.slug, page.slug) : `/${s.slug}`,
          label: `${s.name} repair ${page.short}`,
        }))}
      />
      {page.guides && page.guides.length > 0 && (
        <LinkGrid
          title="Quick checks before you book"
          links={page.guides.flatMap((slug) => {
            const g = GUIDES.find((x) => x.slug === slug);
            return g ? [{ href: `/guides/${g.slug}`, label: g.h1.split(":")[0] }] : [];
          })}
        />
      )}
      <LinkGrid
        title="Nearby areas"
        links={AREAS.filter((a) => a.slug !== page.slug).map((a) => ({ href: `/areas/${a.slug}`, label: a.name }))}
      />
    </SeoPageLayout>
  );
}
