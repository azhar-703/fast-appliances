import { ChristmasOffer } from "@/components/ChristmasOffer";
import type { ReactNode } from "react";
import { CalendarCheck, Phone, ShieldCheck, Clock, PoundSterling, ArrowRight, MessageCircle, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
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

  return (
    <div className="min-h-screen bg-background pb-20 text-foreground antialiased lg:pb-0">
      <ChristmasOffer />
      <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <a href="/" className="flex shrink-0 items-center" aria-label="Fast Appliances Repair 4U, home">
            <img src={logo} alt="Fast Appliances Repair 4U" width={256} height={256} className="h-24 w-24 rounded-full shadow-lg ring-2 ring-orange-500/40 transition-transform duration-200 hover:scale-105 sm:h-32 sm:w-32 lg:h-36 lg:w-36" />
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground lg:flex">
            <a href="/#services" className="transition-colors hover:text-foreground">Services</a>
            <a href="/pricing" className="transition-colors hover:text-foreground">Prices</a>
            <a href="/areas" className="transition-colors hover:text-foreground">Areas</a>
            <a href="/#reviews" className="transition-colors hover:text-foreground">Reviews</a>
            <a href="/contact" className="transition-colors hover:text-foreground">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground"
              aria-label={`Call ${PHONE_DISPLAY}`}
            >
              <Phone className="h-4 w-4" /> <span className="hidden sm:inline">{PHONE_DISPLAY}</span><span className="sm:hidden">Call</span>
            </a>
            <a
              href={bookHref}
              className="hidden items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-accent-foreground sm:inline-flex"
            >
              Book online
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-primary text-primary-foreground">
          <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-[0.07]" />
          <div className="relative mx-auto max-w-5xl px-5 pb-14 pt-10 sm:px-6">
            {heroImage && (
              <img src={heroImage} alt={heroAlt ?? ""} width={240} height={240} className="pointer-events-none absolute bottom-10 right-6 hidden h-[240px] w-[240px] rounded-2xl border-4 border-white/90 object-cover shadow-2xl lg:block" />
            )}
            <nav aria-label="Breadcrumb" className="text-xs text-primary-foreground/70">
              <a href="/" className="hover:text-primary-foreground">Home</a>
              {crumbs.map((c) => (
                <span key={c.href}>
                  {" / "}
                  <a href={c.href} className="hover:text-primary-foreground">{c.name}</a>
                </span>
              ))}
            </nav>
            <h1 className="display mt-6 max-w-3xl text-4xl leading-[1.05] sm:text-5xl lg:max-w-[40rem]">{h1}</h1>
            <p className="mt-5 max-w-2xl text-lg text-primary-foreground/80 lg:max-w-[36rem]">{lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground"
              >
                <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
              </a>
              <a
                href={bookHref}
                className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/25 px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10"
              >
                <CalendarCheck className="h-4 w-4" /> Book online
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </div>
            <ul className="mt-8 grid gap-3 text-sm sm:grid-cols-3 lg:max-w-[38rem]">
              <li className="flex items-center gap-2 text-primary-foreground/85"><Clock className="h-4 w-4 text-accent" /> Same-day visits available</li>
              <li className="flex items-center gap-2 text-primary-foreground/85"><PoundSterling className="h-4 w-4 text-accent" /> From £75 fixed repair price</li>
              <li className="flex items-center gap-2 text-primary-foreground/85"><ShieldCheck className="h-4 w-4 text-accent" /> 60-day warranty</li>
            </ul>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-6 py-14">{children}</div>

        {faqs.length > 0 && (
        <section className="border-t border-border bg-muted">
          <div className="mx-auto max-w-5xl px-6 py-14">
            <h2 className="display text-3xl">Frequently asked questions</h2>
            <div className="mt-6 divide-y divide-border rounded-xl border border-border bg-card">
              {faqs.map((f) => (
                <details key={f.q} className="group p-5">
                  <summary className="cursor-pointer list-none font-semibold">{f.q}</summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        )}

        <section className="px-6 py-14">
          <div className="mx-auto max-w-5xl rounded-xl bg-primary p-8 text-primary-foreground sm:p-10">
            <h2 className="display text-3xl sm:text-4xl">Get it fixed today.</h2>
            <p className="mt-3 max-w-xl text-primary-foreground/75">
              Call before 9pm for a same-day visit. Fixed price agreed upfront, and any part we fit is covered for 60 days.
            </p>
            <a
              href={PHONE_TEL}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground"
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
      <h2 className="display text-2xl">{title}</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium transition-colors hover:border-primary/40"
          >
            {l.label} <ArrowRight className="h-4 w-4 text-accent" />
          </a>
        ))}
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 pt-10">
        <a href="/" className="inline-block">
          <img src={logo} alt="Fast Appliances Repair 4U" width={256} height={256} loading="lazy" className="h-28 w-28" />
        </a>
      </div>
      <div className="mx-auto grid max-w-7xl gap-8 px-6 pt-8 text-xs text-muted-foreground sm:grid-cols-[1fr_2fr_1fr]">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Appliance repairs</h2>
          <ul className="mt-3 space-y-1.5">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <a href={`/${s.slug}`} className="hover:text-foreground">{s.name} repair</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            <MapPin className="mr-1 inline h-3.5 w-3.5" />
            Areas we cover
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
            {AREAS.map((a) => (
              <li key={a.slug}>
                <a href={`/areas/${a.slug}`} className="hover:text-foreground">{a.name}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-foreground">Company</h2>
          <ul className="mt-3 space-y-1.5">
            <li><a href="/about" className="hover:text-foreground">About us</a></li>
            <li><a href="/contact" className="hover:text-foreground">Contact</a></li>
            <li><a href="/areas" className="hover:text-foreground">Areas we cover</a></li>
            <li><a href="/pricing" className="hover:text-foreground">Prices</a></li>
            <li><a href="/guarantee" className="hover:text-foreground">60-day warranty</a></li>
            <li><a href="/brands" className="hover:text-foreground">Brands we repair</a></li>
            <li><a href="/guides" className="hover:text-foreground">Fault guides</a></li>
            <li><a href="/blog" className="hover:text-foreground">Blog</a></li>
            <li><a href="/privacy" className="hover:text-foreground">Privacy notice</a></li>
          </ul>
          <h2 className="mt-6 text-sm font-semibold text-foreground">Find us on</h2>
          <ul className="mt-3 space-y-1.5">
            <li><a href="https://g.page/r/CUUe1SDtnxxYEAE" target="_blank" rel="noopener" className="hover:text-foreground">Google profile &amp; reviews ★ 4.8</a></li>
            <li><a href="https://g.page/r/CUUe1SDtnxxYEAE/review" target="_blank" rel="noopener" className="font-medium text-foreground hover:underline">★ Leave us a Google review</a></li>
            <li><a href="https://www.facebook.com/profile.php?id=61598084720707" target="_blank" rel="noopener" className="hover:text-foreground">Facebook</a></li>
            <li><a href="https://www.instagram.com/fastappliancesrepair4u/" target="_blank" rel="noopener" className="hover:text-foreground">Instagram</a></li>
            <li><a href="https://find-and-update.company-information.service.gov.uk/company/14722203" target="_blank" rel="noopener" className="hover:text-foreground">Companies House</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} Fast Appliances Repair 4U Ltd. Registered in England and Wales, company no.
          14722203. Registered office: Suite 203 Crown House, North Circular Road, London, NW10 7NP.
        </p>
        <p>Same-day local appliance repair · 4.8★ on Google</p>
      </div>
    </footer>
  );
}
