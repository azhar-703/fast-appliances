import { createFileRoute } from "@tanstack/react-router";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { AREAS, SERVICES, SITE_URL } from "@/lib/seo-pages";

const TITLE = "Areas We Cover | Appliance Repair Staines, West London & Reading";
const DESCRIPTION =
  "Fast Appliances Repair covers Staines, Ashford, Hayes, Hounslow, Richmond, Kingston, Harrow, Slough, Reading, Guildford, Watford, Luton and more, up to 50 miles from Stanwell. Same-day repairs from £75.";

export const Route = createFileRoute("/areas/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/areas` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/areas` }],
  }),
  component: AreasIndex,
});

function AreasIndex() {
  return (
    <SeoPageLayout
      h1="Areas we cover"
      lead="Our engineers are based in Stanwell, near Staines and Heathrow, and repair appliances up to 50 miles away: across West London, Surrey, Berkshire and Buckinghamshire, from Reading to Luton, Guildford to Harlow."
      crumbs={[{ name: "Areas", href: "/areas" }]}
      faqs={[
        { q: "How far do you travel?", a: "Up to 50 miles from our Stanwell base. Use the postcode checker on our homepage or call us to confirm." },
        { q: "Do prices change by area?", a: "No. Our fixed repair price is the same everywhere we cover: £75 freestanding, £90 integrated and £110 American-style fridge freezers." },
        { q: "My town isn't listed. Do you still cover it?", a: "Very likely. These are the main towns, but we cover everywhere in between. Call 07827 045534 to check." },
      ]}
      jsonLd={[]}
    >
      <LinkGrid title="Towns and areas" links={AREAS.map((a) => ({ href: `/areas/${a.slug}`, label: a.name }))} />
      <LinkGrid title="Appliances we repair" links={SERVICES.map((s) => ({ href: `/${s.slug}`, label: `${s.name} repair` }))} />
    </SeoPageLayout>
  );
}
