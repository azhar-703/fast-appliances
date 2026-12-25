import { createFileRoute } from "@tanstack/react-router";
import { SeoPageLayout } from "@/components/SeoPageLayout";
import { SITE_URL, PHONE_DISPLAY } from "@/lib/seo-pages";

const TITLE = "Our 60-Day Repair Warranty | Fast Appliances Repair 4U";
const DESCRIPTION =
  "Every repair comes with a 60-day warranty on the parts we fit. If a part we fitted fails, we replace it free of charge. Fixed prices, genuine parts.";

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

function GuaranteePage() {
  return (
    <SeoPageLayout
      h1="Our 60-day repair warranty"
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
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Parts we fitted, for 60 days from the repair date</li>
          <li>Labour is not covered: a return visit is charged at our usual fixed price</li>
          <li>A free replacement if a part we fitted fails</li>
        </ul>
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
