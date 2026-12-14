import type { ReactNode } from "react";
import { CalendarCheck, Phone, ShieldCheck, Clock, PoundSterling, ArrowRight, MessageCircle, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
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
}: {
  h1: string;
  lead: string;
  crumbs: Crumb[];
  children: ReactNode;
  faqs: Faq[];
  jsonLd: object[];
  bookHref?: string;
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
    <div className="min-h-screen bg-background text-foreground antialiased">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <a href="/" className="flex shrink-0 items-center" aria-label="Fast Appliances Repair 4U, home">
            <img src={logo} alt="Fast Appliances Repair 4U" width={520} height={276} className="h-14 w-auto sm:h-16 lg:h-20" />
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground lg:flex">
            <a href="/#services" className="transition-colors hover:text-foreground">Services</a>
            <a href="/areas" className="transition-colors hover:text-foreground">Areas</a>
            <a href="/#reviews" className="transition-colors hover:text-foreground">Reviews</a>
            <a href="/contact" className="transition-colors hover:text-foreground">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={PHONE_TEL}
              className="hidden items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-muted sm:inline-flex"
            >
              <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
            </a>
            <a
              href={bookHref}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm"
            >
              Book online
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="border-b border-border bg-muted/30">
          <div className="mx-auto max-w-5xl px-6 pt-10 pb-14">
            <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
              <a href="/" className="hover:text-foreground">Home</a>
              {crumbs.map((c) => (
                <span key={c.href}>
                  {" / "}
                  <a href={c.href} className="hover:text-foreground">{c.name}</a>
                </span>
              ))}
            </nav>
            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{h1}</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={bookHref}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-elegant)]"
              >
                <CalendarCheck className="h-4 w-4" /> Book online
              </a>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-elegant)]"
              >
                <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-medium text-white"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </div>
            <ul className="mt-8 grid gap-3 text-sm sm:grid-cols-3">
              <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-accent" /> Same-day visits available</li>
              <li className="flex items-center gap-2"><PoundSterling className="h-4 w-4 text-accent" /> From £75 fixed repair price</li>
              <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /> 90-day warranty</li>
            </ul>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-6 py-14">{children}</div>

        {faqs.length > 0 && (
        <section className="border-t border-border bg-muted/30">
          <div className="mx-auto max-w-5xl px-6 py-14">
            <h2 className="text-2xl font-semibold tracking-tight">Frequently asked questions</h2>
            <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card">
              {faqs.map((f) => (
                <details key={f.q} className="group p-5">
                  <summary className="cursor-pointer list-none font-medium">{f.q}</summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        )}

        <section className="px-6 py-14">
          <div className="mx-auto max-w-5xl rounded-3xl bg-primary p-10 text-primary-foreground">
            <h2 className="text-3xl font-semibold tracking-tight">Get it fixed today.</h2>
            <p className="mt-3 max-w-xl text-primary-foreground/75">
              Call before 6pm for a same-day visit. Fixed price agreed upfront, and every repair backed for 90 days.
            </p>
            <a
              href={PHONE_TEL}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground"
            >
              <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
      {[breadcrumb, ...(faqs.length > 0 ? [faqLd] : []), ...jsonLd].map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}
    </div>
  );
}

export function LinkGrid({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm transition-colors hover:border-accent/50"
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
          <img src={logo} alt="Fast Appliances Repair 4U" width={520} height={276} loading="lazy" className="h-20 w-auto" />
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
            <li><a href="/brands" className="hover:text-foreground">Brands we repair</a></li>
            <li><a href="/guides" className="hover:text-foreground">Fault guides</a></li>
            <li><a href="/privacy" className="hover:text-foreground">Privacy notice</a></li>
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
