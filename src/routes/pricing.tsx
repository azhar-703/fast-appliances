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
        { q: "Do prices change by area?", a: "No. The price is the same in Staines, Ashford, Hayes, Windsor and everywhere else we cover." },
        { q: "What's covered after the repair?", a: "Every repair has a 90-day warranty on parts and labour. If the same fault comes back in that time, we put it right." },
      ]}
      jsonLd={[]}
    >
      <section>
        <h2 className="display text-2xl">Repair prices by appliance</h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr><th className="p-4 font-medium">Appliance</th><th className="p-4 font-medium">Type</th><th className="p-4 text-right font-medium">Fixed price</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {SERVICES.flatMap((s) =>
                s.prices.map((p) => (
                  <tr key={s.slug + p.label}>
                    <td className="p-4 font-medium"><a href={`/${s.slug}`} className="text-accent hover:underline">{s.name}</a></td>
                    <td className="p-4 text-muted-foreground">{p.label}</td>
                    <td className="p-4 text-right font-bold">£{p.price}</td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="display text-2xl">What the price includes</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>Finding the fault and the labour to fix it</li>
          <li>A 90-day warranty on parts and labour</li>
          <li>Same-day visits when you call before 6pm, and next-day slots every day</li>
        </ul>
        <p className="mt-6 rounded-xl border border-border bg-muted p-4 text-sm"><strong>Electric appliances only.</strong> We don't repair gas cookers, ovens or hobs. For gas, please use a Gas Safe registered engineer.</p>
        <p className="mt-6 text-muted-foreground">Not sure which price applies? Call {PHONE_DISPLAY} and we'll tell you on the phone.</p>
      </section>

      <LinkGrid title="Appliances we repair" links={SERVICES.map((s) => ({ href: `/${s.slug}`, label: `${s.name} repair` }))} />
    </SeoPageLayout>
  );
}
