import { createFileRoute } from "@tanstack/react-router";
import { XMAS_DISCOUNT, xmasOfferOn } from "@/components/ChristmasOffer";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { SERVICES, SITE_URL, PHONE_DISPLAY } from "@/lib/seo-pages";

const TITLE = "Appliance Repair Prices | £75 Fixed Price | Staines";
const DESCRIPTION =
  "Fixed appliance repair prices: £75 freestanding, £90 integrated, £110 American-style fridge freezers. Same price in every town, 60-day parts warranty.";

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
      closing={{ title: "Want a price for your repair?", text: "Tell us what the appliance is and whether it's built in, and we'll tell you the fixed price on the phone." }}
      h1="Our prices, in plain numbers"
      lead="One fixed repair price per appliance, the same in every town we cover. If a job needs a part or extra labour, we agree the price with you first."
      crumbs={[{ name: "Prices", href: "/pricing" }]}
      faqs={[
        { q: "When do I pay?", a: "The fixed price is paid to the engineer at the start of the visit, by cash or card. Any replacement part is paid for in advance, once you have agreed its price, before it is ordered or fitted." },
        { q: "What if I change my mind about a part?", a: "If you cancel before the part has been ordered or fitted, we will refund the part payment in full. If you have a legal right to cancel after that, we will refund what the law requires. This does not affect your statutory rights, including your right to cancel additional work within 14 days." },
        { q: "Do prices change by area?", a: "No. The price is the same in Staines, Ashford, Hayes, Windsor and everywhere else we cover." },
        { q: "What's covered after the repair?", a: "The parts we fit, for 60 days. If one fails in that time, the replacement part is free and you pay our usual fixed price for the return visit. This does not affect your statutory rights." },
      ]}
      jsonLd={[]}
    >
      <section>
        <h2 className="display text-3xl sm:text-4xl">What the price includes</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          £75 for a freestanding appliance, £90 for an integrated one and £110 for an American-style fridge freezer. One payment covers:
        </p>
        {xmasOfferOn() && (
          <p className="mt-3 font-semibold leading-relaxed">
            Christmas offer: £{XMAS_DISCOUNT} off until 6 January, so you pay £{75 - XMAS_DISCOUNT}, £{90 - XMAS_DISCOUNT} or £{110 - XMAS_DISCOUNT}.
          </p>
        )}
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>The engineer's visit to your home, with no call-out fee on top</li>
          <li>Testing the appliance to find the fault</li>
          <li>The labour on most repairs</li>
          <li>Honest advice if the appliance isn't worth repairing</li>
          <li>A 60-day warranty on any part we fit</li>
        </ul>

        <h2 className="display mt-14 text-3xl sm:text-4xl">What costs extra</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Extra labour on bigger or more complex jobs. We tell you the price first, and only start if you agree.</li>
          <li>Replacement parts. We tell you the price first, and only fit a part if you agree.</li>
          <li>Repairs to a different fault, or a warranty return visit. Each is charged at the fixed price.</li>
        </ul>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          If you decide not to go ahead with a part or extra labour, you only pay the fixed price.
        </p>
        <p className="mt-6 rounded-xl border border-border bg-muted p-4 text-sm"><strong>Electric appliances only.</strong> We don't repair gas cookers, ovens or hobs. For gas, please use a Gas Safe registered engineer.</p>
        <p className="mt-6 text-muted-foreground">Not sure which price applies? Call {PHONE_DISPLAY} and we'll tell you on the phone.</p>
      </section>

      <LinkGrid title="Appliances we repair" links={SERVICES.map((s) => ({ href: `/${s.slug}`, label: `${s.name} repair` }))} />
    </SeoPageLayout>
  );
}
