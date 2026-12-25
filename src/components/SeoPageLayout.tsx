import { LogoBadge } from "@/components/LogoBadge";
import { TEAM_PHOTOS } from "@/lib/job-photos";
import { ChristmasOffer } from "@/components/ChristmasOffer";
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

  // The photos of our engineer get no badge. The logo is on the uniform where it shows.
  const isTeamPhoto = Object.values(TEAM_PHOTOS).some((p) => p.src === heroImage);

  return (
    <div className="min-h-screen bg-background pb-20 text-foreground antialiased lg:pb-0">
      <ChristmasOffer />
      <SiteHeader bookHref={bookHref} />

      <main>
        <section className="relative overflow-hidden bg-primary text-primary-foreground">
          <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-6 lg:pb-16 lg:pt-14">
            {heroImage && (
              <div className="pointer-events-none absolute right-6 top-1/2 hidden h-[360px] w-[360px] -translate-y-1/2 lg:block">
                <img src={heroImage} alt={heroAlt ?? ""} width={640} height={640} className="h-full w-full rounded-xl object-cover" />
                {!isTeamPhoto && <LogoBadge />}
              </div>
            )}
            <nav aria-label="Breadcrumb" className="text-sm text-primary-foreground/70">
              <a href="/" className="hover:text-primary-foreground">Home</a>
              {crumbs.map((c) => (
                <span key={c.href}>
                  {" / "}
                  <a href={c.href} className="hover:text-primary-foreground">{c.name}</a>
                </span>
              ))}
            </nav>
            <h1 className="display mt-6 max-w-3xl text-[2.1rem] sm:text-5xl lg:max-w-[38rem]">{h1}</h1>
            <p className="mt-5 max-w-2xl text-lg text-primary-foreground/80 lg:max-w-[36rem]">{lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-base font-bold text-accent-foreground hover:bg-accent-hover"
              >
                <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
              </a>
              <a
                href={bookHref}
                className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 px-6 py-3.5 text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10"
              >
                <CalendarCheck className="h-4 w-4" /> Book online
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 px-6 py-3.5 text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" /> WhatsApp us
              </a>
            </div>
            <ul className="mt-8 grid gap-3 text-sm sm:grid-cols-3 lg:max-w-[38rem]">
              <li className="flex items-center gap-2 text-primary-foreground/85"><Clock className="h-4 w-4 text-accent" /> Same-day visits available</li>
              <li className="flex items-center gap-2 text-primary-foreground/85"><PoundSterling className="h-4 w-4 text-accent" /> From £75 fixed repair price</li>
              <li className="flex items-center gap-2 text-primary-foreground/85"><ShieldCheck className="h-4 w-4 text-accent" /> 60-day warranty</li>
            </ul>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:py-16 [&>p]:max-w-[70ch] [&_section_p]:max-w-[70ch]">{children}</div>

        {faqs.length > 0 && (
        <section className="border-t border-border bg-muted">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:grid lg:grid-cols-[1fr_2fr] lg:gap-12 lg:py-16">
            <h2 className="display text-3xl">Frequently asked questions</h2>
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

        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="display text-3xl sm:text-4xl">Get it fixed today.</h2>
              <p className="mt-3 max-w-xl text-primary-foreground/80">
                Call before 9pm for a same-day visit. Fixed price agreed upfront, and any part we fit is covered for 60 days.
              </p>
            </div>
            <a
              href={PHONE_TEL}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-base font-bold text-accent-foreground hover:bg-accent-hover"
            >
              <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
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

export function LinkGrid({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <section className="mt-12">
      <h2 className="display text-2xl sm:text-3xl">{title}</h2>
      <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <li key={l.href + l.label} className="border-b border-border">
            <a href={l.href} className="flex min-h-11 items-center py-2.5 text-[15px] font-medium decoration-accent underline-offset-4 hover:underline">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// The fixed prices, side by side in one panel.
export function PriceTable({ prices }: { prices: { label: string; price: number }[] }) {
  return (
    <dl className="mt-5 grid divide-y divide-border rounded-xl border border-border bg-muted sm:auto-cols-fr sm:grid-flow-col sm:divide-x sm:divide-y-0">
      {prices.map((p) => (
        <div key={p.label} className="flex flex-row-reverse items-center justify-between gap-4 px-5 py-4 sm:flex-col-reverse sm:items-start sm:justify-end sm:gap-1 sm:p-6">
          <dt className="mr-auto text-[15px] text-muted-foreground sm:mr-0">{p.label}</dt>
          <dd className="display order-first text-3xl sm:order-none sm:text-4xl">£{p.price}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FaultList({ faults }: { faults: { name: string; detail: string }[] }) {
  return (
    <div className="mt-5 grid gap-x-12 sm:grid-cols-2">
      {faults.map((f) => (
        <div key={f.name} className="border-t border-border py-5">
          <h3 className="text-lg font-bold">{f.name}</h3>
          <p className="mt-1.5 leading-relaxed text-muted-foreground">{f.detail}</p>
        </div>
      ))}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0a1626] text-white/70">
      <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-6">
        <a href="/" className="inline-flex flex-wrap items-center gap-5">
          <img src={logo} alt="" width={256} height={256} loading="lazy" className="h-28 w-28" />
          <span className="display text-2xl text-white">Fast Appliances Repair 4U Ltd</span>
        </a>
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-8 text-sm sm:px-6 md:grid-cols-[1fr_2.4fr_1fr]">
        <div>
          <h2 className="text-base font-semibold text-white">Appliance repairs</h2>
          <ul className="mt-3 space-y-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <a href={`/${s.slug}`} className="hover:text-white hover:underline">{s.name} repair</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">
            <MapPin className="mr-1 inline h-3.5 w-3.5" />
            Areas we cover
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {AREAS.map((a) => (
              <li key={a.slug}>
                <a href={`/areas/${a.slug}`} className="hover:text-white hover:underline">{a.name}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">Company</h2>
          <ul className="mt-3 space-y-2">
            <li><a href="/about" className="hover:text-white hover:underline">About us</a></li>
            <li><a href="/contact" className="hover:text-white hover:underline">Contact</a></li>
            <li><a href="/areas" className="hover:text-white hover:underline">Areas we cover</a></li>
            <li><a href="/pricing" className="hover:text-white hover:underline">Prices</a></li>
            <li><a href="/guarantee" className="hover:text-white hover:underline">60-day warranty</a></li>
            <li><a href="/brands" className="hover:text-white hover:underline">Brands we repair</a></li>
            <li><a href="/guides" className="hover:text-white hover:underline">Fault guides</a></li>
            <li><a href="/blog" className="hover:text-white hover:underline">Blog</a></li>
            <li><a href="/privacy" className="hover:text-white hover:underline">Privacy notice</a></li>
          </ul>
          <h2 className="mt-6 text-base font-semibold text-white">Find us on</h2>
          <ul className="mt-3 space-y-2">
            <li><a href="https://g.page/r/CUUe1SDtnxxYEAE" target="_blank" rel="noopener" className="hover:text-white hover:underline">Google profile &amp; reviews ★ 4.8</a></li>
            <li><a href="https://g.page/r/CUUe1SDtnxxYEAE/review" target="_blank" rel="noopener" className="font-medium text-white hover:underline">★ Leave us a Google review</a></li>
            <li><a href="https://www.facebook.com/profile.php?id=61598084720707" target="_blank" rel="noopener" className="hover:text-white hover:underline">Facebook</a></li>
            <li><a href="https://www.instagram.com/fastappliancesrepair4u/" target="_blank" rel="noopener" className="hover:text-white hover:underline">Instagram</a></li>
            <li><a href="https://find-and-update.company-information.service.gov.uk/company/14722203" target="_blank" rel="noopener" className="hover:text-white hover:underline">Companies House</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 pb-8 pt-10 text-sm text-white/60 sm:px-6 md:flex-row md:items-end">
        <p className="max-w-[70ch]">
          © {new Date().getFullYear()} Fast Appliances Repair 4U Ltd. Registered in England and Wales, company no.
          14722203. Registered office: Suite 203 Crown House, North Circular Road, London, NW10 7NP.
        </p>
        <p>Same-day local appliance repair · 4.8★ on Google</p>
      </div>
    </footer>
  );
}
