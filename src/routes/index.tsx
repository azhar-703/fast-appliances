import { AREAS as AREA_PAGES } from "@/lib/seo-pages";
import { ChristmasOffer, OfferPrice, xmasOfferOn, XMAS_DISCOUNT } from "@/components/ChristmasOffer";
import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, type FormEvent } from "react";
import { createBooking, emailBookingBackup, getBookedSlots, getBookingEmailKey } from "@/lib/api/checkout.functions";
import {
  Phone,
  ShieldCheck,
  Clock,
  Star,
  WashingMachine,
  Refrigerator,
  Microwave,
  ChefHat,
  ArrowRight,
  CheckCircle2,
  Wind,
  Droplets,
  ChevronLeft,
  Award,
  MapPin,
  Users,
  PoundSterling,
  Sparkles,
  MessageSquare,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import logo from "@/assets/logo.png";
import { CoverageChecker } from "@/components/CoverageChecker";
import { SiteFooter } from "@/components/SeoPageLayout";
import { MobileCallBar, sameDayStatus } from "@/components/MobileCallBar";
import { ExplodedWasher } from "@/components/ExplodedWasher";
import { JobPhotoGallery } from "@/components/JobPhotoGallery";
import { HOME_GALLERY, JOB_PHOTOS, smallSrc, type JobPhoto } from "@/lib/job-photos";
import { BUSINESS_ID, SERVICES as SERVICE_PAGES } from "@/lib/seo-pages";
import { trackEvent } from "@/components/Analytics";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
const PHONE_DISPLAY = "07827 045534";
const PHONE_TEL = "tel:+447827045534";
const SITE_URL = "https://www.fastappliancesrepair.co.uk/";
const AREAS = [
  "Staines-upon-Thames",
  "Ashford",
  "Stanwell",
  "Feltham",
  "Hounslow",
  "Hayes",
  "Southall",
  "Uxbridge",
  "West Drayton",
  "Sunbury-on-Thames",
  "Shepperton",
  "Egham",
  "Windsor",
  "Slough",
  "Maidenhead",
  "Reading",
  "High Wycombe",
  "Marlow",
];
// Central Stanwell, where the engineers are based.
const BASE_GEO = { "@type": "GeoCoordinates", latitude: 51.457, longitude: -0.473 };
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": BUSINESS_ID,
  name: "Fast Appliances Repair 4U",
  legalName: "Fast Appliances Repair 4U Ltd",
  url: SITE_URL,
  logo: `${SITE_URL}logo.png`,
  image: `${SITE_URL}logo.png`,
  telephone: "+447827045534",
  email: "fastappliancesrepair4u@gmail.com",
  priceRange: "£75-£110",
  description:
    "Same-day domestic appliance repair for washing machines, fridges, freezers, ovens, dishwashers, tumble dryers and microwaves across Staines, Ashford and West London.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Stanwell",
    addressRegion: "Surrey",
    postalCode: "TW19",
    addressCountry: "GB",
  },
  geo: BASE_GEO,
  // Service area: about 50 miles around Stanwell, plus the core towns by name.
  areaServed: [
    { "@type": "GeoCircle", geoMidpoint: BASE_GEO, geoRadius: "80000" },
    ...AREAS.map((name) => ({ "@type": "Place", name })),
  ],
  sameAs: [
    "https://find-and-update.company-information.service.gov.uk/company/14722203",
    "https://g.page/r/CUUe1SDtnxxYEAE",
    "https://www.facebook.com/profile.php?id=61598084720707",
    "https://www.instagram.com/fastappliancesrepair4u/",
  ],
  makesOffer: [
    { name: "Freestanding appliance repair", price: "75" },
    { name: "Integrated appliance repair", price: "90" },
    { name: "American-style fridge freezer repair", price: "110" },
  ].map((o) => ({ "@type": "Offer", name: o.name, price: o.price, priceCurrency: "GBP" })),
};
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Appliance Repair Staines & Ashford | Same-Day Engineers" },
      {
        name: "description",
        content:
          "Same-day appliance repair in Staines, Ashford, Stanwell, Hayes and West London. Washers, fridges, ovens, dishwashers. £75 fixed price, 60-day warranty.",
      },
      { property: "og:title", content: "Appliance Repair Staines & Ashford | Same-Day Engineers" },
      {
        property: "og:description",
        content:
          "Same-day appliance repair in Staines, Ashford, Stanwell, Hayes & West London. £75 fixed price, 60-day warranty. Call 07827 045534.",
      },
      { property: "og:url", content: SITE_URL },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: Index,
});
type InstallOption = "Freestanding" | "Integrated" | "American style";
type Service = {
  icon: typeof WashingMachine;
  title: string;
  desc: string;
  installOptions: InstallOption[];
  pricing: Partial<Record<InstallOption, number>>;
  pages: { href: string; label: string }[];
  photo: JobPhoto;
};
const services: Service[] = [
  {
    icon: WashingMachine,
    title: "Washing Machines",
    desc: "Won't drain, won't spin, leaking, banging about or showing an error code.",
    installOptions: ["Freestanding", "Integrated"],
    pricing: { Freestanding: 75, Integrated: 90 },
    photo: JOB_PHOTOS.boschIntegratedWasher,
    pages: [{ href: "/washing-machine-repair", label: "Washing machine repair" }],
  },
  {
    icon: Refrigerator,
    title: "Fridges & Freezers",
    desc: "Not getting cold, frosting up or leaking water. American-style ones too.",
    installOptions: ["Freestanding", "Integrated", "American style"],
    pricing: { Freestanding: 75, Integrated: 90, "American style": 110 },
    photo: JOB_PHOTOS.americanFridgeFreezer,
    pages: [{ href: "/fridge-freezer-repair", label: "Fridge freezer repair" }],
  },
  {
    icon: ChefHat,
    title: "Ovens & cookers",
    desc: "Not heating up, fan stopped, tripping the electrics or burning everything on one side.",
    installOptions: ["Freestanding", "Integrated"],
    pricing: { Freestanding: 75, Integrated: 90 },
    photo: JOB_PHOTOS.stovesRangeCooker,
    pages: [{ href: "/oven-cooker-repair", label: "Oven and cooker repair" }],
  },
  {
    icon: Wind,
    title: "Tumble Dryers",
    desc: "Not heating, drum not turning, taking hours to dry or stopping part-way through.",
    installOptions: ["Freestanding", "Integrated"],
    pricing: { Freestanding: 75, Integrated: 90 },
    photo: JOB_PHOTOS.boschTumbleDryer,
    pages: [{ href: "/tumble-dryer-repair", label: "Tumble dryer repair" }],
  },
  {
    icon: Droplets,
    title: "Dishwashers",
    desc: "Won't drain, leaking, not cleaning the plates or showing an error code.",
    installOptions: ["Freestanding", "Integrated"],
    pricing: { Freestanding: 75, Integrated: 90 },
    photo: JOB_PHOTOS.integratedDishwasher,
    pages: [{ href: "/dishwasher-repair", label: "Dishwasher repair" }],
  },
  {
    icon: Microwave,
    title: "Microwaves",
    desc: "Not heating, sparking, plate not turning or the door won't shut properly. Built-in and freestanding.",
    installOptions: ["Freestanding", "Integrated"],
    pricing: { Freestanding: 75, Integrated: 90 },
    photo: JOB_PHOTOS.samsungMicrowave,
    pages: [{ href: "/microwave-repair", label: "Microwave repair" }],
  },
];
const BOOK_SLUG_TO_SERVICE: Record<string, string> = {
  "washing-machine-repair": "Washing Machines",
  "fridge-freezer-repair": "Fridges & Freezers",
  "oven-cooker-repair": "Ovens & cookers",
  "dishwasher-repair": "Dishwashers",
  "tumble-dryer-repair": "Tumble Dryers",
  "microwave-repair": "Microwaves",
};
const steps = [
  { n: "01", title: "Call us or book online", desc: "Tell us what the appliance is and what it's doing. That's all we need to get started." },
  { n: "02", title: "We come out today or tomorrow", desc: "You get a time slot, not an all-day wait. Call before 9pm for a same-day visit." },
  { n: "03", title: "We fix it there and then", desc: "Most repairs are done on the first visit, and any part we fit is covered for 60 days." },
];
const reviews = [
  // Copied word for word from our Google Business Profile reviews (December 2026).
  { name: "Kofi A.", text: "Excellent response and advise. Mohammed privided cogent and important advice that saved a lot of money. I recommend him thoroughly.", tag: "Google review" },
  { name: "Jagroop S.", text: "Fast and reliable service, called and came on the same day in Uxbridge, will use again", tag: "Uxbridge" },
  { name: "Adam K.", text: "Muhammad very quick and fast with the job. Would recommend highly!", tag: "Google review" },
  { name: "Gabriel R.", text: "Very prompt and fairly priced service. Quite professinal", tag: "Google review" },
  { name: "Shaheena S.", text: "Wonderful service..very reasonable and reliable.", tag: "Google review" },
  { name: "Keith M.", text: "Best oven repairs in Egham Surrey", tag: "Oven, Egham" },
];
function Index() {
  const [activeService, setActiveService] = useState<Service | null>(null);
  const [status, setStatus] = useState<{ open: boolean; text: string } | null>(null);
  // Other pages link to /?book=<page-slug> to open the booking form directly.
  useEffect(() => {
    setStatus(sameDayStatus());
    const slug = new URLSearchParams(window.location.search).get("book");
    if (!slug) return;
    const title = BOOK_SLUG_TO_SERVICE[slug];
    const match = title ? services.find((s) => s.title === title) : undefined;
    if (match) setActiveService(match);
    else document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  }, []);
  return (
    <div className="min-h-screen bg-background pb-20 text-foreground antialiased lg:pb-0">
      <ChristmasOffer />
      <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <a href="#top" className="flex shrink-0 items-center" aria-label="Fast Appliances Repair 4U, home">
            <img src={logo} alt="Fast Appliances Repair 4U" width={256} height={256} className="h-24 w-24 rounded-full shadow-lg ring-2 ring-orange-500/40 transition-transform duration-200 hover:scale-105 sm:h-32 sm:w-32 lg:h-36 lg:w-36" />
          </a>
          <nav className="hidden items-center gap-7 text-[15px] font-medium text-muted-foreground lg:flex">
            <a href="#services" className="hover:text-foreground">Services &amp; prices</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
            <a href="#reviews" className="hover:text-foreground">Reviews</a>
            <a href="/pricing" className="hover:text-foreground">Prices</a>
            <a href="/areas" className="hover:text-foreground">Areas</a>
            <a href="/contact" className="hover:text-foreground">Contact</a>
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
              href="#services"
              className="hidden items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-accent-foreground sm:inline-flex"
            >
              Book online
            </a>
          </div>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden bg-primary text-primary-foreground">
        <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pb-24 lg:pt-20">
          <div>
            <p className="flex items-center gap-2.5 text-sm text-primary-foreground/80" aria-live="polite">
              <span className={`inline-block h-2.5 w-2.5 rounded-full ${status && !status.open ? "bg-primary-foreground/50" : "bg-[#3ccf7a] shadow-[0_0_0_4px_rgb(60_207_122/0.2)]"}`} />
              {status ? status.text : "Same-day visits when you call before 9pm."}
            </p>
            <h1 className="display mt-6 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.6rem]">
              <span className="mb-3 block text-lg font-semibold leading-snug tracking-normal text-accent sm:text-xl">
                Appliance repair in Staines, Ashford, Hayes &amp; West London
              </span>{" "}
              Appliance packed up? Let's get it fixed.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
              We're a local repair company in Stanwell. We fix washing machines, fridges, ovens and
              dishwashers in Staines, Ashford, Hayes and across West London. One fixed price, and any part we fit has a 60-day warranty.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2.5 rounded-lg bg-accent px-6 py-4 text-base font-bold text-accent-foreground shadow-[0_10px_30px_-10px_rgb(240_122_26/0.7)]"
              >
                <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/25 px-6 py-4 text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10"
              >
                Book a visit online
              </a>
            </div>
            <a
              href="#reviews"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-foreground"
            >
              <GoogleG className="h-6 w-6" />
              <span className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#FBBC04] text-[#FBBC04]" />
                ))}
              </span>
              <span className="text-sm"><strong>4.8</strong> from 294 Google reviews</span>
            </a>
          </div>

          <PriceTicket />
        </div>
      </section>

      <section aria-label="Why customers trust us" className="border-b border-border bg-white">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-4 px-5 py-6 text-sm sm:px-6 lg:grid-cols-3">
          {[
            { icon: ShieldCheck, t: "60-day warranty", d: "on parts" },
            { icon: PoundSterling, t: "Fixed price", d: "agreed before we start" },
            { icon: MapPin, t: "Based in Stanwell", d: "minutes from Staines" },
            { icon: Award, t: "Genuine parts", d: "manufacturer-approved" },
            { icon: Award, t: "Registered company", d: "Companies House 14722203" },
            { icon: ShieldCheck, t: "Public liability", d: "fully insured" },
          ].map(({ icon: Icon, t, d }) => (
            <li key={t} className="flex items-center gap-3">
              <Icon className="h-6 w-6 shrink-0 text-accent" />
              <span><strong className="block text-foreground">{t}</strong><span className="text-muted-foreground">{d}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section id="services" className="bg-muted py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="display text-4xl sm:text-5xl">What we fix, and what it costs</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              No hourly rate and no call-out fee on top. You pay one fixed price for the visit, finding the fault and the labour, at the start of the visit. If it needs a new part, we'll tell you the price first and only fit it if you say yes. If you'd rather not, you just pay the fixed price and that's it.
            </p>
          </div>
          <ul className="mt-12 divide-y divide-border overflow-hidden rounded-xl border border-border bg-white">
            {services.map((service) => (
              <li key={service.title} className="grid grid-cols-[88px_1fr] items-center gap-x-5 gap-y-3 p-4 sm:grid-cols-[120px_1fr_auto] sm:p-5">
                <img
                  src={smallSrc(service.photo)}
                  alt={service.photo.alt}
                  width={120}
                  height={120}
                  loading="lazy"
                  className="h-[88px] w-[88px] rounded-lg object-cover sm:h-[120px] sm:w-[120px]"
                />
                <div>
                  <h3 className="text-xl font-bold tracking-tight">{service.title}</h3>
                  <p className="mt-1 text-[15px] text-muted-foreground">{service.desc}</p>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {service.pages.map((p) => (
                      <a key={p.href} href={p.href} className="font-medium text-primary underline decoration-border underline-offset-4 hover:decoration-accent">
                        {p.label}
                      </a>
                    ))}
                  </p>
                </div>
                <div className="col-span-2 flex items-center justify-between gap-4 sm:col-span-1 sm:flex-col sm:items-end">
                  <p className="text-sm text-muted-foreground">
                    from <span className="display text-3xl text-foreground"><OfferPrice price={Math.min(...(Object.values(service.pricing) as number[]))} /></span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    Book this repair
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            We repair all major brands, including{" "}
            {["Bosch", "Hotpoint", "Samsung", "Beko", "LG", "Indesit"].map((b, i, a) => (
              <span key={b}>
                <a href={`/brands/${b.toLowerCase()}`} className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-accent">{b}</a>
                {i < a.length - 1 ? ", " : ""}
              </span>
            ))}
            {" "}and <a href="/brands" className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-accent">more brands</a>.
          </p>
        </div>
      </section>

      <section id="inside" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <h2 className="display max-w-2xl text-4xl sm:text-5xl">Usually it's one part, not the whole machine</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">This is what's inside a normal washing machine. When one breaks down, it's usually just one of these parts. We carry the common ones in the van, so a lot of jobs get finished on the first visit and you don't have to buy a new machine.</p>
          <div className="mt-12"><ExplodedWasher /></div>
        </div>
      </section>

      <section id="how" className="bg-muted py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <h2 className="display max-w-2xl text-4xl sm:text-5xl">Most jobs are done in one visit</h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((s, i) => (
              <li key={s.n} className="relative md:pr-6">
                <div className="flex items-center gap-4">
                  <span className="display grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-lg text-primary-foreground">{i + 1}</span>
                  {i < steps.length - 1 && <span aria-hidden className="hidden h-px flex-1 bg-border md:block" />}
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Areas we cover" className="border-y border-border bg-white py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <h2 className="display text-3xl">Areas we cover</h2>
          <p className="mt-2 text-muted-foreground">
            We're based in <a href="/areas/stanwell" className="font-medium text-foreground underline underline-offset-2 hover:text-accent">Stanwell</a>, close to{" "}
            <a href="/areas/staines-upon-thames" className="font-medium text-foreground underline underline-offset-2 hover:text-accent">Staines-upon-Thames</a>,{" "}
            <a href="/areas/ashford" className="font-medium text-foreground underline underline-offset-2 hover:text-accent">Ashford</a>,{" "}
            <a href="/areas/feltham-hounslow" className="font-medium text-foreground underline underline-offset-2 hover:text-accent">Feltham</a> and{" "}
            <a href="/areas/hounslow" className="font-medium text-foreground underline underline-offset-2 hover:text-accent">Hounslow</a>, and cover West London, Surrey, Berkshire and Buckinghamshire, out as far as Reading and High Wycombe.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {AREA_PAGES.map((a) => (
              <li key={a.slug}>
                <a href={`/areas/${a.slug}`} className="inline-block rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium hover:border-accent">
                  {a.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="our-work" className="bg-muted py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="display text-4xl sm:text-5xl">Photos from our repair jobs</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Real photos from our own jobs: washing machines, fridge freezers, ovens and hobs, dishwashers and tumble dryers.
            </p>
          </div>
          <JobPhotoGallery photos={HOME_GALLERY} className="mt-10" />
        </div>
      </section>

      <section id="reviews" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <h2 className="display max-w-xl text-4xl sm:text-5xl">Rated 4.8 from 294 Google reviews</h2>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Fast+Appliances+Repair+Services"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-semibold hover:border-foreground/30"
            >
              <GoogleG className="h-5 w-5" /> Read all reviews on Google
            </a>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">A few of our Google reviews, copied exactly as they were written, typos and all. You can read every one of them, good and bad, on Google.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <figure key={r.name} className={`flex flex-col rounded-xl bg-white p-7 ${i === 0 ? "md:row-span-2 md:p-9" : ""}`}>
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-[#FBBC04] text-[#FBBC04]" />
                  ))}
                </div>
                <blockquote className={`mt-4 flex-1 leading-relaxed text-foreground ${i === 0 ? "text-xl sm:text-2xl" : "text-[16px]"}`}>
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-6 text-sm">
                  <strong>{r.name}</strong> <span className="text-muted-foreground">· {r.tag} repair</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CoverageChecker />
      <section id="contact" className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:py-24">
          <div>
            <h2 className="display text-4xl sm:text-5xl">Need it fixed today?</h2>
            <p className="mt-4 max-w-xl text-lg text-primary-foreground/80">
              Call before 9pm and we'll do our best to get someone out the same day. You'll know the price before we
              start, and any part we fit is covered for 60 days.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={PHONE_TEL} className="inline-flex items-center gap-2.5 rounded-lg bg-accent px-6 py-4 text-base font-bold text-accent-foreground">
                <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
              </a>
              <a href="https://wa.me/447827045534" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-4 text-base font-semibold text-white">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp
              </a>
              <a href="sms:+447827045534" className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/25 px-5 py-4 text-base font-semibold hover:bg-primary-foreground/10">
                <MessageSquare className="h-5 w-5" /> Text us
              </a>
              <CopyPhoneButton />
            </div>
            <a href="mailto:fastappliancesrepair4u@gmail.com" className="mt-5 inline-flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground">
              <Mail className="h-4 w-4" /> fastappliancesrepair4u@gmail.com
            </a>
          </div>
          <ul className="grid gap-3 text-[15px]">
            {[
              "You know the price before we start",
              "Most jobs finished in one visit",
              "Genuine parts, 60-day warranty",
              "Qualified and insured engineers",
            ].map((p) => (
              <li key={p} className="flex items-center gap-3 border-b border-primary-foreground/15 pb-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <SiteFooter />
      <MobileCallBar bookHref="#services" />
      <BookingDialog
        service={activeService}
        onClose={() => setActiveService(null)}
      />
    </div>
  );
}
const TIME_SLOTS = Array.from({ length: 8 }, (_, i) => {
  const hour = 8 + i * 2;
  const label =
    hour === 12 ? "12:00 pm" : hour < 12 ? `${hour}:00 am` : `${hour - 12}:00 pm`;
  return { value: `${hour}:00`, label };
});
// Which appliance each service covers, with the letter code used in job references.
type ApplianceChoice = { label: string; code: "W" | "F" | "D" | "DH" | "C" | "O" | "M" };
const APPLIANCE_CHOICES: Record<string, ApplianceChoice[]> = {
  "Washing Machines": [{ label: "Washing machine", code: "W" }],
  "Fridges & Freezers": [{ label: "Fridge or freezer", code: "F" }],
  "Ovens & cookers": [{ label: "Oven", code: "O" }, { label: "Cooker", code: "C" }],
  "Tumble Dryers": [{ label: "Tumble dryer", code: "D" }],
  Dishwashers: [{ label: "Dishwasher", code: "DH" }],
  Microwaves: [{ label: "Microwave", code: "M" }],
};
type BookingData = {
  appliance: string;
  manufacturer: string;
  installType: InstallOption | "";
  model: string;
  fault: string;
  address: string;
  town: string;
  postcode: string;
  name: string;
  phone: string;
  email: string;
  day: "today" | "tomorrow" | "";
  time: string;
};
const EMPTY: BookingData = {
  appliance: "",
  manufacturer: "",
  installType: "",
  model: "",
  fault: "",
  address: "",
  town: "",
  postcode: "",
  name: "",
  phone: "",
  email: "",
  day: "",
  time: "",
};
// Emails a booking to the business inbox through Web3Forms. Never throws: the customer still
// gets the WhatsApp / text / email buttons if this fails.
async function emailBooking(subject: string, message: string, name: string, replyTo: string) {
  try {
    const { key } = await getBookingEmailKey();
    if (!key) return false;
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: key,
        subject,
        from_name: "Fast Appliances website",
        name,
        email: replyTo,
        message,
      }),
    });
    const json = (await res.json().catch(() => null)) as { success?: boolean } | null;
    return !!json?.success;
  } catch {
    return false;
  }
}
function toYMD(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function BookingDialog({
  service,
  onClose,
}: {
  service: Service | null;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<BookingData>(EMPTY);
  const [done, setDone] = useState(false);
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [emailed, setEmailed] = useState(false);
  const [jobRef, setJobRef] = useState("");
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const now = new Date();
  const todayStr = toYMD(now);
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = toYMD(tomorrow);
  const sameDayCutoff = now.getHours() >= 21; // same-day disabled after 9pm
  const currentHour = now.getHours();
  const selectedDate =
    data.day === "today" ? todayStr : data.day === "tomorrow" ? tomorrowStr : "";
  useEffect(() => {
    if (!selectedDate) return;
    let cancelled = false;
    setLoadingSlots(true);
    getBookedSlots({ data: { date: selectedDate } })
      .then((res) => {
        if (cancelled) return;
        setBookedTimes(res?.times ?? []);
        setLoadingSlots(false);
      })
      .catch(() => {
        if (cancelled) return;
        setBookedTimes([]);
        setLoadingSlots(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedDate]);
  const reset = () => {
    setStep(0);
    setData(EMPTY);
    setDone(false);
    setEmailed(false);
    setJobRef("");
    setConfirmationSent(false);
    setError(null);
    setBookedTimes([]);
  };
  const close = () => {
    onClose();
    setTimeout(reset, 200);
  };
  const update = <K extends keyof BookingData>(k: K, v: BookingData[K]) =>
    setData((d) => ({ ...d, [k]: v, ...(k === "day" ? { time: "" } : {}) }));
  const choices = service ? APPLIANCE_CHOICES[service.title] ?? [] : [];
  const chosen: ApplianceChoice | undefined =
    choices.length === 1 ? choices[0] : choices.find((c) => c.label === data.appliance);
  const applianceLabel = chosen?.label ?? service?.title ?? "appliance";
  const canNext =
    (step === 1 &&
      (choices.length <= 1 || !!chosen) &&
      data.manufacturer.trim() &&
      data.installType &&
      data.fault.trim().length >= 3) ||
    (step === 2 &&
      data.address.trim().length >= 3 &&
      data.town.trim().length >= 2 &&
      /^[A-Z0-9 ]{5,8}$/i.test(data.postcode.trim())) ||
    (step === 3 &&
      data.name.trim() &&
      /^[0-9+\s()-]{7,}$/.test(data.phone.trim()) &&
      /^\S+@\S+\.\S+$/.test(data.email.trim())) ||
    (step === 4 && data.day && data.time);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canNext || !service || submitting) return;
    setSubmitting(true);
    setError(null);
    // Also try to record the booking in the database, but never let a
    // database problem stop the customer: the booking reaches the business
    // by WhatsApp or text on the next screen.
    let ref = "";
    try {
      const result = await Promise.race([
        createBooking({
        data: {
          serviceTitle: service.title,
          manufacturer: data.manufacturer.trim(),
          installType: data.installType as InstallOption,
          postcode: data.postcode.trim().toUpperCase(),
          customerName: data.name.trim(),
          phone: data.phone.trim(),
          email: data.email.trim(),
          bookingDate: selectedDate,
          bookingTime: `${data.time}:00`,
          model: data.model.trim(),
          fault: data.fault.trim(),
          address: data.address.trim(),
          town: data.town.trim(),
          price: data.installType
            ? Number(service.pricing[data.installType as InstallOption]) - (xmasOfferOn() ? XMAS_DISCOUNT : 0)
            : undefined,
          refPrefix: chosen?.code,
          applianceLabel: chosen?.label,
        },
        }),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 15000)),
      ]);
      if (result && "ref" in result && result.ref) {
        ref = result.ref;
        setJobRef(result.ref);
        setConfirmationSent(!!result.confirmationSent);
      }
      if (result && result.error === "slot_taken") {
        setSubmitting(false);
        setError(
          "Sorry, that slot was just booked by someone else. Please pick another time.",
        );
        const refreshed = await getBookedSlots({ data: { date: selectedDate } });
        setBookedTimes(refreshed?.times ?? []);
        update("time", "");
        return;
      }
    } catch {
      // Database not available: carry on, the message below still reaches us.
    }
    // Email the full booking to the business inbox (gives up after 10 seconds).
    const subjectNow = buildSubject(ref);
    const messageNow = buildMessage(ref);
    let sent = await Promise.race([
      emailBooking(subjectNow, messageNow, data.name.trim(), data.email.trim()),
      new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 10000)),
    ]);
    if (!sent) {
      // Backup through Gmail on our server, only when Web3Forms did not confirm.
      sent = await Promise.race([
        emailBookingBackup({
          data: { subject: subjectNow, message: messageNow, name: data.name.trim(), replyTo: data.email.trim() },
        })
          .then((r) => !!r?.ok)
          .catch(() => false),
        new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 12000)),
      ]);
    }
    setEmailed(sent);
    // Count the booking (appliance only, no customer details).
    if (sent) trackEvent("generate_lead", { form: "booking", appliance: applianceLabel });
    setSubmitting(false);
    setDone(true);
  };
  const slotLabel = TIME_SLOTS.find((s) => s.value === data.time)?.label ?? data.time;
  const dayLabel = data.day === "today" ? "Today" : "Tomorrow";
  const buildMessage = (ref: string) => service
    ? [
        "New booking request (website)",
        ...(ref ? [`Job reference: ${ref}`] : []),
        `Appliance: ${applianceLabel} (${data.installType})`,
        `Brand: ${data.manufacturer.trim()}`,
        `Model number: ${data.model.trim() || "not given"}`,
        `Fault: ${data.fault.trim()}`,
        `When: ${dayLabel} ${selectedDate}, around ${slotLabel}`,
        `Name: ${data.name.trim()}`,
        `Phone: ${data.phone.trim()}`,
        `Email: ${data.email.trim()}`,
        `Address: ${data.address.trim()}, ${data.town.trim()}, ${data.postcode.trim().toUpperCase()}`,
        ...(xmasOfferOn() && data.installType
          ? [`Christmas offer: £${XMAS_DISCOUNT} off (£${Number(service.pricing[data.installType as InstallOption]) - XMAS_DISCOUNT} instead of £${service.pricing[data.installType as InstallOption]})`]
          : []),
      ].join("\n")
    : "";
  const buildSubject = (ref: string) =>
    `Booking request${ref ? ` ${ref}` : ""}: ${applianceLabel} – ${dayLabel} ${slotLabel} – ${data.postcode.trim().toUpperCase()}`;
  const bookingMessage = buildMessage(jobRef);
  const emailSubject = buildSubject(jobRef);
  const whatsappHref = `https://wa.me/447827045534?text=${encodeURIComponent(bookingMessage)}`;
  const smsHref = `sms:+447827045534?&body=${encodeURIComponent(bookingMessage)}`;
  const emailHref = `mailto:fastappliancesrepair4u@gmail.com?subject=${encodeURIComponent(
    emailSubject,
  )}&body=${encodeURIComponent(bookingMessage)}`;
  return (
    <Dialog
      open={!!service}
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        {service && !done && step === 0 && (
          <DetailsView service={service} onBook={() => setStep(1)} />
        )}
        {service && !done && step > 0 && (
          <>
            <DialogHeader>
              <div className="mb-3 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <service.icon className="h-5 w-5" />
                </div>
                <div>
                  <DialogTitle className="text-xl tracking-tight">
                    Book {service.title}
                  </DialogTitle>
                  <DialogDescription className="text-xs">
                    Step {step} of 4
                  </DialogDescription>
                </div>
              </div>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      n <= step ? "bg-accent" : "bg-muted"
                    }`}
                  />
                ))}
              </div>
            </DialogHeader>
            <form onSubmit={submit} className="mt-4 space-y-4">
              {step === 1 && (
                <div className="space-y-4">
                  {choices.length > 1 && (
                    <Field label="Which appliance?">
                      <div className="grid grid-cols-2 gap-2">
                        {choices.map((c) => (
                          <button
                            key={c.code}
                            type="button"
                            onClick={() => update("appliance", c.label)}
                            className={`rounded-xl border px-3 py-3 text-sm font-medium transition-colors ${
                              data.appliance === c.label
                                ? "border-accent bg-accent/10 text-foreground"
                                : "border-border bg-card text-muted-foreground hover:bg-muted"
                            }`}
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>
                    </Field>
                  )}
                  <Field label="Manufacturer">
                    <input
                      autoFocus
                      type="text"
                      placeholder="e.g. Bosch, Samsung, LG"
                      value={data.manufacturer}
                      onChange={(e) => update("manufacturer", e.target.value)}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Installation type">
                    <div className={`grid gap-2 ${service.installOptions.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
                      {service.installOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => update("installType", opt)}
                          className={`rounded-xl border px-3 py-3 text-sm font-medium transition-colors ${
                            data.installType === opt
                              ? "border-accent bg-accent/10 text-foreground"
                              : "border-border bg-card text-muted-foreground hover:bg-muted"
                          }`}
                        >
                          <span className="block">{opt}</span>
                          <span className="mt-1 block text-xs font-semibold text-accent">
                            <OfferPrice price={Number(service.pricing[opt])} />
                          </span>
                        </button>
                      ))}
                    </div>
                  </Field>
                  <Field label="Model number (optional)">
                    <input
                      type="text"
                      placeholder="Usually on a label inside the door"
                      value={data.model}
                      onChange={(e) => update("model", e.target.value)}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="What's the problem?">
                    <textarea
                      rows={3}
                      placeholder="e.g. Not draining, error code E21, noisy when spinning"
                      value={data.fault}
                      onChange={(e) => update("fault", e.target.value)}
                      className={inputCls}
                    />
                  </Field>
                </div>
              )}
              {step === 2 && (
                <div className="space-y-3">
                  <Field label="House number and street">
                    <input
                      autoFocus
                      type="text"
                      autoComplete="address-line1"
                      placeholder="e.g. 12 High Street"
                      value={data.address}
                      onChange={(e) => update("address", e.target.value)}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Town">
                    <input
                      type="text"
                      autoComplete="address-level2"
                      placeholder="e.g. Staines-upon-Thames"
                      value={data.town}
                      onChange={(e) => update("town", e.target.value)}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Full postcode">
                    <input
                      type="text"
                      autoComplete="postal-code"
                      placeholder="e.g. TW18 4AB"
                      value={data.postcode}
                      onChange={(e) =>
                        update("postcode", e.target.value.toUpperCase())
                      }
                      className={inputCls}
                    />
                    <p className="mt-2 text-xs text-muted-foreground">
                      We use your address to send your nearest engineer.
                    </p>
                  </Field>
                </div>
              )}
              {step === 3 && (
                <div className="space-y-3">
                  <Field label="Full name">
                    <input
                      autoFocus
                      type="text"
                      value={data.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Phone number">
                    <input
                      type="tel"
                      placeholder="07…"
                      value={data.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Email address">
                    <input
                      type="email"
                      value={data.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={inputCls}
                    />
                  </Field>
                </div>
              )}
              {step === 4 && (
                <div className="space-y-4">
                  <Field label="Visit day">
                    <div className="grid grid-cols-2 gap-2">
                      {([
                        { key: "today", label: "Today", disabled: sameDayCutoff },
                        { key: "tomorrow", label: "Tomorrow", disabled: false },
                      ] as const).map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={opt.disabled}
                          onClick={() => update("day", opt.key)}
                          className={`rounded-lg border px-3 py-3 text-sm font-medium transition-colors ${
                            data.day === opt.key
                              ? "border-accent bg-accent/10 text-foreground"
                              : "border-border bg-card text-muted-foreground hover:bg-muted"
                          } disabled:cursor-not-allowed disabled:opacity-40`}
                        >
                          {opt.label}
                          {opt.disabled && (
                            <span className="ml-1 text-[10px]">(after 9pm)</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </Field>
                  {data.day && (
                    <Field label="Preferred time (8am – 10pm)">
                      {loadingSlots ? (
                        <p className="text-xs text-muted-foreground">
                          Checking availability…
                        </p>
                      ) : (
                        <div className="grid max-h-64 grid-cols-3 gap-2 overflow-y-auto pr-1">
                          {TIME_SLOTS.map((slot) => {
                            const hour = parseInt(slot.value.split(":")[0], 10);
                            const isPast =
                              data.day === "today" && hour <= currentHour;
                            const isBooked = bookedTimes.includes(slot.value);
                            const disabled = isPast || isBooked;
                            return (
                              <button
                                key={slot.value}
                                type="button"
                                disabled={disabled}
                                onClick={() => update("time", slot.value)}
                                className={`rounded-lg border px-2 py-2 text-xs font-medium transition-colors ${
                                  data.time === slot.value
                                    ? "border-accent bg-accent/10 text-foreground"
                                    : "border-border bg-card text-muted-foreground hover:bg-muted"
                                } disabled:cursor-not-allowed disabled:line-through disabled:opacity-40`}
                                title={
                                  isBooked
                                    ? "Already booked"
                                    : isPast
                                      ? "Time has passed"
                                      : ""
                                }
                              >
                                {slot.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                      <p className="mt-2 text-[11px] text-muted-foreground">
                        Greyed-out slots are already booked or no longer available.
                      </p>
                    </Field>
                  )}
                  {data.installType && (
                    <div className="rounded-xl border border-border bg-muted/40 p-4">
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                        Fixed price: visit, diagnosis and labour (paid to the engineer on arrival)
                      </p>
                      <p className="mt-1 flex items-baseline gap-2">
                        <span className="text-3xl font-semibold tracking-tight">
                          <OfferPrice price={Number(service.pricing[data.installType as InstallOption])} />
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {xmasOfferOn() ? "Christmas offer: £15 off applied. " : ""}Payable at the start of the visit, by cash or card
                        </span>
                      </p>
                    </div>
                  )}
                  {error && (
                    <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                      {error}
                    </p>
                  )}
                </div>
              )}
              <div className="flex items-center justify-between gap-2 pt-2">
                {step >= 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                  >
                    <ChevronLeft className="h-4 w-4" /> Back
                  </button>
                ) : (
                  <span />
                )}
                {step < 4 ? (
                  <button
                    type="button"
                    disabled={!canNext}
                    onClick={() => setStep((s) => s + 1)}
                    className="inline-flex items-center gap-1 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!canNext || submitting}
                    className="inline-flex items-center gap-1 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40  disabled:hover:scale-100"
                  >
                    {submitting ? "Preparing…" : "Continue to send booking"}
                  </button>
                )}
              </div>
            </form>
          </>
        )}
        {service && done && (
          <div className="py-4 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent/15 text-accent">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <DialogTitle className="mt-5 text-2xl tracking-tight">
              {emailed ? "Booking received" : "Last step: send us your booking"}
            </DialogTitle>
            <DialogDescription className="mt-2">
              {emailed ? (
                <>
                  Thank you. Your booking details have reached our engineers, and we'll call you to confirm your{" "}
                  {dayLabel.toLowerCase()} {slotLabel} slot. For a faster reply you can also send them on WhatsApp.
                </>
              ) : (
                <>
                  Choose WhatsApp, text or email to send your booking details to our
                  engineers. Your message is already written; just press Send. We'll reply to confirm your{" "}
                  {dayLabel.toLowerCase()} {slotLabel} slot.
                </>
              )}
            </DialogDescription>
            {jobRef && (
              <div className="mx-auto mt-5 max-w-sm rounded-xl border border-accent/40 bg-accent/10 p-4">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Your job reference
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-wider text-foreground">{jobRef}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {confirmationSent
                    ? `We've emailed a confirmation to ${data.email.trim()}.`
                    : "Please keep this reference and quote it if you contact us."}
                </p>
              </div>
            )}
            <pre className="mx-auto mt-5 max-w-sm whitespace-pre-wrap rounded-xl border border-border bg-muted/50 p-4 text-left font-sans text-xs leading-relaxed text-foreground">
              {bookingMessage}
            </pre>
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
              >
                <WhatsAppIcon className="h-4 w-4" /> Send on WhatsApp
              </a>
              <a
                href={smsHref}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted"
              >
                <MessageSquare className="h-4 w-4" /> Send by text
              </a>
              <a
                href={emailHref}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted"
              >
                <Mail className="h-4 w-4" /> Send by email
              </a>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">
              Prefer to talk? Call{" "}
              <a href={PHONE_TEL} className="font-semibold text-foreground underline">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
            <button
              onClick={close}
              className="mt-4 text-xs font-medium text-muted-foreground underline hover:text-foreground"
            >
              Close
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
const inputCls =
  "w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/20";
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}
function DetailsView({ service, onBook }: { service: Service; onBook: () => void }) {
  const Icon = service.icon;
  return (
    <div className="py-2">
      <DialogHeader>
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <Icon className="h-8 w-8" />
          </div>
          <div className="text-left">
            <DialogTitle className="text-3xl font-semibold tracking-tight">
              {service.title}
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm">
              {service.desc}
            </DialogDescription>
          </div>
        </div>
      </DialogHeader>
      <div className="mt-8">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Repair pricing
        </p>
        <div className={`mt-4 grid gap-3 ${service.installOptions.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {service.installOptions.map((opt) => (
            <div
              key={opt}
              className="rounded-xl border border-border bg-card p-5"
            >
              <p className="text-sm font-medium text-muted-foreground">{opt}</p>
              <p className="mt-2 text-4xl font-semibold tracking-tight">
                <OfferPrice price={Number(service.pricing[opt])} />
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Diagnosis + labour
              </p>
            </div>
          ))}
        </div>
        <ul className="mt-6 space-y-2 text-sm">
          {[
            "No hidden extras",
            "Parts priced separately, only fitted if you say yes",
            "60-day parts warranty",
            "Same day if you book before 9pm, or next day",
          ].map((p) => (
            <li key={p} className="flex items-start gap-2 text-muted-foreground">
              <CheckCircle2 className="mt-0.5 h-4 w-4 text-accent" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
        <a
          href={PHONE_TEL}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground hover:bg-muted"
        >
          <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
        </a>
        <button
          type="button"
          onClick={onBook}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-transform hover:scale-[1.02]"
        >
          Book this repair <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875  1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719  2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-11.429A9.935 9.935 0 0 0 12 2C6.477 2 2  6.477 2 12c0 1.89.525 3.66 1.44 5.168L2 22l5.05-1.372A9.934 9.934 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2.953 12  2.953z" />
    </svg>
  );
}
function CopyPhoneButton() {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    const text = PHONE_DISPLAY;
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        success = true;
      }
    } catch {
      success = false;
    }
    if (!success) {
      // Fallback for older browsers or non-secure contexts
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      }
      document.body.removeChild(textarea);
    }
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
      aria-label={copied ? "Phone number copied" : "Copy phone number"}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4" /> Copied
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" /> Copy number
        </>
      )}
    </button>
  );
}

function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

// The fixed-price "job ticket" shown in the hero.
function PriceTicket() {
  const rows = [
    { label: "Freestanding appliance", note: "washing machine, dryer, cooker, fridge", price: 75 },
    { label: "Integrated appliance", note: "built in behind a kitchen door", price: 90 },
    { label: "American-style fridge freezer", note: "side-by-side and French door", price: 110 },
  ];
  return (
    <div className="ticket relative mx-auto w-full max-w-md text-foreground lg:mx-0 lg:justify-self-end">
      <div className="relative rounded-t-xl bg-white px-6 pb-5 pt-6 sm:px-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-muted-foreground">Fixed repair price</p>
            <p className="display mt-1 text-2xl">One price, agreed before we start</p>
          </div>
          <img src={smallSrc(JOB_PHOTOS.boschIntegratedWasher)} alt="" width={84} height={84} className="-mt-2 h-[84px] w-[84px] rounded-lg object-cover" />
        </div>
        <dl className="mt-5 divide-y divide-dashed divide-border">
          {rows.map((r) => (
            <div key={r.label} className="flex items-baseline justify-between gap-4 py-3.5">
              <dt>
                <span className="block font-bold">{r.label}</span>
                <span className="text-sm text-muted-foreground">{r.note}</span>
              </dt>
              <dd className="display text-3xl"><OfferPrice price={r.price} /></dd>
            </div>
          ))}
        </dl>
      </div>
      <div aria-hidden className="ticket-tear relative h-5 bg-white" />
      <div className="rounded-b-xl bg-white px-6 pb-6 pt-2 sm:px-7">
        <ul className="space-y-2 text-sm">
          {["No hidden extras", "60-day warranty on parts"].map((t) => (
            <li key={t} className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1f9d55]" /> {t}
            </li>
          ))}
        </ul>
        <a href="#services" className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-sm font-bold text-primary-foreground hover:bg-primary/90">
          Choose your appliance <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
