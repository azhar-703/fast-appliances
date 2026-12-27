import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Building2, Calendar, Camera, Check, ChevronDown, DoorClosed, House, MessageCircle, MessageSquare, Navigation, Package, Pencil, Phone, TriangleAlert, X } from "lucide-react";
import { arrivalWindow } from "@/lib/visit-window";
import { CANNOT, CONTACT, INSPECTION, NEW_DATE, type Diary, type Visit } from "@/lib/api/engineer-types";
import { nonsense, NONSENSE, type WritingField, type WritingNote } from "@/lib/api/writing";

// Private page for our engineers. It is not linked from the site or listed in the sitemap.
export const Route = createFileRoute("/engineer")({
  head: () => ({
    meta: [
      { title: "Engineer diary | Fast Appliances Repair 4U" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "referrer", content: "no-referrer" },
      { name: "theme-color", content: "#15171b" },
      { name: "apple-mobile-web-app-title", content: "Diary" },
    ],
  }),
  component: EngineerPage,
});

const BTN = "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-input bg-white px-4 font-semibold disabled:opacity-60";
const MAIN = "inline-flex min-h-13 w-full items-center justify-center rounded-lg bg-accent px-4 font-semibold text-accent-foreground disabled:opacity-60";
const FIELD = "mt-1 block w-full rounded-lg border border-input bg-white px-3 py-2.5 text-base";
const MAX_PHOTOS = { plate: 2, before: 6, after: 6, door: 2, calls: 2 };

const gbp = (n: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: n % 1 ? 2 : 0 }).format(n);
const niceDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const owed = (v: Visit) => (v.price == null ? "No price agreed" : (v.balance ?? 0) > 0 ? `${gbp(v.balance ?? 0)} to collect` : "Paid");
const whatsapp = (phone: string) => phone.replace(/\D/g, "").replace(/^00/, "").replace(/^0/, "44");
// Opens the phone's own messages app with the text written. The engineer presses send.
const onWayText = (v: Visit, engineer: string) => `Hi${v.name ? ` ${v.name.split(" ")[0]}` : ""}, ${engineer} from Fast Appliances Repair 4U is on the way to you${v.appliance ? ` for your ${v.appliance.toLowerCase()}` : ""}. Any questions, call 07827 045534.`;
const atDoorText = (v: Visit, engineer: string) => `Hi${v.name ? ` ${v.name.split(" ")[0]}` : ""}, ${engineer} from Fast Appliances Repair 4U is at your door now. Please come to the door or call 07827 045534.`;
const smsLink = (v: Visit, text: string) => `sms:+${whatsapp(v.phone)}?&body=${encodeURIComponent(text)}`;

const shift = (d: string, n: number) => new Date(Date.parse(`${d}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const isOpen = (v: Visit) => v.waiting !== "finish" && v.waiting !== "part";

// A half-written report survives the phone reloading the page. It stays in this tab only and goes when sent or signed out.
const DRAFT = "engineer-draft:";
type Draft = Record<string, string>;
function readDraft(key: string): Draft {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT + key) ?? "{}");
  } catch {
    return {};
  }
}
function saveDraft(key: string, form: HTMLFormElement) {
  try {
    sessionStorage.setItem(DRAFT + key, JSON.stringify(Object.fromEntries([...new FormData(form)].filter(([, x]) => typeof x === "string"))));
  } catch {
    /* storage unavailable: the report still works */
  }
}
function clearDrafts(ref = "") {
  try {
    for (const k of Object.keys(sessionStorage)) if (k.startsWith(DRAFT + ref)) sessionStorage.removeItem(k);
  } catch {
    /* storage unavailable: nothing was saved */
  }
}

type Plate = { make: string; model: string; serial: string };
async function send(body: object): Promise<{ id?: string; off?: boolean; plate?: Plate | null; notes?: WritingNote[] }> {
  let response: Response;
  try {
    response = await fetch("/api/engineer", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  } catch {
    throw new Error("No signal. This was not sent, so please try again.");
  }
  const answer = (await response.json().catch(() => ({}))) as { error?: string; id?: string; off?: boolean; plate?: Plate | null; notes?: WritingNote[] };
  if (!response.ok) throw Object.assign(new Error(answer.error ?? "That was not saved. Please try again."), { status: response.status });
  return answer;
}

const PHOTO_CHARS = 2_600_000; // a little under the website's limit

function draw(image: ImageBitmap, size: number) {
  const scale = Math.min(1, size / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  const paint = canvas.getContext("2d")!;
  paint.imageSmoothingQuality = "high";
  paint.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

// How crisp the sharpest parts of the photo are. Our real job photos score 57 or more, and blurred ones under 45.
function looksBlurry(image: ImageBitmap) {
  const canvas = draw(image, 800);
  const { width: w, height: h } = canvas;
  const { data } = canvas.getContext("2d")!.getImageData(0, 0, w, h);
  const grey = new Float32Array(w * h);
  for (let n = 0; n < grey.length; n++) grey[n] = 0.3 * data[n * 4] + 0.59 * data[n * 4 + 1] + 0.11 * data[n * 4 + 2];
  const scores: number[] = [];
  const tiles = 8; // the background may be soft, so only the crispest tiles count
  for (let row = 0; row < tiles; row++) {
    for (let col = 0; col < tiles; col++) {
      let count = 0, sum = 0, squares = 0;
      for (let y = Math.max(1, Math.floor((row * h) / tiles)); y < Math.min(h - 1, Math.floor(((row + 1) * h) / tiles)); y++) {
        for (let x = Math.max(1, Math.floor((col * w) / tiles)); x < Math.min(w - 1, Math.floor(((col + 1) * w) / tiles)); x++) {
          const at = y * w + x;
          const edge = grey[at - 1] + grey[at + 1] + grey[at - w] + grey[at + w] - 4 * grey[at];
          count++;
          sum += edge;
          squares += edge * edge;
        }
      }
      if (count) scores.push(squares / count - (sum / count) ** 2);
    }
  }
  return (scores.sort((p, q) => q - p)[5] ?? 0) < 45;
}

// Keeps photos large enough to read a rating plate, but small enough to send. Redrawing them also
// drops the hidden location a phone saves inside each photo.
async function prepare(file: File) {
  const image = await createImageBitmap(file).catch(() => {
    throw new Error("That photo can't be opened. Take it again or choose another.");
  });
  const large = draw(image, 2400);
  let src = "";
  for (const quality of [0.9, 0.82, 0.72, 0.6, 0.45]) {
    src = large.toDataURL("image/jpeg", quality);
    if (src.length < PHOTO_CHARS) break;
  }
  const photo = { src, small: draw(image, 360).toDataURL("image/jpeg", 0.8), blurry: looksBlurry(image) };
  image.close();
  return photo;
}

function EngineerPage() {
  const [diary, setDiary] = useState<Diary | null>(null);
  const [view, setView] = useState<"loading" | "sign-in" | "diary">("loading");
  const [problem, setProblem] = useState("");

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/engineer", { cache: "no-store" });
      if (r.status === 401) {
        setDiary(null);
        setView("sign-in");
        setProblem("");
        return;
      }
      const body = await r.json();
      if (!r.ok) throw new Error(body.error);
      setDiary(body);
      setView("diary");
      setProblem("");
    } catch (e) {
      setProblem(e instanceof TypeError ? "No signal. This may be out of date." : e instanceof Error && e.message ? e.message : "The diary can't be opened right now.");
    }
  }, []);

  useEffect(() => {
    void load();
    const again = () => document.visibilityState === "visible" && void load();
    const timer = setInterval(again, 60_000);
    document.addEventListener("visibilitychange", again);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", again);
    };
  }, [load]);

  return (
    <div className="min-h-screen bg-secondary">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3">
          <img src="/favicon.png" alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-bold leading-tight">{diary ? `${diary.name}'s diary` : "Engineer diary"}</h1>
            <p className="text-sm text-white/75">Fast Appliances Repair 4U</p>
          </div>
          {diary && (
            <button
              type="button"
              className="min-h-11 underline underline-offset-4"
              onClick={() => send({ action: "sign-out" }).then(() => { clearDrafts(); setDiary(null); setView("sign-in"); }, (e: Error) => setProblem(e.message))}
            >
              Sign out
            </button>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-4 pb-16 pt-5">
        <p role="alert" className={problem ? "mb-5 font-medium text-destructive" : "sr-only"}>{problem}</p>
        {view === "loading" && (problem ? <button type="button" className={BTN} onClick={() => void load()}>Try again</button> : <p>Opening your diary…</p>)}
        {view === "sign-in" && <SignIn done={load} />}
        {view === "diary" && diary && <Days diary={diary} reload={load} />}
      </main>
    </div>
  );
}

function SignIn({ done }: { done: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      await send({ action: "sign-in", email: f.get("email"), password: f.get("password") });
      await done();
    } catch (x) {
      setError((x as Error).message);
    }
    setBusy(false);
  }
  return (
    <form method="post" onSubmit={submit} className="space-y-4 rounded-xl border border-border bg-white p-5">
      <h2 className="text-lg font-bold">Sign in</h2>
      <label className="block font-medium">Email address<input name="email" type="email" required maxLength={120} autoComplete="username" autoCapitalize="none" className={FIELD} /></label>
      <label className="block font-medium">Password<input name="password" type="password" required maxLength={200} autoComplete="current-password" className={FIELD} /></label>
      <p role="alert" className={error ? "font-medium text-destructive" : "sr-only"}>{error}</p>
      <button className={MAIN} disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      <p className="text-muted-foreground">Forgotten it? Ask the office to set a new one.</p>
    </form>
  );
}

function Days({ diary, reload }: { diary: Diary; reload: () => Promise<void> }) {
  const { visits, today } = diary;
  const [picked, setPicked] = useState("");
  const day = picked >= today ? picked : today;
  const stale = Date.now() - Date.parse(diary.synced) > 10 * 60_000;
  const updated = new Date(diary.synced).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" });
  const late = visits.filter((v) => v.visit_date < today);
  const week = Array.from({ length: 7 }, (_, i) => shift(today, i));
  // Visits further ahead than a week get their own day after the seven.
  const days = [...new Set([...week, ...visits.filter((v) => v.visit_date > week[6]).map((v) => v.visit_date)])];
  const list = visits.filter((v) => v.visit_date === day);
  const left = list.filter(isOpen);
  const collect = left.reduce((n, v) => n + Math.max(0, v.balance ?? 0), 0);
  const next = day === today ? left[0]?.ref : undefined;
  const part = (d: string, o: Intl.DateTimeFormatOptions) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });

  return (
    <>
      {stale && (
        <p className="mb-5 rounded-lg border border-accent bg-white p-3">
          Last updated by the office {updated}. The office computer may be off, so call to check for changes. You can still send reports.
        </p>
      )}
      {late.length > 0 && (
        <details className="mb-5 rounded-xl border border-destructive/40 bg-white p-4" open={late.some(isOpen) && !left.length}>
          <summary className="cursor-pointer font-bold text-destructive">Earlier visits not closed ({late.length})</summary>
          <div className="mt-4 space-y-4">{late.map((v) => <Card key={v.ref} v={v} engineer={diary.name} today={today} reload={reload} />)}</div>
        </details>
      )}
      <nav aria-label="Day" className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {days.map((d) => {
          const n = visits.filter((v) => v.visit_date === d).length;
          const on = d === day;
          return (
            <button
              key={d}
              type="button"
              aria-pressed={on}
              aria-label={`${niceDate(d)}, ${n} visit${n === 1 ? "" : "s"}`}
              onClick={() => setPicked(d)}
              className={`flex min-w-[3.75rem] shrink-0 flex-col items-center rounded-xl border px-2 py-2 ${on ? "border-primary bg-primary text-white" : "border-border bg-white"}`}
            >
              <span className={`text-sm ${on ? "text-white/80" : "text-muted-foreground"}`}>{d === today ? "Today" : part(d, { weekday: "short" })}</span>
              <span className="text-xl font-bold leading-tight">{part(d, { day: "numeric" })}</span>
              <span className={`mt-1 grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-sm font-semibold ${n ? "bg-accent text-accent-foreground" : on ? "text-white/80" : "text-muted-foreground"}`}>{n}</span>
            </button>
          );
        })}
      </nav>
      <h2 className="text-xl font-bold">{niceDate(day)}</h2>
      <p className="mb-4 mt-1 text-muted-foreground">
        {list.length === 0 ? "No visits booked." : left.length === 0 ? "All visits done." : `${left.length} visit${left.length === 1 ? "" : "s"} left, ${gbp(collect)} to collect`}
      </p>
      {/* Every day stays on the page, so changing day never loses a report that is being written. */}
      {days.map((d) => (
        <div key={d} hidden={d !== day} className="space-y-4">
          {visits.filter((v) => v.visit_date === d).map((v) => <Card key={v.ref} v={v} engineer={diary.name} today={today} reload={reload} next={v.ref === next} />)}
        </div>
      ))}
      {!stale && <p className="mt-8 text-center text-sm text-muted-foreground">Updated {updated}</p>}
    </>
  );
}

function Steps({ going, arrived }: { going: boolean; arrived: boolean }) {
  const steps = [["On the way", going], ["Arrived", arrived], ["Finished", false]] as const;
  return (
    <ol role="status" aria-label={arrived ? "Arrived" : going ? "On the way" : "Not started"} className="mt-4 grid grid-cols-3 gap-2 text-sm">
      {steps.map(([name, done]) => (
        <li key={name} className={done ? "font-semibold text-green-800" : "text-muted-foreground"}>
          <span aria-hidden className={`mb-1.5 block h-1.5 rounded-full ${done ? "bg-green-700" : "bg-border"}`} />
          <span className="flex items-center gap-1">{done && <Check aria-hidden className="h-4 w-4" />}{name}</span>
        </li>
      ))}
    </ol>
  );
}

type Tab = "finish" | "part" | "away" | "cannot" | "newdate" | "note";
const TABS = [
  ["finish", "Repaired", Check, "bg-green-100 text-green-800"],
  ["part", "Needs parts", Package, "bg-amber-100 text-amber-900"],
  ["away", "Customer not at home", DoorClosed, "bg-amber-100 text-amber-900"],
  ["cannot", "Can't repair", TriangleAlert, "bg-red-100 text-red-800"],
  ["newdate", "Change the date", Calendar, "bg-sky-100 text-sky-900"],
  ["note", "Add a note", Pencil, "bg-secondary"],
] as const;
const SENT_AS = { away: "Not at home report sent", cannot: "Can't repair report sent", newdate: "New date sent to the office" };
const CHECKS = Object.entries(INSPECTION);

function Card({ v, engineer, today, reload, next = false }: { v: Visit; engineer: string; today: string; reload: () => Promise<void>; next?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState<Tab | null>(() => (Object.keys(readDraft(`${v.ref}:part`)).length ? "part" : Object.keys(readDraft(`${v.ref}:finish`)).length ? "finish" : null));
  const place = [v.address, v.postcode].filter(Boolean).join(", ");
  const closed = !isOpen(v);
  const arrived = !!v.arrived;
  const going = v.on_way || v.waiting === "way" || arrived;
  const late = v.visit_date < today;
  const box = usePhotos(v.ref);
  const folded = useRef(false);
  const [checks, setChecks] = useState<Draft>(() => readDraft(`${v.ref}:inspect`));
  function setCheck(name: string, value: string) {
    const now = { ...checks, [name]: value };
    setChecks(now);
    try {
      sessionStorage.setItem(`${DRAFT}${v.ref}:inspect`, JSON.stringify(now));
    } catch {
      /* storage unavailable: the inspection still goes with the report */
    }
  }

  async function mark(action: "way" | "here") {
    setBusy(true);
    setError("");
    try {
      await send({ action, ref: v.ref });
      if (action === "way" && v.phone) window.location.href = smsLink(v, onWayText(v, engineer));
    } catch (x) {
      setError((x as Error).message);
    }
    await reload();
    setBusy(false);
  }
  const row = (label: string, value: ReactNode) => value ? <div><dt className="text-sm text-muted-foreground">{label}</dt><dd className="whitespace-pre-line [overflow-wrap:anywhere]">{value}</dd></div> : null;
  // "Update job" opens a panel over the page. Its forms stay on the page while it is shut, so nothing typed is lost.
  const panel = useRef<HTMLDialogElement>(null);
  const [over, setOver] = useState(false);
  useEffect(() => {
    if (!over || closed) return; // a sent report takes the panel away
    if (!panel.current?.open) panel.current?.showModal();
    document.body.style.overflow = "hidden"; // the page behind stays still
    return () => { document.body.style.overflow = ""; };
  }, [over, closed]);
  const tab = open;
  const [unfolded, setUnfolded] = useState(next || going || late || !!open);
  if ((next || going) && !unfolded && !folded.current) setUnfolded(true);

  if (closed) {
    return (
      <article className="flex items-start gap-3 rounded-xl border border-border bg-white p-4">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-green-700 text-white"><Check aria-hidden className="h-5 w-5" /></span>
        <div>
          <h3 className="font-bold">{v.visit_time} {v.name}</h3>
          <p role="status">{v.waiting === "finish" ? "Report sent" : v.sentAs ? SENT_AS[v.sentAs] : "Part request sent"}</p>
          <p className="text-sm text-muted-foreground">Job {v.ref}. {v.sentAs === "newdate" ? "The visit moves when the office accepts the new date." : "It leaves your diary when the office collects it."}</p>
        </div>
      </article>
    );
  }
  if (!unfolded) {
    return (
      <button type="button" aria-expanded={false} onClick={() => setUnfolded(true)} className="flex w-full items-center gap-4 rounded-xl border border-border bg-white p-4 text-left">
        <span className="shrink-0 text-xl font-bold">{v.visit_time || "No time"}</span>
        <span className="min-w-0 flex-1"><span className="block truncate font-bold">{v.name || "No name"}</span><span className="block truncate text-muted-foreground">{[v.appliance, v.fault].filter(Boolean).join(": ")}</span><span className="block truncate text-sm text-muted-foreground">{[v.postcode, v.ref].filter(Boolean).join(", ")}</span></span>
        <ChevronDown aria-hidden className="h-5 w-5 shrink-0" />
      </button>
    );
  }
  return (
    <article className={`overflow-hidden rounded-xl border bg-white ${next ? "border-2 border-accent" : "border-border"}`}>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            {next && <p className="font-bold text-accent-ink">Next visit</p>}
            <p className="text-2xl font-bold leading-tight">{late ? niceDate(v.visit_date) : v.visit_time || "No time set"}</p>
          </div>
          <span className={`shrink-0 rounded-lg px-3 py-1.5 font-bold ${(v.balance ?? 0) > 0 ? "bg-primary text-white" : "bg-secondary"}`}>{owed(v)}</span>
        </div>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
          {v.visit_time && <span>Customer told {arrivalWindow(v.visit_time).replace("between ", "").replace(" and ", " to ")}</span>}
          {v.client && (
            <span className="inline-flex max-w-full items-center gap-1.5 font-semibold text-foreground [overflow-wrap:anywhere]">
              {v.client.toLowerCase() === "private" ? <House aria-hidden className="h-4 w-4 shrink-0" /> : <Building2 aria-hidden className="h-4 w-4 shrink-0" />}
              {v.client.toLowerCase() === "private" ? "Private job" : `Job for ${v.client}`}
            </span>
          )}
        </p>
        <h3 className="mt-3 text-lg font-bold">{v.name || "No name"}</h3>
        <p className="[overflow-wrap:anywhere]">{place || "Ask the office for the address"}</p>
        <div className="mt-3 flex gap-2">
          {place && <a className={`${BTN} flex-1`} target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/?api=1&travelmode=driving&dir_action=navigate&destination=${encodeURIComponent(place)}`}><Navigation aria-hidden className="h-5 w-5" />Navigate</a>}
          {v.phone && <a className={`${BTN} flex-1`} href={`tel:${v.phone.replace(/\s/g, "")}`}><Phone aria-hidden className="h-5 w-5" />Call</a>}
        </div>
        <div className="mt-2 empty:hidden">
        <p role="alert" className={error ? "my-3 font-medium text-destructive" : "sr-only"}>{error}</p>
        {!going && v.visit_date === today && <button type="button" className={`${MAIN} mb-2`} disabled={busy} onClick={() => void mark("way")}>{busy ? "Saving…" : v.phone ? "On the way, text the customer" : "On the way"}</button>}
        {going && !arrived && v.visit_date === today && <button type="button" className={`${MAIN} mb-2`} disabled={busy} onClick={() => void mark("here")}>{busy ? "Saving…" : "Arrived"}</button>}
        {going && !arrived && v.phone && (
          <div className="mb-2 grid grid-cols-2 gap-2">
            <a className={BTN} href={smsLink(v, onWayText(v, engineer))}><MessageSquare aria-hidden className="h-5 w-5" />Text again</a>
            <a className={BTN} target="_blank" rel="noopener noreferrer" href={`https://wa.me/${whatsapp(v.phone)}?text=${encodeURIComponent(onWayText(v, engineer))}`}><MessageCircle aria-hidden className="h-5 w-5" />WhatsApp</a>
          </div>
        )}
        </div>
        {v.visit_date === today && <Steps going={going} arrived={arrived} />}
        <dl className="mt-3 space-y-2 border-t border-border pt-3">
          {row("Appliance", [v.appliance, v.model].filter(Boolean).join(", "))}
          {row("Fault", v.fault)}
          {v.part && <div className="flex gap-3 rounded-lg bg-secondary p-3"><Package aria-hidden className="mt-0.5 h-5 w-5 shrink-0" /><div><dt className="text-sm text-muted-foreground">Bring this part</dt><dd className="font-semibold">{v.part}{!v.part_here && <span className="block font-normal">Not marked as arrived. Check with the office.</span>}</dd></div></div>}
          {row("Notes", v.notes)}
        </dl>
        <details className="mt-2">
          <summary className="flex min-h-11 cursor-pointer items-center font-semibold underline underline-offset-4">{v.contacts?.length ? `Job number and contact notes (${v.contacts.length})` : "Job number and phone"}</summary>
        <dl className="space-y-2">
          {!!v.contacts?.length && row("Contact with the customer", v.contacts.slice(-3).map((c) => `${new Date(c.at).toLocaleString("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" })}, ${c.text}`).join("\n"))}
          {row("Job number and phone", [v.ref, v.phone].filter(Boolean).join(", "))}
        </dl>
        </details>
      </div>
      <div className="border-t border-border bg-secondary/60 p-3">
        <button type="button" aria-haspopup="dialog" className={arrived || late ? MAIN : `${BTN} w-full`} onClick={() => setOver(true)}>Update job</button>
        {tab && <p className="mt-2 text-center text-sm text-muted-foreground">Started: {TABS.find(([k]) => k === tab)?.[1]}</p>}
      </div>
      <dialog
        ref={panel}
        aria-label={`Update job ${v.ref}`}
        onClose={(e) => e.target === panel.current && setOver(false)}
        onClick={(e) => e.target === panel.current && panel.current?.close()}
        className="fixed inset-x-0 bottom-0 top-auto m-0 mx-auto max-h-[92dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-2xl bg-white p-0 text-foreground backdrop:bg-black/60"
      >
        <div className="p-4 pb-8">
          <div className="sticky top-0 z-10 -mx-4 -mt-4 mb-3 flex items-start justify-between gap-3 bg-white px-4 pb-3 pt-4">
            <div className="min-w-0">
              <h2 className="text-xl font-bold leading-tight">Update job</h2>
              <p className="truncate text-sm text-muted-foreground">{v.ref}, {v.name || "no name"}</p>
            </div>
            <button type="button" aria-label="Close" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border" onClick={() => panel.current?.close()}><X aria-hidden className="h-5 w-5" /></button>
          </div>
          <div className="space-y-2.5">
            {TABS.map(([kind, name, Icon, colour]) => (
              <section key={kind} data-kind={kind} className={`scroll-mt-20 rounded-xl border ${tab === kind ? "border-2 border-accent" : "border-border"}`}>
                <h3>
                  <button type="button" aria-expanded={tab === kind} className="flex min-h-16 w-full items-center gap-3 px-3 py-2 text-left font-bold" onClick={(e) => { const row = e.currentTarget.closest("section"); setOpen(tab === kind ? null : kind); if (tab !== kind) sees(row); }}>
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${colour}`}><Icon aria-hidden className="h-5 w-5" /></span>
                    <span className="flex-1">{name}</span>
                    <ChevronDown aria-hidden className={`h-5 w-5 shrink-0 ${tab === kind ? "rotate-180" : ""}`} />
                  </button>
                </h3>
                <div hidden={tab !== kind} className="rounded-b-xl bg-secondary/60 p-2">
                  {(kind === "finish" || kind === "part") && <Report kind={kind} active={over && tab === kind} v={v} today={today} reload={reload} box={box} checks={checks} setCheck={setCheck} />}
                  {kind === "away" && <Away v={v} engineer={engineer} reload={reload} box={box} />}
                  {kind === "cannot" && <Cannot active={over && tab === "cannot"} v={v} reload={reload} box={box} />}
                  {kind === "newdate" && <NewDate v={v} today={today} reload={reload} />}
                  {kind === "note" && <Note v={v} reload={reload} />}
                </div>
              </section>
            ))}
          </div>
        </div>
      </dialog>
    </article>
  );
}

const BAD = ["Fail", "Voltage found", "Problem", "Fault", "At Risk", "Immediately Dangerous"];
const GOOD = ["Pass", "No voltage", "OK", "Safe"];
// One question on one line: the words on the left and a drop-down box on the right.
function Choice({ name, legend, options, value, onChange, plain = false }: { plain?: boolean; name: string; legend: string; options: string[]; value: string; onChange: (v: string) => void }) {
  const bad = BAD.includes(value) || (!plain && value === "No");
  const good = GOOD.includes(value) || (!plain && value === "Yes");
  return (
    <label className="flex items-center justify-between gap-3 font-medium leading-snug">
      <span className="min-w-0 flex-1">{legend}</span>
      <select name={name} required value={value} onChange={(e) => onChange(e.target.value)} className={`min-h-12 w-36 shrink-0 rounded-lg border bg-white px-2 text-base font-semibold ${bad ? "border-destructive text-destructive" : good ? "border-green-700 text-green-800" : "border-input"}`}>
        <option value="">Choose</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

const sees = (el: HTMLElement | null) => requestAnimationFrame(() => el?.scrollIntoView({ block: "start", behavior: "auto" }));

// One line of the job sheet. It opens in place, and shows a tick when everything in it is done.
function Step({ id, n, title, note, open, done, onOpen, next, busy = false, children }: { busy?: boolean; id: string; n: number; title: string; note?: string; open: boolean; done: boolean; onOpen: () => void; next?: () => void; children: ReactNode }) {
  return (
    <section data-step={id} className="scroll-mt-20 rounded-xl border border-border bg-white">
      <h4>
        <button type="button" aria-expanded={open} onClick={onOpen} className="flex min-h-14 w-full items-center gap-3 px-3 py-2 text-left">
          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 text-sm font-bold ${done ? "border-green-700 bg-green-700 text-white" : open ? "border-primary bg-primary text-white" : "border-input"}`}>{done ? <Check aria-label="Done" className="h-4 w-4" /> : n}</span>
          <span className="min-w-0 flex-1"><span className="block font-bold">{title}</span>{note && !open && <span className="block truncate text-sm font-normal text-muted-foreground">{note}</span>}</span>
          <ChevronDown aria-hidden className={`h-5 w-5 shrink-0 ${open ? "rotate-180" : ""}`} />
        </button>
      </h4>
      <div hidden={!open} className="space-y-3 px-3 pb-3 pt-1">
        {children}
        {next && <button type="button" className={`${BTN} w-full`} disabled={busy} onClick={next}>{busy ? "Checking the writing…" : "Next step"}</button>}
      </div>
    </section>
  );
}

// The office keeps the make and model together, for example "Bosch WAN28281GB".
function splitModel(both: string) {
  const m = /^([A-Za-z][A-Za-z&'-]+)\s+(\S.*)$/.exec(both.trim());
  return m ? { make: m[1], model: m[2] } : { make: "", model: both };
}

type When = "plate" | "before" | "after" | "door" | "calls";
// src is missing when the page reloaded: the photo has arrived, and only its small picture is kept.
type Photo = { key: string; when: When; small: string; blurry?: boolean; src?: string; id?: string };

function readPhotos(ref: string): Photo[] {
  try {
    return JSON.parse(sessionStorage.getItem(`${DRAFT}${ref}:photos`) ?? "[]");
  } catch {
    return [];
  }
}
function savePhotos(ref: string, photos: Photo[]) {
  try {
    const sent = photos.filter((p) => p.id).map(({ src: _src, ...p }) => p);
    if (sent.length) sessionStorage.setItem(`${DRAFT}${ref}:photos`, JSON.stringify(sent));
    else sessionStorage.removeItem(`${DRAFT}${ref}:photos`);
  } catch {
    /* storage unavailable: the photos still work until the page reloads */
  }
}

// Each photo is sent as soon as it is taken, so the ones from before a long repair are safe. Without a
// signal it waits here and goes with the report.
function usePhotos(ref: string) {
  const [photos, setPhotos] = useState<Photo[]>(() => readPhotos(ref));
  const [adding, setAdding] = useState(false);
  const [note, setNote] = useState("");
  const [plate, setPlate] = useState<Draft>(() => readDraft(`${ref}:plate`));
  const [reading, setReading] = useState(false);
  useEffect(() => savePhotos(ref, photos), [ref, photos]);
  // The website's AI reads the numbers from the photo. The engineer checks them, and can always type them instead.
  async function read(photo: string) {
    setReading(true);
    try {
      const answer = await send({ action: "read-plate", ref, photo });
      if (!answer.off) {
        const p = answer.plate;
        const found: Draft = p && (p.make || p.model || p.serial) ? { make: p.make, model: p.model, serial: p.serial } : { failed: "yes" };
        setPlate(found);
        sessionStorage.setItem(`${DRAFT}${ref}:plate`, JSON.stringify(found));
      }
    } catch {
      setPlate({ failed: "yes" });
    }
    setReading(false);
  }
  const upload = async (p: Photo) => {
    const id = p.id ?? (await send({ action: "photo", ref, jpeg: p.src!.slice(p.src!.indexOf(",") + 1) })).id!;
    setPhotos((all) => all.map((x) => (x.key === p.key ? { ...x, id } : x)));
    return id;
  };
  async function add(when: When, files: FileList | null) {
    const chosen = [...(files ?? [])];
    if (!chosen.length) return;
    const room = MAX_PHOTOS[when] - photos.filter((p) => p.when === when).length;
    setNote(chosen.length > room ? `You can send up to ${MAX_PHOTOS[when]} photos here.` : "");
    setAdding(true);
    for (const file of chosen.slice(0, room)) {
      try {
        const photo: Photo = { key: crypto.randomUUID(), when, ...(await prepare(file)) };
        setPhotos((all) => [...all, photo]);
        // A short drop in signal is common, so try three times. After that the photo goes with the report.
        let id: string | undefined;
        for (const wait of [0, 1500, 4000]) {
          if (wait) await new Promise((ok) => setTimeout(ok, wait));
          id = await upload(photo).catch(() => undefined);
          if (id) break;
        }
        if (when === "plate" && id) void read(id);
      } catch (x) {
        setNote((x as Error).message);
      }
    }
    setAdding(false);
  }
  return {
    photos, adding, note, add, upload, plate, reading,
    remove: (key: string) => setPhotos((all) => all.filter((x) => x.key !== key)),
    // The website no longer has them: send again the ones still held here, and drop the rest.
    forget: () => setPhotos((all) => all.filter((p) => p.src).map((p) => ({ ...p, id: undefined }))),
  };
}
type Photos = ReturnType<typeof usePhotos>;

function PhotoBox({ when, title, help, box, disabled = false }: { when: When; title: string; help?: string; box: Photos; disabled?: boolean }) {
  const mine = box.photos.filter((p) => p.when === when);
  return (
    <div className="space-y-3">
      {help && <p className="text-muted-foreground">{help}</p>}
      {mine.length > 0 && (
        <ul className="grid grid-cols-3 gap-2">
          {mine.map((p, i) => (
            <li key={p.key} className="relative">
              <img src={p.small} alt={`${title}, photo ${i + 1}`} className={`aspect-square w-full rounded-lg border border-border object-cover ${p.id ? "" : "opacity-60"}`} />
              {p.blurry && <span className="absolute inset-x-0 bottom-0 rounded-b-lg bg-red-700 py-1 text-center text-sm font-semibold text-white">Blurry?</span>}
              {!p.id && !p.blurry && !box.adding && <span className="absolute inset-x-0 bottom-0 rounded-b-lg bg-primary py-1 text-center text-sm font-semibold text-white">Waiting to send</span>}
              {p.id && !p.blurry && <span className="absolute bottom-1 left-1 grid h-6 w-6 place-items-center rounded-full bg-green-700 text-white"><Check aria-label="Sent" className="h-4 w-4" /></span>}
              <button type="button" disabled={disabled || box.adding} aria-label={`Remove photo ${i + 1}`} className="absolute right-0 top-0 grid h-11 w-11 place-items-center" onClick={() => box.remove(p.key)}>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-white"><X aria-hidden className="h-4 w-4" /></span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {mine.some((p) => p.blurry) && <p role="status" className="font-medium text-destructive">A photo looks blurry. Hold the phone still, tap the screen to focus, then take it again and remove the blurry one.</p>}
      {!box.adding && mine.some((p) => !p.id) && <p role="status">No signal for this picture yet. Keep this page open: it goes with your report.</p>}
      {when === "plate" && (
        <div role="status">
          {box.reading && <p className="font-medium">Reading the manufacturer, model and serial number…</p>}
          {!box.reading && (box.plate.make || box.plate.model || box.plate.serial) && <p className="font-medium">Filled in from the photo by AI. Check every character against the plate.</p>}
          {!box.reading && box.plate.failed && <p>The numbers could not be read. Take a closer, sharper photo or type them below.</p>}
        </div>
      )}
      {mine.length < MAX_PHOTOS[when] && (
        <label className={`${BTN} w-full cursor-pointer focus-within:outline-2 focus-within:outline-ring`}>
          <Camera aria-hidden className="h-5 w-5" />{box.adding ? "Adding…" : mine.length ? "Add more" : when === "plate" ? "Photograph the rating plate" : when === "door" ? "Photograph the front door" : when === "calls" ? "Add the call log screenshot" : "Add photos"}
          <input type="file" accept="image/*" multiple className="sr-only" disabled={disabled || box.adding} onChange={(e) => { const input = e.currentTarget; void box.add(when, input.files).then(() => (input.value = "")); }} />
        </label>
      )}
      <p role="status" className={box.note ? "font-medium text-accent-ink" : "sr-only"}>{box.note}</p>
    </div>
  );
}

function Report({ kind, active, v, today, reload, box, checks, setCheck }: { kind: "finish" | "part"; active: boolean; v: Visit; today: string; reload: () => Promise<void>; box: Photos; checks: Draft; setCheck: (name: string, value: string) => void }) {
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const key = `${v.ref}:${kind}`;
  const [draft] = useState(() => readDraft(key));
  const [picks, setPicks] = useState<Draft>({ result: draft.result ?? "", visual: draft.visual ?? "", fuse: draft.fuse ?? "", volt: draft.volt ?? "", cls: draft.cls ?? "", socket: draft.socket ?? "", usesgas: draft.usesgas ?? "", drum: draft.drum ?? "", recall: draft.recall ?? "", special: draft.special ?? "", regas: draft.regas ?? "", refrigerant: draft.refrigerant ?? "", registered: draft.registered ?? "", flue: draft.flue ?? "", air: draft.air ?? "", tight: draft.tight ?? "", run: draft.run ?? "", gasresult: draft.gasresult ?? "", tested: draft.tested ?? "", paidnow: draft.paidnow ?? "", method: draft.method ?? "", amount: draft.amount ?? (v.balance && v.balance > 0 ? String(v.balance) : "") });
  const pick = (name: string) => ({ name, value: picks[name], onChange: (x: string) => setPicks((p) => ({ ...p, [name]: x })) });
  const known = splitModel(v.model);
  const [make, setMake] = useState(draft.make ?? (box.plate.make || known.make));
  const [model, setModel] = useState(draft.model ?? (box.plate.model || known.model));
  const [serial, setSerial] = useState(draft.serial ?? box.plate.serial ?? "");
  // Fills in what the plate says, but never replaces something the engineer typed.
  const { make: plateMake, model: plateModel, serial: plateSerial } = box.plate;
  const [filled, setFilled] = useState({ make: plateMake, model: plateModel, serial: plateSerial });
  if (plateMake !== filled.make || plateModel !== filled.model || plateSerial !== filled.serial) {
    if (plateMake && (!make || make === known.make || make === filled.make)) setMake(plateMake);
    if (plateModel && (!model || model === known.model || model === filled.model)) setModel(plateModel);
    if (plateSerial && (!serial || serial === filled.serial)) setSerial(plateSerial);
    setFilled({ make: plateMake, model: plateModel, serial: plateSerial });
  }
  const finish = kind === "finish";
  const { result, cls } = picks;
  const hasDrum = finish && /washing|dryer/i.test(v.appliance);
  const cools = finish && /fridge|freezer|refrigerat|cooler/i.test(v.appliance);
  const gas = finish && picks.usesgas === "Yes";
  const [readings, setReadings] = useState<Draft>({ insulation: draft.insulation ?? "", touch: draft.touch ?? "", leak: draft.leak ?? "", volts: draft.volts ?? "", amps: draft.amps ?? "", cal: draft.cal ?? "" });
  const typed = (name: string) => ({ name, value: readings[name], onChange: (e: { target: { value: string } }) => setReadings((r) => ({ ...r, [name]: e.target.value })) });
  const value = (name: string) => (readings[name].trim() ? Number(readings[name].replace(/[<>\s]/g, "")) : NaN);
  // The usual limits. Some appliances may differ, so a reading outside them needs a reason and doesn't stop the report.
  const least = cls === "Class II" ? 2 : 1;
  const odd = [
    value("insulation") < least && `Insulation is usually at least ${least} MΩ for ${cls || "Class I"}. Heating appliances can read lower.`,
    value("touch") > 0.5 && "Touch current is usually no more than 0.5 mA.",
    value("leak") > 3.5 && "Protective conductor current is usually no more than 3.5 mA.",
    readings.cal && readings.cal < today && "The tester's calibration date has passed.",
  ].filter(Boolean) as string[];
  // Advice about the supply and the fuse. It is about the home or the plug, so it never questions the test result.
  const rated = parseInt(picks.fuse) || 13;
  const supply = [
    (value("volts") < 216 || value("volts") > 253) && "The supply is usually between 216 and 253 volts. Check the reading, and tell the customer if it stays outside that.",
    picks.fuse !== "No plug" && value("amps") > rated && `That is more than ${/^\d/.test(picks.fuse) ? `the ${rated} A fuse` : "a 13 A plug"} should carry. Check the fuse and the fault.`,
  ].filter(Boolean) as string[];
  const paid = picks.paidnow === "Yes";
  const checked = CHECKS.filter(([k]) => checks[k]).length;

  const [parts, setParts] = useState<PartRow[]>(() => {
    try {
      const saved = JSON.parse(readDraft(`${v.ref}:parts`).rows ?? "[]") as PartRow[];
      return saved.length ? saved : [NO_PART];
    } catch {
      return [NO_PART];
    }
  });
  function saveParts(rows: PartRow[]) {
    setParts(rows);
    try {
      sessionStorage.setItem(`${DRAFT}${v.ref}:parts`, JSON.stringify({ rows: JSON.stringify(rows) }));
    } catch {
      /* storage unavailable: the parts still go with the request */
    }
  }
  const setPart = (i: number, change: Partial<PartRow>) => saveParts(parts.map((p, n) => (n === i ? { ...p, ...change } : p)));
  const total = parts.reduce((n, p) => n + (Number(p.cost) || 0) * (Number(p.qty) || 0), 0);

  // Steps: a step is done when nothing in it is still missing.
  const form = useRef<HTMLFormElement>(null);
  const [done, setDone] = useState<string>("");
  const [step, setStep] = useState(finish ? "plate" : "part");
  const [, redraw] = useState(0);
  const has = (when: When) => box.photos.some((p) => p.when === when);
  const need: Record<string, boolean> = finish ? { plate: has("plate"), before: has("before"), after: has("after") } : {};
  const sections = () => [...(form.current?.querySelectorAll<HTMLElement>("[data-step]") ?? [])];
  const isDone = (el: HTMLElement) => need[el.dataset.step!] !== false && !el.querySelector(":is(input, select, textarea):invalid");
  useEffect(() => {
    const now = sections().filter(isDone).map((el) => el.dataset.step).join();
    if (now !== done) {
      setDone(now);
      setError(""); // the message about what is missing is out of date
    }
  });
  const finished = done ? done.split(",") : [];
  const writing = useWriting(v.ref);
  const wrote = (k: "found" | "work" | "extra") => (form.current?.elements.namedItem(k) as HTMLTextAreaElement | null)?.value ?? "";
  const rewrite = (k: "found" | "work" | "extra") => (text: string) => {
    (form.current!.elements.namedItem(k) as HTMLTextAreaElement).value = text;
    saveDraft(key, form.current!);
  };
  // True when the writing can go. If not, it opens the step to look at.
  async function reads(all: boolean) {
    const first = await writing.check({ found: wrote("found"), work: wrote("work"), extra: wrote("extra"), ...(all ? { note: checks.note ?? "" } : {}) });
    if (first) fail(first.field === "note" && finish ? "inspect" : "repair", LOOK[first.level]);
    else setError("");
    return !first;
  }
  const show = (id: string) => {
    setStep(id);
    if (id) sees(form.current?.querySelector(`[data-step="${id}"]`) ?? null);
  };
  function fail(id: string, message: string) {
    setError(message);
    show(id);
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const missing = sections().filter((el) => !isDone(el));
    if (missing.length) {
      const names = missing.map((el) => el.querySelector("h4 .font-bold:not(.grid)")?.textContent?.toLowerCase());
      return fail(missing[0].dataset.step!, `Still to complete: ${names.join(", ")}.`);
    }
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? "").trim();
    const number = (k: string) => Number(text(k).replace(/[£,\s]/g, ""));
    if (finish && !(number("price") >= 0)) return fail("payment", "Enter the price as a number, for example 75.");
    if (finish && paid && !(number("amount") > 0)) return fail("payment", "Enter how much the customer paid, for example 75.");
    const reading = /^([<>]?\d{1,5}(\.\d{1,3})?)?$/;
    if (finish && !["earth", "insulation", "loop", "loop2", "touch", "leak", "volts", "amps", "watts"].every((k) => reading.test(text(k)))) return fail("safety", "Enter the test readings as numbers, for example 0.08 or >200.");
    if (finish && result === "Pass" && text("visual") !== "Pass") return fail("safety", "A Pass needs the plug, cable and casing check to pass too.");
    if (finish && result === "Pass" && text("volt") === "Voltage found") return fail("safety", "Voltage was found on the casing, so this can't be a Pass.");
    if (gas && picks.registered !== "Yes") return fail("safety", "Only a Gas Safe registered engineer can finish this job. Call the office.");
    if (gas && picks.gasresult === "Safe" && ["flue", "air", "tight", "run"].some((k) => picks[k] === "Problem")) return fail("safety", "A gas check has a problem, so the appliance can't be marked Safe.");
    setError("");
    if (!(await reads(true))) return;
    try {
      // Photos that already arrived keep their id, so only the rest are sent now. They go in order: rating plate, before, after.
      const chosen = (["plate", "before", "after"] as const).flatMap((w) => box.photos.filter((p) => p.when === w));
      const ids: string[] = [];
      for (const [i, photo] of chosen.entries()) {
        if (!photo.id) setBusy(`Sending photo ${i + 1} of ${chosen.length}…`);
        ids.push(await box.upload(photo));
      }
      setBusy("Sending report…");
      const report = { ref: v.ref, make: text("make"), model: text("model"), serial: text("serial"), found: text("found"), work: text("work"), parts: text("parts"), tested: text("tested"), recall: text("recall"), drum: text("drum"), regas: text("regas"), refrigerant: text("refrigerant"), grams: text("grams"), extra: text("extra"), inspection: Object.values(checks).some(Boolean) ? { checks: Object.fromEntries(CHECKS.map(([k]) => [k, checks[k] ?? ""])), note: checks.note ?? "" } : undefined, photos: ids, plate: chosen.filter((p) => p.when === "plate").length, before: chosen.filter((p) => p.when === "before").length };
      await send(finish
        ? { action: "finish", ...report, price: number("price"), amount: paid ? number("amount") : 0, method: paid ? text("method") : "Cash", date: text("date"), electrical: { result, visual: text("visual"), earth: text("earth"), insulation: text("insulation"), fuse: text("fuse"), volt: text("volt"), why: text("why"), cls: text("cls"), socket: text("socket"), loop: text("loop"), loop2: text("loop2"), touch: text("touch"), leak: text("leak"), volts: text("volts"), amps: text("amps"), watts: text("watts"), tester: text("tester"), cal: text("cal") }, gas: gas ? { licence: text("licence"), flue: text("flue"), air: text("air"), tight: text("tight"), run: text("run"), reading: text("gasreading"), result: text("gasresult"), note: text("gasnote") } : undefined }
        : { action: "part", ...report, part: parts.map((p) => `${Number(p.qty) > 1 ? `${p.qty} x ` : ""}${p.name.trim()}${p.number.trim() ? ` (${p.number.trim()})` : ""}`).join(", ").slice(0, 200), part_due: text("part_due"), special: picks.special === "Yes", quote: parts.map((p) => ({ name: p.name, number: p.number, cost: p.cost.trim() ? Number(p.cost) : null, qty: Number(p.qty) })) });
      clearDrafts(`${v.ref}:`);
      await reload();
    } catch (x) {
      setError((x as Error).message);
      const status = (x as { status?: number }).status;
      if (status === 400) box.forget();
      if (status === 401 || status === 409) await reload();
    }
    setBusy("");
  }

  const label = "block font-medium";
  const count = (when: When) => {
    const n = box.photos.filter((p) => p.when === when).length;
    return n ? `${n} picture${n === 1 ? "" : "s"}` : "";
  };
  return (
    <form ref={form} method="post" noValidate onSubmit={submit} onInput={(e) => { saveDraft(key, e.currentTarget); redraw((n) => n + 1); }} className="space-y-2">
      {finish ? (
        <>
          <Step id="plate" n={1} title="Rating plate" note={[make, model].filter(Boolean).join(" ")} open={step === "plate"} done={finished.includes("plate")} onOpen={() => setStep(step === "plate" ? "" : "plate")} next={() => show("before")}>
            {active && <PhotoBox when="plate" title="Rating plate" help="Get close, hold still and make sure every number can be read." box={box} />}
        <label className={label}>Manufacturer<input name="make" required={finish} placeholder="For example Bosch" maxLength={30} value={make} onChange={(e) => setMake(e.target.value)} className={FIELD} /></label>
        <label className={label}>Model number<input name="model" required={finish} maxLength={80} value={model} onChange={(e) => setModel(e.target.value)} className={FIELD} /></label>
        <label className={label}>Serial number<input name="serial" required={finish} placeholder={finish ? "Write Not readable if worn off" : undefined} maxLength={60} value={serial} onChange={(e) => setSerial(e.target.value)} className={FIELD} /></label>
          </Step>
          <Step id="before" n={2} title="Before pictures" note={count("before")} open={step === "before"} done={finished.includes("before")} onOpen={() => setStep(step === "before" ? "" : "before")} next={() => show("inspect")}>
            {active && <PhotoBox when="before" title="Before the repair" help={`The appliance and the fault. Up to ${MAX_PHOTOS.before}.`} box={box} />}
          </Step>
          <Step id="inspect" n={3} title="General inspection" note={`${checked} of ${CHECKS.length} checked`} open={step === "inspect"} done={finished.includes("inspect")} onOpen={() => setStep(step === "inspect" ? "" : "inspect")} next={() => show("repair")}>
            {CHECKS.map(([k, name]) => <Choice key={k} name={`${v.ref}-${k}`} legend={name} options={["OK", "Problem", "N/A"]} value={checks[k] ?? ""} onChange={(x) => setCheck(k, x)} />)}
            <label className={label}>Notes and advice given<textarea rows={2} maxLength={1000} value={checks.note ?? ""} onChange={(e) => { setCheck("note", e.target.value); writing.clear("note"); }} className={FIELD} /></label>
            <Advice writing={writing} field="note" use={(text) => setCheck("note", text)} />
          </Step>
          <Step id="repair" n={4} title="Fault and repair" open={step === "repair"} done={finished.includes("repair")} onOpen={() => setStep(step === "repair" ? "" : "repair")} next={() => void reads(false).then((ok) => ok && show("safety"))} busy={writing.checking}>
        <label className={label}>Fault found<textarea name="found" rows={2} required maxLength={1000} defaultValue={draft.found} onChange={() => writing.clear("found")} className={FIELD} /></label>
        <Advice writing={writing} field="found" use={rewrite("found")} />
        <label className={label}>{finish ? "Work done" : "Work done so far"}<textarea name="work" rows={2} required={finish} maxLength={2000} defaultValue={draft.work} onChange={() => writing.clear("work")} className={FIELD} /></label>
        <Advice writing={writing} field="work" use={rewrite("work")} />
        {finish && <label className={label}>Parts fitted<input name="parts" required placeholder="Write None if no parts" maxLength={200} defaultValue={draft.parts ?? v.part} className={FIELD} /></label>}
        {hasDrum && <Choice {...pick("drum")} legend="Drum changed?" options={["Yes", "No"]} plain />}
        {cools && <Choice {...pick("regas")} legend="Regassed?" options={["Yes", "No"]} plain />}
        {cools && picks.regas === "Yes" && (
          <>
            <p className="rounded-lg bg-secondary p-3 font-medium">Only if you are certified to handle refrigerant. R600a is flammable: keep flames and sparks away and air the room.</p>
            <Choice {...pick("refrigerant")} legend="Refrigerant" options={["R600a", "R134a", "Other"]} plain />
            <label className={label}>Amount put in (grams)<input name="grams" inputMode="decimal" required pattern="[0-9]{1,4}([.][0-9])?" title="A number of grams, for example 55" maxLength={6} placeholder="55" defaultValue={draft.grams} className={FIELD} /></label>
          </>
        )}
        {finish && <Choice {...pick("tested")} legend="Tested and working" options={["Yes", "No"]} />}
        {finish && <Choice {...pick("recall")} legend="Recall? Same fault came back" options={["Yes", "No"]} plain />}
            <label className={label}>Extra information, only the office sees this<textarea name="extra" rows={2} maxLength={1000} placeholder="Parking, access, advice, anything to remember" defaultValue={draft.extra} onChange={() => writing.clear("extra")} className={FIELD} /></label>
        <Advice writing={writing} field="extra" use={rewrite("extra")} />
          </Step>
          <Step id="safety" n={5} title="Safety tests" note={result && `Electrical: ${result}`} open={step === "safety"} done={finished.includes("safety")} onOpen={() => setStep(step === "safety" ? "" : "safety")} next={() => show("after")}>
            <h5 className="text-lg font-bold">Electrical</h5>
          <p className="text-sm text-muted-foreground">Do the tests in the order shown and write each reading.</p>
          <Choice {...pick("result")} legend="Result" options={["Pass", "Fail", "Not tested"]} />
          {v.appliance.toLowerCase().includes("microwave") && <p className="rounded-lg bg-red-50 p-3 font-semibold text-red-800">Never run a microwave with its cover off. It holds about 4,000 volts inside.</p>}
          {result !== "Not tested" && (
            <>
              <Choice {...pick("socket")} legend="1. Socket earth and polarity" options={["OK", "Fault", "Not tested"]} />
              {picks.socket === "Fault" && <p role="alert" className="rounded-lg bg-red-50 p-3 font-semibold text-red-800">Don't carry on. Tell the customer the socket needs an electrician first, then call the office.</p>}
              <Choice {...pick("cls")} legend="2. Type of appliance" options={["Class I", "Class II"]} />
              <p className="text-sm text-muted-foreground">Class I has an earth. Class II is double insulated and shows a square inside a square.</p>
              <Choice {...pick("visual")} legend="3. Plug, cable and casing" options={["Pass", "Fail"]} />
              <div className="space-y-3">
                {cls !== "Class II" && <label className={label}>4. Earth (Ω)<input name="earth" required={result === "Pass"} maxLength={10} placeholder="0.08" defaultValue={draft.earth} className={FIELD} /></label>}
                <fieldset className="space-y-2 rounded-lg border border-border p-3">
                  <legend className="px-1 font-semibold">5. Insulation and earth loop (ELI)</legend>
                  <div className="grid grid-cols-3 items-end gap-2">
                    <label className={label}>Insulation (MΩ)<input {...typed("insulation")} required={result === "Pass"} maxLength={10} placeholder=">200" className={FIELD} /></label>
                    <label className={label}>ELI 1 (Ω)<input name="loop" maxLength={10} placeholder="0.45" defaultValue={draft.loop} className={FIELD} /></label>
                    <label className={label}>ELI 2 (Ω)<input name="loop2" maxLength={10} placeholder="0.45" defaultValue={draft.loop2} className={FIELD} /></label>
                  </div>
                </fieldset>
              </div>
              <div className="grid grid-cols-2 items-end gap-3">
                <label className={label}>6. Touch current (mA)<input {...typed("touch")} maxLength={10} placeholder="0.10" className={FIELD} /></label>
                {cls !== "Class II" && <label className={label}>Earth leakage (mA)<input {...typed("leak")} maxLength={10} placeholder="0.50" className={FIELD} /></label>}
              </div>
              <p className="text-sm text-muted-foreground">Leave the currents empty if your tester can't measure them.</p>
              <fieldset className="space-y-2 rounded-lg border border-border p-3">
                <legend className="px-1 font-semibold">7. Running readings, if measured</legend>
                <div className="grid grid-cols-3 items-end gap-2">
                  <label className={label}>Voltage (V)<input {...typed("volts")} inputMode="decimal" maxLength={10} placeholder="235" className={FIELD} /></label>
                  <label className={label}>Current (A)<input {...typed("amps")} inputMode="decimal" maxLength={10} placeholder="8.5" className={FIELD} /></label>
                  <label className={label}>Power (W)<input name="watts" inputMode="decimal" maxLength={10} placeholder="2000" defaultValue={draft.watts} className={FIELD} /></label>
                </div>
                <p className="text-sm text-muted-foreground">Use a plug-in meter with the covers on, while the appliance is running.</p>
                {supply.map((x) => <p key={x} role="status" className="font-medium text-accent-ink">{x}</p>)}
              </fieldset>
              <Choice {...pick("fuse")} legend="8. Plug fuse" options={["3A", "5A", "13A", "No plug"]} />
              <Choice {...pick("volt")} legend="9. Volt stick on the casing" options={["No voltage", "Voltage found", "Not used"]} />
              {picks.volt === "Voltage found" && <p role="alert" className="rounded-lg bg-red-50 p-3 font-semibold text-red-800">Stop. Turn it off at the socket or the fuse box, keep everyone away from it, then call the office.</p>}
              <p className="text-sm text-muted-foreground">A volt stick is only a quick check. Before touching any wiring, prove it is dead with a two-pole tester.</p>
              <label className={label}>Tester used, make and serial number<input name="tester" required maxLength={80} defaultValue={draft.tester} className={FIELD} /></label>
              <label className={label}>Calibration due, if known<input type="date" {...typed("cal")} className={FIELD} /></label>
              {odd.length > 0 && (
                <div role="status" className="rounded-lg border border-accent p-3">
                  {odd.map((o) => <p key={o} className="font-medium">{o}</p>)}
                  {result === "Pass" && <label className={`${label} mt-2`}>Why it is still a Pass<input name="why" required maxLength={300} defaultValue={draft.why} className={FIELD} /></label>}
                </div>
              )}
            </>
          )}
          {(result === "Fail" || result === "Not tested") && <label className={label}>{result === "Fail" ? "What failed" : "Why it was not tested"}<input name="why" required maxLength={300} defaultValue={draft.why} className={FIELD} /></label>}
          {result === "Fail" && <p role="alert" className="rounded-lg bg-red-50 p-3 font-semibold text-red-800">Unplug or isolate the appliance. Tell the customer not to use it, then call the office.</p>}
            <h5 className="border-t border-border pt-4 text-lg font-bold">Gas</h5>
          <Choice {...pick("usesgas")} legend="Does this appliance use gas?" options={["No", "Yes"]} plain />
          {gas && (
            <>
              <Choice {...pick("registered")} legend="Are you Gas Safe registered for this type of appliance?" options={["Yes", "No"]} />
              {picks.registered === "No" && <p role="alert" className="rounded-lg bg-red-50 p-3 font-semibold text-red-800">Stop. It is against the law to work on it. Leave the gas parts alone and call the office.</p>}
              {picks.registered === "Yes" && (
                <>
                  <label className={label}>Your Gas Safe licence number<input name="licence" inputMode="numeric" required pattern="[0-9]{5,8}" title="The number on your Gas Safe ID card" maxLength={8} defaultValue={draft.licence} className={FIELD} /></label>
                  <Choice {...pick("tight")} legend="Gas tightness, no leaks" options={["OK", "Problem"]} />
                  <Choice {...pick("flue")} legend="Flue working" options={["OK", "Problem", "N/A"]} />
                  <Choice {...pick("air")} legend="Air supply and ventilation" options={["OK", "Problem"]} />
                  <label className={label}>Operating pressure, heat input or combustion reading<input name="gasreading" required maxLength={100} placeholder="For example 20 mbar" defaultValue={draft.gasreading} className={FIELD} /></label>
                  <Choice {...pick("run")} legend="Flames, controls and flame safety device" options={["OK", "Problem"]} />
                  <Choice {...pick("gasresult")} legend="Gas result" options={["Safe", "At Risk", "Immediately Dangerous"]} />
                  {picks.gasresult && picks.gasresult !== "Safe" && <p role="alert" className="rounded-lg bg-red-50 p-3 font-semibold text-red-800">Follow the unsafe situations procedure. Tell the customer not to use it, label it, and call the office before you leave.</p>}
                  <label className={label}>Gas notes<textarea name="gasnote" rows={2} required={!!picks.gasresult && picks.gasresult !== "Safe"} maxLength={500} defaultValue={draft.gasnote} className={FIELD} /></label>
                </>
              )}
            </>
          )}
          </Step>
          <Step id="after" n={6} title="After pictures" note={count("after")} open={step === "after"} done={finished.includes("after")} onOpen={() => setStep(step === "after" ? "" : "after")} next={() => show("payment")}>
            {active && <PhotoBox when="after" title="After the repair" help={`The new part fitted and the appliance working. Up to ${MAX_PHOTOS.after}.`} box={box} />}
          </Step>
          <Step id="payment" n={7} title="Payment" note={owed(v)} open={step === "payment"} done={finished.includes("payment")} onOpen={() => setStep(step === "payment" ? "" : "payment")}>
            <label className={label}>Total price (£)<input name="price" inputMode="decimal" required defaultValue={draft.price ?? v.price ?? ""} className={FIELD} /></label>
            <Choice {...pick("paidnow")} legend="Has the customer paid you today?" options={["Yes", "No"]} plain />
            {paid && <label className={label}>Amount paid (£)<input name="amount" inputMode="decimal" required value={picks.amount} onChange={(e) => pick("amount").onChange(e.target.value)} className={FIELD} /></label>}
            {paid && <Choice {...pick("method")} legend="Paid by" options={["Cash", "Card", "Bank transfer"]} plain />}
            {v.visit_date < today ? <label className={label}>Finished on<input type="date" name="date" required max={today} defaultValue={draft.date ?? v.visit_date} className={FIELD} /></label> : <input type="hidden" name="date" value={today} />}
          </Step>
        </>
      ) : (
        <>
          <Step id="part" n={1} title="Parts needed" note={parts.map((p) => p.name).filter(Boolean).join(", ")} open={step === "part"} done={finished.includes("part")} onOpen={() => setStep(step === "part" ? "" : "part")} next={() => show("repair")}>
          {parts.map((p, i) => (
            <fieldset key={i} className="space-y-3 rounded-lg border border-border p-3">
              <legend className="px-1 font-semibold">Part {i + 1}</legend>
              <label className={label}>What it is<input required maxLength={80} placeholder="For example drain pump" value={p.name} onChange={(e) => setPart(i, { name: e.target.value })} className={FIELD} /></label>
              <label className={label}>Part number, if known<input maxLength={40} value={p.number} onChange={(e) => setPart(i, { number: e.target.value })} className={FIELD} /></label>
              <div className="grid grid-cols-2 gap-3">
                <label className={label}>Price each (£)<input inputMode="decimal" pattern="[0-9]{1,5}([.][0-9]{1,2})?" placeholder="If known" value={p.cost} onChange={(e) => setPart(i, { cost: e.target.value })} className={FIELD} /></label>
                <label className={label}>How many<input inputMode="numeric" required pattern="([1-9]|1[0-9]|20)" value={p.qty} onChange={(e) => setPart(i, { qty: e.target.value })} className={FIELD} /></label>
              </div>
              {parts.length > 1 && <button type="button" className="min-h-11 font-semibold text-destructive underline underline-offset-4" onClick={() => saveParts(parts.filter((_, n) => n !== i))}>Remove part {i + 1}</button>}
            </fieldset>
          ))}
          {parts.length < 8 && <button type="button" className={`${BTN} w-full`} onClick={() => saveParts([...parts, NO_PART])}>Add another part</button>}
          {total > 0 && <p className="font-semibold">Parts total: {gbp(total)}</p>}
          <label className={label}>Expected date, if known<input type="date" name="part_due" min={today} defaultValue={draft.part_due} className={FIELD} /></label>
          <Choice {...pick("special")} legend="Special order, can't be returned?" options={["Yes", "No"]} plain />
          </Step>
          <Step id="repair" n={2} title="What you found" open={step === "repair"} done={finished.includes("repair")} onOpen={() => setStep(step === "repair" ? "" : "repair")} next={() => void reads(false).then((ok) => ok && show("plate"))} busy={writing.checking}>
        <label className={label}>Fault found<textarea name="found" rows={2} required maxLength={1000} defaultValue={draft.found} onChange={() => writing.clear("found")} className={FIELD} /></label>
        <Advice writing={writing} field="found" use={rewrite("found")} />
        <label className={label}>{finish ? "Work done" : "Work done so far"}<textarea name="work" rows={2} required={finish} maxLength={2000} defaultValue={draft.work} onChange={() => writing.clear("work")} className={FIELD} /></label>
        <Advice writing={writing} field="work" use={rewrite("work")} />
        {finish && <label className={label}>Parts fitted<input name="parts" required placeholder="Write None if no parts" maxLength={200} defaultValue={draft.parts ?? v.part} className={FIELD} /></label>}
        {hasDrum && <Choice {...pick("drum")} legend="Drum changed?" options={["Yes", "No"]} plain />}
        {cools && <Choice {...pick("regas")} legend="Regassed?" options={["Yes", "No"]} plain />}
        {cools && picks.regas === "Yes" && (
          <>
            <p className="rounded-lg bg-secondary p-3 font-medium">Only if you are certified to handle refrigerant. R600a is flammable: keep flames and sparks away and air the room.</p>
            <Choice {...pick("refrigerant")} legend="Refrigerant" options={["R600a", "R134a", "Other"]} plain />
            <label className={label}>Amount put in (grams)<input name="grams" inputMode="decimal" required pattern="[0-9]{1,4}([.][0-9])?" title="A number of grams, for example 55" maxLength={6} placeholder="55" defaultValue={draft.grams} className={FIELD} /></label>
          </>
        )}
        {finish && <Choice {...pick("tested")} legend="Tested and working" options={["Yes", "No"]} />}
        {finish && <Choice {...pick("recall")} legend="Recall? Same fault came back" options={["Yes", "No"]} plain />}
            <label className={label}>Extra information, only the office sees this<textarea name="extra" rows={2} maxLength={1000} placeholder="Parking, access, advice, anything to remember" defaultValue={draft.extra} onChange={() => writing.clear("extra")} className={FIELD} /></label>
        <Advice writing={writing} field="extra" use={rewrite("extra")} />
          </Step>
          <Step id="plate" n={3} title="Pictures and appliance, if you can" note={[make, model].filter(Boolean).join(" ")} open={step === "plate"} done={has("plate") || has("before")} onOpen={() => setStep(step === "plate" ? "" : "plate")}>
            {active && <PhotoBox when="plate" title="Rating plate" help="The rating plate helps the office order the right part." box={box} />}
        <label className={label}>Manufacturer<input name="make" required={finish} placeholder="For example Bosch" maxLength={30} value={make} onChange={(e) => setMake(e.target.value)} className={FIELD} /></label>
        <label className={label}>Model number<input name="model" required={finish} maxLength={80} value={model} onChange={(e) => setModel(e.target.value)} className={FIELD} /></label>
        <label className={label}>Serial number<input name="serial" required={finish} placeholder={finish ? "Write Not readable if worn off" : undefined} maxLength={60} value={serial} onChange={(e) => setSerial(e.target.value)} className={FIELD} /></label>
            {active && <PhotoBox when="before" title="Before the repair" help={`The appliance and the fault. Up to ${MAX_PHOTOS.before}.`} box={box} />}
          </Step>
        </>
      )}
      <p role="alert" className={error ? "px-1 pt-1 font-medium text-destructive" : "sr-only"}>{error}</p>
      {finish && finished.length < 7 && !busy && <p className="px-1 pt-1 text-center text-muted-foreground">{finished.length} of 7 steps done</p>}
      <button className={finish && finished.length < 7 ? `${BTN} w-full` : MAIN} disabled={!!busy || writing.checking || box.adding}>{busy || (writing.checking ? "Checking the writing…" : box.adding ? "Adding photos…" : finish ? "Send report" : "Send to the office")}</button>
    </form>
  );
}

// Asks if the writing makes sense before it goes. Random letters must be rewritten. The AI only advises:
// pressing the button again keeps the engineer's own words, and no signal never stops a report.
function useWriting(ref: string) {
  const [notes, setNotes] = useState<WritingNote[]>([]);
  const [checking, setChecking] = useState(false);
  const checked = useRef<Partial<Record<WritingField, string>>>({});
  const clear = (field: WritingField) => setNotes((all) => (all.some((n) => n.field === field) ? all.filter((n) => n.field !== field) : all));
  // Answers with the first box to look at again, or null when it can go.
  async function check(written: Partial<Record<WritingField, string>>, reason = ""): Promise<WritingNote | null> {
    const fields = Object.fromEntries(Object.entries(written).map(([k, x]) => [k, x.trim()]).filter(([, x]) => x)) as Partial<Record<WritingField, string>>;
    const names = Object.keys(fields) as WritingField[];
    const bad = names.filter((k) => nonsense(fields[k]!)).map((field): WritingNote => ({ field, level: "no", why: NONSENSE, better: "" }));
    if (bad.length) {
      setNotes(bad);
      return bad[0];
    }
    if (names.every((k) => checked.current[k] === fields[k])) {
      setNotes([]);
      return null;
    }
    setChecking(true);
    const found = await send({ action: "check-text", ref, reason: reason.slice(0, 80), fields }).then((x) => x.notes ?? [], () => []);
    setChecking(false);
    // A box the engineer has already decided to keep is not questioned twice.
    const fresh = found.filter((n) => checked.current[n.field] !== fields[n.field]);
    checked.current = { ...checked.current, ...fields };
    setNotes(fresh);
    return fresh[0] ?? null;
  }
  return { notes, checking, check, clear, accept: (field: WritingField, text: string) => { checked.current[field] = text; clear(field); } };
}
const LOOK = { no: "Please rewrite the marked box so it makes sense.", unsure: "Look at the marked box. Change it, or press the button again to keep it.", ok: "Look at the marked box. Change it, or press the button again to keep it." };

function Advice({ writing, field, use }: { writing: ReturnType<typeof useWriting>; field: WritingField; use: (text: string) => void }) {
  const n = writing.notes.find((x) => x.field === field);
  return (
    <div role="status">
      {n && (
        <div data-advice={field} className={`space-y-2 rounded-lg border bg-white p-3 ${n.level === "no" ? "border-destructive" : "border-accent"}`}>
          <p className={`font-semibold ${n.level === "no" ? "text-destructive" : ""}`}>{n.why || "Check the spelling."}</p>
          {n.better && (
            <>
              <p><span className="block text-sm text-muted-foreground">Clearer wording, suggested by AI</span>{n.better}</p>
              <button type="button" className={`${BTN} w-full`} onClick={() => { use(n.better); writing.accept(field, n.better); }}>Use this wording</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

type PartRow = { name: string; number: string; cost: string; qty: string };
const NO_PART: PartRow = { name: "", number: "", cost: "", qty: "1" };
const BLOCK = "space-y-3 rounded-xl border border-border bg-white p-3";

// Sends one small form and keeps what was typed until it has gone.
function useSending(key: string, reload: () => Promise<void>) {
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [values, setValues] = useState<Draft>(() => readDraft(key));
  const set = (name: string, value: string) => {
    const now = { ...values, [name]: value };
    setValues(now);
    setError("");
    try {
      sessionStorage.setItem(DRAFT + key, JSON.stringify(now));
    } catch {
      /* storage unavailable: it can still be sent */
    }
  };
  async function go(work: () => Promise<unknown>) {
    setBusy("Sending…");
    setError("");
    let ok = false;
    try {
      await work();
      clearDrafts(key);
      ok = true;
      await reload();
    } catch (x) {
      setError((x as Error).message);
      const status = (x as { status?: number }).status;
      if (status === 401 || status === 409) await reload();
    }
    setBusy("");
    return ok;
  }
  return { busy, setBusy, error, setError, values, setValues, set, go };
}

const Pick = ({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (v: string) => void }) => (
  <label className="block font-bold">
    {label}
    <select value={value} onChange={(e) => onChange(e.target.value)} className={`${FIELD} min-h-12 font-normal`}>
      <option value="">Choose</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  </label>
);
const Send = ({ f, disabled = false, checking = false, children }: { f: ReturnType<typeof useSending>; disabled?: boolean; checking?: boolean; children: string }) => (
  <>
    <p role="alert" className={f.error ? "px-1 pt-1 font-medium text-destructive" : "sr-only"}>{f.error}</p>
    <button className={MAIN} disabled={!!f.busy || disabled}>{f.busy || (checking ? "Checking the writing…" : children)}</button>
  </>
);

function Cannot({ active, v, reload, box }: { active: boolean; v: Visit; reload: () => Promise<void>; box: Photos }) {
  const f = useSending(`${v.ref}:cannot`, reload);
  const writing = useWriting(v.ref);
  const chosen = (["plate", "before"] as const).flatMap((w) => box.photos.filter((p) => p.when === w));
  async function submit(e: FormEvent) {
    e.preventDefault();
    const { reason = "", detail = "", extra = "" } = f.values;
    if (!reason || !detail.trim()) return f.setError(`Still to complete: ${[!reason && "reason", !detail.trim() && "what you found"].filter(Boolean).join(" and ")}.`);
    if (reason.startsWith("Not worth repairing") && !chosen.length) return f.setError("Add a picture of the appliance or its rating plate, so the office can explain it to the customer.");
    const look = await writing.check({ detail, extra }, reason);
    if (look) return f.setError(LOOK[look.level]);
    void f.go(async () => {
      const ids: string[] = [];
      for (const photo of chosen) ids.push(await box.upload(photo));
      await send({ action: "cannot", ref: v.ref, reason, detail, extra, photos: ids, plate: chosen.filter((p) => p.when === "plate").length });
    });
  }
  return (
    <form method="post" onSubmit={submit} className="space-y-2">
      <section className={BLOCK}>
        <Pick label="Why can't it be repaired?" value={f.values.reason ?? ""} options={CANNOT} onChange={(x) => f.set("reason", x)} />
        <label className="block font-bold">What you found<textarea rows={2} maxLength={1000} value={f.values.detail ?? ""} onChange={(e) => { f.set("detail", e.target.value); writing.clear("detail"); }} className={`${FIELD} font-normal`} /></label>
        <Advice writing={writing} field="detail" use={(text) => f.set("detail", text)} />
      </section>
      {active && <section className={BLOCK}><h4 className="font-bold">Rating plate</h4><PhotoBox when="plate" title="Rating plate" box={box} /></section>}
      {active && <section className={BLOCK}><h4 className="font-bold">Pictures of the problem</h4><PhotoBox when="before" title="Before the repair" box={box} /></section>}
      <section className={BLOCK}><label className="block font-bold">Extra information<textarea rows={2} maxLength={1000} value={f.values.extra ?? ""} onChange={(e) => { f.set("extra", e.target.value); writing.clear("extra"); }} className={`${FIELD} font-normal`} /></label>
        <Advice writing={writing} field="extra" use={(text) => f.set("extra", text)} /></section>
      <Send f={f} disabled={box.adding || writing.checking} checking={writing.checking}>Send: can't repair</Send>
    </form>
  );
}

function NewDate({ v, today, reload }: { v: Visit; today: string; reload: () => Promise<void> }) {
  const f = useSending(`${v.ref}:newdate`, reload);
  const writing = useWriting(v.ref);
  async function submit(e: FormEvent) {
    e.preventDefault();
    const { to_date = "", to_time = "", reason = "", extra = "" } = f.values;
    if (!to_date || !reason) return f.setError(`Still to complete: ${[!to_date && "new date", !reason && "reason"].filter(Boolean).join(" and ")}.`);
    if (to_date < today) return f.setError("The new date has already passed.");
    if (to_date === v.visit_date && (!to_time || to_time === v.visit_time)) return f.setError("That is the date and time it already has.");
    const look = await writing.check({ extra }, reason);
    if (look) return f.setError(LOOK[look.level]);
    void f.go(() => send({ action: "newdate", ref: v.ref, to_date, to_time, reason, extra }));
  }
  return (
    <form method="post" noValidate onSubmit={submit} className="space-y-2">
      <section className={BLOCK}>
        <div className="grid grid-cols-2 gap-3">
          <label className="block font-bold">New date<input type="date" min={today} value={f.values.to_date ?? ""} onChange={(e) => f.set("to_date", e.target.value)} className={`${FIELD} font-normal`} /></label>
          <label className="block font-bold">Time, if known<input type="time" value={f.values.to_time ?? ""} onChange={(e) => f.set("to_time", e.target.value)} className={`${FIELD} font-normal`} /></label>
        </div>
        <Pick label="Reason" value={f.values.reason ?? ""} options={NEW_DATE} onChange={(x) => f.set("reason", x)} />
        <label className="block font-bold">Extra information<textarea rows={2} maxLength={1000} value={f.values.extra ?? ""} onChange={(e) => { f.set("extra", e.target.value); writing.clear("extra"); }} className={`${FIELD} font-normal`} /></label>
        <Advice writing={writing} field="extra" use={(text) => f.set("extra", text)} />
        <p className="text-muted-foreground">The visit moves once the office accepts it.</p>
      </section>
      <Send f={f} disabled={writing.checking} checking={writing.checking}>Ask for this date</Send>
    </form>
  );
}

function Note({ v, reload }: { v: Visit; reload: () => Promise<void> }) {
  const f = useSending(`${v.ref}:note`, reload);
  const [saved, setSaved] = useState(false);
  const writing = useWriting(v.ref);
  async function submit(e: FormEvent) {
    e.preventDefault();
    const { how = "", text = "" } = f.values;
    if (!how) return f.setError("Choose what happened.");
    if (how === "Other" && !text.trim()) return f.setError("Write what happened.");
    const look = await writing.check({ text }, how);
    if (look) return f.setError(LOOK[look.level]);
    if (await f.go(() => send({ action: "note", ref: v.ref, how, text }))) {
      f.setValues({});
      setSaved(true);
    }
  }
  return (
    <form method="post" onSubmit={(e) => void submit(e)} className="space-y-2">
      <section className={BLOCK}>
        <Pick label="What happened?" value={f.values.how ?? ""} options={CONTACT} onChange={(x) => { f.set("how", x); setSaved(false); }} />
        <label className="block font-bold">Details<textarea rows={2} maxLength={500} value={f.values.text ?? ""} onChange={(e) => { f.set("text", e.target.value); writing.clear("text"); }} className={`${FIELD} font-normal`} /></label>
        <Advice writing={writing} field="text" use={(text) => f.set("text", text)} />
        <p className="text-muted-foreground">The time is saved for you. The visit stays in your diary.</p>
      </section>
      <p role="status" className={saved ? "px-1 font-semibold text-green-800" : "sr-only"}>{saved ? "Note saved." : ""}</p>
      <Send f={f} disabled={writing.checking} checking={writing.checking}>Save the note</Send>
    </form>
  );
}

// Nobody answered the door. The two pictures show the engineer was there and tried to call.
function Away({ v, engineer, reload, box }: { v: Visit; engineer: string; reload: () => Promise<void>; box: Photos }) {
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [note, setNote] = useState(() => readDraft(`${v.ref}:away`).note ?? "");
  const writing = useWriting(v.ref);
  const write = (text: string) => {
    setNote(text);
    try {
      sessionStorage.setItem(`${DRAFT}${v.ref}:away`, JSON.stringify({ note: text }));
    } catch {
      /* storage unavailable: it can still be sent */
    }
  };
  const pictures = (when: When) => box.photos.filter((p) => p.when === when);
  useEffect(() => setError(""), [box.photos.length]);
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!pictures("door").length || !pictures("calls").length) return setError(`Still to add: ${[!pictures("door").length && "front door picture", !pictures("calls").length && "call log picture"].filter(Boolean).join(" and ")}.`);
    setError("");
    const look = await writing.check({ extra: note });
    if (look) return setError(LOOK[look.level]);
    try {
      const chosen = [...pictures("door"), ...pictures("calls")];
      const ids: string[] = [];
      for (const [i, photo] of chosen.entries()) {
        if (!photo.id) setBusy(`Sending photo ${i + 1} of ${chosen.length}…`);
        ids.push(await box.upload(photo));
      }
      setBusy("Sending…");
      await send({ action: "away", ref: v.ref, photos: ids, doors: pictures("door").length, extra: note });
      clearDrafts(`${v.ref}:`);
      await reload();
    } catch (x) {
      setError((x as Error).message);
      const status = (x as { status?: number }).status;
      if (status === 400) box.forget();
      if (status === 401 || status === 409) await reload();
    }
    setBusy("");
  }
  const block = "space-y-3 rounded-xl border border-border bg-white p-3";
  return (
    <form method="post" onSubmit={submit} className="space-y-2">
      <section className={block}>
        <h4 className="font-bold">1. Try the customer first</h4>
        {v.phone ? (
          <div className="grid grid-cols-2 gap-2">
            <a className={BTN} href={`tel:${v.phone.replace(/\s/g, "")}`}><Phone aria-hidden className="h-5 w-5" />Call</a>
            <a className={BTN} href={smsLink(v, atDoorText(v, engineer))}><MessageSquare aria-hidden className="h-5 w-5" />Text</a>
          </div>
        ) : <p>There is no phone number. Call the office.</p>}
      </section>
      <section className={block}>
        <h4 className="font-bold">2. Front door picture</h4>
        <PhotoBox when="door" title="Front door" help="Show the door and its number. No people, please." box={box} />
      </section>
      <section className={block}>
        <h4 className="font-bold">3. Call log picture</h4>
        <PhotoBox when="calls" title="Call log" help="A screenshot of your calls to this customer, with the times. Crop out other people's numbers." box={box} />
      </section>
      <section className={block}>
        <label className="block font-bold">Extra information<textarea rows={2} maxLength={1000} value={note} placeholder="How long you waited, or what a neighbour said" onChange={(e) => { write(e.target.value); writing.clear("extra"); }} className={`${FIELD} font-normal`} /></label>
        <Advice writing={writing} field="extra" use={write} />
      </section>
      <p role="alert" className={error ? "px-1 pt-1 font-medium text-destructive" : "sr-only"}>{error}</p>
      <button className={MAIN} disabled={!!busy || writing.checking || box.adding}>{busy || (writing.checking ? "Checking the writing…" : box.adding ? "Adding photos…" : "Send: customer not at home")}</button>
    </form>
  );
}
