import { createFileRoute, notFound } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { ExplodedWasher } from "@/components/ExplodedWasher";
import { JobPhotoGallery } from "@/components/JobPhotoGallery";
import { SERVICE_GALLERY, SERVICE_HERO } from "@/lib/job-photos";
import { BRANDS } from "@/lib/seo-brands";
import { AREAS, PROVIDER_REF, SERVICES, SITE_URL, SERVICE_IMAGES, comboHref, findService, isComboPage } from "@/lib/seo-pages";

export const Route = createFileRoute("/$service")({
  loader: ({ params }) => {
    const page = findService(params.service);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const url = `${SITE_URL}/${loaderData.slug}`;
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
  component: ServicePageView,
});

function ServicePageView() {
  const page = Route.useLoaderData();
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${page.name} repair`,
    serviceType: `${page.name} repair`,
    url: `${SITE_URL}/${page.slug}`,
    provider: PROVIDER_REF,
    areaServed: AREAS.map((a) => a.name),
    offers: page.prices.map((p) => ({ "@type": "Offer", name: p.label, price: String(p.price), priceCurrency: "GBP" })),
  };
  return (
    <SeoPageLayout
      h1={page.h1}
      lead={page.intro[0]}
      crumbs={[{ name: `${page.name} repair`, href: `/${page.slug}` }]}
      faqs={page.faqs}
      jsonLd={[serviceLd]}
      heroImage={SERVICE_IMAGES[page.slug]}
      heroAlt={SERVICE_HERO[page.slug]?.alt}
      bookHref={`/?book=${page.slug}`}
    >
      {page.intro.slice(1).map((p) => (
        <p key={p} className="text-lg leading-relaxed text-foreground/90">{p}</p>
      ))}

      <section className="mt-12">
        <h2 className="display text-2xl">{page.name} repair prices</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {page.prices.map((p) => (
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

      <section className="mt-12">
        <h2 className="display text-2xl">Common {page.name.toLowerCase()} faults we fix</h2>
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

      {(SERVICE_GALLERY[page.slug]?.length ?? 0) > 1 && (
        <section className="mt-12">
          <h2 className="display text-2xl">Photos from our {page.name.toLowerCase()} repairs</h2>
          <JobPhotoGallery photos={SERVICE_GALLERY[page.slug]} className="mt-5" />
        </section>
      )}

      <section className="mt-12">
        <h2 className="display text-2xl">Brands we repair</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          We repair {page.name.toLowerCase()}s from all major brands, including {page.brands.join(", ")}.
        </p>
      </section>

      <section className="mt-12 rounded-2xl border border-accent/30 bg-accent/5 p-6">
        <h2 className="text-xl font-semibold tracking-tight">{page.tips.heading}</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">{page.tips.body}</p>
      </section>

      {page.slug === "washing-machine-repair" && (
        <section className="mt-12">
          <h2 className="display text-2xl">Common washing machine faults, part by part</h2>
          <div className="mt-6"><ExplodedWasher /></div>
        </section>
      )}

      <LinkGrid
        title="Brand repair pages"
        links={BRANDS.map((b) => ({ href: `/brands/${b.slug}`, label: `${b.name} repair` }))}
      />
      <LinkGrid
        title={`${page.name} repair near you`}
        links={AREAS.map((a) => ({
          href: isComboPage(page.slug, a.slug) ? comboHref(page.slug, a.slug) : `/areas/${a.slug}`,
          label: `${page.name} repair ${a.short}`,
        }))}
      />
      <LinkGrid
        title="Other appliances we repair"
        links={SERVICES.filter((s) => s.slug !== page.slug).map((s) => ({ href: `/${s.slug}`, label: `${s.name} repair` }))}
      />
    </SeoPageLayout>
  );
}
