import { useEffect, useState } from "react";

// Google Analytics 4. Paste the Measurement ID from analytics.google.com
// (Admin → Data streams → Web) here. While it is empty, nothing loads.
export const GA_MEASUREMENT_ID = "G-WRXZTSW1T9";

const CONSENT_KEY = "fa_analytics_consent"; // "granted" | "denied"

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

function readConsent(): string | null {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

function saveConsent(v: "granted" | "denied") {
  try {
    localStorage.setItem(CONSENT_KEY, v);
  } catch {
    /* storage unavailable: ask again next visit */
  }
}

// Lets a visitor change their mind: removes the analytics cookies and the saved
// choice, then reloads the page so the cookie message shows again.
export function resetConsent() {
  try {
    localStorage.removeItem(CONSENT_KEY);
  } catch {
    /* storage unavailable: there is no saved choice to remove */
  }
  const host = location.hostname.replace(/^www\./, "");
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    for (const domain of ["", `; domain=.${host}`, `; domain=${location.hostname}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
  location.reload();
}

// The engineer diary shows customers' details, so nothing there is ever counted or sent to Google.
const isPrivate = () => location.pathname.startsWith("/engineer");

let loaded = false;

// Records an event only if the visitor accepted analytics. Never pass customer details.
export function trackEvent(name: string, params: Record<string, string> = {}) {
  if (!loaded || isPrivate()) return;
  window.gtag("event", name, { ...params, page_path: location.pathname });
}

function loadGa() {
  if (loaded || !GA_MEASUREMENT_ID) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, { anonymize_ip: true });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(s);

  // Count calls and WhatsApp taps, the actions that bring in work.
  document.addEventListener(
    "click",
    (e) => {
      if (isPrivate()) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) window.gtag("event", "click_call", { link_url: href, page_path: location.pathname });
      else if (href.includes("wa.me")) window.gtag("event", "click_whatsapp", { page_path: location.pathname });
      else if (href.startsWith("sms:")) window.gtag("event", "click_sms", { page_path: location.pathname });
      else if (href.startsWith("mailto:")) window.gtag("event", "click_email", { page_path: location.pathname });
    },
    { capture: true },
  );
}

// Analytics cookies need consent under UK PECR, so GA only loads after "Accept".
export function Analytics() {
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID || isPrivate()) return;
    const c = readConsent();
    if (c === "granted") loadGa();
    else if (c !== "denied") setAsk(true);
  }, []);

  if (!ask) return null;
  return (
    <div
      role="dialog"
      aria-label="Cookie choice"
      className="fixed inset-x-3 bottom-20 z-[60] rounded-xl border border-border bg-white p-4 text-sm shadow-xl lg:inset-x-0 lg:bottom-0 lg:flex lg:items-center lg:justify-center lg:gap-6 lg:rounded-none lg:border-x-0 lg:border-b-0 lg:py-3"
    >
      <p className="leading-relaxed text-foreground">
        We'd like to use Google Analytics cookies to see how people find and use this site. Nothing is set unless you accept.{" "}
        <a href="/privacy" className="font-medium text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink">Privacy notice</a>
      </p>
      <div className="mt-3 flex shrink-0 gap-2 lg:mt-0">
        <button
          type="button"
          onClick={() => {
            saveConsent("granted");
            setAsk(false);
            loadGa();
          }}
          className="rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => {
            saveConsent("denied");
            setAsk(false);
          }}
          className="rounded-lg border border-border px-4 py-2 font-semibold text-foreground"
        >
          Reject
        </button>
      </div>
    </div>
  );
}
