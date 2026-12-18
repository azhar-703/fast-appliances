import { createFileRoute } from "@tanstack/react-router";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { SERVICES, SITE_URL, PHONE_DISPLAY } from "@/lib/seo-pages";

const TITLE = "Appliance Repair Prices | £75 Fixed Price | Staines & West London";
const DESCRIPTION =
  "Fixed appliance repair prices: £75 freestanding, £90 integrated, £110 American-style fridge freezers. Same price in every town, 90-day warranty.";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/pricing` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/pricing` }],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <SeoPageLayout
      h1="Our prices, in plain numbers"
      lead="One fixed repair price per appliance, the same in every town we cover. You know the price before we start."
      crumbs={[{ name: "Prices", href: "/pricing" }]}
      faqs={[
        { q: "When do I pay?", a: "The fixed price is paid to the engineer at the start of the visit, by cash or card. Any replacement part is paid for in advance, once you have agreed its price, before it is ordered or fitted." },
        { q: "What if I change my mind about a part?", a: "If you cancel before the part has been ordered or fitted, we will refund the part payment in full. This does not affect your statutory rights, including your right to cancel additional work within 14 days." },
        { q: "Do prices change by area?", a: "No. The price is the same in Staines, Ashford, Hayes, Windsor and everywhere else we cover." },
        { q: "What's covered after the repair?", a: "Every repair has a 90-day warranty on parts and labour. If the same fault comes back in that time, we put it right. This does not affect your statutory rights." },
      ]}
      jsonLd={[]}
    >
      <section>
        <h2 className="display text-2xl">What the price includes</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>The visit, finding the fault and the labour to fix it</li>
          <li>If a replacement part is needed, we will tell you the price and ask for your agreement before fitting it. Parts are charged separately. The fixed price is paid at the start of the visit. If you decide not to go ahead with a part, you only pay the fixed price.</li>
          <li>A 90-day warranty on parts and labour</li>
          <li>Fully insured with public liability cover</li>
          <li>Same-day visits when you call before 6pm, and next-day slots every day</li>
        </ul>
        <p className="mt-6 rounded-xl border border-border bg-muted p-4 text-sm"><strong>Electric appliances only.</strong> We don't repair gas cookers, ovens or hobs. For gas, please use a Gas Safe registered engineer.</p>
        <p className="mt-6 text-muted-foreground">Not sure which price applies? Call {PHONE_DISPLAY} and we'll tell you on the phone.</p>
      </section>

      <LinkGrid title="Appliances we repair" links={SERVICES.map((s) => ({ href: `/${s.slug}`, label: `${s.name} repair` }))} />
    </SeoPageLayout>
  );
}
