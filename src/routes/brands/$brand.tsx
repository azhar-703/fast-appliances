import { createFileRoute, notFound } from "@tanstack/react-router";
import { SeoPageLayout, LinkGrid, FaultList } from "@/components/SeoPageLayout";
import { CORE_AREA_SLUGS, AREAS, PROVIDER_REF, SITE_URL } from "@/lib/seo-pages";
import { BRANDS, GUIDES, findBrand } from "@/lib/seo-brands";
import { JOB_PHOTOS, corrected } from "@/lib/job-photos";

// Brands we have our own job photo of.
const BRAND_PHOTOS: Record<string, { src: string; alt: string }> = {
  bosch: corrected(JOB_PHOTOS.boschTumbleDryer),
  hotpoint: JOB_PHOTOS.hotpointDishwasher,
  samsung: corrected(JOB_PHOTOS.samsungMicrowave),
};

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
      closing={{ title: `Book your ${page.name} repair`, text: "Have the model number ready if you can find it. It tells us which parts fit your appliance." }}
      h1={`${page.name} appliance repair in Staines & West London`}
      lead={page.intro[0]}
      crumbs={[
        { name: "Brands", href: "/brands" },
        { name: page.name, href: `/brands/${page.slug}` },
      ]}
      faqs={page.faqs}
      heroImage={BRAND_PHOTOS[page.slug]?.src}
      heroAlt={BRAND_PHOTOS[page.slug] && `${BRAND_PHOTOS[page.slug].alt}, from one of our jobs`}
      jsonLd={[serviceLd]}
    >
      {page.intro.slice(1).map((p) => (
        <p key={p} className="text-lg leading-relaxed text-foreground/90">{p}</p>
      ))}

      <section className="mt-12">
        <h2 className="display text-2xl sm:text-3xl">{page.name} appliances we repair</h2>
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
        <h2 className="display text-2xl sm:text-3xl">Common {page.name} faults and error codes</h2>
        <FaultList faults={page.faults} />
      </section>

      <section className="mt-12">
        <h2 className="display text-2xl sm:text-3xl">{page.name} repair prices</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          £75 for freestanding appliances, £90 for integrated and £110 for American-style fridge freezers. Parts are extra and agreed with you first.{" "}
          <a href="/pricing" className="font-medium text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink">How our prices work</a>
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
