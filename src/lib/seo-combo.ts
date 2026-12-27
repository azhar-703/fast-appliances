// Service + town pages, e.g. /washing-machine-repair/staines-upon-thames.
// Built from the service data and the town data so each page combines the
// appliance's faults and prices with the town's postcodes, streets and housing.
import {
  AREAS,
  SERVICES,
  CORE_AREA_SLUGS,
  isComboPage,
  type AreaPage,
  type Faq,
  type ServicePage,
} from "./seo-pages";
import { LOCAL_COMBOS, localKey, type LocalCombo } from "./seo-combo-local";
import { findLocalExtra, type LocalExtra } from "./seo-local";

export type ComboPage = {
  service: ServicePage;
  area: AreaPage;
  title: string;
  description: string;
  h1: string;
  lead: string;
  coverage: string;
  faqs: Faq[];
  // Hand-written content for our main towns (see seo-combo-local.ts).
  local?: LocalCombo;
  // More sections for the pages people already find in Google (see seo-local.ts).
  extra?: LocalExtra;
};

const titleCase = (s: string) =>
  s
    .replace(" and ", " & ")
    .split(" ")
    .map((w) => (w === "&" ? w : w[0].toUpperCase() + w.slice(1)))
    .join(" ");

const listJoin = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

function pickTitle(service: ServicePage, area: AreaPage) {
  const name = titleCase(service.name);
  const from = Math.min(...service.prices.map((p) => p.price));
  const pc = area.postcodes.length <= 2 ? ` (${area.postcodes.join(", ")})` : "";
  const options = [
    ...(area.titleName ? [`${name} Repair ${area.titleName}${pc} | £${from}`] : []),
    `${name} Repair ${area.short}${pc} | Same-Day | £${from}`,
    `${name} Repair ${area.short} | Same-Day | £${from}`,
    `${name} Repair ${area.short} | Same-Day`,
    `${name} Repair ${area.short}`,
  ];
  return options.find((t) => t.length <= 60) ?? options[options.length - 1];
}

function pickDescription(service: ServicePage, area: AreaPage) {
  const lower = service.name.toLowerCase();
  const from = Math.min(...service.prices.map((p) => p.price));
  const options = [
    `${service.name} repair in ${area.name} (${area.postcodes.join(", ")}) by local engineers. Same-day visits, £${from} fixed price, 60-day parts warranty.`,
    `Local ${lower} repair in ${area.short} (${area.postcodes.join(", ")}). Same-day visits from our Stanwell base, £${from} fixed price, 60-day parts warranty.`,
    `Local ${lower} repair in ${area.short}. Same-day visits, £${from} fixed price, 60-day parts warranty.`,
  ];
  return options.find((d) => d.length <= 160) ?? options[options.length - 1];
}

export function buildCombo(serviceSlug: string, areaSlug: string): ComboPage | undefined {
  if (!isComboPage(serviceSlug, areaSlug)) return undefined;
  const service = SERVICES.find((s) => s.slug === serviceSlug);
  const base = AREAS.find((a) => a.slug === areaSlug);
  if (!service || !base) return undefined;
  const area: AreaPage = { ...base, ...base.combo };

  const lower = service.name.toLowerCase();
  const lc = (t: string) => (t.startsWith("American") ? t : t.toLowerCase());
  const prices = service.prices.map((p) => `£${p.price} (${lc(p.label)})`);
  const isBase = area.slug === "stanwell";
  const local = LOCAL_COMBOS[localKey(serviceSlug, areaSlug)];
  const extra = findLocalExtra(serviceSlug, areaSlug);
  // Questions written for this page only. Shared ones stay on /pricing and /contact.
  const ownFaqs = [...(extra?.faqs ?? []), ...(local?.faqs ?? [])];

  return {
    service,
    area,
    title: pickTitle(service, area),
    description: local?.lead ?? pickDescription(service, area),
    h1: `${service.name} repair in ${area.name}`,
    local,
    extra,
    lead: local
      ? local.lead
      : isBase
      ? `Our engineers are based in Stanwell, so ${lower} repairs in ${area.postcodes.join(", ")} are among the quickest we do. Call before 9pm for a same-day visit.`
      : `Local ${lower} repair across ${area.postcodes.join(", ")}, ${area.distance}. Call before 9pm and we aim to be with you the same day.`,
    coverage: local?.intro ?? `We repair ${lower}s in homes, flats and rented properties across ${listJoin(area.neighbourhoods)}. Our fixed repair price is ${listJoin(prices)}, and any part we fit has a 60-day warranty.`,
    faqs: ownFaqs.length > 0 ? ownFaqs : [
      {
        q: `How much is a ${lower} repair in ${area.short}?`,
        a: `The same fixed price as everywhere we cover: ${listJoin(prices)}. There is no extra travel charge for ${area.short}.`,
      },
      {
        q: `Can you come to ${area.short} today?`,
        a: isBase
          ? "Yes, in most cases. We're based in Stanwell, so call before 9pm and we can usually reach you the same day. You can also choose a 3-hour window for tomorrow."
          : `${area.short} is ${area.distance}. Call before 9pm and we aim to reach you the same day, or choose a 3-hour window for tomorrow.`,
      },
      ...service.faqs.slice(0, 2),
      {
        q: "Can you work with my landlord or letting agent?",
        a: "Yes. We can invoice a landlord or letting agent directly; just tell us when you book.",
      },
    ],
  };
}

export const ALL_COMBOS = CORE_AREA_SLUGS.flatMap((a) =>
  SERVICES.filter((s) => isComboPage(s.slug, a)).map((s) => ({ service: s.slug, area: a })),
);
