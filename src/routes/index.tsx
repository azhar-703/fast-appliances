import { AREAS as AREA_PAGES, WHATSAPP_URL } from "@/lib/seo-pages";
import { ChristmasOffer, OfferPrice, xmasOfferOn, XMAS_DISCOUNT } from "@/components/ChristmasOffer";
import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, type FormEvent } from "react";
import { createBooking, emailBookingBackup, getBookingEmailKey } from "@/lib/api/checkout.functions";
import { VISIT_WINDOWS, arrivalWindow } from "@/lib/visit-window";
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
  Umbrella,
  Users,
  PoundSterling,
  Sparkles,
  MessageSquare,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { CoverageMap, PostcodeCheck } from "@/components/CoverageChecker";
import { SiteFooter } from "@/components/SeoPageLayout";
import { MobileCallBar, sameDayStatus } from "@/components/MobileCallBar";
import { ExplodedWasher } from "@/components/ExplodedWasher";
import { JobPhotoGallery } from "@/components/JobPhotoGallery";
import { HOME_GALLERY, JOB_PHOTOS, corrected, type JobPhoto } from "@/lib/job-photos";
import { BUSINESS_ID, SERVICES as SERVICE_PAGES } from "@/lib/seo-pages";
import { REVIEWS } from "@/lib/reviews";
import { RatingCount, RatingValue } from "@/components/GoogleRating";
import { findGuide } from "@/lib/seo-brands";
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
          "Same-day appliance repair in Staines, Ashford, Stanwell, Hayes and West London. Washers, fridges, ovens, dishwashers. £75 fixed price, 60-day parts warranty.",
      },
      { property: "og:title", content: "Appliance Repair Staines & Ashford | Same-Day Engineers" },
      {
        property: "og:description",
        content:
          "Same-day appliance repair in Staines, Ashford, Stanwell, Hayes & West London. £75 fixed price, 60-day parts warranty. Call 07827 045534.",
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
// "Washing Machines" is saved with each booking, so only the wording on screen changes.
const shown = (title: string) => title[0] + title.slice(1).toLowerCase();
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
// The same three prices apply to every appliance, so the repairs section shows them once.
const FIXED_PRICES = [
  { label: "Freestanding", price: 75 },
  { label: "Integrated", price: 90 },
  { label: "American-style fridge freezer", price: 110 },
];
const PRICE_POINTS = [
  { title: "The visit, fault-finding and most labour", desc: "Labour is included on most repairs. If a bigger job needs more, we agree the price with you before we start. No call-out fee on top." },
  { title: "Parts cost extra", desc: "If it needs a new part, we tell you the price first and only fit it if you say yes." },
  { title: "If you decide not to go ahead", desc: "You just pay the fixed price for the visit, and nothing more." },
  { title: "If the same part fails", desc: "If a part we fitted fails within 60 days, the replacement part is free. You pay our usual fixed price for the return visit." },
];
const HOME_GUIDES = [
  { slug: "washing-machine-not-draining", label: "Washing machine not draining" },
  { slug: "washing-machine-not-spinning", label: "Washing machine not spinning" },
  { slug: "washing-machine-door-wont-open", label: "Washing machine door won't open" },
  { slug: "fridge-not-cooling", label: "Fridge not cooling" },
  { slug: "freezer-icing-up", label: "Freezer icing up" },
  { slug: "dishwasher-not-draining", label: "Dishwasher not draining" },
  { slug: "tumble-dryer-not-heating", label: "Tumble dryer not heating" },
  { slug: "induction-hob-beeping", label: "Induction hob beeping" },
  { slug: "appliance-keeps-tripping-electrics", label: "Tripping the electrics" },
].filter((g) => findGuide(g.slug));
const POPULAR_REPAIRS = [
  ["washing-machine", "Washing machine", "staines-upon-thames", "Staines"],
  ["fridge-freezer", "Fridge freezer", "staines-upon-thames", "Staines"],
  ["oven-cooker", "Oven and cooker", "ashford", "Ashford"],
  ["washing-machine", "Washing machine", "ashford", "Ashford"],
  ["dishwasher", "Dishwasher", "stanwell", "Stanwell"],
  ["tumble-dryer", "Tumble dryer", "feltham-hounslow", "Feltham"],
  ["washing-machine", "Washing machine", "hayes", "Hayes"],
  ["oven-cooker", "Oven and cooker", "hayes", "Hayes"],
  ["fridge-freezer", "Fridge freezer", "southall", "Southall"],
  ["washing-machine", "Washing machine", "uxbridge", "Uxbridge"],
  ["dishwasher", "Dishwasher", "uxbridge", "Uxbridge"],
  ["tumble-dryer", "Tumble dryer", "west-drayton", "West Drayton"],
].map(([s, name, area, town]) => ({ href: `/${s}-repair/${area}`, label: `${name} repair in ${town}` }));
const WE_DONT = [
  { title: "No gas work", desc: "We repair electric appliances only. For gas, please use a Gas Safe registered engineer." },
  { title: "No surprise charges", desc: "You agree the price before we start, and the price of any part before we fit it." },
  { title: "No pushing repairs you don't need", desc: "If it isn't worth repairing, we tell you." },
  { title: "No made-up reviews", desc: "The reviews here are copied from Google word for word." },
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
  { title: "Call us or book online", desc: "Tell us what the appliance is and what it's doing. That's all we need to get started." },
  { title: "We come out today or tomorrow", desc: "Choose a 3-hour window, so you're not waiting in all day. For a visit today, call before 9pm." },
  { title: "We fix it there and then", desc: "Most repairs are done on the first visit, and any part we fit is covered for 60 days." },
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
      <SiteHeader bookHref="#services" />

      <section id="top" className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-12 sm:px-6 lg:flex lg:min-h-[42rem] lg:items-center lg:py-20">
          <div className="lg:w-[56%]">
            <p className="flex items-center gap-2.5 text-sm text-primary-foreground/80" aria-live="polite">
              <span className={`inline-block h-2.5 w-2.5 rounded-full ${status && !status.open ? "bg-primary-foreground/50" : "bg-[#3ccf7a] shadow-[0_0_0_4px_rgb(60_207_122/0.2)]"}`} />
              {status ? status.text : "Same-day visits when you call before 9pm."}
            </p>
            <h1 className="display mt-5 text-[2.6rem] sm:text-6xl xl:text-[4.25rem]">
              Appliance repairs in Staines, Ashford, Hayes and West London
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
              Washing machines, fridge freezers, ovens, dishwashers, tumble dryers and microwaves, fixed at your home by a local engineer with 20+ years' experience.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PHONE_TEL}
                className="display inline-flex items-center gap-3 rounded-xl bg-accent px-6 py-4 text-[1.6rem] tabular-nums text-accent-foreground hover:bg-accent-hover sm:text-3xl"
              >
                <Phone aria-hidden className="h-[0.9em] w-[0.9em] fill-current" strokeWidth={0} /> <span className="sr-only">Call</span> {PHONE_DISPLAY}
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-primary-foreground/30 px-6 py-[1.15rem] text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10"
              >
                Book a visit online
              </a>
            </div>
            <PostcodeCheck />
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
              <span className="text-sm"><strong><RatingValue /></strong> from <RatingCount /></span>
            </a>
          </div>

        </div>
        <img
          src={corrected(JOB_PHOTOS.stovesRangeCooker).src}
          alt={JOB_PHOTOS.stovesRangeCooker.alt}
          width={1200}
          height={1200}
          fetchPriority="high"
          className="aspect-[4/3] w-full object-cover lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:w-[42%]"
        />
      </section>

      <section aria-label="Our fixed prices" className="bg-accent text-accent-foreground">
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <p className="text-lg font-bold leading-snug lg:max-w-52">One fixed price for the visit, diagnosis and labour on most repairs. Parts are extra.</p>
          <dl className="mt-5 grid grid-cols-1 divide-y divide-primary/25 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-0">
            {FIXED_PRICES.map(({ label, price }) => (
              <div key={label} className="flex items-center justify-between gap-4 py-3 sm:flex-col-reverse sm:items-start sm:justify-end sm:gap-1 sm:px-6 sm:py-0 sm:first:pl-0 lg:first:pl-6">
                <dt className="font-medium leading-tight">{label}</dt>
                <dd className="display whitespace-nowrap text-4xl tabular-nums lg:text-5xl"><OfferPrice price={price} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-label="Why customers trust us" className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:py-20">
        <h2 className="display text-4xl sm:text-5xl">What you can rely on</h2>
        <ul className="mt-8 grid gap-x-10 border-t-2 border-primary text-[17px] sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Award, t: "20+ years' experience", d: "repairing home appliances" },
            { icon: PoundSterling, t: "One fixed price", d: "labour on most repairs, parts extra" },
            { icon: ShieldCheck, t: "60-day parts warranty", d: "on every part we fit" },
            { icon: Umbrella, t: "Fully insured", d: "public liability cover" },
            { icon: Clock, t: "Same-day visits", d: "when you call before 9pm" },
            { icon: MapPin, t: "Based in Stanwell", d: "minutes from Staines" },
          ].map(({ icon: Icon, t, d }) => (
            <li key={t} className="flex items-center gap-4 border-b border-border py-5">
              <Icon className="h-7 w-7 shrink-0 text-accent-ink" />
              <span><strong className="block text-foreground">{t}</strong><span className="text-muted-foreground">{d}</span></span>
            </li>
          ))}
        </ul>
        </div>
      </section>

      <section id="services" className="bg-accent py-16 text-accent-foreground lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 className="display text-4xl leading-none sm:text-5xl lg:text-6xl lg:leading-none">What we repair</h2>
            <p className="leading-relaxed">
              Pick your appliance to book, or read more about the repair. We work on freestanding and integrated models from all the major brands.
            </p>
          </div>
          <ul className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.title} className="flex flex-col rounded-xl bg-white p-6">
                <service.icon aria-hidden="true" strokeWidth={1.5} className="h-12 w-12 text-accent" />
                <h3 className="mt-4 text-2xl font-bold tracking-tight">{shown(service.title)}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{service.desc}</p>
                <p className="mb-5 mt-auto pt-3 text-sm">
                  {service.pages.map((p) => (
                    <a key={p.href} href={p.href} className="font-medium underline decoration-border underline-offset-4 hover:decoration-accent">
                      {p.label}
                    </a>
                  ))}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="w-full rounded-lg bg-primary px-5 py-3 text-[15px] font-bold text-white hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  Book this repair
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-7 text-[15px]">
            We repair all major brands, including{" "}
            {["Bosch", "Hotpoint", "Samsung", "Beko", "LG", "Indesit"].map((b, i, a) => (
              <span key={b}>
                <a href={`/brands/${b.toLowerCase()}`} className="font-bold underline decoration-primary/40 underline-offset-4 hover:decoration-primary">{b}</a>
                {i < a.length - 1 ? ", " : ""}
              </span>
            ))}
            {" "}and <a href="/brands" className="font-bold underline decoration-primary/40 underline-offset-4 hover:decoration-primary">more brands</a>.
          </p>
        </div>
      </section>

      <section id="reviews" className="bg-muted py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <h2 className="display max-w-2xl text-4xl sm:text-5xl">Rated <RatingValue /> from <RatingCount /></h2>
            <div className="flex flex-wrap gap-3">
            <a href="/review" className="inline-flex items-center rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground hover:bg-accent-hover">Leave a review</a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Fast+Appliances+Repair+Services"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-semibold hover:border-foreground/30"
            >
              <GoogleG className="h-5 w-5" /> Read all reviews on Google
            </a>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">A few of our Google reviews, copied exactly as they were written, typos and all. You can read every one of them, good and bad, on Google.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((r) => (
              <figure key={r.name} className="flex flex-col rounded-xl bg-white p-6">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-[#FBBC04] text-[#FBBC04]" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[17px] leading-relaxed">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-6 text-sm">
                  <strong className="block">{r.name}</strong> <span className="text-muted-foreground">{r.tag}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="prices" className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:py-24">
          <div>
            <h2 className="display text-4xl sm:text-6xl">You know the price before we start</h2>
            <a href="/pricing" className="mt-8 inline-flex rounded-lg bg-accent px-6 py-3.5 font-bold text-accent-foreground hover:bg-accent-hover">See all our prices</a>
          </div>
          <dl className="divide-y divide-white/15 border-y border-white/15">
            {PRICE_POINTS.map((p) => (
              <div key={p.title} className="py-5">
                <dt className="text-xl font-bold">{p.title}</dt>
                <dd className="mt-1.5 max-w-[60ch] leading-relaxed text-white/75">{p.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="how" className="relative bg-primary text-primary-foreground">
        <img
          src={corrected(JOB_PHOTOS.integratedDishwasher).src}
          alt={JOB_PHOTOS.integratedDishwasher.alt}
          width={1200}
          height={800}
          loading="lazy"
          className="aspect-[3/2] w-full object-cover lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:h-full lg:w-[44%]"
        />
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:py-24">
          <div className="lg:ml-[50%]">
            <h2 className="display text-4xl sm:text-5xl">Most jobs are done in one visit</h2>
            <ol className="mt-10 divide-y divide-white/15 border-y border-white/15">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3.25rem_1fr] gap-4 py-6">
                  <span className="display text-5xl leading-none text-accent">{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-bold">{s.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-white/75">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="our-work" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="display text-4xl sm:text-5xl">Photos from our repair jobs</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Real photos from our own jobs: washing machines, fridge freezers, ovens and hobs, dishwashers and tumble dryers.
            </p>
          </div>
          <JobPhotoGallery photos={HOME_GALLERY} className="mt-10" />
        </div>
      </section>

      <section id="advice" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 className="display text-4xl sm:text-5xl">Try a quick check first</h2>
            <p className="text-lg text-muted-foreground">Some faults you can fix yourself in ten minutes. These are safe checks written for people at home, not engineers.</p>
          </div>
          <ul className="mt-8 grid gap-x-10 border-t-2 border-primary sm:grid-cols-2 lg:grid-cols-3">
            {HOME_GUIDES.map(({ slug, label }) => (
              <li key={slug} className="border-b border-border">
                <a href={`/guides/${slug}`} className="flex min-h-14 items-center justify-between gap-3 py-3 text-[17px] font-semibold decoration-accent decoration-2 underline-offset-4 hover:underline">
                  {label} <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-accent-ink" />
                </a>
              </li>
            ))}
          </ul>
          <a href="/guides" className="mt-8 inline-flex rounded-lg bg-primary px-6 py-3.5 font-bold text-white hover:bg-black">See all troubleshooting guides</a>
        </div>
      </section>

      <section id="inside" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <h2 className="display max-w-3xl text-4xl sm:text-5xl">Usually it's one part, not the whole machine</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">This is what's inside a normal washing machine. When one breaks down, it's usually just one of these parts. We carry the common ones in the van, so a lot of jobs get finished on the first visit and you don't have to buy a new machine.</p>
          <div className="mt-12"><ExplodedWasher /></div>
        </div>
      </section>

      <section aria-label="Areas we cover" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
          <h2 className="display text-4xl sm:text-5xl">Where we work</h2>
          <p className="mt-2 text-muted-foreground">
            We're based in <a href="/areas/stanwell" className="font-medium text-foreground underline underline-offset-2 hover:text-accent-ink">Stanwell</a>, close to{" "}
            <a href="/areas/staines-upon-thames" className="font-medium text-foreground underline underline-offset-2 hover:text-accent-ink">Staines-upon-Thames</a>,{" "}
            <a href="/areas/ashford" className="font-medium text-foreground underline underline-offset-2 hover:text-accent-ink">Ashford</a>,{" "}
            <a href="/areas/feltham-hounslow" className="font-medium text-foreground underline underline-offset-2 hover:text-accent-ink">Feltham</a> and{" "}
            <a href="/areas/hounslow" className="font-medium text-foreground underline underline-offset-2 hover:text-accent-ink">Hounslow</a>, and cover West London, Surrey, Berkshire and Buckinghamshire, out as far as Reading and High Wycombe.
          </p>
          <ul className="mt-6 columns-2 gap-x-8 sm:columns-3 lg:columns-2 xl:columns-3">
            {AREA_PAGES.map((a) => (
              <li key={a.slug} className="break-inside-avoid">
                <a href={`/areas/${a.slug}`} className="block py-1.5 text-[15px] decoration-accent underline-offset-4 hover:underline">
                  {a.name}
                </a>
              </li>
            ))}
          </ul>
          </div>
          <CoverageMap />
          </div>
          <h3 className="mt-14 text-2xl font-bold tracking-tight">Popular repairs near you</h3>
          <ul className="mt-4 grid gap-x-10 border-t-2 border-primary sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_REPAIRS.map((r) => (
              <li key={r.href} className="border-b border-border">
                <a href={r.href} className="flex min-h-12 items-center py-2.5 font-medium decoration-accent decoration-2 underline-offset-4 hover:underline">{r.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="promises" className="bg-muted py-16 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <h2 className="display text-4xl sm:text-5xl">What we don't do</h2>
            <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
              {WE_DONT.map((w) => (
                <li key={w.title} className="border-t-2 border-primary py-5">
                  <h3 className="text-xl font-bold">{w.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{w.desc}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="self-start rounded-xl bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold tracking-tight">Check who we are</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              We're a registered company, Fast Appliances Repair 4U Ltd, number 14722203. You can look us up before you book.
            </p>
            <ul className="mt-5 space-y-3 font-semibold">
              <li><a className="underline decoration-accent decoration-2 underline-offset-4" href="https://find-and-update.company-information.service.gov.uk/company/14722203" target="_blank" rel="noopener">See us on Companies House</a></li>
              <li><a className="underline decoration-accent decoration-2 underline-offset-4" href="https://g.page/r/CUUe1SDtnxxYEAE" target="_blank" rel="noopener">See us on Google</a></li>
              <li><a className="underline decoration-accent decoration-2 underline-offset-4" href="/about">Read more about us</a></li>
              <li><a className="underline decoration-accent decoration-2 underline-offset-4" href="/guarantee">How the 60-day parts warranty works</a></li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-accent text-accent-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:py-24">
          <div>
            <h2 className="display text-4xl sm:text-6xl">Need it fixed today?</h2>
            <p className="mt-4 max-w-xl text-lg">
              Call before 9pm and we'll do our best to get someone out the same day. You'll know the price before we
              start, and any part we fit is covered for 60 days.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={PHONE_TEL} className="inline-flex items-center gap-2.5 rounded-lg bg-primary px-6 py-4 text-base font-bold text-white hover:bg-black">
                <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border-2 border-primary px-5 py-4 text-base font-bold hover:bg-primary hover:text-white">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp
              </a>
              <a href="sms:+447827045534" className="inline-flex items-center gap-2 rounded-lg border-2 border-primary px-5 py-4 text-base font-bold hover:bg-primary hover:text-white">
                <MessageSquare className="h-5 w-5" /> Text us
              </a>
              <CopyPhoneButton />
            </div>
            <a href="mailto:fastappliancesrepair4u@gmail.com" className="mt-5 inline-flex items-center gap-2 font-medium underline underline-offset-4">
              <Mail className="h-4 w-4" /> fastappliancesrepair4u@gmail.com
            </a>
          </div>
          <ul className="grid gap-3 text-[15px]">
            {[
              "You know the price before we start",
              "Most jobs finished in one visit",
              "60-day warranty on every part we fit",
              "Experienced, fully insured engineers",
            ].map((p) => (
              <li key={p} className="flex items-center gap-3 border-b border-primary/25 pb-3 text-lg font-semibold">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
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
// Makes in the booking form. Anything else is typed in after choosing "Other".
const OTHER_MAKE = "__other";
const MAKES = [
  "AEG", "Amica", "Baumatic", "Beko", "Belling", "Blomberg", "Bosch", "Bush", "Candy", "Creda", "Daewoo", "De'Longhi", "Electrolux",
  "Fisher & Paykel", "Gorenje", "Grundig", "Haier", "Hisense", "Hoover", "Hotpoint", "Indesit", "John Lewis", "Kenwood", "Lamona", "Leisure",
  "LG", "Liebherr", "Logik", "Miele", "Neff", "New World", "Panasonic", "Rangemaster", "Russell Hobbs", "Samsung", "Sharp", "Siemens",
  "Smeg", "Stoves", "Swan", "Whirlpool", "White Knight", "Zanussi",
];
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
// "tw197aa" becomes "TW19 7AA". Returns "" if it isn't a full UK postcode.
function fullPostcode(v: string) {
  const m = v.toUpperCase().replace(/[^A-Z0-9]/g, "").match(/^([A-Z]{1,2}\d[A-Z\d]?)(\d[A-Z]{2})$/);
  return m ? `${m[1]} ${m[2]}` : "";
}
// A house or flat number (or a house name) and a street: at least two words.
const fullAddress = (v: string) => /[a-z]{2}/i.test(v) && v.trim().split(/\s+/).length >= 2 && v.trim().length >= 6;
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
  const [submitting, setSubmitting] = useState(false);
  const [emailed, setEmailed] = useState(false);
  const [jobRef, setJobRef] = useState("");
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [otherMake, setOtherMake] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [triedStep, setTriedStep] = useState(0);
  // The postcode the lookup service says doesn't exist. If the service is down, we don't block the booking.
  const [unknownPostcode, setUnknownPostcode] = useState("");
  const touch = (k: string) => setTouched((t) => ({ ...t, [k]: true }));
  const checkPostcode = async () => {
    touch("postcode");
    const pc = fullPostcode(data.postcode);
    if (!pc) return false;
    update("postcode", pc);
    try {
      const res = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(pc)}/validate`, { signal: AbortSignal.timeout(4000) });
      const json = (await res.json()) as { result?: boolean };
      setUnknownPostcode(json.result === false ? pc : "");
      return json.result !== false;
    } catch {
      setUnknownPostcode("");
      return true;
    }
  };
  const now = new Date();
  const todayStr = toYMD(now);
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = toYMD(tomorrow);
  const sameDayCutoff = now.getHours() >= 21; // same-day disabled after 9pm
  const currentHour = now.getHours();
  const selectedDate =
    data.day === "today" ? todayStr : data.day === "tomorrow" ? tomorrowStr : "";
  const reset = () => {
    setStep(0);
    setData(EMPTY);
    setDone(false);
    setEmailed(false);
    setJobRef("");
    setConfirmationSent(false);
    setError(null);
    setOtherMake(false);
    setTouched({});
    setTriedStep(0);
    setUnknownPostcode("");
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
      fullAddress(data.address) &&
      data.town.trim().length >= 2 &&
      fullPostcode(data.postcode) &&
      fullPostcode(data.postcode) !== unknownPostcode) ||
    (step === 3 &&
      data.name.trim() &&
      /^[0-9+\s()-]{7,}$/.test(data.phone.trim()) &&
      /^\S+@\S+\.\S+$/.test(data.email.trim())) ||
    (step === 4 && data.day && data.time);
  // What is still needed on this step, in plain words, shown when Continue is pressed too early.
  const missing = (
    step === 1
      ? [choices.length > 1 && !chosen && "the appliance", !data.manufacturer.trim() && "the make", !data.installType && "freestanding or built-in", data.fault.trim().length < 3 && "what is wrong"]
      : step === 2
        ? [(!fullPostcode(data.postcode) || fullPostcode(data.postcode) === unknownPostcode) && "a full, correct postcode", !fullAddress(data.address) && "the house number and street", data.town.trim().length < 2 && "the town"]
        : step === 3
          ? [!data.name.trim() && "your name", !/^[0-9+\s()-]{7,}$/.test(data.phone.trim()) && "a phone number", !/^\S+@\S+\.\S+$/.test(data.email.trim()) && "an email address"]
          : step === 4
            ? [!data.day && "a day", !data.time && "a time"]
            : []
  ).filter((m): m is string => !!m);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canNext) {
      setTriedStep(step);
      return;
    }
    if (!service || submitting) return;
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
          postcode: (fullPostcode(data.postcode) || data.postcode.trim().toUpperCase()),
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
  const slotLabel = VISIT_WINDOWS.find((s) => s.value === data.time)?.label ?? data.time;
  const dayLabel = data.day === "today" ? "Today" : "Tomorrow";
  const buildMessage = (ref: string) => service
    ? [
        "New booking request (website)",
        ...(ref ? [`Job reference: ${ref}`] : []),
        `Appliance: ${applianceLabel} (${data.installType})`,
        `Brand: ${data.manufacturer.trim()}`,
        `Model number: ${data.model.trim() || "not given"}`,
        `Fault: ${data.fault.trim()}`,
        `When: ${dayLabel} ${selectedDate}, ${data.time ? arrivalWindow(data.time) : ""}`,
        `Name: ${data.name.trim()}`,
        `Phone: ${data.phone.trim()}`,
        `Email: ${data.email.trim()}`,
        `Address: ${data.address.trim()}, ${data.town.trim()}, ${(fullPostcode(data.postcode) || data.postcode.trim().toUpperCase())}`,
        ...(xmasOfferOn() && data.installType
          ? [`Christmas offer: £${XMAS_DISCOUNT} off (£${Number(service.pricing[data.installType as InstallOption]) - XMAS_DISCOUNT} instead of £${service.pricing[data.installType as InstallOption]})`]
          : []),
      ].join("\n")
    : "";
  const buildSubject = (ref: string) =>
    `Booking request${ref ? ` ${ref}` : ""}: ${applianceLabel} – ${dayLabel} ${slotLabel} – ${(fullPostcode(data.postcode) || data.postcode.trim().toUpperCase())}`;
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
                    Book {shown(service.title)}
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
                    <Field group label="Which appliance?">
                      <div className="grid grid-cols-2 gap-2">
                        {choices.map((c) => (
                          <button
                            key={c.code}
                            type="button"
                            aria-pressed={data.appliance === c.label}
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
                    <select
                      autoFocus
                      value={otherMake ? OTHER_MAKE : data.manufacturer}
                      onChange={(e) => {
                        const other = e.target.value === OTHER_MAKE;
                        setOtherMake(other);
                        update("manufacturer", other ? "" : e.target.value);
                      }}
                      className={inputCls}
                    >
                      <option value="">Choose the make</option>
                      {MAKES.map((m) => <option key={m} value={m}>{m}</option>)}
                      <option value={OTHER_MAKE}>Other (not listed)</option>
                    </select>
                  </Field>
                  {otherMake && (
                    <Field label="Which make is it?">
                      <input
                        autoFocus
                        type="text"
                        maxLength={60}
                        placeholder="Type the make, or 'not sure'"
                        value={data.manufacturer}
                        onChange={(e) => update("manufacturer", e.target.value)}
                        className={inputCls}
                      />
                    </Field>
                  )}
                  <Field group label="Installation type">
                    <div className={`grid gap-2 ${service.installOptions.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
                      {service.installOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={data.installType === opt}
                            onClick={() => update("installType", opt)}
                          className={`rounded-xl border px-3 py-3 text-sm font-medium transition-colors ${
                            data.installType === opt
                              ? "border-accent bg-accent/10 text-foreground"
                              : "border-border bg-card text-muted-foreground hover:bg-muted"
                          }`}
                        >
                          <span className="block">{opt}</span>
                          <span className="mt-1 block text-xs font-semibold text-accent-ink">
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
                  <p className="text-sm text-muted-foreground">Where is the appliance? The engineer needs the full address.</p>
                  <Field
                    label="Full postcode"
                    error={
                      !touched.postcode
                        ? ""
                        : !fullPostcode(data.postcode)
                          ? "Enter the full postcode, for example TW18 4AB."
                          : fullPostcode(data.postcode) === unknownPostcode
                            ? "We can't find that postcode. Please check it."
                            : ""
                    }
                  >
                    <input
                      autoFocus
                      type="text"
                      autoComplete="postal-code"
                      autoCapitalize="characters"
                      maxLength={10}
                      placeholder="e.g. TW18 4AB"
                      value={data.postcode}
                      onChange={(e) => update("postcode", e.target.value.toUpperCase())}
                      onBlur={checkPostcode}
                      className={inputCls}
                    />
                  </Field>
                  <Field
                    label="House or flat number and street"
                    error={touched.address && !fullAddress(data.address) ? "Enter the house or flat number and the street name." : ""}
                  >
                    <input
                      type="text"
                      autoComplete="street-address"
                      maxLength={200}
                      placeholder="e.g. Flat 3, 12 High Street"
                      value={data.address}
                      onChange={(e) => update("address", e.target.value)}
                      onBlur={() => touch("address")}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Town" error={touched.town && data.town.trim().length < 2 ? "Enter the town." : ""}>
                    <input
                      type="text"
                      autoComplete="address-level2"
                      maxLength={100}
                      placeholder="e.g. Staines-upon-Thames"
                      value={data.town}
                      onChange={(e) => update("town", e.target.value)}
                      onBlur={() => touch("town")}
                      className={inputCls}
                    />
                  </Field>
                </div>
              )}
              {step === 3 && (
                <div className="space-y-3">
                  <Field label="Full name">
                    <input
                      autoFocus
                      type="text"
                      autoComplete="name"
                      value={data.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Phone number">
                    <input
                      type="tel"
                      autoComplete="tel"
                      placeholder="07…"
                      value={data.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Email address">
                    <input
                      type="email"
                      autoComplete="email"
                      value={data.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={inputCls}
                    />
                  </Field>
                </div>
              )}
              {step === 4 && (
                <div className="space-y-4">
                  <Field group label="Visit day">
                    <div className="grid grid-cols-2 gap-2">
                      {([
                        { key: "today", label: "Today", disabled: sameDayCutoff },
                        { key: "tomorrow", label: "Tomorrow", disabled: false },
                      ] as const).map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={opt.disabled}
                          aria-pressed={data.day === opt.key}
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
                    <Field group label="When suits you?">
                      <div className="grid grid-cols-2 gap-2">
                        {VISIT_WINDOWS.map((slot) => {
                          // Today, a window closes an hour before it ends.
                          const closed = data.day === "today" && currentHour >= slot.endHour - 1;
                          return (
                            <button
                              key={slot.value}
                              type="button"
                              disabled={closed}
                              aria-pressed={data.time === slot.value}
                            onClick={() => update("time", slot.value)}
                              className={`rounded-lg border px-3 py-3 text-sm font-medium transition-colors ${
                                data.time === slot.value
                                  ? "border-accent bg-accent/10 text-foreground"
                                  : "border-border bg-card text-muted-foreground hover:bg-muted"
                              } disabled:cursor-not-allowed disabled:line-through disabled:opacity-40`}
                              title={closed ? "Too late for this time today" : ""}
                            >
                              {slot.label}
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">
                        The engineer arrives within the 3 hours you choose.
                      </p>
                    </Field>
                  )}
                  {data.installType && (
                    <div className="rounded-xl border border-border bg-muted/40 p-4">
                      <p className="text-sm font-medium text-muted-foreground">
                        Fixed price: visit, diagnosis and labour on most repairs (paid to the engineer on arrival)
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
              {step === 4 && (
                <p className="text-xs text-muted-foreground">
                  We only use your details to arrange and carry out your repair. <a href="/privacy" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-foreground">Privacy notice</a>
                </p>
              )}
              <p role="alert" className={triedStep === step && missing.length > 0 ? "rounded-lg bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive" : "sr-only"}>
                {triedStep === step && missing.length > 0 ? `Please add ${missing.length > 1 ? `${missing.slice(0, -1).join(", ")} and ${missing[missing.length - 1]}` : missing[0]}.` : ""}
              </p>
              <div className="flex items-center justify-between gap-2 pt-2">
                {step >= 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                  >
                    <ChevronLeft className="h-4 w-4" /> Back
                  </button>
                ) : (
                  <span />
                )}
                {step < 4 ? (
                  <button
                    type="button"
                    onClick={async () => {
                      if (!canNext) {
                        setTriedStep(step);
                        if (step === 2) setTouched((t) => ({ ...t, postcode: true, address: true, town: true }));
                        return;
                      }
                      if (step === 2 && !(await checkPostcode())) return;
                      setStep(step + 1);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-1 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground disabled:cursor-not-allowed disabled:opacity-40 "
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
                <p className="text-sm font-medium text-muted-foreground">
                  Your job reference
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-wider text-foreground">{jobRef}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {confirmationSent
                    ? `We've emailed a confirmation to ${data.email.trim()}.`
                    : "Please keep this reference and quote it if you contact us."}
                </p>
                <a href={`/track?ref=${jobRef}`} className="mt-2 inline-block text-sm font-semibold underline underline-offset-4">Track your repair</a>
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
                className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
              >
                <WhatsAppIcon className="h-4 w-4" /> Send on WhatsApp
              </a>
              <a
                href={smsHref}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted"
              >
                <MessageSquare className="h-4 w-4" /> Send by text
              </a>
              <a
                href={emailHref}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted"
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
  "w-full rounded-xl border border-border bg-card px-4 py-3 text-base text-foreground outline-none sm:text-sm transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/20";
// "group" is for a set of buttons: a label there would press the first button when tapped.
function Field({ label, error = "", group = false, children }: { label: string; error?: string; group?: boolean; children: React.ReactNode }) {
  if (group)
    return (
      <fieldset className="min-w-0">
        <legend className="mb-1.5 block text-sm font-medium text-muted-foreground">{label}</legend>
        {children}
      </fieldset>
    );
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-muted-foreground">
        {label}
      </span>
      {children}
      <span role="alert" className={error ? "mt-1.5 block text-sm font-medium text-destructive" : "sr-only"}>{error}</span>
    </label>
  );
}
function DetailsView({ service, onBook }: { service: Service; onBook: () => void }) {
  const Icon = service.icon;
  return (
    <div className="py-2">
      <DialogHeader>
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Icon className="h-8 w-8" />
          </div>
          <div className="text-left">
            <DialogTitle className="text-3xl font-semibold tracking-tight">
              {shown(service.title)}
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm">
              {service.desc}
            </DialogDescription>
          </div>
        </div>
      </DialogHeader>
      <div className="mt-8">
        <p className="text-sm font-medium text-accent-ink">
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
                Diagnosis + labour on most repairs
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
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-medium text-foreground hover:bg-muted"
        >
          <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
        </a>
        <button
          type="button"
          onClick={onBook}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-accent-foreground"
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
      className="inline-flex items-center gap-2 rounded-lg border-2 border-primary bg-primary-foreground/5 px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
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

// The fixed-price "job ticket" across the bottom of the hero.
