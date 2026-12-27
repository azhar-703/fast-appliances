import { createHash, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import type { TrackResult } from "./tracking.functions";

const tidy = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");
const KEEP_DAYS = 90;

// Simple limits so nobody can guess their way in: per visitor, and per job reference.
const hits = new Map<string, { n: number; until: number }>();
function tooMany(key: string, max: number, minutes: number) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.until < now) hits.delete(k);
  const h = hits.get(key);
  if (!h || h.until < now) {
    hits.set(key, { n: 1, until: now + minutes * 60_000 });
    return false;
  }
  return ++h.n > max;
}

// The tracking table isn't in the generated Supabase types.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const database = async () => (await import("@/integrations/supabase/client.server")).supabaseAdmin as any;

export async function findJob(refIn: string, postcodeIn: string, visitor: string): Promise<TrackResult> {
  const ref = tidy(refIn);
  const postcode = tidy(postcodeIn);
  if (tooMany(`v:${visitor}`, 20, 10) || tooMany(`r:${ref}`, 10, 60)) return { ok: false, error: "too_many" };
  if (!/^[A-Z]{1,2}\d{6}$/.test(ref) || postcode.length < 5) return { ok: false, error: "not_found" };
  try {
    const db = await database();
    const since = new Date(Date.now() - KEEP_DAYS * 864e5).toISOString();
    const live = await db.from("job_tracking").select("*").eq("ref", ref).gte("updated_at", since).maybeSingle();
    if (live.data) {
      const j = live.data;
      if (tidy(j.postcode) !== postcode) return { ok: false, error: "not_found" };
      return { ok: true, ref, appliance: j.appliance, stage: j.stage, visitDate: j.visit_date, visitTime: j.visit_time?.slice(0, 5) ?? null, partDue: j.part_due, updated: j.updated_at };
    }
    if (live.error) console.error("[tracking] status table:", live.error.message);
    // Not sent from the office yet: a website booking can still be confirmed as received.
    const web = await db.from("bookings").select("service_slug,postcode,booking_date,booking_time,created_at").eq("job_ref", ref).gte("created_at", since).maybeSingle();
    if (web.error) {
      console.error("[tracking] bookings:", web.error.message);
      return { ok: false, error: "unavailable" };
    }
    if (!web.data || tidy(web.data.postcode) !== postcode) return { ok: false, error: "not_found" };
    return { ok: true, ref, appliance: web.data.service_slug, stage: "received", visitDate: web.data.booking_date, visitTime: web.data.booking_time?.slice(0, 5) ?? null, partDue: null, updated: null };
  } catch (e) {
    console.error("[tracking] lookup failed:", e);
    return { ok: false, error: "unavailable" };
  }
}

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable();
const Update = z.array(
  z.object({
    ref: z.string().regex(/^[A-Z]{1,2}\d{6}$/),
    postcode: z.string().min(5).max(10),
    appliance: z.string().max(60),
    stage: z.enum(["received", "booked", "on_the_way", "waiting_part", "part_here", "finished", "cancelled"]),
    visit_date: date,
    visit_time: z.string().regex(/^\d{2}:\d{2}$/).nullable(),
    part_due: date,
  }),
).min(1).max(200);

const reply = (status: number, body: object) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

// Only the office software knows TRACK_KEY, which is set in Hostinger. Anyone else gets the refusal returned here.
export function fromOffice(request: Request): Response | null {
  const key = process.env.TRACK_KEY?.trim() ?? "";
  if (key.length < 24) return reply(503, { error: "Tracking is not set up on the website yet." });
  const sha = (s: string) => createHash("sha256").update(s).digest();
  if (!timingSafeEqual(sha(request.headers.get("authorization") ?? ""), sha(`Bearer ${key}`))) return reply(401, { error: "Wrong key." });
  return null;
}

// Status changes sent by the office software.
export async function saveUpdates(request: Request): Promise<Response> {
  const refused = fromOffice(request);
  if (refused) return refused;
  const text = await request.text();
  if (text.length > 100_000) return reply(413, { error: "Too big." });
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return reply(400, { error: "Could not read that." });
  }
  const rows = Update.safeParse(body);
  if (!rows.success) return reply(400, { error: "Some job details are not valid." });
  try {
    const db = await database();
    const { error } = await db.from("job_tracking").upsert(rows.data.map((r) => ({ ...r, updated_at: new Date().toISOString() })), { onConflict: "ref" });
    if (error) {
      console.error("[tracking] save failed:", error.message);
      return reply(500, { error: "The website could not save the update." });
    }
    await db.from("job_tracking").delete().lt("updated_at", new Date(Date.now() - KEEP_DAYS * 864e5).toISOString());
    return reply(200, { saved: rows.data.length });
  } catch (e) {
    console.error("[tracking] save failed:", e);
    return reply(500, { error: "The website could not save the update." });
  }
}
