import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
// Stanwell, Staines-upon-Thames (approx)
const CENTER = { lat: 51.4569, lng: -0.4675 };
const RADIUS_MILES = 50;
// Haversine distance in miles
function distanceMiles(lat: number, lng: number) {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const R = 3958.8;
  const dLat = toRad(lat - CENTER.lat);
  const dLng = toRad(lng - CENTER.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(CENTER.lat)) * Math.cos(toRad(lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
type Result =
  | { kind: "ok"; postcode: string; distance: number; eligible: boolean }
  | { kind: "error"; message: string };
// Rough bounding box for 50 miles around Stanwell → OSM embed bbox
// 1 deg lat ≈ 69mi, 1 deg lng ≈ 43mi at 51.5°N
const dLat = RADIUS_MILES / 69;
const dLng = RADIUS_MILES / 43;
const bbox = [
  CENTER.lng - dLng,
  CENTER.lat - dLat,
  CENTER.lng + dLng,
  CENTER.lat + dLat,
].join(",");
const OSM_SRC = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${CENTER.lat},${CENTER.lng}
  `;
// The postcode check at the top of the homepage.
export function PostcodeCheck() {
  const [postcode, setPostcode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const clean = postcode.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(
        `https://api.postcodes.io/postcodes/${encodeURIComponent(clean)}`,
      );
      if (!res.ok) {
        setResult({ kind: "error", message: "Postcode not found. Please check and try again." });
        return;
      }
      const json = (await res.json()) as {
        result: { latitude: number; longitude: number; postcode: string };
      };
      const d = distanceMiles(json.result.latitude, json.result.longitude);
      setResult({
        kind: "ok",
        postcode: json.result.postcode,
        distance: d,
        eligible: d <= RADIUS_MILES,
      });
    } catch {
      setResult({ kind: "error", message: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  }
  const ok = result?.kind === "ok" && result.eligible;
  return (
    <div className="mt-8 max-w-xl">
      <form onSubmit={handleSubmit}>
        <label htmlFor="postcode" className="font-semibold">Do we come to you? Check your postcode</label>
        <div className="mt-2.5 flex gap-2">
          <input
            id="postcode"
            value={postcode}
            onChange={(e) => setPostcode(e.target.value)}
            placeholder="e.g. TW19 7AA"
            autoComplete="postal-code"
            maxLength={10}
            className="min-w-0 flex-1 rounded-lg border-2 border-white bg-white px-4 py-3 text-base text-foreground outline-none focus:border-accent"
          />
          <button type="submit" disabled={loading} className="inline-flex min-w-24 items-center justify-center rounded-lg border-2 border-white px-5 font-bold text-white hover:bg-white hover:text-foreground disabled:opacity-60">
            {loading ? <Loader2 aria-label="Checking" className="h-5 w-5 animate-spin" /> : "Check"}
          </button>
        </div>
      </form>
      <div aria-live="polite">
        {result && (
          <p className="mt-3 flex items-start gap-2.5 rounded-lg bg-white px-4 py-3 text-[15px] text-foreground">
            {ok ? <CheckCircle2 aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-green-700" /> : <XCircle aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />}
            <span>
              {result.kind === "error" && result.message}
              {result.kind === "ok" && result.eligible && <><strong>Yes, we cover {result.postcode}.</strong> {result.distance < 1.5 ? "You're close to us in Stanwell." : `It's about ${result.distance.toFixed(0)} miles from us in Stanwell.`}</>}
              {result.kind === "ok" && !result.eligible && <><strong>{result.postcode} is outside our 50 miles.</strong> Give us a call, as we may still be able to help.</>}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

// Map of the 50 miles around Stanwell, shown beside the list of areas.
export function CoverageMap() {
  return (
    <div className="relative overflow-hidden rounded-xl bg-muted">
      <iframe title="Map of the area we cover" src={OSM_SRC} className="h-80 w-full lg:h-full lg:min-h-[26rem]" loading="lazy" />
      <p className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-white">About 50 miles around Stanwell</p>
    </div>
  );
}
