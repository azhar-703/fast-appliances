import { createServerFn } from "@tanstack/react-start";
import type { GoogleRating } from "../google-rating";

export const getGoogleRating = createServerFn({ method: "POST" }).handler(async (): Promise<GoogleRating | null> => {
  const { fetchGoogleRating } = await import("./google-rating.server");
  return fetchGoogleRating();
});
