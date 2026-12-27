import { useEffect, useState } from "react";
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

// The header on every page. At the top of a page the round logo hangs below the bar. Once
// the visitor scrolls it shrinks to fit inside, so it never covers the text underneath.
export function SiteHeader({ bookHref = "/#services" }: { bookHref?: string }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 60);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-20">
        <a href="/" className="relative z-10 shrink-0 self-start pt-1.5 lg:pt-2" aria-label="Fast Appliances Repair 4U Ltd, home">
          <img src={logo} alt="Fast Appliances Repair 4U Ltd" width={256} height={256} className={`rounded-full ring-white transition-[width,height] duration-200 ${scrolled ? "h-[52px] w-[52px] lg:h-16 lg:w-16" : "h-20 w-20 ring-4 lg:h-28 lg:w-28"}`} />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-4 text-sm xl:gap-6 xl:text-[15px] font-medium text-foreground/80 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="py-2 decoration-accent decoration-2 underline-offset-8 hover:text-foreground hover:underline">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={PHONE_TEL}
            className="display inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-accent px-3.5 text-[17px] max-[374px]:px-2.5 max-[374px]:text-sm tabular-nums text-accent-foreground hover:bg-accent-hover sm:px-4 sm:text-xl lg:min-h-12 lg:text-lg xl:text-2xl"
            aria-label={`Call ${PHONE_DISPLAY}`}
          >
            <Phone aria-hidden className="h-[1.05em] w-[1.05em] fill-current" strokeWidth={0} /> {PHONE_DISPLAY}
          </a>
          <a
            href={bookHref}
            className="hidden items-center rounded-lg bg-primary px-4 text-[15px] font-bold text-white hover:bg-black sm:inline-flex sm:min-h-11 lg:min-h-12"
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
