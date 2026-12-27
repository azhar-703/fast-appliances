import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { z } from "zod";
import { fromOffice } from "./tracking.server";
import { INSPECTION, type Diary, type Visit } from "./engineer-types";

const COOKIE = "fa_engineer";
const SESSION_DAYS = 14;
const MAX_WRONG = 5;
const LOCK_MINUTES = 15;

// These tables aren't in the generated Supabase types.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const database = async () => (await import("@/integrations/supabase/client.server")).supabaseAdmin as any;
const reply = (status: number, body: object, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const scramble = promisify(scrypt) as (password: string, salt: Buffer, length: number) => Promise<Buffer>;
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());

// Never returns a database error as "nothing found": the caller stops instead.
async function run<T>(query: PromiseLike<{ data: T; error: { message: string; code?: string } | null }>): Promise<T> {
  const { data, error } = await query;
  if (error) throw Object.assign(new Error(error.message), { code: error.code });
  return data;
}

async function readJson(request: Request, max: number): Promise<unknown> {
  if (!/^application\/json\b/.test(request.headers.get("content-type") ?? "")) return undefined;
  const text = await request.text();
  if (text.length > max) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const ref = z.string().regex(/^[A-Z]{1,2}\d{6}$/);

// A login is kept in the name column as "Usman <usman@example.com>", so the email needs no database change.
const withEmail = (name: string, email: string) => (email ? `${name} <${email.toLowerCase()}>` : name);
function person(stored: string) {
  const m = /^(.*) <([^<>]+)>$/.exec(stored);
  return m ? { name: m[1], user: m[2] } : { name: stored, user: stored.trim().toLowerCase() };
}

/* ---------- the office software ---------- */
const OfficeSync = z.object({
  logins: z.array(z.object({ id: z.number().int().positive(), name: z.string().min(1).max(60), email: z.string().max(120).default(""), salt: z.string().regex(/^[0-9a-f]{32}$/), hash: z.string().regex(/^[0-9a-f]{128}$/) })).max(30),
  visits: z.array(z.object({
    ref,
    engineer_id: z.number().int().positive(),
    name: z.string().max(100), phone: z.string().max(30), address: z.string().max(200), postcode: z.string().max(10),
    appliance: z.string().max(80), model: z.string().max(120), fault: z.string().max(1000),
    price: z.number().nullable(), balance: z.number().nullable(),
    visit_date: day, visit_time: z.string().regex(/^(\d{2}:\d{2})?$/),
    client: z.string().max(80).default(""),
    part: z.string().max(200), part_here: z.boolean(), notes: z.string().max(4000), on_way: z.boolean(), arrived: z.boolean().default(false),
  })).max(300),
  applied: z.array(z.string().uuid()).max(200),
});

// Replaces the diary with what the office has now, and hands over what engineers have sent.
export async function officeSync(request: Request): Promise<Response> {
  const refused = fromOffice(request);
  if (refused) return refused;
  const body = OfficeSync.safeParse(await readJson(request, 1_000_000));
  if (!body.success) return reply(400, { error: "Some diary details are not valid." });
  const { logins, visits, applied } = body.data;
  try {
    const db = await database();
    if (applied.length) await run(db.from("engineer_updates").delete().in("id", applied));
    await clearPhotos(db);
    const before = await run<{ engineer_id: number; hash: string }[]>(db.from("engineer_logins").select("engineer_id,hash"));
    // A new password signs that engineer out everywhere. A removed engineer loses access at once.
    const gone = before.filter((o) => !logins.some((l) => l.id === o.engineer_id)).map((o) => o.engineer_id);
    const changed = before.filter((o) => logins.some((l) => l.id === o.engineer_id && l.hash !== o.hash)).map((o) => o.engineer_id);
    if (changed.length) {
      await run(db.from("engineer_sessions").delete().in("engineer_id", changed));
      await run(db.from("engineer_logins").update({ wrong: 0, locked_until: null }).in("engineer_id", changed));
    }
    if (gone.length) await run(db.from("engineer_logins").delete().in("engineer_id", gone));
    if (logins.length) {
      await run(db.from("engineer_logins").upsert(logins.map((l) => ({ engineer_id: l.id, name: withEmail(l.name, l.email), salt: l.salt, hash: l.hash, synced_at: new Date().toISOString() })), { onConflict: "engineer_id" }));
    }
    const old = await run<{ ref: string }[]>(db.from("engineer_visits").select("ref"));
    const extra = old.map((o) => o.ref).filter((r) => !visits.some((v) => v.ref === r));
    if (extra.length) await run(db.from("engineer_visits").delete().in("ref", extra));
    if (visits.length) {
      await run(db.from("engineer_visits").upsert(visits.map(({ ref: r, engineer_id, ...visit }) => ({ ref: r, engineer_id, visit })), { onConflict: "ref" }));
    }
    const updates = await run(db.from("engineer_updates").select("id,ref,engineer_id,kind,details,created_at").order("created_at", { ascending: true }));
    return reply(200, { ok: true, updates });
  } catch (e) {
    console.error("[engineer] office sync failed:", e);
    return reply(500, { error: "The website could not save the engineer diary." });
  }
}

// Removes photos two days old that no waiting report uses. Photos are sent as they are taken, so the
// ones from before a repair can wait hours for their report.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function clearPhotos(db: any) {
  const old = await run<{ id: string }[]>(db.from("engineer_photos").select("id").lt("created_at", new Date(Date.now() - 48 * 3_600_000).toISOString()));
  if (!old.length) return;
  const waiting = await run<{ details: { photos?: string[] } }[]>(db.from("engineer_updates").select("details"));
  const used = new Set(waiting.flatMap((u) => u.details.photos ?? []));
  const spare = old.map((p) => p.id).filter((id) => !used.has(id)).slice(0, 100);
  if (spare.length) await run(db.from("engineer_photos").delete().in("id", spare));
}

// One report photo, for the office software only.
export async function officePhoto(request: Request): Promise<Response> {
  const refused = fromOffice(request);
  if (refused) return refused;
  const id = z.string().uuid().safeParse(new URL(request.url).searchParams.get("photo"));
  if (!id.success) return reply(400, { error: "Unknown photo." });
  try {
    const db = await database();
    const photo = await run<{ jpeg: string } | null>(db.from("engineer_photos").select("jpeg").eq("id", id.data).maybeSingle());
    return photo ? reply(200, photo) : reply(404, { error: "Photo not found." });
  } catch (e) {
    console.error("[engineer] photo failed:", e);
    return reply(500, { error: "The photo could not be read." });
  }
}

/* ---------- engineers ---------- */
const hits = new Map<string, { n: number; until: number }>();
function tooMany(visitor: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.until < now) hits.delete(k);
  const h = hits.get(visitor);
  if (!h || h.until < now) {
    hits.set(visitor, { n: 1, until: now + 10 * 60_000 });
    return false;
  }
  return ++h.n > 20;
}

// Each reading costs a little, so one engineer gets 60 a day.
const readings = new Map<string, number>();
function mayRead(engineer: number) {
  const key = `${today()}:${engineer}`;
  if (!readings.has(key)) for (const k of readings.keys()) if (!k.startsWith(today())) readings.delete(k);
  readings.set(key, (readings.get(key) ?? 0) + 1);
  return readings.get(key)! <= 60;
}

const cookie = (value: string, maxAge: number) => `${COOKIE}=${value}; Path=/api/engineer; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Strict`;
const token = (request: Request) => new RegExp(`(?:^|;\\s*)${COOKIE}=([0-9a-f]{64})(?:;|$)`).exec(request.headers.get("cookie") ?? "")?.[1];

type Login = { engineer_id: number; name: string; salt: string; hash: string; wrong: number; locked_until: string | null; synced_at: string };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function signedIn(db: any, request: Request): Promise<Login | null> {
  const t = token(request);
  if (!t) return null;
  const s = await run<{ engineer_id: number } | null>(db.from("engineer_sessions").select("engineer_id").eq("token_hash", sha(t)).gt("expires_at", new Date().toISOString()).maybeSingle());
  return s ? run<Login | null>(db.from("engineer_logins").select("*").eq("engineer_id", s.engineer_id).maybeSingle()) : null;
}

const WRONG = "The email or password is not right.";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function signIn(db: any, request: Request, email: string, password: string): Promise<Response> {
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown")) return reply(429, { error: "Too many tries. Wait 10 minutes, then try again." });
  const all = await run<Login[]>(db.from("engineer_logins").select("*"));
  const login = all.find((l) => person(l.name).user === email.trim().toLowerCase());
  // An unknown email takes as long as a wrong password, so emails can't be guessed from the timing.
  const got = await scramble(password, Buffer.from(login?.salt ?? "00".repeat(16), "hex"), 64);
  if (!login) return reply(403, { error: WRONG });
  if (login.locked_until && Date.parse(login.locked_until) > Date.now()) return reply(429, { error: `Too many wrong passwords. Wait ${LOCK_MINUTES} minutes, or ask the office for a new password.` });
  if (!timingSafeEqual(got, Buffer.from(login.hash, "hex"))) {
    const wrong = login.wrong + 1;
    const lock = wrong >= MAX_WRONG;
    await run(db.from("engineer_logins").update({ wrong: lock ? 0 : wrong, locked_until: lock ? new Date(Date.now() + LOCK_MINUTES * 60_000).toISOString() : null }).eq("engineer_id", login.engineer_id));
    return reply(403, { error: WRONG });
  }
  const t = randomBytes(32).toString("hex");
  await run(db.from("engineer_logins").update({ wrong: 0, locked_until: null }).eq("engineer_id", login.engineer_id));
  await run(db.from("engineer_sessions").delete().lt("expires_at", new Date().toISOString()));
  await run(db.from("engineer_sessions").insert({ token_hash: sha(t), engineer_id: login.engineer_id, expires_at: new Date(Date.now() + SESSION_DAYS * 864e5).toISOString() }));
  return reply(200, { ok: true }, { "Set-Cookie": cookie(t, SESSION_DAYS * 86400) });
}

export async function getDiary(request: Request): Promise<Response> {
  try {
    const db = await database();
    const me = await signedIn(db, request);
    if (!me) return reply(401, { error: "Please sign in." });
    const [rows, sent] = await Promise.all([
      run<{ ref: string; visit: Omit<Visit, "ref" | "waiting"> }[]>(db.from("engineer_visits").select("ref,visit").eq("engineer_id", me.engineer_id)),
      run<{ ref: string; kind: "way" | "finish" | "part"; details: { arrived?: boolean; away?: boolean } }[]>(db.from("engineer_updates").select("ref,kind,details").eq("engineer_id", me.engineer_id)),
    ]);
    const visits = rows.map((r): Visit => {
      const waiting = sent.filter((u) => u.ref === r.ref);
      const mine = waiting.map((u) => u.kind);
      return { ref: r.ref, ...r.visit, arrived: !!r.visit.arrived || waiting.some((u) => u.details.arrived === true), away: waiting.some((u) => u.details.away === true), waiting: mine.find((k) => k !== "way") ?? mine[0] ?? null };
    });
    visits.sort((a, b) => a.visit_date.localeCompare(b.visit_date) || (a.visit_time || "99").localeCompare(b.visit_time || "99"));
    return reply(200, { name: person(me.name).name, synced: me.synced_at, today: today(), visits } satisfies Diary);
  } catch (e) {
    console.error("[engineer] diary failed:", e);
    return reply(500, { error: "The diary can't be opened right now. Try again in a minute." });
  }
}

const MAX_PHOTOS = 14;
const PHOTO_CHARS = 2_800_000; // about 2 MB: the page keeps photos below this
const words = (max: number) => z.string().trim().max(max).default("");
// Readings as the tester shows them, for example 0.08 or >200.
const reading = z.string().trim().regex(/^([<>]?\d{1,5}(\.\d{1,3})?)?$/).default("");
const electrical = z.object({
  result: z.enum(["Pass", "Fail", "Not tested"]),
  visual: z.enum(["", "Pass", "Fail"]).default(""),
  earth: reading, insulation: reading,
  fuse: z.enum(["", "3A", "5A", "13A", "No plug"]).default(""),
  cls: z.enum(["", "Class I", "Class II"]).default(""),
  socket: z.enum(["", "OK", "Fault", "Not tested"]).default(""),
  loop: reading, touch: reading, leak: reading,
  tester: words(80), cal: z.union([day, z.literal("")]).default(""),
  volt: z.enum(["", "No voltage", "Voltage found", "Not used"]).default(""),
  why: words(300),
}).refine((e) => (e.result === "Pass" ? e.visual === "Pass" && !!e.insulation && e.volt !== "Voltage found" && !!e.cls && !!e.tester && (e.cls === "Class II" || !!e.earth) : e.result === "Fail" || !!e.why));
const check = z.enum(["", "OK", "Problem", "N/A"]).default("");
const inspection = z.object({ checks: z.object(Object.fromEntries(Object.keys(INSPECTION).map((k) => [k, check]))), note: words(1000) }).optional();
// Only for a gas appliance. The checks are the ones regulation 26(9) of the gas safety regulations asks for after work.
const okay = z.enum(["OK", "Problem"]);
const gas = z.object({
  licence: z.string().trim().regex(/^\d{5,8}$/), flue: z.enum(["OK", "Problem", "N/A"]), air: okay, tight: okay, run: okay,
  reading: z.string().trim().min(1).max(100), result: z.enum(["Safe", "At Risk", "Immediately Dangerous"]), note: words(500),
}).refine((g) => (g.result === "Safe" ? ![g.flue, g.air, g.tight, g.run].includes("Problem") : !!g.note));
const yesNo = z.enum(["", "Yes", "No"]).default("");
const report = {
  make: words(30), drum: yesNo, regas: yesNo, refrigerant: words(20), grams: z.string().trim().regex(/^(\d{1,4}(\.\d)?)?$/).default(""),
  inspection, extra: words(1000),
  model: words(80), serial: words(60), found: words(1000), work: words(2000), parts: words(200),
  tested: z.enum(["", "Yes", "No"]).default(""),
  photos: z.array(z.string().uuid()).max(MAX_PHOTOS).default([]),
  // The photos come in this order: rating plate, before the work, after the work. These say how many are in the first two.
  plate: z.number().int().min(0).max(MAX_PHOTOS).default(0),
  before: z.number().int().min(0).max(MAX_PHOTOS).default(0),
};
// A job is finished only when every section is done. The page says the same before it sends.
function notDone(a: { make: string; found: string; model: string; serial: string; parts: string; tested: string; photos: string[]; plate: number; before: number; inspection?: { checks: Record<string, string> } }) {
  const missing: [string, unknown][] = [
    ["rating plate picture", a.plate > 0], ["before picture", a.before > 0], ["general inspection", Object.keys(INSPECTION).every((k) => a.inspection?.checks[k])],
    ["fault found", a.found], ["parts fitted", a.parts], ["tested and working", a.tested], ["manufacturer", a.make], ["model number", a.model], ["serial number", a.serial],
    ["after picture", a.photos.length > a.plate + a.before],
  ];
  return missing.filter(([, done]) => !done).map(([name]) => name);
}
const amount = z.number().min(0).max(100000);
const Action = z.discriminatedUnion("action", [
  z.object({ action: z.literal("sign-in"), email: z.string().min(1).max(120), password: z.string().min(1).max(200) }),
  z.object({ action: z.literal("sign-out") }),
  z.object({ action: z.literal("way"), ref }),
  z.object({ action: z.literal("here"), ref }),
  z.object({ action: z.literal("finish"), ref, price: amount, amount, method: z.enum(["Cash", "Card", "Bank transfer"]), date: day, ...report, electrical, gas: gas.optional(), work: z.string().trim().min(1).max(2000) }),
  z.object({ action: z.literal("part"), ref, part: z.string().trim().min(1).max(200), part_due: z.union([day, z.literal("")]).default(""), ...report, found: z.string().trim().min(1).max(1000) }),
  // Nobody at home: the front door pictures come first, then the call log.
  z.object({ action: z.literal("away"), ref, photos: z.array(z.string().uuid()).min(2).max(4), doors: z.number().int().min(1).max(3), extra: words(1000) }),
  z.object({ action: z.literal("read-plate"), ref, photo: z.string().uuid() }),
  z.object({ action: z.literal("photo"), ref, jpeg: z.string().max(PHOTO_CHARS).regex(/^\/9j\/[A-Za-z0-9+/]+={0,2}$/) }),
]);

export async function engineerAction(request: Request): Promise<Response> {
  // The page only ever calls its own site.
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return reply(403, { error: "Blocked." });
  const body = Action.safeParse(await readJson(request, PHOTO_CHARS + 1000));
  if (!body.success) return reply(400, { error: "Please check what you entered." });
  const a = body.data;
  try {
    const db = await database();
    if (a.action === "sign-in") return await signIn(db, request, a.email, a.password);
    if (a.action === "sign-out") {
      const t = token(request);
      if (t) await run(db.from("engineer_sessions").delete().eq("token_hash", sha(t)));
      return reply(200, { ok: true }, { "Set-Cookie": cookie("", 0) });
    }
    const me = await signedIn(db, request);
    if (!me) return reply(401, { error: "Please sign in." });
    const mine = await run<{ visit: { visit_date: string } } | null>(db.from("engineer_visits").select("visit").eq("ref", a.ref).eq("engineer_id", me.engineer_id).maybeSingle());
    if (!mine) return reply(404, { error: "This visit is no longer in your diary. Ask the office." });
    if (a.action === "finish" && a.date > today()) return reply(400, { error: "The finish date can't be in the future." });
    if (a.action === "finish" && a.regas === "Yes" && !(a.refrigerant && a.grams)) return reply(422, { error: "Enter the refrigerant and how many grams went in." });
    if (a.action === "finish") {
      const missing = notDone(a);
      if (missing.length) return reply(422, { error: `Still to complete: ${missing.join(", ")}.` });
    }
    if ((a.action === "way" || a.action === "here") && mine.visit.visit_date !== today()) return reply(400, { error: "This visit is not today." });
    const sent = await run<{ kind: string }[]>(db.from("engineer_updates").select("kind").eq("ref", a.ref));
    if (sent.some((u) => u.kind !== "way" || a.action === "way")) return reply(409, { error: "You have already sent this. The office has not collected it yet." });
    if (a.action === "read-plate") {
      const { plateReaderOn, readRatingPlate } = await import("./rating-plate.server");
      if (!plateReaderOn() || !mayRead(me.engineer_id)) return reply(200, { ok: true, off: true });
      const photo = await run<{ jpeg: string } | null>(db.from("engineer_photos").select("jpeg").eq("id", a.photo).eq("ref", a.ref).eq("engineer_id", me.engineer_id).maybeSingle());
      if (!photo) return reply(404, { error: "That photo is no longer here. Please take it again." });
      return reply(200, { ok: true, plate: await readRatingPlate(photo.jpeg) });
    }
    // Arriving replaces an "on the way" the office has not collected. Its new id means the office always sees it.
    if (a.action === "here") {
      await run(db.from("engineer_updates").delete().eq("ref", a.ref).eq("engineer_id", me.engineer_id).eq("kind", "way"));
      await run(db.from("engineer_updates").insert({ ref: a.ref, engineer_id: me.engineer_id, kind: "way", details: { arrived: true } }));
      return reply(200, { ok: true });
    }
    if (a.action === "photo") {
      const have = await run<{ id: string }[]>(db.from("engineer_photos").select("id").eq("ref", a.ref));
      if (have.length >= MAX_PHOTOS * 3) return reply(429, { error: "Too many photos for this job. Send the report with fewer photos." });
      const saved = await run<{ id: string }>(db.from("engineer_photos").insert({ ref: a.ref, engineer_id: me.engineer_id, jpeg: a.jpeg }).select("id").single());
      return reply(200, { ok: true, id: saved.id });
    }
    if ("photos" in a && a.photos.length) {
      const have = await run<{ id: string }[]>(db.from("engineer_photos").select("id").eq("ref", a.ref).eq("engineer_id", me.engineer_id).in("id", a.photos));
      if (have.length !== new Set(a.photos).size) return reply(400, { error: "Some photos did not arrive. Please add them again." });
    }
    if (a.action === "away" && a.doors >= a.photos.length) return reply(422, { error: "Add the call log picture too." });
    const { action, ref: r, ...rest } = a;
    // Sent as a part request marked "away", because the database only knows these kinds.
    const details = action === "away" ? { ...rest, away: true } : rest;
    try {
      await run(db.from("engineer_updates").insert({ ref: r, engineer_id: me.engineer_id, kind: action === "away" ? "part" : action, details }));
    } catch (e) {
      if ((e as { code?: string }).code === "23505") return reply(409, { error: "You have already sent this." });
      throw e;
    }
    // The customer's tracking page changes at once, even when the office computer is off.
    if (action === "way") {
      const t = await db.from("job_tracking").update({ stage: "on_the_way", updated_at: new Date().toISOString() }).eq("ref", r).eq("visit_date", today());
      if (t.error) console.error("[engineer] tracking page not updated:", t.error.message);
    }
    return reply(200, { ok: true });
  } catch (e) {
    console.error("[engineer] action failed:", e);
    return reply(500, { error: "That was not saved. Check your signal and try again." });
  }
}
