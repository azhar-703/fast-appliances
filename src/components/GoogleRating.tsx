import { useEffect, useState } from "react";
import { getGoogleRating } from "@/lib/api/google-rating.functions";
import { FALLBACK_RATING, type GoogleRating } from "@/lib/google-rating";

// One question to Google per visit, shared by every place on the page that shows the rating.
let asked: Promise<GoogleRating | null> | undefined;

export function useGoogleRating(): GoogleRating {
  const [value, setValue] = useState(FALLBACK_RATING);
  useEffect(() => {
    let gone = false;
    asked ??= getGoogleRating().catch(() => null);
    asked.then((live) => {
      if (live && !gone) setValue(live);
    });
    return () => {
      gone = true;
    };
  }, []);
  return value;
}

export function RatingValue() {
  return <>{useGoogleRating().rating}</>;
}

// Google asks for its name to be written exactly "Google Maps", on one line and not translated.
export function RatingCount() {
  return (
    <>
      {useGoogleRating().count} <span translate="no" className="whitespace-nowrap">Google Maps</span> reviews
    </>
  );
}
