import { createFileRoute, notFound } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { CORE_AREA_SLUGS, AREAS, PROVIDER_REF, SITE_URL } from "@/lib/seo-pages";
import { BRANDS, GUIDES, findBrand } from "@/lib/seo-brands";

export const Route = createFileRoute("/brands/$brand")({
  loader: ({ params }) => {
    const page = findBrand(params.brand);
    if (!page) throw notFound();
    return { slug: page.slug, title: page.title, description: page.description };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const url = `${SITE_URL}/brands/${loaderData.slug}`;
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
  component: BrandPageView,
});

function BrandPageView() {
  const { slug } = Route.useLoaderData();
  const page = findBrand(slug)!;
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${page.name} appliance repair`,
    serviceType: "Domestic appliance repair",
    brand: { "@type": "Brand", name: page.name },
    url: `${SITE_URL}/brands/${page.slug}`,
    provider: PROVIDER_REF,
  };
  return (
    <SeoPageLayout
      h1={`${page.name} appliance repair in Staines & West London`}
      lead={page.intro[0]}
      crumbs={[
        { name: "Brands", href: "/brands" },
        { name: page.name, href: `/brands/${page.slug}` },
      ]}
      faqs={page.faqs}
      jsonLd={[serviceLd]}
    >
      {page.intro.slice(1).map((p) => (
        <p key={p} className="text-lg leading-relaxed text-foreground/90">{p}</p>
      ))}

      <section className="mt-12">
        <h2 className="display text-2xl">{page.name} appliances we repair</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {page.appliances.map((a) => (
            <a key={a.label} href={`/${a.service}`} className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/50">
              <h3 className="font-semibold">{a.label}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{a.note}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="display text-2xl">Common {page.name} faults and error codes</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {page.faults.map((f) => (
            <div key={f.name} className="rounded-xl border border-border bg-card p-6">
              <h3 className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="h-4 w-4 text-accent" /> {f.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="display text-2xl">{page.name} repair prices</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          £75 for freestanding appliances, £90 for integrated and £110 for American-style fridge freezers. If a replacement part is needed, we will tell you the price and ask for your agreement before fitting it. Parts are charged separately. The fixed price is paid at the start of the visit. If you decide not to go ahead with a part, you only pay the fixed price. Every repair has a 60-day warranty on parts and labour.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          We are an independent repair company and are not affiliated with {page.name}.
        </p>
      </section>

      <LinkGrid
        title={`${page.name} repair near you`}
        links={CORE_AREA_SLUGS.map((s) => {
          const a = AREAS.find((x) => x.slug === s)!;
          return { href: `/areas/${a.slug}`, label: `${page.name} repair ${a.short}` };
        })}
      />
      <LinkGrid
        title="Other brands we repair"
        links={BRANDS.filter((b) => b.slug !== page.slug).map((b) => ({ href: `/brands/${b.slug}`, label: `${b.name} repair` }))}
      />
      <LinkGrid title="Fault guides" links={GUIDES.map((g) => ({ href: `/guides/${g.slug}`, label: g.h1 }))} />
    </SeoPageLayout>
  );
}
