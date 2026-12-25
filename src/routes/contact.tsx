import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone, Smartphone } from "lucide-react";
import { SeoPageLayout } from "@/components/SeoPageLayout";
import { PHONE_DISPLAY, PHONE_TEL, SITE_URL, WHATSAPP_URL } from "@/lib/seo-pages";

const EMAIL = "fastappliancesrepair4u@gmail.com";
const TITLE = "Contact Fast Appliances Repair 4U | 07827 045534";
const DESCRIPTION =
  "Call 07827 045534, WhatsApp or email to book an appliance repair. Engineers based in Stanwell, covering Staines, Ashford, Hayes and beyond. Same-day slots.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/contact` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
  }),
  component: ContactPage,
});

const METHODS = [
  { icon: Phone, label: "Call", value: PHONE_DISPLAY, href: PHONE_TEL },
  { icon: MessageCircle, label: "WhatsApp", value: PHONE_DISPLAY, href: WHATSAPP_URL },
  { icon: Smartphone, label: "Text", value: PHONE_DISPLAY, href: "sms:+447827045534" },
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
];

function ContactPage() {
  return (
    <SeoPageLayout
      h1="Contact us"
      lead="The quickest way to book is to call or WhatsApp us. Call before 9pm and we aim to be with you the same day; next-day slots are always available."
      crumbs={[{ name: "Contact", href: "/contact" }]}
      faqs={[
        {
          q: "What should I tell you when I call?",
          a: "The type of appliance, the brand and model if you have it, whether it's freestanding or built-in, what it's doing wrong, and your postcode.",
        },
        {
          q: "Do you charge a call-out fee?",
          a: "No extra call-out fee is added. Our fixed price of £75 for freestanding appliances, £90 for integrated and £110 for American-style fridge freezers includes the visit, diagnosis and labour on most repairs.",
        },
        {
          q: "Do you cover my area?",
          a: "We cover up to 50 miles from Stanwell. Use the postcode checker on our homepage, see the areas we cover, or just call us.",
        },
      ]}
      jsonLd={[]}
    >
      <section className="grid gap-4 sm:grid-cols-2">
        {METHODS.map(({ icon: Icon, label, value, href }) => (
          <a
            key={label}
            href={href}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent/50"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted-foreground">{label}</span>
              <span className="block text-[15px] font-semibold sm:text-base [overflow-wrap:anywhere]">{value}</span>
            </span>
          </a>
        ))}
      </section>

      <section className="mt-14 lg:mt-16">
        <h2 className="flex items-center gap-2 display text-3xl sm:text-4xl">
          <MapPin className="h-5 w-5 text-accent" /> Where we work
        </h2>
        <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
          <p>
            Our engineers are based in Stanwell (TW19), near Staines-upon-Thames and Heathrow. We visit homes within
            about 50 miles, including Staines, Ashford, Feltham, Hounslow, Hayes, Uxbridge, Sunbury, Egham and Windsor.
            We're a mobile service, so there's no shop to visit; we come to you.
          </p>
          <p>
            <a href="/areas" className="font-medium text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink">See all the areas we cover</a> or{" "}
            <a href="/#contact" className="font-medium text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink">check your postcode</a>.
          </p>
        </div>
      </section>

      <section className="mt-12 rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
        <h2 className="text-base font-semibold text-foreground">Company details</h2>
        <p className="mt-2">
          Fast Appliances Repair 4U Ltd. Registered in England and Wales, company no. 14722203. Registered office (postal
          address only, not a workshop): Suite 203 Crown House, North Circular Road, London, NW10 7NP.
        </p>
      </section>
    </SeoPageLayout>
  );
}
