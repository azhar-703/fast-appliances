import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/seo-pages";

// Fixed bar at the bottom of small screens: the three ways customers book.
export function MobileCallBar({ bookHref = "/#services" }: { bookHref?: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-primary px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.5)] lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-[1.4fr_1fr_1fr] gap-2">
        <a
          href="tel:+447827045534"
          className="flex items-center justify-center gap-2 rounded-lg bg-accent py-3 text-sm font-bold text-accent-foreground"
        >
          <Phone className="h-4 w-4" /> Call now
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 py-3 text-sm font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
        <a
          href={bookHref}
          className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 py-3 text-sm font-semibold text-white"
        >
          <CalendarCheck className="h-4 w-4" /> Book
        </a>
      </div>
    </div>
  );
}

// Same-day visits are booked until 9pm UK time; after that the next slot is tomorrow.
export function sameDayStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "numeric",
    hour12: false,
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const open = hour < 21;
  return open
    ? { open: true, text: "Same-day visits available now. Call before 9pm." }
    : { open: false, text: "Same-day slots have closed. Book now for tomorrow from 8am." };
}
