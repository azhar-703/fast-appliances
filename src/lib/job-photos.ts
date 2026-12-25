// Photos from our own repair jobs, used on the homepage and the service pages.
// Only the best, clearest shots. Files are in public/images/jobs: 640px squares,
// plus 240px "-sm" copies for small thumbnails.
// Electric appliances only: no gas hobs or cookers, because we don't repair gas.
export type JobPhoto = { src: string; alt: string };

const photo = (file: string, alt: string): JobPhoto => ({ src: `/images/jobs/${file}.jpg`, alt });

// The copy with corrected colours, used at the top of the service pages.
const corrected = (p: JobPhoto): JobPhoto => ({ ...p, src: p.src.replace(/\.jpg$/, "-corrected.jpg") });

export const JOB_PHOTOS = {
  boschIntegratedWasher: photo("bosch-integrated-washing-machine-repair", "Bosch integrated washing machine repair"),
  aegIntegratedWasher: photo("aeg-integrated-washing-machine-repair", "AEG integrated washing machine repair"),
  amicaWasher: photo("amica-washing-machine-repair", "Amica washing machine repair"),
  americanFridgeFreezer: photo("american-fridge-freezer-repair", "American-style fridge freezer repair"),
  fridgeEvaporator: photo("fridge-evaporator-repair", "Fridge evaporator repair"),
  stovesRangeCooker: photo("stoves-electric-range-cooker-repair", "Stoves electric range cooker repair"),
  ceramicHob: photo("ceramic-hob-repair", "Ceramic hob repair"),
  builtInDoubleOven: photo("built-in-double-oven-repair", "Built-in double oven repair"),
  integratedDishwasher: photo("integrated-dishwasher-open-repair", "Integrated dishwasher repair"),
  hotpointDishwasher: photo("hotpoint-dishwasher-repair", "Hotpoint dishwasher repair"),
  boschTumbleDryer: photo("bosch-tumble-dryer-repair", "Bosch tumble dryer repair"),
  samsungMicrowave: photo("samsung-microwave-repair", "Samsung microwave repair"),
};

const team = (file: string, alt: string): JobPhoto => ({ src: `/images/team/${file}.jpg`, alt });

// Our engineer at work.
export const TEAM_PHOTOS = {
  oven: team("engineer-oven-repair", "Our engineer repairing a built-in oven"),
  dishwasher: team("engineer-dishwasher-repair", "Our engineer checking a dishwasher"),
  testing: team("engineer-electrical-test", "Our engineer testing an appliance with a meter"),
  screwdriver: team("engineer-with-screwdriver", "Our engineer working on an appliance with a screwdriver"),
};

const J = JOB_PHOTOS;

// Photo at the top of each service page, and of the service pages for each town.
export const SERVICE_HERO: Record<string, JobPhoto> = {
  "washing-machine-repair": corrected(J.boschIntegratedWasher),
  "fridge-freezer-repair": corrected(J.americanFridgeFreezer),
  "oven-cooker-repair": TEAM_PHOTOS.oven,
  "dishwasher-repair": TEAM_PHOTOS.dishwasher,
  "tumble-dryer-repair": corrected(J.boschTumbleDryer),
  "microwave-repair": corrected(J.samsungMicrowave),
};

// Gallery on each service page. Tumble dryers and microwaves have one photo, shown at the top.
export const SERVICE_GALLERY: Record<string, JobPhoto[]> = {
  "washing-machine-repair": [J.boschIntegratedWasher, J.aegIntegratedWasher, J.amicaWasher],
  "fridge-freezer-repair": [J.americanFridgeFreezer, J.fridgeEvaporator],
  "oven-cooker-repair": [J.stovesRangeCooker, J.ceramicHob, J.builtInDoubleOven],
  "dishwasher-repair": [J.integratedDishwasher, J.hotpointDishwasher],
};

// Gallery on the homepage. The service list above it already shows the other photos.
export const HOME_GALLERY: JobPhoto[] = [
  J.ceramicHob,
  J.aegIntegratedWasher,
  J.builtInDoubleOven,
  J.fridgeEvaporator,
  J.boschTumbleDryer,
  J.hotpointDishwasher,
];
