import { createFileRoute } from "@tanstack/react-router";
import { MapPin, PoundSterling, ShieldCheck, Star } from "lucide-react";
import { JOB_PHOTOS, corrected } from "@/lib/job-photos";
import { XMAS_DISCOUNT, xmasOfferOn } from "@/components/ChristmasOffer";
import { REVIEWS } from "@/lib/reviews";
import { RatingCount, RatingValue } from "@/components/GoogleRating";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { CORE_AREA_SLUGS, AREAS, SERVICES, SITE_URL } from "@/lib/seo-pages";

const TITLE = "About Fast Appliances Repair 4U | Stanwell Engineers";
const DESCRIPTION =
  "Fast Appliances Repair 4U is a local appliance repair company in Stanwell, near Staines. Fixed prices, 20+ years' experience and a 60-day warranty on the parts we fit.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/about` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about` }],
  }),
  component: AboutPage,
});

const FACTS = [
  { value: "20+ years", label: "of appliance repair experience" },
  { value: <RatingValue />, label: <>out of 5 from <RatingCount /></> },
  { value: "60-day", label: "warranty on the parts we fit" },
  { value: "50 miles", label: "covered around Stanwell" },
];

const PROMISES = [
  {
    icon: MapPin,
    title: "Experienced local engineers",
    text: "We bring more than 20 years of appliance repair experience to every job. Our engineers are based locally, not in a distant call centre, so when you call before 9pm we can usually be with you the same day. If tomorrow is easier, choose a 3-hour window online.",
  },
  {
    icon: PoundSterling,
    title: "You know the price first",
    showsOffer: true,
    text: "One fixed price covers the call-out, and the labour on most repairs: £75 for a freestanding appliance, £90 for an integrated one and £110 for an American-style fridge freezer. Parts cost extra. We tell you the price first, and only fit them if you say yes.",
  },
  {
    icon: ShieldCheck,
    title: "Parts you can trust",
    text: "We fit manufacturer-approved parts wherever possible, and each one has a 60-day warranty. If it fails in that time, the replacement part is free, and you pay our usual fixed price for the return visit. We're fully insured with public liability cover.",
  },
];

// Short reviews, in full and word for word.
const ABOUT_REVIEWS = REVIEWS.filter((r) => ["Jagroop S.", "Gabriel R.", "Shaheena S."].includes(r.name));

function AboutPage() {
  return (
    <SeoPageLayout
      closing={{ title: "Talk to us", text: "Call and tell us what's gone wrong. We'll give you the price and a time before you decide." }}
      h1="About Fast Appliances Repair 4U Ltd"
      lead="We're a local domestic appliance repair company based in Stanwell, a few minutes from Staines and Heathrow. We fix washing machines, fridge freezers, ovens, dishwashers, tumble dryers and microwaves in people's homes, usually in a single visit."
      crumbs={[{ name: "About us", href: "/about" }]}
      faqs={[]}
      jsonLd={[]}
      heroImage={corrected(JOB_PHOTOS.aegIntegratedWasher).src}
      heroAlt={JOB_PHOTOS.aegIntegratedWasher.alt}
    >
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-neutral-600 text-white lg:grid-cols-4">
        {FACTS.map((f, i) => (
          <div key={i} className="flex flex-col-reverse justify-end gap-1.5 bg-primary p-5 sm:p-7">
            <dt className="text-[15px] leading-snug text-white/80">{f.label}</dt>
            <dd className="display whitespace-nowrap text-2xl text-accent sm:text-4xl">{f.value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
        <img
          src={corrected(JOB_PHOTOS.stovesRangeCooker).src}
          alt={JOB_PHOTOS.stovesRangeCooker.alt}
          width={640}
          height={640}
          loading="lazy"
          className="aspect-[4/3] w-full rounded-xl object-cover lg:aspect-auto lg:h-full"
        />
        <div>
          <h2 className="display text-3xl sm:text-5xl">How we work</h2>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {PROMISES.map(({ icon: Icon, title, text, showsOffer }) => (
              <li key={title} className="grid grid-cols-[2.75rem_1fr] gap-4 py-6">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent text-accent-foreground">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{text}</p>
                  {showsOffer && xmasOfferOn() && (
                    <p className="mt-2 font-semibold leading-relaxed">
                      Christmas offer: £{XMAS_DISCOUNT} off until 6 January, so you pay £{75 - XMAS_DISCOUNT}, £{90 - XMAS_DISCOUNT} or £{110 - XMAS_DISCOUNT}.
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-14 rounded-xl bg-accent p-5 text-accent-foreground sm:p-8 lg:mt-20 lg:p-10">
        <h2 className="display text-3xl sm:text-5xl">What customers say</h2>
        <p className="mt-3 text-lg">Customers rate us <RatingValue /> out of 5 from <RatingCount />. They mention our speed, honesty and tidy workmanship most often.</p>
        <div className="mt-7 grid gap-3.5 md:grid-cols-3">
          {ABOUT_REVIEWS.map((r) => (
            <figure key={r.name} className="flex flex-col rounded-xl bg-white p-6">
              <div className="flex" aria-label="5 out of 5 stars" role="img">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} aria-hidden="true" className="h-4 w-4 fill-[#FBBC04] text-[#FBBC04]" />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-[17px] leading-relaxed">“{r.text}”</blockquote>
              <figcaption className="mt-5 text-sm font-bold">{r.name}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2"><a href="/#reviews" className="font-bold underline underline-offset-4">Read more reviews</a><a href="/review" className="font-bold underline underline-offset-4">Leave a review</a></p>
      </section>

      <section className="mt-14 lg:mt-16">
        <h2 className="display text-3xl sm:text-4xl">Company details</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <dt className="text-muted-foreground">Registered company</dt>
            <dd className="mt-1 font-medium">
              Fast Appliances Repair 4U Ltd, company no.{" "}
              <a
                className="text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink"
                href="https://find-and-update.company-information.service.gov.uk/company/14722203"
                target="_blank"
                rel="noreferrer"
              >
                14722203
              </a>
              , incorporated in England and Wales in March 2023
            </dd>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <dt className="text-muted-foreground">Data protection</dt>
            <dd className="mt-1 font-medium">
              Registered with the Information Commissioner's Office, reference{" "}
              <a
                className="text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink"
                href="https://ico.org.uk/ESDWebPages/Entry/ZB715205"
                target="_blank"
                rel="noreferrer"
              >
                ZB715205
              </a>
            </dd>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <dt className="text-muted-foreground">Engineers based in</dt>
            <dd className="mt-1 font-medium">Stanwell (TW19), covering up to 50 miles</dd>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <dt className="text-muted-foreground">Registered office</dt>
            <dd className="mt-1 font-medium">Suite 203 Crown House, North Circular Road, London, NW10 7NP</dd>
          </div>
        </dl>
      </section>

      <LinkGrid title="What we repair" links={SERVICES.map((s) => ({ href: `/${s.slug}`, label: `${s.name} repair` }))} />
      <LinkGrid
        title="Where we're quickest"
        links={CORE_AREA_SLUGS.map((slug) => {
          const a = AREAS.find((x) => x.slug === slug)!;
          return { href: `/areas/${a.slug}`, label: a.name };
        })}
      />
    </SeoPageLayout>
  );
}
