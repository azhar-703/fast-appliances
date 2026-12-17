import { createFileRoute } from "@tanstack/react-router";
import { SeoPageLayout } from "@/components/SeoPageLayout";
import { SITE_URL, PHONE_DISPLAY } from "@/lib/seo-pages";

const TITLE = "Our 90-Day Repair Warranty | Fast Appliances Repair 4U";
const DESCRIPTION =
  "Every appliance repair comes with a 90-day warranty on parts and labour. If the same fault comes back, we put it right. Fixed prices, genuine parts.";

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
      h1="Our 90-day repair warranty"
      lead="Every repair we do is covered for 90 days on parts and labour. If the same fault comes back in that time, we come back and put it right."
      crumbs={[{ name: "Warranty", href: "/guarantee" }]}
      faqs={[
        { q: "How do I claim?", a: `Call or WhatsApp ${PHONE_DISPLAY} with your name and the date of the repair. We'll book a return visit.` },
        { q: "Does it cover a different fault?", a: "The warranty covers the repair we did and the parts we fitted. A new, unrelated fault is a new repair, at our usual fixed price." },
        { q: "Is my manufacturer's warranty affected?", a: "If your appliance is still under the maker's own warranty, contact the manufacturer first, because a third-party repair may affect it." },
      ]}
      jsonLd={[]}
    >
      <section>
        <h2 className="display text-2xl">What's covered</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Parts we fitted, for 90 days from the repair date</li>
          <li>Our labour on that repair, for the same 90 days</li>
          <li>A return visit if the same fault comes back</li>
        </ul>
      </section>
      <section className="mt-12">
        <h2 className="display text-2xl">Fully insured</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Fast Appliances Repair 4U Ltd holds £5,000,000 public liability and £10,000,000 employers liability insurance with Simply Business, policy CHBS5369820XB.
        </p>
      </section>
      <section className="mt-12">
        <h2 className="display text-2xl">Not happy with something?</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Tell us straight away on {PHONE_DISPLAY} or through our <a href="/contact" className="text-accent hover:underline">contact page</a>. We aim to reply the same day and to sort any problem on a return visit.
        </p>
      </section>
    </SeoPageLayout>
  );
}
