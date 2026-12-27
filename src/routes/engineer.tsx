import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Building2, Camera, Check, House, MessageCircle, MessageSquare, Navigation, Package, Phone, X } from "lucide-react";
import { arrivalWindow } from "@/lib/visit-window";
import type { Diary, Visit } from "@/lib/api/engineer-types";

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
const MAX_PHOTOS = 8;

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

async function send(body: object): Promise<{ id?: string }> {
  let response: Response;
  try {
    response = await fetch("/api/engineer", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  } catch {
    throw new Error("No signal. This was not sent, so please try again.");
  }
  const answer = (await response.json().catch(() => ({}))) as { error?: string; id?: string };
  if (!response.ok) throw Object.assign(new Error(answer.error ?? "That was not saved. Please try again."), { status: response.status });
  return answer;
}

// Phone photos are several MB. This makes them small enough for a weak signal, and redrawing
// them also drops the hidden location a phone saves inside each photo.
async function shrink(file: File): Promise<string> {
  const image = await createImageBitmap(file).catch(() => {
    throw new Error("That photo can't be opened. Take it again or choose another.");
  });
  const scale = Math.min(1, 1600 / Math.max(image.width, image.height));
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
      <nav aria-label="Day" className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1">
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

function Card({ v, engineer, today, reload, next = false }: { v: Visit; engineer: string; today: string; reload: () => Promise<void>; next?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState<"finish" | "part" | null>(() => (Object.keys(readDraft(`${v.ref}:finish`)).length ? "finish" : Object.keys(readDraft(`${v.ref}:part`)).length ? "part" : null));
  const place = [v.address, v.postcode].filter(Boolean).join(", ");
  const closed = !isOpen(v);
  const arrived = !!v.arrived;
  const going = v.on_way || v.waiting === "way" || arrived;
  const late = v.visit_date < today;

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
  const toggle = (kind: "finish" | "part") => setOpen(open === kind ? null : kind);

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
            {v.visit_time && <p className="text-muted-foreground">Customer told {arrivalWindow(v.visit_time)}</p>}
          </div>
          <span className={`shrink-0 rounded-lg px-3 py-1.5 font-bold ${(v.balance ?? 0) > 0 ? "bg-primary text-white" : "bg-secondary"}`}>{owed(v)}</span>
        </div>
        {v.client && (
          <p className="mt-4 inline-flex max-w-full items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-1.5 font-semibold [overflow-wrap:anywhere]">
            {v.client.toLowerCase() === "private" ? <House aria-hidden className="h-4 w-4 shrink-0" /> : <Building2 aria-hidden className="h-4 w-4 shrink-0" />}
            {v.client.toLowerCase() === "private" ? "Private job" : `Job for ${v.client}`}
          </p>
        )}
        <h3 className="mt-3 text-lg font-bold">{v.name || "No name"}</h3>
        <p className="[overflow-wrap:anywhere]">{place || "Ask the office for the address"}</p>
        {going && <p role="status" className="mt-3 inline-flex items-center gap-2 rounded-lg bg-green-50 px-3 py-1.5 font-semibold text-green-800"><Check aria-hidden className="h-4 w-4" />{arrived ? "Arrived" : "On the way"}</p>}
        <div className="mt-4 flex gap-2">
          {place && <a className={`${BTN} flex-1`} target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/?api=1&travelmode=driving&dir_action=navigate&destination=${encodeURIComponent(place)}`}><Navigation aria-hidden className="h-5 w-5" />Navigate</a>}
          {v.phone && <a className={`${BTN} flex-1`} href={`tel:${v.phone.replace(/\s/g, "")}`}><Phone aria-hidden className="h-5 w-5" />Call</a>}
        </div>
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
        <p role="alert" className={error ? "mb-3 font-medium text-destructive" : "sr-only"}>{error}</p>
        {!going && v.visit_date === today && <button type="button" className={`${MAIN} mb-2`} disabled={busy} onClick={() => void mark("way")}>{busy ? "Saving…" : v.phone ? "On the way, text the customer" : "On the way"}</button>}
        {going && !arrived && v.visit_date === today && <button type="button" className={`${MAIN} mb-2`} disabled={busy} onClick={() => void mark("here")}>{busy ? "Saving…" : "Arrived"}</button>}
        {going && !arrived && v.phone && (
          <div className="mb-2 grid grid-cols-2 gap-2">
            <a className={BTN} href={smsLink(v, engineer)}><MessageSquare aria-hidden className="h-5 w-5" />Text again</a>
            <a className={BTN} target="_blank" rel="noopener noreferrer" href={`https://wa.me/${whatsapp(v.phone)}?text=${encodeURIComponent(onWayText(v, engineer))}`}><MessageCircle aria-hidden className="h-5 w-5" />WhatsApp</a>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          {(["finish", "part"] as const).map((kind) => (
            <button key={kind} type="button" className={`${BTN} ${open === kind ? "border-primary !bg-primary text-white" : ""}`} aria-expanded={open === kind} onClick={() => toggle(kind)}>{kind === "finish" ? "Finished" : "Needs a part"}</button>
          ))}
        </div>
        {/* Both stay on the page while hidden, so switching between them never loses what was typed. */}
        {(["finish", "part"] as const).map((kind) => <div key={kind} hidden={open !== kind}><Report kind={kind} v={v} today={today} reload={reload} /></div>)}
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
          <label key={o} className={`flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-lg border px-1 text-center font-semibold leading-tight focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring ${value !== o ? "border-input bg-white" : o === "Fail" || o === "No" ? "border-destructive bg-destructive text-white" : o === "Pass" || o === "Yes" ? "border-green-700 bg-green-700 text-white" : "border-primary bg-primary text-white"}`}>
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

type Photo = { key: number; src: string; id?: string };

function Report({ kind, v, today, reload }: { kind: "finish" | "part"; v: Visit; today: string; reload: () => Promise<void> }) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const key = `${v.ref}:${kind}`;
  const [draft] = useState(() => readDraft(key));
  const [picks, setPicks] = useState<Draft>({ result: draft.result ?? "", visual: draft.visual ?? "", fuse: draft.fuse ?? "", tested: draft.tested ?? "", method: draft.method ?? "", amount: draft.amount ?? "" });
  const pick = (name: string) => ({ name, value: picks[name], onChange: (x: string) => setPicks((p) => ({ ...p, [name]: x })) });
  const { result } = picks;
  const paid = Number(picks.amount.replace(/[£,\s]/g, "")) > 0;
  const next = useRef(0);
  const finish = kind === "finish";

  async function add(files: FileList | null) {
    const chosen = [...(files ?? [])];
    if (!chosen.length) return;
    setError(photos.length + chosen.length > MAX_PHOTOS ? `You can send up to ${MAX_PHOTOS} photos.` : "");
    setBusy("Adding photos…");
    for (const file of chosen.slice(0, MAX_PHOTOS - photos.length)) {
      try {
        const src = await shrink(file);
        setPhotos((p) => [...p, { key: next.current++, src }]);
      } catch (x) {
        setError((x as Error).message);
      }
    }
    setBusy("");
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? "").trim();
    const number = (k: string) => Number(text(k).replace(/[£,\s]/g, ""));
    if (finish && (!text("price") || !(number("price") >= 0) || !(number("amount") >= 0))) return setError("Enter the price and amount as numbers, for example 75.");
    const reading = /^([<>]?\d{1,5}(\.\d{1,3})?)?$/;
    if (finish && !(reading.test(text("earth")) && reading.test(text("insulation")))) return setError("Enter the test readings as numbers, for example 0.08 or >200.");
    if (finish && result === "Pass" && text("visual") !== "Pass") return setError("A Pass needs the plug, cable and casing check to pass too.");
    setError("");
    try {
      // A photo that arrived keeps its id, so trying again after a lost signal only sends the rest.
      const ids: string[] = [];
      for (const [i, photo] of photos.entries()) {
        setBusy(`Sending photo ${i + 1} of ${photos.length}…`);
        const id = photo.id ?? (await send({ action: "photo", ref: v.ref, jpeg: photo.src.slice(photo.src.indexOf(",") + 1) })).id!;
        ids.push(id);
        setPhotos((p) => p.map((x) => (x.key === photo.key ? { ...x, id } : x)));
      }
      setBusy("Sending report…");
      const report = { ref: v.ref, model: text("model"), serial: text("serial"), found: text("found"), work: text("work"), parts: text("parts"), tested: text("tested"), photos: ids };
      await send(finish
        ? { action: "finish", ...report, price: number("price"), amount: number("amount"), method: paid ? text("method") : "Cash", date: text("date"), electrical: { result, visual: text("visual"), earth: text("earth"), insulation: text("insulation"), fuse: text("fuse"), why: text("why") } }
        : { action: "part", ...report, part: text("part"), part_due: text("part_due") });
      clearDrafts(`${v.ref}:`);
      await reload();
    } catch (x) {
      setError((x as Error).message);
      const status = (x as { status?: number }).status;
      if (status === 400) setPhotos((p) => p.map((q) => ({ ...q, id: undefined })));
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
        <label className={label}>What was wrong<textarea name="found" rows={3} required={!finish} maxLength={1000} defaultValue={draft.found} className={FIELD} /></label>
        <label className={label}>{finish ? "Work done" : "Work done so far"}<textarea name="work" rows={3} required={finish} maxLength={2000} defaultValue={draft.work} className={FIELD} /></label>
        {finish && <label className={label}>Parts fitted<input name="parts" maxLength={200} defaultValue={draft.parts ?? v.part} className={FIELD} /></label>}
        {finish && <Choice {...pick("tested")} legend="Tested and working" options={["Yes", "No"]} />}
      </Part>
      <Part title="Appliance">
        <label className={label}>Make and model<input name="model" maxLength={80} defaultValue={draft.model ?? v.model} className={FIELD} /></label>
        <label className={label}>Serial number<input name="serial" maxLength={60} defaultValue={draft.serial} className={FIELD} /></label>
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
            </>
          )}
          {(result === "Fail" || result === "Not tested") && <label className={label}>{result === "Fail" ? "What failed" : "Why it was not tested"}<input name="why" required maxLength={300} defaultValue={draft.why} className={FIELD} /></label>}
          {result === "Fail" && <p role="alert" className="rounded-lg bg-red-50 p-3 font-semibold text-red-800">Unplug or isolate the appliance. Tell the customer not to use it, then call the office.</p>}
        </Part>
      )}
      <Part title="Photos">
        <p className="text-muted-foreground">Rating plate, the fault and the finished repair. Up to {MAX_PHOTOS}.</p>
        {photos.length > 0 && (
          <ul className="grid grid-cols-3 gap-2">
            {photos.map((p, i) => (
              <li key={p.key} className="relative">
                <img src={p.src} alt={`Report photo ${i + 1}`} className="aspect-square w-full rounded-lg border border-border object-cover" />
                <button type="button" disabled={!!busy} aria-label={`Remove photo ${i + 1}`} className="absolute right-0 top-0 grid h-11 w-11 place-items-center" onClick={() => setPhotos((all) => all.filter((x) => x.key !== p.key))}>
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-white"><X aria-hidden className="h-4 w-4" /></span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {photos.length < MAX_PHOTOS && (
          <label className={`${BTN} w-full cursor-pointer focus-within:outline-2 focus-within:outline-ring`}>
            <Camera aria-hidden className="h-5 w-5" />Add photos
            <input type="file" accept="image/*" multiple className="sr-only" disabled={!!busy} onChange={(e) => { const input = e.currentTarget; void add(input.files).then(() => (input.value = "")); }} />
          </label>
        )}
      </Part>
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
      <button className={MAIN} disabled={!!busy}>{busy || (finish ? "Send report" : "Send to the office")}</button>
    </form>
  );
}
