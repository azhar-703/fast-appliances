import { createFileRoute } from "@tanstack/react-router";
import { JOB_PHOTOS, corrected } from "@/lib/job-photos";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { CORE_AREA_SLUGS, AREAS, SERVICES, SITE_URL } from "@/lib/seo-pages";

const TITLE = "About Fast Appliances Repair 4U | Stanwell Engineers";
const DESCRIPTION =
  "Fast Appliances Repair 4U is a local appliance repair company in Stanwell, near Staines. Fixed prices, genuine parts and a 60-day warranty on every repair.";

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

function AboutPage() {
  return (
    <SeoPageLayout
      h1="About Fast Appliances Repair 4U Ltd"
      lead="We're a local domestic appliance repair company based in Stanwell, a few minutes from Staines and Heathrow. We fix washing machines, fridge freezers, ovens, dishwashers, tumble dryers and microwaves in people's homes, usually in a single visit."
      crumbs={[{ name: "About us", href: "/about" }]}
      faqs={[]}
      jsonLd={[]}
      heroImage={corrected(JOB_PHOTOS.aegIntegratedWasher).src}
      heroAlt={JOB_PHOTOS.aegIntegratedWasher.alt}
    >
      <section>
        <h2 className="display text-3xl sm:text-4xl">How we work</h2>
        <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
          <p>
            Our engineers are based locally, not in a distant call centre, so when you call before 9pm we can usually be
            with you the same day. Next-day slots are always available.
          </p>
          <p>
            You know the price before we start. The repair price is fixed: £75 for a freestanding appliance, £90 for an
            integrated one and £110 for an American-style fridge freezer.
          </p>
          <p>
            We fit manufacturer-approved parts wherever possible, and every repair is covered by a 60-day warranty on
            parts. If a part we fitted fails in that time, we replace it free of charge. We're fully insured with
            public liability cover.
          </p>
          <p>
            Customers rate us 4.8 out of 5 from 294 Google reviews. They mention our speed, honesty and tidy
            workmanship most often.
          </p>
        </div>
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
