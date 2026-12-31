import { LogoBadge } from "@/components/LogoBadge";
import { ChristmasOffer, OfferPrice, xmasOfferOn, XMAS_DISCOUNT } from "@/components/ChristmasOffer";
import type { ReactNode } from "react";
import { CalendarCheck, Phone, ShieldCheck, Clock, PoundSterling, ChevronDown, MessageCircle, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
import { SiteHeader } from "@/components/SiteHeader";
import { MobileCallBar } from "@/components/MobileCallBar";
import { AREAS, SERVICES, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL, SITE_URL, type Faq } from "@/lib/seo-pages";

type Crumb = { name: string; href: string };

export function SeoPageLayout({
  h1,
  lead,
  crumbs,
  children,
  faqs,
  jsonLd,
  bookHref = "/?book=1",
  heroImage,
  heroAlt,
  closing = { title: "Ready to book?", text: "Call before 9pm and we'll aim to come the same day, or book online and choose a 3-hour window." },
}: {
  h1: string;
  lead: string;
  crumbs: Crumb[];
  children: ReactNode;
  faqs: Faq[];
  jsonLd: object[];
  bookHref?: string;
  heroImage?: string;
  heroAlt?: string;
  // The last block on the page, next to the phone number.
  closing?: { title: string; text: string };
}) {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", href: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.href}`,
    })),
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-background pb-20 text-foreground antialiased lg:pb-0">
      <ChristmasOffer />
      <SiteHeader bookHref={bookHref} />

      <main>
        <section className="relative overflow-hidden bg-accent text-accent-foreground">
          <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-6 lg:py-20">
            <nav aria-label="Breadcrumb" className="text-sm font-medium">
              <a href="/" className="underline-offset-4 hover:underline">Home</a>
              {crumbs.map((c) => (
                <span key={c.href}>
                  {" / "}
                  <a href={c.href} className="underline-offset-4 hover:underline">{c.name}</a>
                </span>
              ))}
            </nav>
            <h1 className={`display mt-6 max-w-3xl text-[2.4rem] sm:text-6xl ${heroImage ? "lg:max-w-[35rem] xl:max-w-[38rem]" : "lg:max-w-4xl"}`}>{h1.split(" ").map((w, i) => (
              // Keep "Sunbury-on-Thames" on one line on wide screens. Longer names would run into the photo.
              <span key={i}>{i > 0 && " "}<span className={w.includes("-") && w.length <= 17 ? "xl:whitespace-nowrap" : undefined}>{w}</span></span>
            ))}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed lg:max-w-[36rem]">{lead}</p>
            <div className={`mt-8 flex flex-wrap gap-3 ${heroImage ? "lg:max-w-[35rem] xl:max-w-none" : ""}`}>
              <a
                href={PHONE_TEL}
                className="display inline-flex items-center gap-2.5 rounded-lg bg-primary px-6 py-3 text-2xl tabular-nums text-white hover:bg-black"
              >
                <Phone aria-hidden className="h-[0.9em] w-[0.9em] fill-current" strokeWidth={0} /> <span className="sr-only">Call</span> {PHONE_DISPLAY}
              </a>
              <a
                href={bookHref}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-primary px-6 py-3 text-base font-bold hover:bg-primary hover:text-white"
              >
                <CalendarCheck className="h-4 w-4" /> Book online
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-primary px-6 py-3 text-base font-bold hover:bg-primary hover:text-white"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </div>
            <ul className="mt-8 grid gap-3 text-sm font-semibold sm:grid-cols-3 lg:max-w-[35rem] xl:max-w-[38rem]">
              <li className="flex items-center gap-2"><Clock className="h-4 w-4" /> Same-day visits available</li>
              <li className="flex items-center gap-2"><PoundSterling className="h-4 w-4" /> From £{xmasOfferOn() ? 75 - XMAS_DISCOUNT : 75} fixed repair price</li>
              <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> 60-day parts warranty</li>
            </ul>
          </div>
          {heroImage && (
            <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[40%]">
              <img src={heroImage} alt={heroAlt ?? ""} width={1200} height={1200} className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full" />
              <LogoBadge />
            </div>
          )}
        </section>

        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:py-16 [&>p]:max-w-[70ch] [&_section_p]:max-w-[70ch]">{children}</div>

        {faqs.length > 0 && (
        <section className="border-t border-border bg-muted">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:grid lg:grid-cols-[1fr_2fr] lg:gap-12 lg:py-16">
            <h2 className="display text-3xl sm:text-4xl">Frequently asked questions</h2>
            <div className="mt-6 divide-y divide-border border-y border-border lg:mt-0">
              {faqs.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold hover:text-accent-ink [&::-webkit-details-marker]:hidden">
                    {f.q} <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="max-w-[70ch] pb-5 leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        )}

        <section className="bg-accent text-accent-foreground">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 lg:py-20 sm:px-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="display text-4xl sm:text-6xl">{closing.title}</h2>
              <p className="mt-3 max-w-xl text-lg">
                {closing.text}
              </p>
            </div>
            <a
              href={PHONE_TEL}
              className="display inline-flex shrink-0 items-center gap-3 rounded-xl bg-primary px-7 py-5 text-[1.6rem] tabular-nums text-white hover:bg-black sm:text-4xl"
            >
              <Phone aria-hidden className="h-[0.9em] w-[0.9em] fill-current" strokeWidth={0} /> {PHONE_DISPLAY}
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
      <MobileCallBar bookHref={bookHref} />
      {[breadcrumb, ...(faqs.length > 0 ? [faqLd] : []), ...jsonLd].map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}
    </div>
  );
}

export function LinkGrid({ title, links, more }: { title: string; links: { href: string; label: string }[]; more?: { href: string; label: string } }) {
  return (
    <section className="mt-14 lg:mt-16">
      <h2 className="display text-3xl sm:text-4xl">{title}</h2>
      <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <li key={l.href + l.label} className="border-b border-border">
            <a href={l.href} className="flex min-h-11 items-center py-2.5 text-[15px] font-medium decoration-accent underline-offset-4 hover:underline">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      {more && (
        <a href={more.href} className="mt-5 inline-block font-semibold underline decoration-accent decoration-2 underline-offset-4">{more.label}</a>
      )}
    </section>
  );
}

// The fixed prices, side by side in one panel.
export function PriceTable({ prices }: { prices: { label: string; price: number }[] }) {
  return (
    <dl className="mt-5 grid divide-y divide-white/15 rounded-xl bg-primary text-primary-foreground sm:auto-cols-fr sm:grid-flow-col sm:divide-x sm:divide-y-0">
      {prices.map((p) => (
        <div key={p.label} className="flex flex-row-reverse items-center justify-between gap-4 px-5 py-4 sm:flex-col-reverse sm:items-start sm:justify-end sm:gap-1 sm:p-6">
          <dt className="mr-auto text-[15px] text-white/75 sm:mr-0">{p.label}</dt>
          <dd className="display order-first text-3xl sm:order-none sm:text-4xl"><OfferPrice price={p.price} /></dd>
        </div>
      ))}
    </dl>
  );
}

export function FaultList({ faults }: { faults: { name: string; detail: string }[] }) {
  return (
    <div className="mt-5 grid gap-x-12 sm:grid-cols-2">
      {faults.map((f) => (
        <div key={f.name} className="border-t-2 border-primary py-5">
          <h3 className="text-lg font-bold">{f.name}</h3>
          <p className="mt-1.5 leading-relaxed text-muted-foreground">{f.detail}</p>
        </div>
      ))}
    </div>
  );
}

type FooterLink = { href: string; label: string };

const FOOTER_COLUMNS: { title: string; links: FooterLink[] }[] = [
  { title: "Repairs", links: SERVICES.map((s) => ({ href: `/${s.slug}`, label: `${s.name} repair` })) },
  {
    title: "Help and prices",
    links: [
      { href: "/track", label: "Track your repair" },
      { href: "/pricing", label: "Prices" },
      { href: "/faqs", label: "FAQs" },
      { href: "/guides", label: "Troubleshooting" },
      { href: "/guarantee", label: "60-day parts warranty" },
      { href: "/brands", label: "Brands we repair" },
      { href: "/blog", label: "Repair advice" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/#reviews", label: "Reviews" },
      { href: "/areas", label: "Areas we cover" },
      { href: "/contact", label: "Contact" },
      { href: "https://find-and-update.company-information.service.gov.uk/company/14722203", label: "Companies House" },
    ],
  },
  {
    title: "Find us on",
    links: [
      { href: "https://g.page/r/CUUe1SDtnxxYEAE", label: "Google" },
      { href: "https://www.facebook.com/profile.php?id=61598084720707", label: "Facebook" },
      { href: "https://www.instagram.com/fastappliancesrepair4u/", label: "Instagram" },
      { href: "/review", label: "Leave us a review" },
    ],
  },
];

const FOOTER_LINK = "inline-block py-1.5 text-white/75 decoration-accent decoration-2 underline-offset-4 hover:text-white hover:underline";
const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {});

export function SiteFooter() {
  return (
    <footer className="bg-primary text-[15px] text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-8 py-12 lg:grid-cols-[1.6fr_1fr] lg:items-center lg:gap-10 lg:py-14">
          <a href="/" className="flex items-center gap-5 sm:gap-6">
            <img src={logo} alt="" width={256} height={256} loading="lazy" className="h-24 w-24 shrink-0 sm:h-28 sm:w-28" />
            <span>
              <span className="display block text-xl sm:text-[1.7rem]">Fast Appliances Repair 4U Ltd</span>
              <span className="mt-2 block leading-relaxed text-white/75">Home appliance repairs across Staines, Ashford, Hayes and West London.</span>
            </span>
          </a>
          <div className="flex flex-col gap-1 lg:items-end">
            <a href={PHONE_TEL} className="display inline-flex items-center justify-center gap-3 self-stretch rounded-xl bg-accent px-6 py-4 text-[1.75rem] tabular-nums text-accent-foreground hover:bg-accent-hover sm:self-start sm:text-4xl lg:self-end">
              <Phone aria-hidden className="h-[0.9em] w-[0.9em] fill-current" strokeWidth={0} /> {PHONE_DISPLAY}
            </a>
            <a href="mailto:fastappliancesrepair4u@gmail.com" className={`${FOOTER_LINK} mt-1`}>fastappliancesrepair4u@gmail.com</a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/15 py-12 lg:grid-cols-4">
          {FOOTER_COLUMNS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-lg font-bold">{c.title}</h2>
              <ul className="mt-3">
                {c.links.map((l) => (
                  <li key={l.href}><a href={l.href} {...external(l.href)} className={FOOTER_LINK}>{l.label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <nav aria-label="Areas we cover" className="border-t border-white/15 py-12">
          <h2 className="flex items-center gap-2 text-lg font-bold"><MapPin aria-hidden className="h-5 w-5 text-accent" /> Areas we cover</h2>
          <ul className="mt-4 columns-2 gap-x-6 text-sm md:columns-3 lg:columns-4">
            {AREAS.map((a) => (
              <li key={a.slug} className="break-inside-avoid"><a href={`/areas/${a.slug}`} className={FOOTER_LINK}>{a.name}</a></li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/15 bg-black">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-7 text-sm sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <p className="max-w-[75ch] leading-relaxed text-white/70">
            © {new Date().getFullYear()} Fast Appliances Repair 4U Ltd. Registered in England and Wales, company no. 14722203.
            Registered office: Suite 203 Crown House, North Circular Road, London NW10 7NP.
          </p>
          <ul className="flex shrink-0 gap-6 font-semibold">
            <li><a href="/privacy" className="underline-offset-4 hover:underline">Privacy notice</a></li>
            <li><a href="/privacy#cookies" className="underline-offset-4 hover:underline">Cookies</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
