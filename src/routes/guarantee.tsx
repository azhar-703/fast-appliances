import { createFileRoute } from "@tanstack/react-router";
import { SeoPageLayout } from "@/components/SeoPageLayout";
import { SITE_URL, PHONE_DISPLAY } from "@/lib/seo-pages";
import { JOB_PHOTOS, corrected } from "@/lib/job-photos";

const TITLE = "Our 60-Day Parts Warranty | Fast Appliances Repair 4U";
const DESCRIPTION =
  "Every repair comes with a 60-day warranty on the parts we fit. If one fails, the replacement part is free. See what's covered and how to claim.";

export const Route = createFileRoute("/guarantee")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/guarantee` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/guarantee` }],
  }),
  component: GuaranteePage,
});

const CLAIM_STEPS = [
  { title: "Tell us", text: `Call or WhatsApp ${PHONE_DISPLAY} with your name, address and the date of the repair.` },
  { title: "We visit", text: "The engineer checks whether the part we fitted has failed or there is a new fault." },
  { title: "We replace the part", text: "If our part has failed within 60 days, the replacement part is free." },
];

function GuaranteePage() {
  return (
    <SeoPageLayout
      closing={{ title: "Has a part we fitted failed?", text: "Call us with your name and the date of the repair, and we'll book a return visit." }}
      h1="Our 60-day parts warranty"
      heroImage={corrected(JOB_PHOTOS.integratedDishwasher).src}
      heroAlt={`${JOB_PHOTOS.integratedDishwasher.alt}, from one of our jobs`}
      lead="Every repair we do comes with a 60-day warranty on the parts we fit. If a part we fitted fails within 60 days, we replace it free of charge; labour for the return visit is charged at our usual fixed price. This warranty is in addition to, and does not affect, your statutory rights."
      crumbs={[{ name: "Warranty", href: "/guarantee" }]}
      faqs={[
        { q: "How do I claim?", a: `Call or WhatsApp ${PHONE_DISPLAY} with your name and the date of the repair. We'll book a return visit.` },
        { q: "Does it cover a different fault?", a: "The warranty covers the parts we fitted. A new, unrelated fault is a new repair, at our usual fixed price." },
        { q: "Is my manufacturer's warranty affected?", a: "If your appliance is still under the maker's own warranty, contact the manufacturer first, because a third-party repair may affect it." },
      ]}
      jsonLd={[]}
    >
      <section>
        <h2 className="display text-3xl sm:text-4xl">What's covered</h2>
        <div className="mt-6 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          <div className="border-t-2 border-primary pt-5">
            <h3 className="text-xl font-bold">Covered</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
              <li>Every part we fitted, for 60 days from the repair date</li>
              <li>A free replacement if one of those parts fails</li>
            </ul>
          </div>
          <div className="border-t-2 border-primary pt-5">
            <h3 className="text-xl font-bold">Not covered</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
              <li>Labour: a return visit is charged at our usual fixed price</li>
              <li>A new, unrelated fault</li>
              <li>Parts we didn't fit</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="mt-14 lg:mt-16">
        <h2 className="display text-3xl sm:text-4xl">How to make a claim</h2>
        <ol className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-3">
          {CLAIM_STEPS.map((c, i) => (
            <li key={c.title} className="border-t-2 border-primary pt-5">
              <h3 className="text-lg font-bold">{i + 1}. {c.title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">{c.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-14 lg:mt-16">
        <h2 className="display text-3xl sm:text-4xl">Fully insured</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          We're fully insured with public liability cover.
        </p>
      </section>
      <section className="mt-14 lg:mt-16">
        <h2 className="display text-3xl sm:text-4xl">Not happy with something?</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Tell us straight away on {PHONE_DISPLAY} or through our <a href="/contact" className="text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink">contact page</a>. We aim to reply the same day and to sort any problem on a return visit.
        </p>
      </section>
    </SeoPageLayout>
  );
}
