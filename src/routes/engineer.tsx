import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Building2, Camera, Check, House, MessageCircle, MessageSquare, Navigation, Package, Phone, X } from "lucide-react";
import { arrivalWindow } from "@/lib/visit-window";
import { INSPECTION, type Diary, type Visit } from "@/lib/api/engineer-types";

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
const MAX_PHOTOS = { plate: 2, before: 6, after: 6 };

const gbp = (n: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: n % 1 ? 2 : 0 }).format(n);
const niceDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const owed = (v: Visit) => (v.price == null ? "No price agreed" : (v.balance ?? 0) > 0 ? `${gbp(v.balance ?? 0)} to collect` : "Paid");
const whatsapp = (phone: string) => phone.replace(/\D/g, "").replace(/^00/, "").replace(/^0/, "44");
// Opens the phone's own messages app with the text written. The engineer presses send.
const onWayText = (v: Visit, engineer: string) => `Hi${v.name ? ` ${v.name.split(" ")[0]}` : ""}, ${engineer} from Fast Appliances Repair 4U is on the way to you${v.appliance ? ` for your ${v.appliance.toLowerCase()}` : ""}. Any questions, call 07827 045534.`;
const smsLink = (v: Visit, engineer: string) => `sms:+${whatsapp(v.phone)}?&body=${encodeURIComponent(onWayText(v, engineer))}`;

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
async function send(body: object): Promise<{ id?: string; off?: boolean; plate?: Plate | null }> {
  let response: Response;
  try {
    response = await fetch("/api/engineer", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  } catch {
    throw new Error("No signal. This was not sent, so please try again.");
  }
  const answer = (await response.json().catch(() => ({}))) as { error?: string; id?: string; off?: boolean; plate?: Plate | null };
  if (!response.ok) throw Object.assign(new Error(answer.error ?? "That was not saved. Please try again."), { status: response.status });
  return answer;
}

// Phone photos are several MB. This makes them small enough for a weak signal, and redrawing
// them also drops the hidden location a phone saves inside each photo.
async function shrink(file: File, size: number): Promise<string> {
  const image = await createImageBitmap(file).catch(() => {
    throw new Error("That photo can't be opened. Take it again or choose another.");
  });
  const scale = Math.min(1, size / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  return canvas.toDataURL("image/jpeg", 0.75);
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

type Tab = "inspect" | "finish" | "part";
const CHECKS = Object.entries(INSPECTION);

function Card({ v, engineer, today, reload, next = false }: { v: Visit; engineer: string; today: string; reload: () => Promise<void>; next?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState<Tab | null>(() => (Object.keys(readDraft(`${v.ref}:finish`)).length ? "finish" : Object.keys(readDraft(`${v.ref}:part`)).length ? "part" : null));
  const place = [v.address, v.postcode].filter(Boolean).join(", ");
  const closed = !isOpen(v);
  const arrived = !!v.arrived;
  const going = v.on_way || v.waiting === "way" || arrived;
  const late = v.visit_date < today;
  const box = usePhotos(v.ref);
  const [checks, setChecks] = useState<Draft>(() => readDraft(`${v.ref}:inspect`));
  const checked = CHECKS.filter(([k]) => checks[k]).length;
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
      if (action === "way" && v.phone) window.location.href = smsLink(v, engineer);
    } catch (x) {
      setError((x as Error).message);
    }
    await reload();
    setBusy(false);
  }
  const row = (label: string, value: ReactNode) => value ? <div><dt className="text-sm text-muted-foreground">{label}</dt><dd className="whitespace-pre-line [overflow-wrap:anywhere]">{value}</dd></div> : null;
  const toggle = (kind: Tab) => setOpen(open === kind ? null : kind);

  if (closed) {
    return (
      <article className="flex items-start gap-3 rounded-xl border border-border bg-white p-4">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-green-700 text-white"><Check aria-hidden className="h-5 w-5" /></span>
        <div>
          <h3 className="font-bold">{v.visit_time} {v.name}</h3>
          <p role="status">{v.waiting === "finish" ? "Report sent" : "Part request sent"}</p>
          <p className="text-sm text-muted-foreground">Job {v.ref}. It leaves your diary when the office collects it.</p>
        </div>
      </article>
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
        {v.visit_time && <p className="mt-1 text-muted-foreground">Customer told {arrivalWindow(v.visit_time).replace("between ", "").replace(" and ", " to ")}</p>}
        {v.client && (
          <p className="mt-4 inline-flex max-w-full items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-1.5 font-semibold [overflow-wrap:anywhere]">
            {v.client.toLowerCase() === "private" ? <House aria-hidden className="h-4 w-4 shrink-0" /> : <Building2 aria-hidden className="h-4 w-4 shrink-0" />}
            {v.client.toLowerCase() === "private" ? "Private job" : `Job for ${v.client}`}
          </p>
        )}
        <h3 className="mt-3 text-lg font-bold">{v.name || "No name"}</h3>
        <p className="[overflow-wrap:anywhere]">{place || "Ask the office for the address"}</p>
        <div className="mt-4 flex gap-2">
          {place && <a className={`${BTN} flex-1`} target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/?api=1&travelmode=driving&dir_action=navigate&destination=${encodeURIComponent(place)}`}><Navigation aria-hidden className="h-5 w-5" />Navigate</a>}
          {v.phone && <a className={`${BTN} flex-1`} href={`tel:${v.phone.replace(/\s/g, "")}`}><Phone aria-hidden className="h-5 w-5" />Call</a>}
        </div>
        <div className="mt-2 empty:hidden">
        <p role="alert" className={error ? "my-3 font-medium text-destructive" : "sr-only"}>{error}</p>
        {!going && v.visit_date === today && <button type="button" className={`${MAIN} mb-2`} disabled={busy} onClick={() => void mark("way")}>{busy ? "Saving…" : v.phone ? "On the way, text the customer" : "On the way"}</button>}
        {going && !arrived && v.visit_date === today && <button type="button" className={`${MAIN} mb-2`} disabled={busy} onClick={() => void mark("here")}>{busy ? "Saving…" : "Arrived"}</button>}
        {going && !arrived && v.phone && (
          <div className="mb-2 grid grid-cols-2 gap-2">
            <a className={BTN} href={smsLink(v, engineer)}><MessageSquare aria-hidden className="h-5 w-5" />Text again</a>
            <a className={BTN} target="_blank" rel="noopener noreferrer" href={`https://wa.me/${whatsapp(v.phone)}?text=${encodeURIComponent(onWayText(v, engineer))}`}><MessageCircle aria-hidden className="h-5 w-5" />WhatsApp</a>
          </div>
        )}
        </div>
        {v.visit_date === today && <Steps going={going} arrived={arrived} />}
        <dl className="mt-4 space-y-2.5 border-t border-border pt-4">
          {row("Appliance", [v.appliance, v.model].filter(Boolean).join(", "))}
          {row("Fault", v.fault)}
          {v.part && <div className="flex gap-3 rounded-lg bg-secondary p-3"><Package aria-hidden className="mt-0.5 h-5 w-5 shrink-0" /><div><dt className="text-sm text-muted-foreground">Bring this part</dt><dd className="font-semibold">{v.part}{!v.part_here && <span className="block font-normal">Not marked as arrived. Check with the office.</span>}</dd></div></div>}
          {row("Notes", v.notes)}
          {row("Phone", v.phone)}
          {row("Job number", v.ref)}
        </dl>
      </div>
      <div className="border-t border-border bg-secondary/60 p-4">
        {(arrived || late || open || box.photos.length > 0) && (
          <div className="mb-3 space-y-3">
            <PhotoBox when="plate" title="Rating plate" help="The label with the model and serial number. Make sure it can be read." box={box} />
            <PhotoBox when="before" title="Before the repair" help={`The appliance and the fault. Up to ${MAX_PHOTOS.before}.`} box={box} />
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          {(["inspect", "finish", "part"] as const).map((kind) => (
            <button key={kind} type="button" className={`${BTN} ${kind === "inspect" ? "col-span-2" : ""} ${open === kind ? "border-primary !bg-primary text-white" : kind === "finish" && arrived ? "border-accent !bg-accent text-accent-foreground" : ""}`} aria-expanded={open === kind} onClick={() => toggle(kind)}>{kind === "finish" ? "Finished" : kind === "part" ? "Needs a part" : `General inspection${checked ? `, ${checked} of ${CHECKS.length}` : ""}`}</button>
          ))}
        </div>
        <div hidden={open !== "inspect"} className="mt-4">
          <Part title="General inspection">
            <p className="text-muted-foreground">Saved as you go, and sent with your report.</p>
            {CHECKS.map(([k, name]) => <Choice key={k} name={`${v.ref}-${k}`} legend={name} options={["OK", "Problem", "N/A"]} value={checks[k] ?? ""} onChange={(x) => setCheck(k, x)} />)}
            <label className="block font-medium">Notes and advice given<textarea rows={3} maxLength={1000} value={checks.note ?? ""} onChange={(e) => setCheck("note", e.target.value)} className={FIELD} /></label>
          </Part>
        </div>
        {/* Both stay on the page while hidden, so switching between them never loses what was typed. */}
        {(["finish", "part"] as const).map((kind) => <div key={kind} hidden={open !== kind}><Report kind={kind} v={v} today={today} reload={reload} box={box} checks={checks} /></div>)}
      </div>
    </article>
  );
}

function Choice({ name, legend, options, value, onChange }: { name: string; legend: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="font-medium">{legend}</legend>
      <div className="mt-1 flex gap-2">
        {options.map((o) => (
          <label key={o} className={`flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-lg border px-1 text-center font-semibold leading-tight focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring ${value !== o ? "border-input bg-white" : ["Fail", "No", "Voltage found", "Problem"].includes(o) ? "border-destructive bg-destructive text-white" : ["Pass", "Yes", "No voltage", "OK"].includes(o) ? "border-green-700 bg-green-700 text-white" : "border-primary bg-primary text-white"}`}>
            <input type="radio" name={name} value={o} required checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="space-y-3 rounded-xl border border-border bg-white p-4">
    <h4 className="text-lg font-bold">{title}</h4>
    {children}
  </section>
);

type When = "plate" | "before" | "after";
// src is missing when the page reloaded: the photo has arrived, and only its small picture is kept.
type Photo = { key: string; when: When; small: string; src?: string; id?: string };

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
        const found: Draft = p && (p.model || p.serial) ? { model: p.model && `${p.make} ${p.model}`.trim(), serial: p.serial } : { failed: "yes" };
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
        const photo: Photo = { key: crypto.randomUUID(), when, src: await shrink(file, 1600), small: await shrink(file, 240) };
        setPhotos((all) => [...all, photo]);
        const id = await upload(photo).catch(() => setNote("Some photos are waiting for a signal. They go with your report."));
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

function PhotoBox({ when, title, help, box, disabled = false }: { when: When; title: string; help: string; box: Photos; disabled?: boolean }) {
  const mine = box.photos.filter((p) => p.when === when);
  return (
    <Part title={title}>
      <p className="text-muted-foreground">{help}</p>
      {mine.length > 0 && (
        <ul className="grid grid-cols-3 gap-2">
          {mine.map((p, i) => (
            <li key={p.key} className="relative">
              <img src={p.small} alt={`${title}, photo ${i + 1}`} className={`aspect-square w-full rounded-lg border border-border object-cover ${p.id ? "" : "opacity-60"}`} />
              {p.id && <span className="absolute bottom-1 left-1 grid h-6 w-6 place-items-center rounded-full bg-green-700 text-white"><Check aria-label="Sent" className="h-4 w-4" /></span>}
              <button type="button" disabled={disabled || box.adding} aria-label={`Remove photo ${i + 1}`} className="absolute right-0 top-0 grid h-11 w-11 place-items-center" onClick={() => box.remove(p.key)}>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-white"><X aria-hidden className="h-4 w-4" /></span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {when === "plate" && (
        <div role="status">
          {box.reading && <p className="font-medium">Reading the model and serial number…</p>}
          {!box.reading && (box.plate.model || box.plate.serial) && (
            <div className="rounded-lg bg-secondary p-3">
              <p><span className="text-muted-foreground">Model</span> <strong className="[overflow-wrap:anywhere]">{box.plate.model || "not clear"}</strong></p>
              <p><span className="text-muted-foreground">Serial</span> <strong className="[overflow-wrap:anywhere]">{box.plate.serial || "not clear"}</strong></p>
              <p className="mt-1 text-sm">Read by AI. Check every character against the plate.</p>
            </div>
          )}
          {!box.reading && box.plate.failed && <p>The numbers could not be read. Take a closer, sharper photo or type them in the report.</p>}
        </div>
      )}
      {mine.length < MAX_PHOTOS[when] && (
        <label className={`${BTN} w-full cursor-pointer focus-within:outline-2 focus-within:outline-ring`}>
          <Camera aria-hidden className="h-5 w-5" />{box.adding ? "Adding…" : mine.length ? "Add more" : when === "plate" ? "Photograph the rating plate" : "Add photos"}
          <input type="file" accept="image/*" multiple className="sr-only" disabled={disabled || box.adding} onChange={(e) => { const input = e.currentTarget; void box.add(when, input.files).then(() => (input.value = "")); }} />
        </label>
      )}
      <p role="status" className={box.note ? "font-medium text-accent-ink" : "sr-only"}>{box.note}</p>
    </Part>
  );
}

function Report({ kind, v, today, reload, box, checks }: { kind: "finish" | "part"; v: Visit; today: string; reload: () => Promise<void>; box: Photos; checks: Draft }) {
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const key = `${v.ref}:${kind}`;
  const [draft] = useState(() => readDraft(key));
  const [picks, setPicks] = useState<Draft>({ result: draft.result ?? "", visual: draft.visual ?? "", fuse: draft.fuse ?? "", volt: draft.volt ?? "", tested: draft.tested ?? "", method: draft.method ?? "", amount: draft.amount ?? "" });
  const pick = (name: string) => ({ name, value: picks[name], onChange: (x: string) => setPicks((p) => ({ ...p, [name]: x })) });
  const [model, setModel] = useState(draft.model ?? (box.plate.model || v.model));
  const [serial, setSerial] = useState(draft.serial ?? box.plate.serial ?? "");
  // Fills in what the plate says, but never replaces something the engineer typed.
  const { model: plateModel, serial: plateSerial } = box.plate;
  const [filled, setFilled] = useState({ model: plateModel, serial: plateSerial });
  if (plateModel !== filled.model || plateSerial !== filled.serial) {
    if (plateModel && (!model || model === v.model || model === filled.model)) setModel(plateModel);
    if (plateSerial && (!serial || serial === filled.serial)) setSerial(plateSerial);
    setFilled({ model: plateModel, serial: plateSerial });
  }
  const { result } = picks;
  const paid = Number(picks.amount.replace(/[£,\s]/g, "")) > 0;
  const finish = kind === "finish";

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? "").trim();
    const number = (k: string) => Number(text(k).replace(/[£,\s]/g, ""));
    if (finish && (!text("price") || !(number("price") >= 0) || !(number("amount") >= 0))) return setError("Enter the price and amount as numbers, for example 75.");
    const reading = /^([<>]?\d{1,5}(\.\d{1,3})?)?$/;
    if (finish && !(reading.test(text("earth")) && reading.test(text("insulation")))) return setError("Enter the test readings as numbers, for example 0.08 or >200.");
    if (finish && result === "Pass" && text("visual") !== "Pass") return setError("A Pass needs the plug, cable and casing check to pass too.");
    if (finish && result === "Pass" && text("volt") === "Voltage found") return setError("Voltage was found on the casing, so this can't be a Pass.");
    setError("");
    try {
      // Photos that already arrived keep their id, so only the rest are sent now. They go in order: rating plate, before, after.
      const chosen = (["plate", "before", ...(finish ? ["after"] : [])] as When[]).flatMap((w) => box.photos.filter((p) => p.when === w));
      const ids: string[] = [];
      for (const [i, photo] of chosen.entries()) {
        if (!photo.id) setBusy(`Sending photo ${i + 1} of ${chosen.length}…`);
        ids.push(await box.upload(photo));
      }
      setBusy("Sending report…");
      const report = { ref: v.ref, model: text("model"), serial: text("serial"), found: text("found"), work: text("work"), parts: text("parts"), tested: text("tested"), inspection: Object.values(checks).some(Boolean) ? { checks: Object.fromEntries(CHECKS.map(([k]) => [k, checks[k] ?? ""])), note: checks.note ?? "" } : undefined, photos: ids, plate: chosen.filter((p) => p.when === "plate").length, before: chosen.filter((p) => p.when === "before").length };
      await send(finish
        ? { action: "finish", ...report, price: number("price"), amount: number("amount"), method: paid ? text("method") : "Cash", date: text("date"), electrical: { result, visual: text("visual"), earth: text("earth"), insulation: text("insulation"), fuse: text("fuse"), volt: text("volt"), why: text("why") } }
        : { action: "part", ...report, part: text("part"), part_due: text("part_due") });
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
  return (
    <form method="post" onSubmit={submit} onInput={(e) => saveDraft(key, e.currentTarget)} className="mt-4 space-y-3">
      {!finish && (
        <Part title="Part needed">
          <label className={label}>Part name or number<input name="part" required maxLength={200} defaultValue={draft.part} className={FIELD} /></label>
          <label className={label}>Expected, if known<input type="date" name="part_due" min={today} defaultValue={draft.part_due} className={FIELD} /></label>
        </Part>
      )}
      <Part title="Repair">
        <label className={label}>Fault found<textarea name="found" rows={3} required={!finish} maxLength={1000} defaultValue={draft.found} className={FIELD} /></label>
        <label className={label}>{finish ? "Work done" : "Work done so far"}<textarea name="work" rows={3} required={finish} maxLength={2000} defaultValue={draft.work} className={FIELD} /></label>
        {finish && <label className={label}>Parts fitted<input name="parts" maxLength={200} defaultValue={draft.parts ?? v.part} className={FIELD} /></label>}
        {finish && <Choice {...pick("tested")} legend="Tested and working" options={["Yes", "No"]} />}
      </Part>
      <Part title="Appliance">
        <label className={label}>Make and model<input name="model" maxLength={80} value={model} onChange={(e) => setModel(e.target.value)} className={FIELD} /></label>
        <label className={label}>Serial number<input name="serial" maxLength={60} value={serial} onChange={(e) => setSerial(e.target.value)} className={FIELD} /></label>
      </Part>
      {finish && (
        <Part title="Electrical safety test">
          <Choice {...pick("result")} legend="Result" options={["Pass", "Fail", "Not tested"]} />
          {(result === "Pass" || result === "Fail") && (
            <>
              <Choice {...pick("visual")} legend="Plug, cable and casing" options={["Pass", "Fail"]} />
              <div className="grid grid-cols-2 gap-3">
                <label className={label}>Earth (Ω)<input name="earth" maxLength={10} placeholder="0.08" defaultValue={draft.earth} className={FIELD} /></label>
                <label className={label}>Insulation (MΩ)<input name="insulation" required={result === "Pass"} maxLength={10} placeholder=">200" defaultValue={draft.insulation} className={FIELD} /></label>
              </div>
              <p className="text-sm text-muted-foreground">Leave earth empty only if the appliance is double insulated.</p>
              <Choice {...pick("fuse")} legend="Plug fuse" options={["3A", "5A", "13A", "No plug"]} />
              <Choice {...pick("volt")} legend="Volt stick on the casing" options={["No voltage", "Voltage found", "Not used"]} />
              {picks.volt === "Voltage found" && <p role="alert" className="rounded-lg bg-red-50 p-3 font-semibold text-red-800">Stop. Turn it off at the socket or the fuse box, keep everyone away from it, then call the office.</p>}
              <p className="text-sm text-muted-foreground">A volt stick is only a quick check. Before touching any wiring, prove it is dead with a two-pole tester.</p>
            </>
          )}
          {(result === "Fail" || result === "Not tested") && <label className={label}>{result === "Fail" ? "What failed" : "Why it was not tested"}<input name="why" required maxLength={300} defaultValue={draft.why} className={FIELD} /></label>}
          {result === "Fail" && <p role="alert" className="rounded-lg bg-red-50 p-3 font-semibold text-red-800">Unplug or isolate the appliance. Tell the customer not to use it, then call the office.</p>}
        </Part>
      )}
      {finish && <PhotoBox when="after" title="After the repair" help={`The new part fitted and the appliance working. Up to ${MAX_PHOTOS.after}.`} box={box} disabled={!!busy} />}
      {finish && (
        <Part title="Payment">
          <div className="grid grid-cols-2 gap-3">
            <label className={label}>Total price (£)<input name="price" inputMode="decimal" required defaultValue={draft.price ?? v.price ?? ""} className={FIELD} /></label>
            <label className={label}>Paid now (£)<input name="amount" inputMode="decimal" placeholder="0" value={picks.amount} onChange={(e) => pick("amount").onChange(e.target.value)} className={FIELD} /></label>
          </div>
          {paid && <Choice {...pick("method")} legend="Paid by" options={["Cash", "Card", "Bank transfer"]} />}
          <label className={label}>Finished on<input type="date" name="date" required max={today} defaultValue={draft.date ?? (v.visit_date < today ? v.visit_date : today)} className={FIELD} /></label>
        </Part>
      )}
      <p role="alert" className={error ? "font-medium text-destructive" : "sr-only"}>{error}</p>
      <button className={MAIN} disabled={!!busy || box.adding}>{busy || (box.adding ? "Adding photos…" : finish ? "Send report" : "Send to the office")}</button>
    </form>
  );
}
