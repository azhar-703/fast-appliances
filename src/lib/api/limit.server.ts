import { getRequestHeader } from "@tanstack/react-start/server";

// A simple brake on the public forms, so nobody can flood the inbox or use up the daily Gmail
// allowance. Counts are kept in memory only and start again when the site restarts.
const hits = new Map<string, { n: number; until: number }>();
function over(key: string, max: number, minutes: number) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.until < now) hits.delete(k);
  const hit = hits.get(key);
  if (!hit || hit.until < now) {
    hits.set(key, { n: 1, until: now + minutes * 60_000 });
    return false;
  }
  hit.n += 1;
  return hit.n > max;
}

// True when this visitor has sent 8 in 10 minutes, or everyone together has sent 60 in an hour.
export function limited(form: "booking" | "backup" | "contact") {
  const ip = getRequestHeader("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  return over(`${form}:${ip}`, 8, 10) || over(`${form}:all`, 60, 60);
}
