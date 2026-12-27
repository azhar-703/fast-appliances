import { guideClosing } from "@/lib/closing";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { SeoPageLayout, LinkGrid } from "@/components/SeoPageLayout";
import { BUSINESS_ID, SITE_URL, findService } from "@/lib/seo-pages";
import { GUIDES, findGuide } from "@/lib/seo-brands";
import { withLinks } from "@/lib/with-links";
import { SERVICE_HERO } from "@/lib/job-photos";

export const Route = createFileRoute("/guides/$guide")({
  loader: ({ params }) => {
    const page = findGuide(params.guide);
    if (!page) throw notFound();
    return { slug: page.slug, title: page.title, description: page.description };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const url = `${SITE_URL}/guides/${loaderData.slug}`;
    return {
      meta: [
        { title: loaderData.title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: GuidePageView,
});

function GuidePageView() {
  const { slug } = Route.useLoaderData();
  const page = findGuide(slug)!;
  const service = findService(page.service);
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.h1,
    description: page.description,
    url: `${SITE_URL}/guides/${page.slug}`,
    datePublished: page.published ?? "2026-12-14",
    author: { "@type": "Person", name: "Muhammad Azhar Iqbal", worksFor: { "@id": BUSINESS_ID }, url: `${SITE_URL}/about` },
    publisher: { "@id": BUSINESS_ID },
  };
  return (
    <SeoPageLayout
      closing={guideClosing(page.service)}
      h1={page.h1}
      lead={page.lead}
      crumbs={[
        { name: "Troubleshooting", href: "/guides" },
        { name: page.h1, href: `/guides/${page.slug}` },
      ]}
      faqs={page.faqs}
      jsonLd={[articleLd]}
      bookHref={`/?book=${page.service}`}
      heroImage={SERVICE_HERO[page.service]?.src}
      heroAlt={SERVICE_HERO[page.service] && `${SERVICE_HERO[page.service].alt}, from one of our jobs`}
    >
      <p className="mb-6 text-sm text-muted-foreground">Written by Muhammad Azhar Iqbal, Fast Appliances Repair 4U Ltd</p>
      {page.safety && (
        <div className="flex gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-5 text-sm leading-relaxed">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <p><strong>Safety first:</strong> {page.safety}</p>
        </div>
      )}
      {page.sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="display text-2xl sm:text-3xl">{s.heading}</h2>
          {s.body.map((p) => (
            <p key={p} className="mt-3 leading-relaxed text-muted-foreground">{withLinks(p)}</p>
          ))}
        </section>
      ))}
      <section className="mt-12 rounded-xl border border-accent/30 bg-accent/5 p-6">
        <h2 className="text-xl font-semibold tracking-tight">Still not working?</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          Our local engineers can usually visit the same day if you call before 9pm. Fixed price from £75, 60-day parts warranty.{" "}
          {service && (
            <a href={`/${service.slug}`} className="font-medium text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink">
              See {service.name.toLowerCase()} repair
            </a>
          )}
        </p>
      </section>
      <LinkGrid
        title={`More ${service ? service.name.toLowerCase() : "fault"} guides`}
        links={[
          ...GUIDES.filter((g) => g.slug !== page.slug && g.service === page.service).map((g) => ({ href: `/guides/${g.slug}`, label: g.h1.split(":")[0] })),
          { href: "/guides", label: "All troubleshooting guides" },
        ]}
      />
    </SeoPageLayout>
  );
}
