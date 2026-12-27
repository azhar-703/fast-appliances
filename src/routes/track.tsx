import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Loader2 } from "lucide-react";
import { SeoPageLayout } from "@/components/SeoPageLayout";
import { PHONE_DISPLAY, PHONE_TEL, SITE_URL } from "@/lib/seo-pages";
import { arrivalWindow } from "@/lib/visit-window";
import { trackJob, type Stage, type TrackResult } from "@/lib/api/tracking.functions";

const TITLE = "Track Your Repair | Fast Appliances Repair 4U";
const DESCRIPTION =
  "Check your appliance repair online. Enter your job reference and postcode to see your 3-hour visit window, whether a part is on order and what happens next.";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/track` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/track` }],
  }),
  component: TrackPage,
});

type Found = Extract<TrackResult, { ok: true }>;
const niceDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());

function describe(j: Found): { title: string; text: string } {
  const visit = j.visitDate ? `${niceDate(j.visitDate)}${j.visitTime ? `, ${arrivalWindow(j.visitTime)}` : ""}` : "";
  const passed = !!j.visitDate && j.visitDate < today();
  const text: Record<Stage, { title: string; text: string }> = {
    received: passed
      ? { title: "Please call us", text: "The date you asked for has passed and we have no newer update here. Call or WhatsApp us and we'll tell you where things are." }
      : { title: "We've received your request", text: `${visit ? `You asked for ${visit}. ` : ""}We'll contact you to confirm the time.` },
    booked: passed
      ? { title: "Your visit date has passed", text: "We haven't updated this page since your visit. Call or WhatsApp us if you need anything." }
      : { title: "Your visit is booked", text: visit ? `We're coming on ${visit}.` : "We'll contact you with the day and time." },
    on_the_way: { title: "The engineer is on the way", text: "Please clear the space around the appliance and keep your phone nearby." },
    waiting_part: { title: "Waiting for a part", text: j.partDue && j.partDue >= today() ? `We expect it on ${niceDate(j.partDue)}. We'll contact you to book the next visit when it arrives.` : "It's on order. We'll contact you to book the next visit when it arrives." },
    part_here: { title: "Your part has arrived", text: "Call or WhatsApp us to choose a day for the visit." },
    finished: { title: "Your repair is finished", text: "Any part we fitted has a 60-day warranty. If something isn't right, tell us straight away." },
    cancelled: { title: "This job is closed", text: "No visit is booked. If you still need the repair, call us and we'll set it up again." },
  };
  return text[j.stage];
}

// How far along the job is. A job that needs no part skips that step.
function steps(j: Found) {
  const part = j.stage === "waiting_part" || j.stage === "part_here";
  const list = ["Request received", "Visit booked", ...(part ? ["Part ordered", "Part arrived"] : []), "Repair finished"];
  const at = { received: 0, booked: 1, on_the_way: 1, waiting_part: 2, part_here: 3, finished: list.length - 1, cancelled: -1 }[j.stage];
  return { list, at };
}

const FIELD = "mt-1.5 w-full rounded-lg border-2 border-border bg-white px-4 py-3 text-lg uppercase outline-none focus:border-primary";

function TrackPage() {
  const [ref, setRef] = useState("");
  const [postcode, setPostcode] = useState("");
  const [busy, setBusy] = useState(false);
  const [job, setJob] = useState<Found | null>(null);
  const [error, setError] = useState("");

  // Links in our messages fill in the reference. The postcode always has to be typed.
  useEffect(() => {
    const r = new URLSearchParams(window.location.search).get("ref");
    if (r && /^[a-z]{1,2}\d{6}$/i.test(r)) setRef(r.toUpperCase());
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError("");
    setJob(null);
    if (!ref.trim() || !postcode.trim()) return setError("Please enter your job reference and your postcode.");
    setBusy(true);
    try {
      const r = await trackJob({ data: { ref: ref.trim(), postcode: postcode.trim() } });
      if (r.ok) setJob(r);
      else
        setError(
          r.error === "not_found"
            ? `We can't find a repair with that reference and postcode. Check both, or call us on ${PHONE_DISPLAY}.`
            : r.error === "too_many"
              ? `Too many tries. Please wait a while, or call us on ${PHONE_DISPLAY}.`
              : `We can't check your repair online right now. Please call us on ${PHONE_DISPLAY}.`,
        );
    } catch {
      setError(`We can't check your repair online right now. Please call us on ${PHONE_DISPLAY}.`);
    } finally {
      setBusy(false);
    }
  }

  const info = job && describe(job);
  const progress = job && steps(job);
  return (
    <SeoPageLayout
      closing={{ title: "Can't find your repair?", text: "Call us with your name and postcode and we'll look it up." }}
      h1="Track your repair"
      lead="Enter your job reference and postcode to see when we're coming and what happens next."
      crumbs={[{ name: "Track your repair", href: "/track" }]}
      faqs={[
        { q: "Where is my job reference?", a: "It's in your confirmation email or in our WhatsApp message. It is one or two letters and six numbers, for example W123456." },
        { q: "I don't have a job reference. What can I do?", a: `Call or WhatsApp ${PHONE_DISPLAY} with your name and postcode, and we'll find your job.` },
        { q: "Can I change my visit here?", a: `Not on this page. Call or WhatsApp ${PHONE_DISPLAY} and we'll find another time.` },
      ]}
      jsonLd={[]}
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
        <form onSubmit={submit} noValidate className="self-start rounded-xl bg-muted p-6 sm:p-7">
          <h2 className="text-xl font-bold">Find your repair</h2>
          <label className="mt-5 block font-semibold">
            Job reference
            <input className={FIELD} value={ref} onChange={(e) => setRef(e.target.value)} placeholder="W123456" autoComplete="off" autoCapitalize="characters" spellCheck={false} maxLength={12} />
          </label>
          <label className="mt-4 block font-semibold">
            Postcode of the visit
            <input className={FIELD} value={postcode} onChange={(e) => setPostcode(e.target.value)} placeholder="TW19 7AA" autoComplete="postal-code" autoCapitalize="characters" spellCheck={false} maxLength={10} />
          </label>
          <button type="submit" disabled={busy} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-lg font-bold text-accent-foreground hover:bg-accent-hover disabled:opacity-70">
            {busy ? <><Loader2 aria-hidden className="h-5 w-5 animate-spin" /> Checking</> : "Track my repair"}
          </button>
          <p role="alert" className={error ? "mt-4 font-medium text-destructive" : "sr-only"}>{error}</p>
        </form>

        <div aria-live="polite">
          {job && info && progress ? (
            <section>
              <p className="text-muted-foreground">Job {job.ref}{job.appliance ? `, ${job.appliance.toLowerCase()}` : ""}</p>
              <h2 className="display mt-2 text-3xl sm:text-4xl">{info.title}</h2>
              <p className="mt-3 text-lg leading-relaxed">{info.text}</p>
              {job.stage === "finished" && <a href="/review" className="mt-6 inline-flex rounded-lg bg-accent px-6 py-3.5 font-bold text-accent-foreground hover:bg-accent-hover">Leave a review</a>}
              {progress.at >= 0 && (
                <ol className="mt-8 space-y-4">
                  {progress.list.map((s, i) => (
                    <li key={s} aria-current={i === progress.at ? "step" : undefined} className={`flex items-center gap-4 ${i > progress.at ? "text-muted-foreground" : "font-semibold"}`}>
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 ${i <= progress.at ? "border-primary bg-primary text-white" : "border-border"}`}>
                        {i <= progress.at && <Check aria-hidden className="h-4 w-4" />}
                      </span>
                      {s}
                    </li>
                  ))}
                </ol>
              )}
              <p className="mt-8 text-muted-foreground">
                {job.updated && `Last updated ${new Date(job.updated).toLocaleString("en-GB", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" })}. `}
                Questions? Call <a href={PHONE_TEL} className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4">{PHONE_DISPLAY}</a>.
              </p>
            </section>
          ) : (
            <section>
              <h2 className="display text-3xl sm:text-4xl">What you'll see</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">Your visit day and 3-hour window, whether a part is on order and when we expect it. We don't show your name, address or phone number here.</p>
            </section>
          )}
        </div>
      </div>
    </SeoPageLayout>
  );
}
