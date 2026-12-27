import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { SeoPageLayout } from "@/components/SeoPageLayout";
import { SITE_URL, PHONE_DISPLAY, type Faq } from "@/lib/seo-pages";

const TITLE = "Appliance Repair FAQs | Prices, Parts and Booking";
const DESCRIPTION =
  "How much is a repair, what does it include and how soon can you come? Clear answers on prices, parts, warranty, areas and booking an appliance repair.";

type FaqGroup = { title: string; faqs: Faq[]; link: { href: string; label: string } };

const GROUPS: FaqGroup[] = [
  {
    title: "Prices and payment",
    faqs: [
      { q: "How much does a repair cost?", a: "£75 for a freestanding appliance, £90 for an integrated (built-in) one and £110 for an American-style fridge freezer. Parts cost extra, and so does extra labour on a bigger job. We agree the price with you first." },
      { q: "What does the price include?", a: "The engineer's visit, finding the fault and the labour on most repairs. There is no call-out fee on top." },
      { q: "When would I pay extra for labour?", a: "Only if the job is bigger or more complex than most. We tell you the price before we start, and you decide whether to go ahead." },
      { q: "How much will a part cost?", a: "It depends on the appliance and the part. We tell you the price once we've found the fault, and we only fit the part if you agree." },
      { q: "What do I pay if I decide not to go ahead?", a: "Only the fixed price, because it covers the visit and finding the fault." },
      { q: "Is VAT added to the price?", a: "No. We're not VAT registered, so no VAT is added." },
      { q: "How and when do I pay?", a: "You pay the fixed price to the engineer at the start of the visit, by cash or card. If you agree to a part, you pay for it before it is ordered or fitted." },
    ],
    link: { href: "/pricing", label: "See our prices" },
  },
  {
    title: "Booking a visit",
    faqs: [
      { q: "How soon can you come?", a: "Often the same day if you call before 9pm. Online, you can choose a 3-hour window today or tomorrow, for example 2pm to 5pm." },
      { q: "How do I book?", a: `Call or WhatsApp ${PHONE_DISPLAY}, or book online and choose a 3-hour window. The engineer arrives within it.` },
      { q: "What should I have ready?", a: "Your postcode, the type and brand of the appliance, whether it's freestanding or built in, and what it's doing wrong. The model number helps too. It's usually on a label inside the door or on the back." },
      { q: "How should I get ready for the engineer?", a: "Clear the space around the appliance and empty it if you can. Someone needs to be at home to let the engineer in." },
      { q: "How do I check my booking?", a: "Use the Track your repair page (fastappliancesrepair.co.uk/track). Enter your job reference and postcode to see your visit day, your 3-hour window and whether a part is on order." },
      { q: "Can I change or cancel my booking?", a: `Yes. Call ${PHONE_DISPLAY} as soon as you can, and have your job reference ready if you booked online.` },
      { q: "Can a tenant or letting agent book?", a: "Yes. If a landlord or agent is paying, tell us when you book and we'll send them the invoice." },
    ],
    link: { href: "/contact", label: "Contact us" },
  },
  {
    title: "What we repair",
    faqs: [
      { q: "Which appliances do you repair?", a: "Washing machines, washer dryers, fridge freezers, dishwashers, tumble dryers, microwaves, and electric ovens, cookers and hobs." },
      { q: "Do you repair gas ovens or hobs?", a: "No, we only work on electric appliances. For gas, please use a Gas Safe registered engineer." },
      { q: "Can you repair a built-in appliance?", a: "Yes. We take it out of the kitchen units, repair it and fit it back in." },
      { q: "Is my appliance worth repairing?", a: "It depends on its age, the fault and the price of the part. If we don't think a repair is worth the money, we'll tell you." },
      { q: "My appliance is still under the maker's warranty. Should I call you?", a: "Contact the manufacturer first, because a repair by another company may affect their warranty." },
    ],
    link: { href: "/guides", label: "Try our fault guides" },
  },
  {
    title: "After the repair",
    faqs: [
      { q: "What does the 60-day parts warranty cover?", a: "Any part we fit. If it fails within 60 days, we replace the part free of charge. Labour for the return visit is charged at our usual fixed price. This does not affect your statutory rights." },
      { q: "What if a different fault appears?", a: "A new, unrelated fault is a new repair, charged at our usual fixed price." },
      { q: "What if I'm not happy with the repair?", a: `Tell us straight away on ${PHONE_DISPLAY}. We aim to reply the same day and put things right.` },
      { q: "Are you insured?", a: "Yes. We have public liability cover." },
    ],
    link: { href: "/guarantee", label: "Read about our warranty" },
  },
  {
    title: "Where we work",
    faqs: [
      { q: "Do you cover my area?", a: "We're based in Stanwell, near Staines, and cover up to 50 miles from there. Check your postcode on our homepage or call us." },
      { q: "Do you charge more for travelling further?", a: "No. The fixed price is the same in every town we cover." },
    ],
    link: { href: "/areas", label: "See the areas we cover" },
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GROUPS.flatMap((g) => g.faqs).map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/faqs` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/faqs` }],
  }),
  component: FaqsPage,
});

function FaqsPage() {
  return (
    <SeoPageLayout
      closing={{ title: "Still have a question?", text: "Call us and ask. You don't have to book." }}
      h1="Your questions answered"
      lead="Prices, parts, booking and warranty. If your question isn't here, call or WhatsApp us."
      crumbs={[{ name: "FAQs", href: "/faqs" }]}
      faqs={[]}
      jsonLd={[FAQ_LD]}
    >
      <div className="space-y-14 lg:space-y-16">
        {GROUPS.map((g) => (
          <section key={g.title} className="lg:grid lg:grid-cols-[1fr_2fr] lg:gap-12">
            <h2 className="display text-3xl sm:text-4xl">{g.title}</h2>
            <div>
              <div className="mt-6 divide-y divide-border border-y border-border lg:mt-0">
                {g.faqs.map((f) => (
                  <details key={f.q} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold hover:text-accent-ink [&::-webkit-details-marker]:hidden">
                      {f.q} <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="pb-5 leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
              <a href={g.link.href} className="mt-5 inline-block font-semibold text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink">
                {g.link.label}
              </a>
            </div>
          </section>
        ))}
      </div>
    </SeoPageLayout>
  );
}
