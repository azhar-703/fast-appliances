export type Review = { name: string; text: string; tag: string };

export const REVIEWS: Review[] = [
  // Copied word for word from our Google Business Profile reviews (December 2026).
  { name: "Kofi A.", text: "Excellent response and advise. Mohammed privided cogent and important advice that saved a lot of money. I recommend him thoroughly.", tag: "Google review" },
  { name: "Jagroop S.", text: "Fast and reliable service, called and came on the same day in Uxbridge, will use again", tag: "Uxbridge" },
  { name: "Adam K.", text: "Muhammad very quick and fast with the job. Would recommend highly!", tag: "Google review" },
  { name: "Gabriel R.", text: "Very prompt and fairly priced service. Quite professinal", tag: "Google review" },
  { name: "Shaheena S.", text: "Wonderful service..very reasonable and reliable.", tag: "Google review" },
  { name: "Keith M.", text: "Best oven repairs in Egham Surrey", tag: "Oven, Egham" },
];

// Google reviews that name a town, shown first on that town's page. Also copied word for word.
export const TOWN_REVIEWS: Record<string, { name: string; text: string; tag: string }[]> = {
  "egham-windsor-slough": [{ name: "Keith M.", text: "Best oven repairs in Egham Surrey", tag: "Oven, Egham" }],
  slough: [{ name: "Claudeth H.", text: "Repair of washing machine. Quickly identified problem, had the needed part, repaired and tested.", tag: "Washing machine, Slough" }],
  windsor: [{ name: "Dianne", text: "Quick oven repair in Windsor", tag: "Oven, Windsor" }],
  southall: [{ name: "Rav S.", text: "Prompt repairs reasonable price in southall area", tag: "Southall" }],
  uxbridge: [
    { name: "Jagroop S.", text: "Fast and reliable service, called and came on the same day in Uxbridge, will use again", tag: "Uxbridge" },
    { name: "Uday K.", text: "We are based in Uxbridge and had an issue with the Electrolux oven.Mohammed came to our house and repaied it in an hour.We have good experience with him.", tag: "Uxbridge" },
  ],
};
const GENERAL = [
  { name: "Rozer R.", text: "Mr Mohammed is the best Engineer I have ever seen. He came on 25th when nobody available and fixed my Washing Machine.", tag: "Washing machine" },
  ...REVIEWS.filter((r) => r.tag === "Google review"),
];
// Google reviews about one kind of appliance, shown first on that repair page.
const SERVICE_REVIEWS: Record<string, Review[]> = {
  "washing-machine-repair": [...TOWN_REVIEWS.slough, GENERAL[0]],
  "oven-cooker-repair": [...TOWN_REVIEWS["egham-windsor-slough"], ...TOWN_REVIEWS.windsor, TOWN_REVIEWS.uxbridge[1]],
};
// Three reviews for a repair page: about that appliance first, then general ones.
export function reviewsForService(slug: string, index: number) {
  const own = SERVICE_REVIEWS[slug] ?? [];
  const general = REVIEWS.filter((r) => r.tag === "Google review");
  return [...own, ...general.map((_, i) => general[(i + index) % general.length])].slice(0, 3);
}
// Three reviews for a town page: its own first, then others in a different order on each page.
export function reviewsFor(slug: string, index: number) {
  const own = TOWN_REVIEWS[slug] ?? [];
  const rest = GENERAL.map((_, i) => GENERAL[(i + index) % GENERAL.length]);
  return [...own, ...rest].slice(0, 3);
}
