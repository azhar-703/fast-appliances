import { Star } from "lucide-react";
import { RatingCount, RatingValue } from "@/components/GoogleRating";
import type { Review } from "@/lib/reviews";

// Three Google reviews with the current rating, used on the town pages and the repair pages.
export function CustomerReviews({ reviews }: { reviews: Review[] }) {
  return (
    <section className="mt-16 lg:mt-20">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2 className="display text-3xl sm:text-4xl">What customers say</h2>
        <a href="/#reviews" className="font-semibold underline decoration-accent decoration-2 underline-offset-4">Rated <RatingValue /> from <RatingCount /></a>
      </div>
      <ul className="mt-6 grid gap-5 lg:grid-cols-3">
        {reviews.map((r) => (
          <li key={r.name} className="flex flex-col rounded-xl bg-muted p-6">
            <span role="img" aria-label="5 out of 5 stars" className="flex">
              {[1, 2, 3, 4, 5].map((n) => <Star key={n} aria-hidden className="h-4 w-4 fill-[#FBBC04] text-[#FBBC04]" />)}
            </span>
            <blockquote className="mt-3 grow leading-relaxed">{r.text}</blockquote>
            <p className="mt-4 text-sm text-muted-foreground"><strong className="text-foreground">{r.name}</strong>, {r.tag === "Google review" ? r.tag : `${r.tag}, Google review`}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
