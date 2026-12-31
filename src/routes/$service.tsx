import { serviceClosing } from "@/lib/closing";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { SeoPageLayout, LinkGrid, FaultList, PriceTable } from "@/components/SeoPageLayout";
import { ExplodedWasher } from "@/components/ExplodedWasher";
import { JobPhotoGallery } from "@/components/JobPhotoGallery";
import { CustomerReviews } from "@/components/CustomerReviews";
import { reviewsForService } from "@/lib/reviews";
import { withLinks } from "@/lib/with-links";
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
      closing={serviceClosing(page.slug)}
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

      <section className="mt-14 lg:mt-16">
        <h2 className="display text-3xl sm:text-4xl">{page.name} repair prices</h2>
        <PriceTable prices={page.prices} />
        <p className="mt-3 text-sm text-muted-foreground">
          Covers the visit, diagnosis and labour on most repairs. Parts are extra and agreed with you first.{" "}
          <a href="/pricing" className="font-medium text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink">How our prices work</a>
        </p>
      </section>

      <section className="mt-14 lg:mt-16">
        <h2 className="display text-3xl sm:text-4xl">Common {page.name.toLowerCase()} faults we fix</h2>
        <FaultList faults={page.faults} />
      </section>

      {page.more?.map((s) => (
        <section key={s.heading} className="mt-12">
          <h2 className="display text-3xl sm:text-4xl">{s.heading}</h2>
          {s.body.map((p) => (
            <p key={p} className="mt-3 max-w-[70ch] leading-relaxed text-muted-foreground">{withLinks(p)}</p>
          ))}
        </section>
      ))}

      {(SERVICE_GALLERY[page.slug]?.length ?? 0) > 1 && (
        <section className="mt-14 lg:mt-16">
          <h2 className="display text-3xl sm:text-4xl">Photos from our {page.name.toLowerCase()} repairs</h2>
          <JobPhotoGallery photos={SERVICE_GALLERY[page.slug]} className="mt-5" />
        </section>
      )}

      <CustomerReviews reviews={reviewsForService(page.slug, SERVICES.findIndex((s) => s.slug === page.slug))} />

      <section className="mt-14 lg:mt-16">
        <h2 className="display text-3xl sm:text-4xl">Brands we repair</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          We repair {page.slug === "oven-cooker-repair" ? "ovens and cookers" : `${page.name.toLowerCase()}s`} from all major brands, including {page.brands.join(", ")}.
        </p>
      </section>

      <section className="mt-12 rounded-xl border border-accent/30 bg-accent/5 p-6">
        <h2 className="text-xl font-semibold tracking-tight">{page.tips.heading}</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">{page.tips.body}</p>
      </section>

      {page.slug === "washing-machine-repair" && (
        <section className="mt-14 lg:mt-16">
          <h2 className="display text-3xl sm:text-4xl">Common washing machine faults, part by part</h2>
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
