import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/seo-pages";

// The QR code and button on customers' repair reports open this page. It is not in the sitemap.
export const Route = createFileRoute("/review")({
  head: () => ({
    meta: [
      { title: "Leave a review | Fast Appliances Repair 4U" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ReviewPage,
});

// A platform appears only when it has an address. Add these two once their pages exist:
// Trustpilot needs a business profile, and Bing Places is waiting for its postcard PIN (December 2026).
const PLATFORMS = [
  { name: "Google", url: "https://g.page/r/CUUe1SDtnxxYEAE/review" },
  { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61598084720707&sk=reviews" },
  { name: "Trustpilot", url: "" },
  { name: "Yell", url: "https://www.yell.com/biz/fast-appliances-repair-services-staines-upon-thames-11075765/" },
  { name: "Bing Places", url: "" },
].filter((p) => p.url);

function ReviewPage() {
  const [name, setName] = useState("");
  const chosen = PLATFORMS.find((p) => p.name === name);
  return (
    <div className="min-h-screen bg-secondary">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-lg items-center gap-3 px-4 py-3">
          <img src="/favicon.png" alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
          <a href="/" className="font-bold">Fast Appliances Repair 4U</a>
        </div>
      </header>
      <main className="mx-auto max-w-lg px-4 pb-16 pt-8">
        <h1 className="text-3xl font-bold">How did we do?</h1>
        <p className="mt-3 text-lg">Thank you for choosing us. Pick where you would like to leave your review.</p>
        <div className="mt-6 rounded-xl border border-border bg-white p-5">
          <label className="block text-lg font-semibold">
            Leave my review on
            <select value={name} onChange={(e) => setName(e.target.value)} className="mt-2 block min-h-13 w-full rounded-lg border border-input bg-white px-3 text-lg font-normal">
              <option value="">Choose a website</option>
              {PLATFORMS.map((p) => <option key={p.name}>{p.name}</option>)}
            </select>
          </label>
          {chosen ? (
            <a href={chosen.url} rel="noopener" className="mt-4 flex min-h-13 items-center justify-center rounded-lg bg-accent px-4 text-lg font-bold text-accent-foreground">Continue to {chosen.name}</a>
          ) : (
            <p className="mt-4 text-muted-foreground">You may need to sign in to that website to post your review.</p>
          )}
        </div>
        <p className="mt-6">Need help with your repair? Call or WhatsApp <a href={PHONE_TEL} className="font-semibold underline underline-offset-4">{PHONE_DISPLAY}</a>.</p>
      </main>
    </div>
  );
}
