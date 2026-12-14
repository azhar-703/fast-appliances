import { createFileRoute } from "@tanstack/react-router";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { SITE_URL } from "@/lib/seo-pages";
import { BRANDS } from "@/lib/seo-brands";

const TITLE = "Brands We Repair | Bosch, Hotpoint, Samsung, LG & More";
const DESCRIPTION =
  "We repair all major appliance brands in Staines and West London, including Bosch, Hotpoint, Samsung, Beko, LG, Indesit, Neff, Siemens, AEG and Whirlpool. From £75.";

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
      h1="Brands we repair"
      lead="Our engineers repair all major domestic appliance brands. These are the ones we see most often in homes across Staines, Ashford, Hayes and West London."
      crumbs={[{ name: "Brands", href: "/brands" }]}
      faqs={[
        { q: "Do you repair brands not listed here?", a: "Yes, including Neff, Siemens, AEG, Zanussi, Whirlpool, Miele, Smeg, Haier and Hisense. Call 07827 045534 to check." },
        { q: "Is the price different for premium brands?", a: "No. The fixed repair price is the same for every brand, with parts quoted before fitting." },
      ]}
      jsonLd={[]}
    >
      <LinkGrid title="Popular brands" links={BRANDS.map((b) => ({ href: `/brands/${b.slug}`, label: `${b.name} repair` }))} />
    </SeoPageLayout>
  ),
});
