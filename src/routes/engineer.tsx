import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { arrivalWindow } from "@/lib/visit-window";
import type { Diary, Visit } from "@/lib/api/engineer-types";

// Private page for our engineers. It is not linked from the site or listed in the sitemap.
export const Route = createFileRoute("/engineer")({
  head: () => ({
    meta: [
      { title: "Engineer diary | Fast Appliances Repair 4U" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "referrer", content: "no-referrer" },
    ],
  }),
  component: EngineerPage,
});

const BTN = "inline-flex min-h-12 items-center justify-center rounded-lg border border-input bg-white px-4 font-semibold disabled:opacity-60";
const MAIN = "inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-accent px-4 font-semibold text-accent-foreground disabled:opacity-60";
const FIELD = "mt-1 block w-full rounded-lg border border-input bg-white px-3 py-2.5 text-base";
const LINK = "font-semibold underline decoration-accent decoration-2 underline-offset-4";
const MAX_PHOTOS = 8;

const gbp = (n: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: n % 1 ? 2 : 0 }).format(n);
const niceDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const owed = (v: Visit) => (v.price == null ? "No price agreed" : (v.balance ?? 0) > 0 ? `${gbp(v.balance ?? 0)} to collect` : "Paid");
const whatsapp = (phone: string) => phone.replace(/\D/g, "").replace(/^00/, "").replace(/^0/, "44");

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
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-4 py-4">
          <h1 className="text-xl font-bold">{diary ? `${diary.name}'s diary` : "Engineer diary"}</h1>
          {diary && (
            <button
              type="button"
              className="min-h-11 underline underline-offset-4"
              onClick={() => send({ action: "sign-out" }).then(() => { setDiary(null); setView("sign-in"); }, (e: Error) => setProblem(e.message))}
            >
              Sign out
            </button>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-4 py-6">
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
      await send({ action: "sign-in", name: f.get("name"), password: f.get("password") });
      await done();
    } catch (x) {
      setError((x as Error).message);
    }
    setBusy(false);
  }
  return (
    <form method="post" onSubmit={submit} className="space-y-4 rounded-xl border border-border bg-white p-5">
      <h2 className="text-lg font-bold">Sign in</h2>
      <label className="block font-medium">Your name<input name="name" required maxLength={60} autoComplete="username" className={FIELD} /></label>
      <label className="block font-medium">Password<input name="password" type="password" required maxLength={200} autoComplete="current-password" className={FIELD} /></label>
      <p role="alert" className={error ? "font-medium text-destructive" : "sr-only"}>{error}</p>
      <button className={MAIN} disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      <p className="text-muted-foreground">Forgotten it? Ask the office to set a new one.</p>
    </form>
  );
}

function Days({ diary, reload }: { diary: Diary; reload: () => Promise<void> }) {
  const { visits, today } = diary;
  const stale = Date.now() - Date.parse(diary.synced) > 10 * 60_000;
  const updated = new Date(diary.synced).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" });
  const late = visits.filter((v) => v.visit_date < today);
  const days = [...new Set([today, ...visits.filter((v) => v.visit_date > today).map((v) => v.visit_date)])];
  const cards = (list: Visit[]) => <div className="space-y-4">{list.map((v) => <Card key={v.ref} v={v} today={today} reload={reload} />)}</div>;
  return (
    <>
      <p className={stale ? "mb-6 rounded-lg border border-accent bg-white p-3" : "mb-6 text-muted-foreground"}>
        Updated by the office {updated}.{stale && " The office computer may be off, so call to check for changes. You can still send reports from here."}
      </p>
      {late.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-lg font-bold text-destructive">Earlier visits not closed</h2>
          {cards(late)}
        </section>
      )}
      {days.map((d) => {
        const list = visits.filter((v) => v.visit_date === d);
        return (
          <section key={d} className="mb-8">
            <h2 className="mb-3 text-lg font-bold">{d === today ? "Today, " : ""}{niceDate(d)}</h2>
            {list.length ? cards(list) : <p className="text-muted-foreground">No visits today.</p>}
          </section>
        );
      })}
    </>
  );
}

const SENT = { way: "On the way", finish: "Report sent. Waiting for the office to collect it.", part: "Part request sent. Waiting for the office to collect it." };

function Card({ v, today, reload }: { v: Visit; today: string; reload: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState<"finish" | "part" | null>(null);
  const place = [v.address, v.postcode].filter(Boolean).join(", ");
  const closed = v.waiting === "finish" || v.waiting === "part";
  const going = v.on_way || v.waiting === "way";

  async function onWay() {
    setBusy(true);
    setError("");
    try {
      await send({ action: "way", ref: v.ref });
    } catch (x) {
      setError((x as Error).message);
    }
    await reload();
    setBusy(false);
  }
  const row = (label: string, value: ReactNode) => value ? <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3"><dt className="text-muted-foreground">{label}</dt><dd className="whitespace-pre-line [overflow-wrap:anywhere]">{value}</dd></div> : null;
  const toggle = (kind: "finish" | "part") => setOpen(open === kind ? null : kind);

  return (
    <article className="rounded-xl border border-border bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold">{v.visit_time || "No time"} {v.name || "No name"}</h3>
        <strong className="shrink-0">{owed(v)}</strong>
      </div>
      <p className="text-sm text-muted-foreground">Job {v.ref}{v.visit_date < today ? `, ${niceDate(v.visit_date)}` : ""}</p>
      <dl className="mt-3 space-y-1.5">
        {row("Customer told", v.visit_time && arrivalWindow(v.visit_time))}
        {row("Address", place || "Ask the office")}
        {row("Phone", v.phone || "Ask the office")}
        {row("Appliance", [v.appliance, v.model].filter(Boolean).join(", "))}
        {row("Fault", v.fault)}
        {row("Part to bring", v.part && `${v.part}${v.part_here ? "" : " (not marked as arrived)"}`)}
        {row("Notes", v.notes)}
      </dl>
      {(place || v.phone) && (
        <div className="mt-4 grid grid-cols-2 gap-2">
          {place && <a className={BTN} target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`}>Directions</a>}
          {v.phone && <a className={BTN} href={`tel:${v.phone.replace(/\s/g, "")}`}>Call</a>}
        </div>
      )}
      <p role="status" className={closed || going ? "mt-4 font-semibold text-accent-ink" : "sr-only"}>{closed && v.waiting ? SENT[v.waiting] : going ? SENT.way : ""}</p>
      {!closed && going && v.phone && (
        <p className="mt-1"><a className={LINK} target="_blank" rel="noopener noreferrer" href={`https://wa.me/${whatsapp(v.phone)}?text=${encodeURIComponent(`Hi${v.name ? ` ${v.name.split(" ")[0]}` : ""}, I'm on my way to you${v.appliance ? ` for your ${v.appliance.toLowerCase()}` : ""}. Fast Appliances Repair 4U`)}`}>Tell the customer on WhatsApp</a></p>
      )}
      <p role="alert" className={error ? "mt-3 font-medium text-destructive" : "sr-only"}>{error}</p>
      {!closed && (
        <div className="mt-3 space-y-2">
          {!going && v.visit_date === today && <button type="button" className={MAIN} disabled={busy} onClick={() => void onWay()}>On the way</button>}
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className={BTN} aria-expanded={open === "finish"} onClick={() => toggle("finish")}>Finished</button>
            <button type="button" className={BTN} aria-expanded={open === "part"} onClick={() => toggle("part")}>Needs a part</button>
          </div>
        </div>
      )}
      {/* Both stay on the page while hidden, so switching between them never loses what was typed. */}
      {!closed && (["finish", "part"] as const).map((kind) => <div key={kind} hidden={open !== kind}><Report kind={kind} v={v} today={today} reload={reload} /></div>)}
    </article>
  );
}

type Photo = { key: number; src: string; id?: string };

function Report({ kind, v, today, reload }: { kind: "finish" | "part"; v: Visit; today: string; reload: () => Promise<void> }) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState("");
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
        ? { action: "finish", ...report, price: number("price"), amount: number("amount"), method: text("method"), date: text("date"), electrical: { result, visual: text("visual"), earth: text("earth"), insulation: text("insulation"), fuse: text("fuse"), why: text("why") } }
        : { action: "part", ...report, part: text("part"), part_due: text("part_due") });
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
    <form method="post" onSubmit={submit} className="mt-5 space-y-3 border-t border-border pt-4">
      <h4 className="text-lg font-bold">{finish ? "Job report" : "Part request"}</h4>
      {!finish && <label className={label}>Part needed<input name="part" required maxLength={200} className={FIELD} /></label>}
      {!finish && <label className={label}>Expected, if known<input type="date" name="part_due" min={today} className={FIELD} /></label>}
      <label className={label}>What was wrong<textarea name="found" rows={3} required={!finish} maxLength={1000} className={FIELD} /></label>
      <label className={label}>{finish ? "Work done" : "Work done so far"}<textarea name="work" rows={3} required={finish} maxLength={2000} className={FIELD} /></label>
      {finish && <label className={label}>Parts fitted<input name="parts" maxLength={200} defaultValue={v.part} className={FIELD} /></label>}
      <div className="grid grid-cols-2 gap-3">
        <label className={label}>Make and model<input name="model" maxLength={80} defaultValue={v.model} className={FIELD} /></label>
        <label className={label}>Serial number<input name="serial" maxLength={60} className={FIELD} /></label>
      </div>
      {finish && <label className={label}>Tested and working<select name="tested" required defaultValue="" className={FIELD}><option value="" disabled>Choose</option><option>Yes</option><option>No</option></select></label>}
      {finish && (
        <fieldset className="space-y-3 rounded-lg border border-border p-3">
          <legend className="px-1 font-bold">Electrical safety test</legend>
          <label className={label}>Result<select name="result" required value={result} onChange={(e) => setResult(e.target.value)} className={FIELD}><option value="" disabled>Choose</option><option>Pass</option><option>Fail</option><option>Not tested</option></select></label>
          {(result === "Pass" || result === "Fail") && (
            <>
              <label className={label}>Plug, cable and casing<select name="visual" required defaultValue="" className={FIELD}><option value="" disabled>Choose</option><option>Pass</option><option>Fail</option></select></label>
              <div className="grid grid-cols-2 items-end gap-3">
                <label className={label}>Earth continuity (Ω)<input name="earth" maxLength={10} placeholder="0.08" className={FIELD} /></label>
                <label className={label}>Insulation (MΩ)<input name="insulation" required={result === "Pass"} maxLength={10} placeholder=">200" className={FIELD} /></label>
              </div>
              <p className="text-muted-foreground">Leave earth empty only if the appliance is double insulated.</p>
              <label className={label}>Plug fuse<select name="fuse" required defaultValue="" className={FIELD}><option value="" disabled>Choose</option><option>3A</option><option>5A</option><option>13A</option><option>No plug</option></select></label>
            </>
          )}
          {(result === "Fail" || result === "Not tested") && <label className={label}>{result === "Fail" ? "What failed" : "Why it was not tested"}<input name="why" required maxLength={300} className={FIELD} /></label>}
          {result === "Fail" && <p className="font-semibold text-destructive">Unplug or isolate the appliance. Tell the customer not to use it, then call the office.</p>}
        </fieldset>
      )}
      <div>
        <p className="font-medium">Photos</p>
        <p className="text-muted-foreground">For example the rating plate, the fault and the finished repair. Up to {MAX_PHOTOS}.</p>
        {photos.length > 0 && (
          <ul className="mt-2 grid grid-cols-3 gap-2">
            {photos.map((p, i) => (
              <li key={p.key}>
                <img src={p.src} alt={`Report photo ${i + 1}`} className="aspect-square w-full rounded-lg border border-border object-cover" />
                <button type="button" disabled={!!busy} className="min-h-11 w-full underline underline-offset-4" onClick={() => setPhotos((all) => all.filter((x) => x.key !== p.key))} aria-label={`Remove photo ${i + 1}`}>Remove</button>
              </li>
            ))}
          </ul>
        )}
        {photos.length < MAX_PHOTOS && (
          <label className={`${BTN} mt-2 w-full cursor-pointer focus-within:outline-2 focus-within:outline-ring`}>
            Add photos
            <input type="file" accept="image/*" multiple className="sr-only" disabled={!!busy} onChange={(e) => { const input = e.currentTarget; void add(input.files).then(() => (input.value = "")); }} />
          </label>
        )}
      </div>
      {finish && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <label className={label}>Total price (£)<input name="price" inputMode="decimal" required defaultValue={v.price ?? ""} className={FIELD} /></label>
            <label className={label}>Paid now (£)<input name="amount" inputMode="decimal" placeholder="0" className={FIELD} /></label>
          </div>
          <label className={label}>Paid by<select name="method" className={FIELD}><option>Cash</option><option>Card</option><option>Bank transfer</option></select></label>
          <label className={label}>Finished on<input type="date" name="date" required max={today} defaultValue={v.visit_date < today ? v.visit_date : today} className={FIELD} /></label>
        </>
      )}
      <p role="alert" className={error ? "font-medium text-destructive" : "sr-only"}>{error}</p>
      <button className={MAIN} disabled={!!busy}>{busy || (finish ? "Send report" : "Send to the office")}</button>
    </form>
  );
}
