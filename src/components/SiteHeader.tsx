import { Menu, Phone } from "lucide-react";
import logo from "@/assets/logo.png";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/seo-pages";

const NAV = [
  { href: "/#services", label: "Repairs" },
  { href: "/pricing", label: "Prices" },
  { href: "/areas", label: "Areas" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/guides", label: "Troubleshooting" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// The header on every page. The round logo hangs below the bar, so it stays large
// without the bar taking up much of the screen.
export function SiteHeader({ bookHref = "/#services" }: { bookHref?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-6 lg:h-20">
        <a href="/" className="relative z-10 shrink-0 self-start pt-1.5 lg:pt-2" aria-label="Fast Appliances Repair 4U Ltd, home">
          <img src={logo} alt="Fast Appliances Repair 4U Ltd" width={256} height={256} className="h-20 w-20 rounded-full ring-4 ring-white lg:h-28 lg:w-28" />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-5 text-[15px] xl:gap-7 font-medium text-foreground/80 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="py-2 decoration-accent decoration-2 underline-offset-8 hover:text-foreground hover:underline">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-5">
          <a
            href={PHONE_TEL}
            className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap font-bold tabular-nums"
            aria-label={`Call ${PHONE_DISPLAY}`}
          >
            <Phone className="h-4 w-4 text-accent-ink" /> {PHONE_DISPLAY}
          </a>
          <a
            href={bookHref}
            className="hidden items-center rounded-lg bg-accent px-5 py-2.5 text-[15px] font-bold text-accent-foreground hover:bg-accent-hover sm:inline-flex"
          >
            Book online
          </a>
          <details className="group lg:hidden">
            <summary aria-label="Menu" className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-lg border border-border group-open:bg-muted [&::-webkit-details-marker]:hidden">
              <Menu className="h-5 w-5" />
            </summary>
            <nav aria-label="Main" className="absolute inset-x-0 top-full border-b border-border bg-white pb-4 pt-8 shadow-lg">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")}
                  className="block border-t border-border px-5 py-3.5 font-medium first:border-t-0 sm:px-6"
                >
                  {n.label}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
