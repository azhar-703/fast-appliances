import { createFileRoute, notFound } from "@tanstack/react-router";
import { CheckCircle2, MapPin } from "lucide-react";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { AREAS, CORE_AREA_SLUGS, PROVIDER_REF, SERVICES, SITE_URL, SERVICE_IMAGES, comboHref, isComboPage } from "@/lib/seo-pages";
import { buildCombo } from "@/lib/seo-combo";
import { SERVICE_HERO } from "@/lib/job-photos";
import { JobPhotoGallery } from "@/components/JobPhotoGallery";
import { GUIDES } from "@/lib/seo-brands";
import { withLinks } from "@/lib/with-links";

// /$service/$area, e.g. /washing-machine-repair/staines-upon-thames.
// The trailing underscore keeps this page separate from the /$service page layout.
export const Route = createFileRoute("/$service_/$area")({
  loader: ({ params }) => {
    const page = buildCombo(params.service, params.area);
    if (!page) throw notFound();
    return { serviceSlug: params.service, areaSlug: params.area, title: page.title, description: page.description };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const url = `${SITE_URL}${comboHref(loaderData.serviceSlug, loaderData.areaSlug)}`;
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
  component: ComboPageView,
});

function ComboPageView() {
  const { serviceSlug, areaSlug } = Route.useLoaderData();
  const page = buildCombo(serviceSlug, areaSlug)!;
  const { service, area, local, extra } = page;
  const sections = [...(local?.sections ?? []), ...(extra?.sections ?? [])];
  const url = `${SITE_URL}${comboHref(service.slug, area.slug)}`;
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    serviceType: `${service.name} repair`,
    url,
    provider: PROVIDER_REF,
    areaServed: { "@type": "Place", name: area.name },
    offers: service.prices.map((p) => ({ "@type": "Offer", name: p.label, price: String(p.price), priceCurrency: "GBP" })),
  };

  return (
    <SeoPageLayout
      h1={page.h1}
      lead={page.lead}
      crumbs={[
        { name: `${service.name} repair`, href: `/${service.slug}` },
        { name: area.name, href: comboHref(service.slug, area.slug) },
      ]}
      faqs={page.faqs}
      jsonLd={[serviceLd]}
      heroImage={SERVICE_IMAGES[service.slug]}
      heroAlt={SERVICE_HERO[service.slug]?.alt}
      bookHref={`/?book=${service.slug}`}
    >
      <p className="text-lg leading-relaxed text-foreground/90">{page.coverage}</p>

      {sections.map((s) => (
        <section key={s.heading} className="mt-12">
          <h2 className="display text-2xl">{s.heading}</h2>
          {s.body.map((p) => (
            <p key={p} className="mt-3 leading-relaxed text-muted-foreground">{withLinks(p)}</p>
          ))}
        </section>
      ))}

      {local?.job && (
        <section className="mt-12 rounded-2xl border border-accent/30 bg-accent/5 p-6">
          <h2 className="text-xl font-semibold tracking-tight">{local.job.heading}</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">{local.job.body}</p>
        </section>
      )}

      {local && (
        <section className="mt-12">
          <h2 className="display text-2xl">Photos from our repair jobs</h2>
          <JobPhotoGallery photos={local.photos} className="mt-5" />
        </section>
      )}

      <section className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="flex items-center gap-2 font-semibold">
            <MapPin className="h-4 w-4 text-accent" /> Postcodes covered
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {area.postcodes.join(", ")}: {area.distance}.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="font-semibold">Neighbourhoods</h2>
          <p className="mt-2 text-sm text-muted-foreground">{area.neighbourhoods.join(", ")}.</p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="display text-2xl">
          {service.name} repair prices in {area.short}
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {service.prices.map((p) => (
            <div key={p.label} className="rounded-xl border border-border bg-card p-6">
              <p className="text-3xl font-semibold">£{p.price}</p>
              <p className="mt-1 text-sm text-muted-foreground">{p.label}</p>
            </div>
          ))}
        </div>
        {local ? (
          <p className="mt-3 text-sm text-muted-foreground">
            Covers the visit, diagnosis and labour. Parts are extra and agreed with you first.{" "}
            <a href="/pricing" className="font-medium text-accent hover:underline">How our prices work</a>
          </p>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">
            Our fixed price covers the visit, diagnosis and labour, with no extra travel charge. If a replacement part is needed, we will tell you the price and ask for your agreement before fitting it. Parts are charged separately. The fixed price is paid at the start of the visit. If you decide not to go ahead with a part, you only pay the fixed price. All repairs carry a 60-day warranty on parts.
          </p>
        )}
      </section>

      {local ? (
        <LinkGrid
          title="Fault guides that may help"
          links={[
            ...local.guides.flatMap((slug) => {
              const g = GUIDES.find((x) => x.slug === slug);
              return g ? [{ href: `/guides/${g.slug}`, label: g.h1.split(":")[0] }] : [];
            }),
            { href: `/${service.slug}`, label: `All ${service.name.toLowerCase()} faults we fix` },
          ]}
        />
      ) : (
        <>
          <section className="mt-12">
            <h2 className="display text-2xl">
              {service.name} faults we fix in {area.short}
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {service.faults.map((f) => (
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
            <h2 className="display text-2xl">{area.local.heading}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{area.local.body}</p>
          </section>

          <section className="mt-12 rounded-2xl border border-accent/30 bg-accent/5 p-6">
            <h2 className="text-xl font-semibold tracking-tight">{service.tips.heading}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{service.tips.body}</p>
          </section>
        </>
      )}

      <LinkGrid
        title={`Other repairs in ${area.short}`}
        links={[
          ...SERVICES.filter((s) => s.slug !== service.slug).map((s) => ({
            href: isComboPage(s.slug, area.slug) ? comboHref(s.slug, area.slug) : `/${s.slug}`,
            label: `${s.name} repair ${area.short}`,
          })),
          { href: `/areas/${area.slug}`, label: `All appliance repairs in ${area.short}` },
        ]}
      />
      <LinkGrid
        title={`${service.name} repair nearby`}
        links={[
          ...CORE_AREA_SLUGS.filter((a) => a !== area.slug).map((a) => {
            const other = AREAS.find((x) => x.slug === a)!;
            return { href: comboHref(service.slug, a), label: `${service.name} repair ${other.combo?.short ?? other.short}` };
          }),
          { href: `/${service.slug}`, label: `${service.name} repair: all areas` },
        ]}
      />
    </SeoPageLayout>
  );
}
