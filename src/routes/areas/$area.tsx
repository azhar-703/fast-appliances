import { areaClosing } from "@/lib/closing";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { SeoPageLayout, LinkGrid, PriceTable } from "@/components/SeoPageLayout";
import { findPostForArea } from "@/lib/blog-posts";
import { GUIDES } from "@/lib/seo-brands";
import { withLinks } from "@/lib/with-links";
import { JOB_PHOTOS } from "@/lib/job-photos";
import { NEAR_TOWNS } from "@/lib/near-towns";
import { reviewsFor } from "@/lib/reviews";
import { RatingCount, RatingValue } from "@/components/GoogleRating";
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

// One line and one job photo for each appliance.
const APPLIANCES: Record<string, { photo: { src: string }; text: string }> = {
  "washing-machine-repair": { photo: JOB_PHOTOS.boschIntegratedWasher, text: "Not draining, not spinning, leaking or noisy. Washer dryers too." },
  "fridge-freezer-repair": { photo: JOB_PHOTOS.americanFridgeFreezer, text: "Not cold, icing up or leaking. American-style models too." },
  "oven-cooker-repair": { photo: JOB_PHOTOS.builtInDoubleOven, text: "Electric ovens, cookers and hobs that won't heat or trip the power." },
  "dishwasher-repair": { photo: JOB_PHOTOS.integratedDishwasher, text: "Not draining, not cleaning, leaking or showing an error code." },
  "tumble-dryer-repair": { photo: JOB_PHOTOS.boschTumbleDryer, text: "Not heating, not turning or taking too long to dry." },
  "microwave-repair": { photo: JOB_PHOTOS.samsungMicrowave, text: "Not heating, sparking or not turning. Built-in or freestanding." },
};

const VISIT_STEPS = [
  { title: "Tell us the problem", text: "Call, WhatsApp or book online with the make, model and fault." },
  { title: "Choose a 3-hour window", text: "Pick a window today or tomorrow, and the engineer arrives within it. For a visit today, call before 9pm." },
  { title: "Agree the price", text: "The engineer finds the fault. If it needs a part, you hear the price first and decide." },
];

function AreaPageView() {
  const page = Route.useLoaderData();
  const near = NEAR_TOWNS[page.slug];
  const post = findPostForArea(page.slug);
  const reviews = reviewsFor(page.slug, AREAS.findIndex((a) => a.slug === page.slug));
  const nearby = near ? near.nearby.flatMap((slug) => AREAS.find((a) => a.slug === slug) ?? []) : AREAS.filter((a) => a.slug !== page.slug);
  const guides = (page.guides ?? []).flatMap((slug) => GUIDES.find((g) => g.slug === slug) ?? []);
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Appliance repair in ${page.name}`,
    serviceType: "Domestic appliance repair",
    url: `${SITE_URL}/areas/${page.slug}`,
    provider: PROVIDER_REF,
    areaServed: {
      "@type": "Place",
      name: page.name,
      ...(page.region && {
        address: { "@type": "PostalAddress", addressLocality: page.short, addressRegion: page.region, postalCode: page.postcodes[0], addressCountry: "GB" },
      }),
    },
  };
  return (
    <SeoPageLayout
      closing={areaClosing(page.short, page.distance)}
      h1={page.h1}
      lead={page.intro[0]}
      crumbs={[
        { name: "Areas", href: "/areas" },
        { name: page.name, href: `/areas/${page.slug}` },
      ]}
      faqs={page.faqs}
      jsonLd={[serviceLd]}
      heroImage={near?.photo.src}
      heroAlt={near ? `${near.photo.alt}, from one of our jobs` : undefined}
    >
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div className="space-y-4">
          <h2 className="display text-3xl sm:text-4xl">Your local repair engineers</h2>
          {(page.intro.length > 1 ? page.intro.slice(1) : [`We repair freestanding and built-in appliances across ${page.name}, and you know the price before we start.`]).map((p) => (
            <p key={p} className="max-w-[60ch] text-lg leading-relaxed text-foreground/90">{p}</p>
          ))}
        </div>
        <aside aria-label={`Where we go in ${page.short}`} className="self-start rounded-xl bg-muted p-6 sm:p-7">
          <h2 className="flex items-center gap-2 text-xl font-bold"><MapPin aria-hidden className="h-5 w-5 text-accent-ink" /> Where we go</h2>
          <dl className="mt-4 space-y-4 leading-relaxed">
            <div>
              <dt className="text-sm text-muted-foreground">Postcodes</dt>
              <dd className="text-lg font-bold">{page.postcodes.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Distance</dt>
              <dd className="first-letter:uppercase">{page.distance}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Including</dt>
              <dd>{page.neighbourhoods.join(", ")}</dd>
            </div>
          </dl>
        </aside>
      </div>

      <section className="mt-16 lg:mt-20">
        <h2 className="display text-3xl sm:text-4xl">What we repair in {page.short}</h2>
        <ul className="mt-6 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const combo = page.comboSlug ?? page.slug;
            const a = APPLIANCES[s.slug];
            return (
              <li key={s.slug}>
                <a href={isComboPage(s.slug, combo) ? comboHref(s.slug, combo) : `/${s.slug}`} className="group block">
                  <img src={a.photo.src} alt="" width={640} height={640} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-xl object-cover" />
                  <span className="mt-4 flex items-center justify-between gap-3 text-xl font-bold leading-snug decoration-accent decoration-2 underline-offset-4 group-hover:underline">
                    {s.name} repair <span className="sr-only">in {page.short}</span>
                    <ArrowRight aria-hidden className="h-5 w-5 shrink-0 text-accent-ink transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-1.5 block leading-relaxed text-muted-foreground">{a.text}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="mt-7 text-muted-foreground">We repair all the major brands. Electric appliances only: for gas, please use a Gas Safe registered engineer.</p>
      </section>

      <section className="mt-16 lg:mt-20">
        <h2 className="display text-3xl sm:text-4xl">Repair prices in {page.short}</h2>
        <PriceTable
          prices={[
            { label: "Freestanding appliances", price: 75 },
            { label: "Integrated appliances", price: 90 },
            { label: "American-style fridge freezers", price: 110 },
          ]}
        />
        <p className="mt-4 text-muted-foreground">
          Covers the visit, finding the fault and labour on most repairs. Parts are extra and agreed with you first.{" "}
          <a href="/pricing" className="font-medium text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink">How our prices work</a>
        </p>
      </section>

      <section className="mt-16 lg:mt-20">
        <h2 className="display text-3xl sm:text-4xl">How a visit works</h2>
        <ol className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-3">
          {VISIT_STEPS.map((v, i) => (
            <li key={v.title} className="border-t-2 border-primary pt-5">
              <h3 className="text-lg font-bold">{i + 1}. {v.title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">{v.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 lg:mt-20">
        <h2 className="display text-3xl sm:text-4xl">Good to know</h2>
        <div className={`mt-6 grid gap-x-12 gap-y-8 ${page.more?.length ? "sm:grid-cols-2" : ""}`}>
          {[page.local, ...(page.more ?? [])].map((s) => (
            <div key={s.heading} className={`border-t-2 border-primary pt-5 ${page.more?.length ? "" : "sm:grid sm:grid-cols-[1fr_2fr] sm:gap-12"}`}>
              <h3 className="text-xl font-bold">{s.heading}</h3>
              <div>
                {[s.body].flat().map((p) => (
                  <p key={p} className={`leading-relaxed text-muted-foreground ${page.more?.length ? "mt-2" : "mt-2 sm:mt-0"}`}>{withLinks(p)}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 lg:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 className="display text-3xl sm:text-4xl">What customers say</h2>
          <a href="/#reviews" className="font-semibold underline decoration-accent decoration-2 underline-offset-4">Rated <RatingValue /> from <RatingCount /></a>
        </div>
        <ul className="mt-6 grid gap-5 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name} className="flex flex-col rounded-xl bg-muted p-6">
              <span role="img" aria-label="5 out of 5 stars" className="flex">
                {[1, 2, 3, 4, 5].map((n) => <Star key={n} aria-hidden className="h-4 w-4 fill-[#FBBC04] text-[#FBBC04]" />)}
              </span>
              <blockquote className="mt-3 grow leading-relaxed">{r.text}</blockquote>
              <p className="mt-4 text-sm text-muted-foreground"><strong className="text-foreground">{r.name}</strong>, {r.tag === "Google review" ? r.tag : `${r.tag}, Google review`}</p>
            </li>
          ))}
        </ul>
      </section>

      {(guides.length > 0 || post) && (
        <LinkGrid
          title="Quick checks before you book"
          links={[
            ...guides.slice(0, post ? 5 : 6).map((g) => ({ href: `/guides/${g.slug}`, label: g.h1.split(":")[0] })),
            ...(post ? [{ href: `/blog/${post.slug}`, label: post.h1 }] : []),
          ]}
        />
      )}
      <LinkGrid
        title={near ? "Towns nearby" : "Other areas we cover"}
        links={[
          ...nearby.map((a) => ({ href: `/areas/${a.slug}`, label: a.name })),
        ]}
        more={near && { href: "/areas", label: "See all the areas we cover" }}
      />
    </SeoPageLayout>
  );
}
