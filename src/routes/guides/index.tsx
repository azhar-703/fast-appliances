import { createFileRoute } from "@tanstack/react-router";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { SITE_URL } from "@/lib/seo-pages";
import { GUIDES } from "@/lib/seo-brands";

const TITLE = "Appliance Fault Guides & Error Codes | Fast Appliances";
const DESCRIPTION =
  "Simple, safe checks for common washing machine, dishwasher and oven faults, written by our repair engineers. Try these before you book a repair.";

export const Route = createFileRoute("/guides/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/guides` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/guides` }],
  }),
  component: () => (
    <SeoPageLayout
      h1="Appliance fault guides"
      lead="Quick, safe checks for the faults we see most often. If they don't fix it, we can usually visit the same day."
      crumbs={[{ name: "Guides", href: "/guides" }]}
      faqs={[]}
      jsonLd={[]}
    >
      <LinkGrid title="Guides" links={GUIDES.map((g) => ({ href: `/guides/${g.slug}`, label: g.h1 }))} />
    </SeoPageLayout>
  ),
});
