import type { GoogleRating } from "../google-rating";

// Google gives 1,000 of these requests a month for free, so stop at 30 a day.
// The count restarts with the server: also set a daily quota in Google Cloud.
const DAILY_LIMIT = 30;
let day = "";
let used = 0;

// Asks Google for our current rating and number of reviews. The answer is not stored,
// because Google's rules do not clearly allow it. Returns null if anything goes wrong.
export async function fetchGoogleRating(): Promise<GoogleRating | null> {
  const key = process.env.GOOGLE_PLACES_KEY?.trim();
  const place = process.env.GOOGLE_PLACE_ID?.trim();
  if (!key || !place) return null;

  const today = new Date().toISOString().slice(0, 10);
  if (today !== day) {
    day = today;
    used = 0;
  }
  if (used >= DAILY_LIMIT) return null;
  used++;

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(place)}`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount" },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) {
      console.error(`Google rating: Google answered ${res.status}`);
      return null;
    }
    const { rating, userRatingCount } = (await res.json()) as { rating?: unknown; userRatingCount?: unknown };
    if (typeof rating !== "number" || rating < 1 || rating > 5) return null;
    if (typeof userRatingCount !== "number" || !Number.isInteger(userRatingCount) || userRatingCount < 1) return null;
    return { rating: rating.toFixed(1), count: userRatingCount };
  } catch (error) {
    console.error("Google rating: no answer", error instanceof Error ? error.name : "");
    return null;
  }
}
