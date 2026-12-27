import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SeoPageLayout, PriceTable } from "@/components/SeoPageLayout";
import { JOB_PHOTOS, corrected } from "@/lib/job-photos";
import { SITE_URL } from "@/lib/seo-pages";
import { BRANDS } from "@/lib/seo-brands";

const TITLE = "Brands We Repair | Bosch, Hotpoint, Samsung, LG & More";
const DESCRIPTION =
  "We repair all major brands in Staines and West London, including Bosch, Hotpoint, Samsung, Beko, LG, Indesit, Neff, Siemens, AEG and Whirlpool. From £75.";

const MODEL_LABELS = [
  { name: "Washing machine or washer dryer", where: "Inside the door or on the door frame. On some makes it's behind the small filter flap at the bottom." },
  { name: "Fridge freezer", where: "Inside the fridge on a side wall, often behind or beside the salad drawer." },
  { name: "Oven or cooker", where: "On the frame around the oven door. Open the door to see it. On some cookers it's behind the bottom drawer." },
  { name: "Dishwasher or tumble dryer", where: "On the edge of the door or the frame around it. Open the door and look along the sides." },
];

export const Route = createFileRoute("/brands/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/brands` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/brands` }],
  }),
  component: () => (
    <SeoPageLayout
      closing={{ title: "Can't see your brand?", text: "Call us with the make and model number, and we'll tell you whether we can repair it." }}
      h1="Brands we repair"
      lead="Our engineers repair all major domestic appliance brands. These are the ones we see most often in homes across Staines, Ashford, Hayes and West London."
      crumbs={[{ name: "Brands", href: "/brands" }]}
      faqs={[
        { q: "Do you repair brands not listed here?", a: "Yes, including Neff, Siemens, AEG, Zanussi, Whirlpool, Miele, Smeg, Haier and Hisense. Call 07827 045534 to check." },
        { q: "Is the price different for premium brands?", a: "No. The fixed repair price is the same for every brand." },
      ]}
      jsonLd={[]}
      heroImage={corrected(JOB_PHOTOS.aegIntegratedWasher).src}
      heroAlt={`${JOB_PHOTOS.aegIntegratedWasher.alt}, from one of our jobs`}
    >
      <section>
        <h2 className="display text-3xl sm:text-4xl">Common faults by brand</h2>
        <ul className="mt-6 grid gap-x-12 sm:grid-cols-2">
          {BRANDS.map((b) => (
            <li key={b.slug} className="border-t-2 border-primary">
              <a href={`/brands/${b.slug}`} className="group flex h-full items-start justify-between gap-4 py-5">
                <span>
                  <span className="block text-xl font-bold decoration-accent decoration-2 underline-offset-4 group-hover:underline">{b.name} repair</span>
                  <span className="mt-1.5 block leading-relaxed text-muted-foreground">{b.faults.slice(0, 3).map((f) => f.name).join(". ")}.</span>
                </span>
                <ArrowRight aria-hidden className="mt-1 h-5 w-5 shrink-0 text-accent-ink transition-transform group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 leading-relaxed text-muted-foreground">
          We also repair Neff, Siemens, AEG, Zanussi, Whirlpool, Miele, Smeg, Haier, Hisense and other makes. If yours isn't listed, call us with the model number.
        </p>
      </section>

      <section className="mt-16 lg:mt-20">
        <h2 className="display text-3xl sm:text-4xl">The same price for every brand</h2>
        <PriceTable
          prices={[
            { label: "Freestanding appliances", price: 75 },
            { label: "Integrated appliances", price: 90 },
            { label: "American-style fridge freezers", price: 110 },
          ]}
        />
        <p className="mt-4 text-muted-foreground">Covers the visit, finding the fault and labour on most repairs. Parts are extra, and their price depends on the make and model. You agree it before we fit anything.</p>
      </section>

      <section className="mt-16 lg:mt-20">
        <h2 className="display text-3xl sm:text-4xl">Where to find the model number</h2>
        <dl className="mt-6 grid gap-x-12 sm:grid-cols-2">
          {MODEL_LABELS.map((m) => (
            <div key={m.name} className="border-t-2 border-primary py-5">
              <dt className="text-lg font-bold">{m.name}</dt>
              <dd className="mt-1.5 leading-relaxed text-muted-foreground">{m.where}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 leading-relaxed text-muted-foreground">Take a photo of the label and send it to us on WhatsApp. It helps the engineer bring the right parts.</p>
      </section>
    </SeoPageLayout>
  ),
});
