import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ChefHat, Droplets, Microwave, Refrigerator, WashingMachine, Wind } from "lucide-react";
import { SeoPageLayout } from "@/components/SeoPageLayout";
import { SITE_URL } from "@/lib/seo-pages";
import { GUIDES, type GuidePage } from "@/lib/seo-brands";
import { BLOG_POSTS } from "@/lib/blog-posts";

const TITLE = "Appliance Troubleshooting & Fault Guides | Fast Appliances";
const DESCRIPTION =
  "Washing machine, fridge, oven, dishwasher, dryer or microwave playing up? What the fault usually means, safe checks to try and when to call us.";

const GROUPS = [
  { id: "washing-machines", name: "Washing machines", service: "washing-machine-repair", repair: "Washing machine repair", icon: WashingMachine },
  { id: "fridges-freezers", name: "Fridges and freezers", service: "fridge-freezer-repair", repair: "Fridge freezer repair", icon: Refrigerator },
  { id: "ovens-hobs", name: "Ovens and hobs", service: "oven-cooker-repair", repair: "Oven and cooker repair", icon: ChefHat },
  { id: "dishwashers", name: "Dishwashers", service: "dishwasher-repair", repair: "Dishwasher repair", icon: Droplets },
  { id: "tumble-dryers", name: "Tumble dryers", service: "tumble-dryer-repair", repair: "Tumble dryer repair", icon: Wind },
  { id: "microwaves", name: "Microwaves", service: "microwave-repair", repair: "Microwave repair", icon: Microwave },
];

// Blog posts about a fault that no guide covers, listed with the oven guides.
const OVEN_POSTS: Record<string, string> = {
  "cooker-hob-rings-not-working-isleworth": "Electric hob ring not working",
  "cooker-switch-and-fuse-checks-hanwell-ealing": "Cooker completely dead",
  "oven-clock-flashing-wont-turn-on-wimbledon": "Oven clock flashing",
  "oven-door-not-closing-heat-escaping-egham-windsor-slough": "Oven door won't close",
  "oven-door-locked-after-pyrolytic-clean-twickenham": "Oven door won't open",
  "oven-door-glass-shattered-teddington": "Oven door glass shattered",
  "oven-too-hot-burning-food-wembley": "Oven too hot",
  "noisy-grinding-oven-fan-maidenhead": "Noisy oven fan",
  "oven-slow-to-preheat-newbury-thatcham": "Oven slow to heat up",
  "touch-controls-not-responding-oven-ascot-sunningdale": "Touch controls not responding",
  "replace-oven-light-bulb-safely-aylesbury": "Oven light not working",
  "induction-hob-error-codes-christmas-chiswick": "Hob showing an error code",
};

const URGENT = [
  { href: "/guides/washing-machine-burning-smell", label: "Washing machine smells of burning" },
  { href: "/guides/tumble-dryer-burning-smell", label: "Tumble dryer smells of burning" },
  { href: "/guides/microwave-sparking-or-plate-not-turning", label: "Microwave sparking" },
  { href: "/guides/appliance-keeps-tripping-electrics", label: "Tripping the electrics" },
];

// The page description, without the price that is only there for search results.
const summary = (g: GuidePage) => g.description.replace(/ \([^)]*£\d+[^)]*\)/, "").replace(/[^.?!]$/, "$&.");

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
  component: Troubleshooting,
});

function Troubleshooting() {
  const posts = Object.entries(OVEN_POSTS).filter(([slug]) => BLOG_POSTS.some((p) => p.slug === slug));
  return (
    <SeoPageLayout
      closing={{ title: "Can't find your fault?", text: "Describe it to us on the phone or send a video on WhatsApp." }}
      h1="Troubleshooting"
      lead="What a fault usually means, what you can safely check yourself, and when it needs an engineer."
      crumbs={[{ name: "Troubleshooting", href: "/guides" }]}
      faqs={[]}
      jsonLd={[]}
    >
      <nav aria-label="Choose your appliance">
        <h2 className="display text-3xl sm:text-4xl">Which appliance is it?</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {GROUPS.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="flex h-full flex-col gap-3 rounded-xl bg-accent p-4 font-bold leading-tight text-accent-foreground hover:bg-accent-hover">
                <g.icon aria-hidden strokeWidth={1.5} className="h-9 w-9" />
                {g.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="mt-10 rounded-xl bg-primary p-6 text-white sm:p-8 lg:grid lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Burning smell, smoke or sparks?</h2>
          <p className="mt-2 leading-relaxed text-white/80">Switch it off at the wall and don't use it again until you know the cause. If there is a fire, get everyone out and call 999.</p>
        </div>
        <ul className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:mt-0">
          {URGENT.map((u) => (
            <li key={u.href} className="border-b border-white/20">
              <a href={u.href} className="flex min-h-12 items-center py-2.5 font-semibold decoration-accent decoration-2 underline-offset-4 hover:underline">{u.label}</a>
            </li>
          ))}
        </ul>
      </section>

      {GROUPS.map((group) => (
        <section key={group.id} id={group.id} className="scroll-mt-32 pt-16 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-12 lg:pt-20">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <h2 className="display text-3xl sm:text-4xl">{group.name}</h2>
            <a href={`/${group.service}`} className="mt-3 inline-block font-semibold underline decoration-accent decoration-2 underline-offset-4">{group.repair}</a>
          </div>
          <div>
            <ul className="mt-6 border-t-2 border-primary lg:mt-0">
              {GUIDES.filter((g) => g.service === group.service).map((g) => (
                <li key={g.slug} className="border-b border-border">
                  <a href={`/guides/${g.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-5 py-5">
                    <span>
                      <span className="block text-xl font-bold leading-snug decoration-accent decoration-2 underline-offset-4 group-hover:underline">{g.h1}</span>
                      <span className="mt-1.5 block max-w-[68ch] leading-relaxed text-muted-foreground">{summary(g)}</span>
                    </span>
                    <ArrowRight aria-hidden className="h-5 w-5 text-accent-ink transition-transform group-hover:translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
            {group.id === "ovens-hobs" && (
              <>
                <h3 className="mt-8 text-lg font-bold">More oven and hob faults</h3>
                <ul className="mt-3 grid gap-x-10 border-t border-border sm:grid-cols-2">
                  {posts.map(([slug, label]) => (
                    <li key={slug} className="border-b border-border">
                      <a href={`/blog/${slug}`} className="flex min-h-12 items-center py-2.5 font-medium decoration-accent decoration-2 underline-offset-4 hover:underline">{label}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      ))}
    </SeoPageLayout>
  );
}
