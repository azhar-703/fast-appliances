// Content for the appliance (service) pages and the town (area) pages.
// Each page has its own wording so search engines treat it as a real page,
// not a copy of the homepage with a different town name.
import { EXTRA_AREAS } from "./seo-areas-extra";

export const SITE_URL = "https://www.fastappliancesrepair.co.uk";
export const PHONE_DISPLAY = "07827 045534";
export const PHONE_TEL = "tel:+447827045534";
export const WHATSAPP_URL = "https://wa.me/447827045534";

export type Faq = { q: string; a: string };

// One business entity, referenced by every page's schema.
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const PROVIDER_REF = { "@id": BUSINESS_ID };

export type ServicePage = {
  slug: string;
  name: string; // "Washing machine"
  title: string;
  description: string;
  h1: string;
  intro: string[];
  prices: { label: string; price: number }[];
  faults: { name: string; detail: string }[];
  brands: string[];
  tips: { heading: string; body: string };
  faqs: Faq[];
};

export type AreaPage = {
  slug: string;
  name: string; // "Staines-upon-Thames"
  short: string; // "Staines"
  title: string;
  description: string;
  h1: string;
  postcodes: string[];
  distance: string;
  intro: string[];
  neighbourhoods: string[];
  local: { heading: string; body: string };
  faqs: Faq[];
};

const BRANDS_COMMON = ["Bosch", "Samsung", "Hotpoint", "Indesit", "Beko", "LG", "Whirlpool", "Zanussi", "AEG", "Siemens", "Hoover", "Candy", "Miele", "Neff"];

export const SERVICES: ServicePage[] = [
  {
    slug: "washing-machine-repair",
    name: "Washing machine",
    title: "Washing Machine Repair Staines & West London | £75 Fixed Price",
    description:
      "Washing machine not draining, spinning or turning on? Same-day washing machine repair in Staines, Ashford, Hayes & West London. £75 fixed price, 90-day warranty.",
    h1: "Washing machine repair in Staines & West London",
    intro: [
      "A washing machine that stops mid-cycle, won't drain or leaves clothes soaking wet can put a whole household on hold. Our local engineers repair freestanding and integrated washing machines across Staines, Ashford, Stanwell, Hayes and the surrounding towns, usually in a single visit.",
      "Call before 6pm and we'll aim to be with you the same day. You'll know the price before we start: a fixed repair price, with parts quoted upfront, and every repair backed by a 90-day warranty on parts and labour.",
    ],
    prices: [
      { label: "Freestanding washing machine", price: 75 },
      { label: "Integrated washing machine", price: 90 },
    ],
    faults: [
      { name: "Not draining", detail: "Usually a blocked filter or pump, a kinked drain hose or a failed drain pump. Often fixed on the spot." },
      { name: "Not spinning", detail: "Worn carbon brushes, a faulty motor, a broken drive belt or an out-of-balance load sensor." },
      { name: "Drum won't turn", detail: "Broken belt, seized bearings or a motor fault. We check the drum spider and bearings for wear." },
      { name: "Leaking water", detail: "Split door seal, loose hose, cracked detergent drawer housing or a worn pump seal." },
      { name: "Very noisy or banging", detail: "Worn drum bearings, broken suspension or shock absorbers, or a coin trapped in the pump." },
      { name: "Door won't open or lock", detail: "Faulty door interlock, broken handle or a machine that still thinks there's water in the drum." },
      { name: "Not heating", detail: "A failed heating element, thermostat or NTC sensor, which leaves clothes cold and poorly washed." },
      { name: "Error codes", detail: "We read fault codes on Bosch, Samsung, Hotpoint, LG and other machines to find the cause quickly." },
    ],
    brands: BRANDS_COMMON,
    tips: {
      heading: "Before you call: three quick checks",
      body: "Check the filter behind the small flap at the bottom front of the machine (put a towel down first), make sure the drain hose isn't kinked behind the machine, and try a different socket to rule out a power fault. If none of that helps, give us a call.",
    },
    faqs: [
      { q: "Is it worth repairing my washing machine?", a: "If the machine is under about 10 years old and the drum and bearings are in good shape, a repair is usually much cheaper than a new machine. Our engineer will tell you honestly if it isn't worth fixing." },
      { q: "How much does a washing machine repair cost?", a: "Our fixed repair price is £75 for a freestanding washing machine and £90 for an integrated one. If a part is needed, we quote it before fitting it." },
      { q: "Can you come today?", a: "If you call before 6pm we aim to visit the same day. Next-day appointments are always available." },
      { q: "Do you repair washer dryers?", a: "Yes. We repair washer dryers as well as standard washing machines, including drying faults." },
    ],
  },
  {
    slug: "fridge-freezer-repair",
    name: "Fridge freezer",
    title: "Fridge Freezer Repair Staines & West London | Same-Day",
    description:
      "Fridge not cooling or freezer icing up? Same-day fridge freezer repair in Staines, Ashford, Hayes & West London, including American-style. From £75, 90-day warranty.",
    h1: "Fridge and freezer repair in Staines & West London",
    intro: [
      "When a fridge or freezer stops cooling, every hour counts: food goes off and freezers start to defrost. We prioritise cooling faults and aim to reach you the same day if you call before 6pm.",
      "We repair standard fridges, under-counter freezers, integrated fridge freezers and American-style side-by-side models across Staines, Ashford, Stanwell, Feltham, Hayes and nearby towns.",
    ],
    prices: [
      { label: "Freestanding fridge or freezer", price: 75 },
      { label: "Integrated fridge freezer", price: 90 },
      { label: "American-style fridge freezer", price: 110 },
    ],
    faults: [
      { name: "Fridge not cooling", detail: "Often a failed fan, a blocked air channel, a faulty thermostat or a start relay that stops the compressor running." },
      { name: "Freezer working but fridge warm", detail: "A classic sign of a frozen or blocked air duct, a damper fault or a failed evaporator fan." },
      { name: "Ice building up", detail: "A worn door seal, a defrost heater or defrost timer fault, or a blocked drain in the back of the fridge." },
      { name: "Water on the floor or inside", detail: "Blocked defrost drain hole, a split drain tray or a leak from an American-style water filter or ice maker." },
      { name: "Clicking, buzzing or very loud", detail: "Compressor relay faults, worn fan motors or a condenser fan hitting ice." },
      { name: "Light on but nothing cold", detail: "The power is fine, so it is usually the compressor, relay, thermostat or control board." },
      { name: "American fridge water and ice faults", detail: "Ice maker not making ice, water dispenser not working, or a frozen water line." },
    ],
    brands: ["Samsung", "LG", "Bosch", "Beko", "Hotpoint", "Indesit", "Whirlpool", "Haier", "Hisense", "Fisher & Paykel", "Liebherr", "Siemens", "Neff", "Smeg"],
    tips: {
      heading: "While you wait for the engineer",
      body: "Keep the doors closed as much as possible: a full freezer stays frozen for around a day if it isn't opened. Make sure the vents inside aren't blocked by food, and check there's a gap behind the appliance for air to flow.",
    },
    faqs: [
      { q: "Do you repair American-style fridge freezers?", a: "Yes. American-style fridge freezers are a fixed £110 repair price, including side-by-side and French-door models with ice makers." },
      { q: "Can you re-gas a fridge?", a: "Our engineer will diagnose whether there is a sealed-system (gas) fault. If there is, we'll explain the options and cost honestly before any work." },
      { q: "How quickly can you come?", a: "Cooling faults are a priority. Call before 6pm and we aim to visit the same day; next-day slots are always available." },
      { q: "Should I switch it off?", a: "If it is making a burning smell or tripping the electrics, switch it off at the wall. Otherwise leave it running with the doors closed until we arrive." },
    ],
  },
  {
    slug: "oven-cooker-repair",
    name: "Oven and cooker",
    title: "Oven & Cooker Repair Staines & West London | £75 Fixed Price",
    description:
      "Oven not heating, fan not working or hob faulty? Same-day oven and cooker repair in Staines, Ashford, Hayes & West London. £75 fixed price, 90-day warranty.",
    h1: "Oven and cooker repair in Staines & West London",
    intro: [
      "An oven that won't heat up or a fan that has gone quiet usually needs a single part, and most oven faults can be fixed in one visit. We repair electric ovens, built-in single and double ovens, freestanding cookers and electric hobs.",
      "Our engineers cover Staines, Ashford, Stanwell, Sunbury, Hounslow, Hayes and nearby towns, with same-day visits when you call before 6pm.",
    ],
    prices: [
      { label: "Freestanding cooker", price: 75 },
      { label: "Built-in (integrated) oven", price: 90 },
    ],
    faults: [
      { name: "Oven not heating", detail: "Usually a failed fan element, top or bottom element, a thermostat or a thermal cut-out." },
      { name: "Fan not working or noisy", detail: "A worn fan motor or bearings. The fan oven heats unevenly or not at all without it." },
      { name: "Oven too hot or burning food", detail: "A faulty thermostat or temperature sensor that no longer switches the heat off correctly." },
      { name: "Tripping the electrics", detail: "Often a shorted heating element. Switch off at the isolator and we'll find the cause safely." },
      { name: "Door won't close or seal is loose", detail: "Worn hinges or a perished door seal that lets heat escape and stops the oven reaching temperature." },
      { name: "Clock, timer or controls dead", detail: "Faulty timer, control knobs, selector switch or control board." },
      { name: "Hob rings or zones not working", detail: "Electric hob elements, energy regulators and touch control faults." },
    ],
    brands: ["Bosch", "Neff", "Siemens", "AEG", "Zanussi", "Hotpoint", "Indesit", "Beko", "Belling", "Stoves", "Leisure", "Smeg", "Samsung", "Electrolux"],
    tips: {
      heading: "A note on safety",
      body: "Electric ovens and cookers run on a high-current circuit. If your oven is tripping the fuse box or smells of burning, switch it off at the cooker switch and don't try to open the back panel. Our engineers isolate and test the circuit before every repair.",
    },
    faqs: [
      { q: "Do you repair gas cookers?", a: "No. We repair electric ovens, cookers and hobs only. For gas appliances, please use a Gas Safe registered engineer." },
      { q: "How much is an oven repair?", a: "Our fixed repair price is £75 for a freestanding cooker and £90 for a built-in oven. Parts are quoted before we fit them." },
      { q: "Can you replace an oven element or fan the same day?", a: "We carry common elements and fan motors in the van, so many repairs are finished on the first visit." },
      { q: "Do you repair double ovens?", a: "Yes, both built-in double ovens and freestanding cookers with two cavities." },
    ],
  },
  {
    slug: "dishwasher-repair",
    name: "Dishwasher",
    title: "Dishwasher Repair Staines & West London | £75 Fixed Price",
    description:
      "Dishwasher not draining, not cleaning or showing an error? Same-day dishwasher repair in Staines, Ashford, Hayes & West London. £75 fixed price, 90-day warranty.",
    h1: "Dishwasher repair in Staines & West London",
    intro: [
      "Most dishwasher problems come down to water not getting in, not getting out, or not getting hot. Our engineers repair freestanding, slimline and fully integrated dishwashers, usually on the first visit.",
      "We cover Staines, Ashford, Stanwell, Egham, Feltham, Hayes and the surrounding towns, with same-day visits when you call before 6pm and a 90-day warranty on every repair.",
    ],
    prices: [
      { label: "Freestanding dishwasher", price: 75 },
      { label: "Integrated dishwasher", price: 90 },
    ],
    faults: [
      { name: "Not draining", detail: "Blocked filter or sump, a drain pump jammed with glass or food, or a blocked waste connection under the sink." },
      { name: "Dishes not clean", detail: "Blocked spray arms, a failed wash pump, low water fill or a heater that isn't working." },
      { name: "Not filling with water", detail: "Faulty inlet valve, a kinked supply hose or an Aquastop valve that has tripped." },
      { name: "Leaking", detail: "Worn door seal, a cracked sump, a leaking pump or a loose hose connection." },
      { name: "Not drying", detail: "Heater, fan or rinse-aid dispenser faults." },
      { name: "Error codes and flashing lights", detail: "E15, E24, F-codes and flashing lights all point to specific faults that we diagnose on site." },
    ],
    brands: ["Bosch", "Siemens", "Neff", "Beko", "Hotpoint", "Indesit", "Samsung", "LG", "AEG", "Zanussi", "Miele", "Whirlpool", "Candy", "Hisense"],
    tips: {
      heading: "Quick check: the filter",
      body: "Take out the bottom basket and twist out the filter in the base of the dishwasher. Rinse it under the tap and check for broken glass. A blocked filter is the most common reason a dishwasher stops draining or cleaning properly.",
    },
    faqs: [
      { q: "My Bosch dishwasher shows E15. What does it mean?", a: "E15 means water has been detected in the base, so the leak protection has switched on. We find and fix the leak, then reset the system." },
      { q: "Do you repair integrated dishwashers?", a: "Yes. Integrated dishwashers have a £90 fixed repair price because the unit has to be carefully slid out of the kitchen run." },
      { q: "Is it worth repairing a dishwasher?", a: "Pumps, valves and heaters are usually far cheaper than a new dishwasher plus fitting. We'll tell you if it isn't worth it." },
      { q: "Can you come today?", a: "Call before 6pm and we aim to be with you the same day." },
    ],
  },
  {
    slug: "tumble-dryer-repair",
    name: "Tumble dryer",
    title: "Tumble Dryer Repair Staines & West London | £75 Fixed Price",
    description:
      "Tumble dryer not heating, not turning or stopping early? Same-day tumble dryer repair in Staines, Ashford, Hayes & West London. £75 fixed price, 90-day warranty.",
    h1: "Tumble dryer repair in Staines & West London",
    intro: [
      "We repair vented, condenser and heat-pump tumble dryers, freestanding and integrated. Most faults, from a dryer that won't heat to one that won't turn, can be fixed in a single visit.",
      "Our engineers cover Staines, Ashford, Stanwell, Shepperton, Hounslow, Hayes and nearby towns, with same-day visits when you call before 6pm.",
    ],
    prices: [
      { label: "Freestanding tumble dryer", price: 75 },
      { label: "Integrated tumble dryer", price: 90 },
    ],
    faults: [
      { name: "Not heating", detail: "A failed heating element, thermal fuse or thermostat, often caused by a blocked filter or vent hose." },
      { name: "Drum not turning", detail: "Broken drive belt, worn drum rollers or a faulty motor." },
      { name: "Squeaking or rumbling", detail: "Worn drum bearings, rollers or felt seals." },
      { name: "Stops early or clothes still damp", detail: "Faulty humidity sensor, blocked condenser or a full water tank sensor." },
      { name: "Not starting", detail: "Door switch, start button, thermal fuse or control board faults." },
      { name: "Water leaking from a condenser dryer", detail: "Blocked or disconnected pump, a cracked water container or a blocked condenser." },
    ],
    brands: ["Hotpoint", "Indesit", "Beko", "Bosch", "Siemens", "Samsung", "LG", "Hoover", "Candy", "AEG", "Zanussi", "Whirlpool", "Miele", "Electrolux"],
    tips: {
      heading: "Clean the filters regularly",
      body: "Empty the fluff filter after every load and clean the condenser unit (on condenser dryers) every month. Blocked filters make the dryer overheat, which is the most common cause of heater and thermal fuse failures.",
    },
    faqs: [
      { q: "Do you repair heat-pump dryers?", a: "Yes. We repair heat-pump, condenser and vented dryers." },
      { q: "My dryer smells of burning. What should I do?", a: "Switch it off at the wall straight away and don't use it until it has been checked. It is often fluff on the heater or a failing motor." },
      { q: "How much does a tumble dryer repair cost?", a: "Our fixed repair price is £75 for a freestanding dryer and £90 for an integrated one, with parts quoted before we fit them." },
      { q: "Do you repair washer dryers too?", a: "Yes, see our washing machine repair page. We fix the washing and the drying side." },
    ],
  },
  {
    slug: "microwave-repair",
    name: "Microwave",
    title: "Microwave Repair Staines & West London | From £75",
    description:
      "Microwave not heating, sparking or turntable stopped? Built-in and freestanding microwave repair in Staines, Ashford & West London. From £75, 90-day warranty.",
    h1: "Microwave repair in Staines & West London",
    intro: [
      "Built-in microwaves and combination microwave ovens are often worth repairing, especially when they sit in a matching bank of kitchen appliances and a replacement would mean refitting the housing. Our engineers repair built-in and freestanding microwaves across Staines, Ashford, Stanwell, Hayes and nearby towns.",
      "Call before 6pm and we aim to visit the same day. The repair price is fixed and agreed before we start, parts are quoted before fitting, and the work carries a 90-day warranty on parts and labour.",
    ],
    prices: [
      { label: "Freestanding microwave", price: 75 },
      { label: "Built-in or combination microwave", price: 90 },
    ],
    faults: [
      { name: "Runs but doesn't heat", detail: "Usually a failed magnetron, high-voltage diode or capacitor. These parts hold a dangerous charge even when unplugged, so this is a job for an engineer." },
      { name: "Sparking inside", detail: "Often a burnt waveguide cover, damaged interior paint or metal left inside. Stop using it until it has been checked." },
      { name: "Turntable not turning", detail: "A worn turntable motor, coupler or roller ring." },
      { name: "Won't start or door won't close", detail: "Faulty door interlock switches, a worn door latch or a failed control board." },
      { name: "Light or fan stays on", detail: "A stuck door switch or relay on the control board." },
      { name: "Combination oven not grilling or baking", detail: "Failed grill element, convection fan or thermostat in combination microwave ovens." },
    ],
    brands: ["Panasonic", "Samsung", "LG", "Sharp", "Bosch", "Neff", "Siemens", "AEG", "Miele", "Hotpoint", "Whirlpool", "Smeg", "Russell Hobbs", "Daewoo"],
    tips: {
      heading: "Safety first",
      body: "Never remove a microwave's outer case: the high-voltage capacitor inside can stay charged after the plug is pulled. If it is sparking, smoking or the door is damaged, unplug it and leave it for the engineer.",
    },
    faqs: [
      { q: "Is it worth repairing a microwave?", a: "Built-in and combination microwaves usually are, because a replacement often means refitting the housing. For a cheap freestanding microwave, our engineer will tell you honestly if replacing it makes more sense." },
      { q: "How much does a microwave repair cost?", a: "Our fixed repair price is £75 for a freestanding microwave and £90 for a built-in or combination model, with any parts quoted before fitting." },
      { q: "Can you come today?", a: "If you call before 6pm we aim to visit the same day. Next-day appointments are always available." },
    ],
  },
];

export const AREAS: AreaPage[] = [
  {
    slug: "staines-upon-thames",
    name: "Staines-upon-Thames",
    short: "Staines",
    title: "Appliance Repair Staines-upon-Thames (TW18) | Same-Day | £75",
    description:
      "Same-day appliance repair in Staines-upon-Thames. Washing machines, fridges, ovens, dishwashers and dryers. Local engineers, £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Staines-upon-Thames",
    postcodes: ["TW18"],
    distance: "about 2 miles from our Stanwell base",
    intro: [
      "Staines-upon-Thames is right on our doorstep. Our engineers are based in Stanwell, a few minutes away, so Staines is one of the areas where we can most often get to you the same day.",
      "We repair washing machines, fridge freezers, ovens, dishwashers, tumble dryers and microwaves in homes, flats and rental properties across the TW18 postcode, from the town centre and riverside flats to Laleham and Egham Hythe.",
    ],
    neighbourhoods: ["Staines town centre", "Laleham", "Egham Hythe", "Knowle Green", "Shortwood", "Riverside", "Penton Park"],
    local: {
      heading: "Flats, new builds and rentals in Staines",
      body: "Many of the newer apartment blocks around Staines have integrated appliances behind kitchen doors. We repair integrated washing machines, dishwashers and fridge freezers in place for a £90 fixed repair price, and we work with landlords and letting agents who need a repair done quickly between tenants.",
    },
    faqs: [
      { q: "Do you cover all of TW18?", a: "Yes, all of Staines-upon-Thames and Laleham are well within our 50-mile service area." },
      { q: "How quickly can you get to Staines?", a: "Staines is a short drive from our base, so if you call before 6pm we can usually reach you the same day." },
      { q: "Can you work with my landlord or agent?", a: "Yes. We can invoice a landlord or letting agent directly; just let us know when you book." },
    ],
  },
  {
    slug: "ashford",
    name: "Ashford, Middlesex",
    short: "Ashford",
    title: "Appliance Repair Ashford, Middlesex (TW15) | Same-Day | £75",
    description:
      "Same-day appliance repair in Ashford, Middlesex (TW15). Washing machine, fridge, oven, dishwasher and dryer repairs by local engineers. £75 fixed price.",
    h1: "Appliance repair in Ashford, Middlesex",
    postcodes: ["TW15"],
    distance: "about 2 miles from our Stanwell base",
    intro: [
      "Ashford in Middlesex is one of our busiest areas. It's next door to our Stanwell base, so our engineers are often already nearby and can fit in same-day visits when you call before 6pm.",
      "We repair all major domestic appliances across TW15, including family homes around Ashford Common and the flats near the station, with a fixed repair price and a 90-day warranty.",
    ],
    neighbourhoods: ["Ashford town centre", "Ashford Common", "Chattern Hill", "Clockhouse Lane", "Ashford Manor", "near Ashford station"],
    local: {
      heading: "Family homes, busy appliances",
      body: "Larger families mean washing machines and dishwashers run every day, so worn bearings, blocked pumps and failed heaters are the faults we see most in Ashford. Most are fixed in one visit from parts we carry in the van.",
    },
    faqs: [
      { q: "Is this Ashford in Middlesex or Kent?", a: "We cover Ashford in Middlesex (Surrey), postcode TW15, near Staines and Heathrow, not Ashford in Kent." },
      { q: "Do you charge a call-out fee on top?", a: "No. Our fixed repair price is £75 for freestanding and £90 for integrated appliances, with parts quoted upfront." },
      { q: "Can I book for tomorrow morning?", a: "Yes, next-day appointments are always available." },
    ],
  },
  {
    slug: "stanwell",
    name: "Stanwell",
    short: "Stanwell",
    title: "Appliance Repair Stanwell (TW19) | Local Engineers | Same-Day",
    description:
      "Appliance repair in Stanwell and Stanwell Moor (TW19), where our engineers are based. Same-day washing machine, fridge, oven and dishwasher repairs. £75 fixed price.",
    h1: "Appliance repair in Stanwell",
    postcodes: ["TW19"],
    distance: "where our engineers are based",
    intro: [
      "Stanwell is our home. Our engineers are based here, so Stanwell, Stanwell Moor and the streets around Heathrow's southern edge get the fastest response we can offer.",
      "Whether it's a washing machine that won't drain, a fridge that has stopped cooling or an oven that won't heat, we'll aim to be with you the same day if you call before 6pm.",
    ],
    neighbourhoods: ["Stanwell village", "Stanwell Moor", "Town Lane", "Long Lane", "Bedfont Road area"],
    local: {
      heading: "Your local repair team",
      body: "Being based in Stanwell means short travel times, so we can often fit in an urgent visit between other jobs. You get the same fixed price, the same genuine parts and the same 90-day warranty, from engineers who live and work locally.",
    },
    faqs: [
      { q: "Where are you based?", a: "Our engineers are based in Stanwell, TW19, and cover up to 50 miles around." },
      { q: "Can you come within a few hours?", a: "In Stanwell we often can. Call before 6pm and we'll give you a time window." },
      { q: "Do you repair appliances in Stanwell Moor?", a: "Yes, Stanwell Moor and the whole of TW19 are covered." },
    ],
  },
  {
    slug: "feltham-hounslow",
    name: "Feltham & Hounslow",
    short: "Feltham & Hounslow",
    title: "Appliance Repair Feltham & Hounslow | Same-Day | £75 Fixed",
    description:
      "Same-day appliance repair in Feltham, Bedfont and Hounslow (TW13, TW14, TW3, TW4, TW5). Washing machines, fridges, ovens and dishwashers. 90-day warranty.",
    h1: "Appliance repair in Feltham and Hounslow",
    postcodes: ["TW13", "TW14", "TW3", "TW4", "TW5"],
    distance: "about 4 to 6 miles from our Stanwell base",
    intro: [
      "Our engineers drive through Bedfont and Feltham every day, so Feltham, Hanworth and Hounslow are well covered for same-day and next-day repairs.",
      "We repair washing machines, fridge freezers, ovens, cookers, dishwashers and tumble dryers in houses and flats across TW13, TW14 and the Hounslow postcodes, with a fixed price agreed before any work.",
    ],
    neighbourhoods: ["Feltham", "Bedfont", "East Bedfont", "Hanworth", "Hounslow", "Hounslow West", "Cranford", "Heston"],
    local: {
      heading: "Busy households near Heathrow",
      body: "Many homes near Heathrow are shared or multi-generational, so appliances work hard. Washing machine drain pumps, fridge freezer fans and oven elements are the most common repairs we carry out here, and most are finished in a single visit.",
    },
    faqs: [
      { q: "Which Hounslow postcodes do you cover?", a: "All of them, including TW3, TW4 and TW5, plus Feltham (TW13) and Bedfont (TW14)." },
      { q: "How much is a repair in Feltham?", a: "The same as everywhere we cover: £75 for freestanding, £90 for integrated and £110 for American-style fridge freezers." },
      { q: "Do you offer weekend visits?", a: "Call us to check availability. We aim to fit urgent repairs in as soon as we can." },
    ],
  },
  {
    slug: "hayes-southall",
    name: "Hayes & Southall",
    short: "Hayes & Southall",
    title: "Appliance Repair Hayes & Southall (UB1-UB4) | Same-Day | £75",
    description:
      "Same-day appliance repair in Hayes and Southall. Washing machine, fridge freezer, oven and dishwasher repairs by local engineers. £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Hayes and Southall",
    postcodes: ["UB3", "UB4", "UB1", "UB2"],
    distance: "about 6 to 8 miles from our Stanwell base",
    intro: [
      "We carry out regular repairs in Hayes, Harlington and Southall, including for landlords and letting agents with properties in the area. Same-day visits are available when you call before 6pm.",
      "Our engineers repair freestanding and integrated washing machines, fridge freezers (including American-style), ovens, cookers, dishwashers and dryers across UB3, UB4, UB1 and UB2.",
    ],
    neighbourhoods: ["Hayes Town", "Harlington", "Yeading", "Hayes End", "Southall", "Norwood Green", "Dormers Wells"],
    local: {
      heading: "Large-family appliances and American fridges",
      body: "Hayes and Southall have plenty of larger households with big-capacity washing machines and American-style fridge freezers. We repair both, with American fridge freezers at a fixed £110 repair price, including water dispensers and ice makers.",
    },
    faqs: [
      { q: "Do you cover Harlington and Yeading?", a: "Yes, as well as Hayes Town, Hayes End and all of Southall." },
      { q: "Can you repair rental property appliances?", a: "Yes. We regularly work for landlords and letting agents and can invoice them directly." },
      { q: "Do you repair American-style fridge freezers in Hayes?", a: "Yes, for a fixed £110 repair price with parts quoted before fitting." },
    ],
  },
  {
    slug: "uxbridge-west-drayton",
    name: "Uxbridge & West Drayton",
    short: "Uxbridge & West Drayton",
    title: "Appliance Repair Uxbridge & West Drayton | Same-Day | £75",
    description:
      "Appliance repair in Uxbridge, West Drayton, Yiewsley and Hillingdon. Same-day washing machine, fridge, oven and dishwasher repairs. £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Uxbridge and West Drayton",
    postcodes: ["UB7", "UB8", "UB10"],
    distance: "about 4 to 8 miles from our Stanwell base",
    intro: [
      "West Drayton, Yiewsley and Uxbridge are a short drive up from Heathrow, and our engineers cover them for same-day and next-day appliance repairs.",
      "We fix washing machines, fridge freezers, ovens, dishwashers and tumble dryers in family homes, student lets and flats across UB7, UB8 and UB10, with a fixed repair price and a 90-day warranty.",
    ],
    neighbourhoods: ["West Drayton", "Yiewsley", "Harmondsworth", "Sipson", "Uxbridge", "Cowley", "Hillingdon", "Ickenham"],
    local: {
      heading: "Student lets and rented homes",
      body: "With Brunel University nearby, Uxbridge has many shared houses where one appliance serves a lot of people. We work with landlords to get washing machines and fridges back up and running quickly, and can invoice the landlord or agent directly.",
    },
    faqs: [
      { q: "Do you cover Harmondsworth and Sipson?", a: "Yes, along with West Drayton, Yiewsley, Cowley, Hillingdon, Ickenham and Uxbridge." },
      { q: "Can a tenant book a repair?", a: "Yes, tenants can book directly. If your landlord is paying, let us know and we'll arrange the invoice with them." },
      { q: "How fast can you come to Uxbridge?", a: "Call before 6pm and we aim to visit the same day; next-day appointments are always available." },
    ],
  },
  {
    slug: "sunbury-shepperton",
    name: "Sunbury & Shepperton",
    short: "Sunbury & Shepperton",
    title: "Appliance Repair Sunbury-on-Thames & Shepperton (TW16, TW17)",
    description:
      "Same-day appliance repair in Sunbury-on-Thames, Shepperton and Upper Halliford. Washing machines, fridges, ovens and dishwashers. £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Sunbury-on-Thames and Shepperton",
    postcodes: ["TW16", "TW17"],
    distance: "about 5 miles from our Stanwell base",
    intro: [
      "Sunbury-on-Thames, Shepperton and Upper Halliford sit just south of Ashford, a quick drive for our Stanwell-based engineers. We offer same-day visits when you call before 6pm.",
      "We repair built-in ovens, integrated dishwashers, fridge freezers, washing machines and tumble dryers across TW16 and TW17, with a fixed repair price agreed before we start.",
    ],
    neighbourhoods: ["Sunbury-on-Thames", "Sunbury Common", "Lower Sunbury", "Shepperton", "Upper Halliford", "Charlton Village", "Littleton"],
    local: {
      heading: "Built-in kitchens done carefully",
      body: "Many homes in Sunbury and Shepperton have fitted kitchens with built-in ovens and integrated dishwashers and fridges. Our engineers take care removing and refitting integrated appliances without damaging the kitchen units or flooring.",
    },
    faqs: [
      { q: "Do you cover Upper Halliford and Littleton?", a: "Yes, as well as Sunbury-on-Thames, Sunbury Common and Shepperton." },
      { q: "How much is a built-in oven repair?", a: "Integrated (built-in) appliances are a fixed £90 repair price, with parts quoted before fitting." },
      { q: "Is there a warranty?", a: "Every repair comes with a 90-day warranty on parts and labour." },
    ],
  },
  {
    slug: "egham-windsor-slough",
    name: "Egham, Windsor & Slough",
    short: "Egham, Windsor & Slough",
    title: "Appliance Repair Egham, Windsor & Slough | Same-Day | £75",
    description:
      "Same-day appliance repair in Egham, Windsor and Slough. Washers, fridges, ovens and dishwashers. £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Egham, Windsor and Slough",
    postcodes: ["TW20", "SL4", "SL3", "SL1", "SL2"],
    distance: "about 4 to 8 miles from our Stanwell base",
    intro: [
      "Across the river from Staines, Egham and Englefield Green are minutes away, and Windsor, Datchet, Langley and Slough are within easy reach for our engineers.",
      "We repair washing machines, fridge freezers, ovens, dishwashers and tumble dryers in homes and rented properties across TW20 and the Slough and Windsor postcodes, with same-day visits when you call before 6pm.",
    ],
    neighbourhoods: ["Egham", "Englefield Green", "Thorpe", "Virginia Water", "Old Windsor", "Windsor", "Datchet", "Langley", "Slough"],
    local: {
      heading: "Student houses and family homes",
      body: "Egham and Englefield Green have many shared student houses near Royal Holloway, while Windsor and Slough have a mix of family homes and flats. Washing machines and fridges in shared houses work especially hard, and we can invoice landlords directly.",
    },
    faqs: [
      { q: "Do you cover Virginia Water and Thorpe?", a: "Yes, along with Egham, Englefield Green, Old Windsor, Windsor, Datchet, Langley and Slough." },
      { q: "How much does a repair cost in Windsor?", a: "Our prices are the same across the whole area: £75 freestanding, £90 integrated and £110 American-style fridge freezers." },
      { q: "Can you come today?", a: "Call before 6pm and we aim to reach you the same day." },
    ],
  },
  {
    slug: "isleworth",
    name: "Isleworth",
    short: "Isleworth",
    title: "Appliance Repair Isleworth (TW7) | Same-Day | £75 Fixed Price",
    description:
      "Same-day appliance repair in Isleworth, Osterley and St Margarets (TW7). Washing machines, fridges, ovens, dishwashers and dryers. £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Isleworth",
    postcodes: ["TW7"],
    distance: "about 7 miles from our Stanwell base",
    intro: [
      "Isleworth sits between Hounslow and the river, an easy run along the A30 and A4 for our engineers. We cover the whole of TW7 for same-day and next-day appliance repairs.",
      "From terraced houses near the old town to flats around Osterley and Spring Grove, we repair washing machines, fridge freezers, ovens, dishwashers and tumble dryers, with the price agreed before we start.",
    ],
    neighbourhoods: ["Old Isleworth", "Spring Grove", "Osterley", "Worton", "Busch Corner", "St Margarets (TW7 side)"],
    local: {
      heading: "Older terraces, tight kitchens",
      body: "Many Isleworth homes have compact kitchens where the washing machine or dishwasher is squeezed into a narrow gap. Our engineers take care sliding appliances out and back without damaging worktops or flooring, and check the hoses and waste pipes while they're there.",
    },
    faqs: [
      { q: "Do you cover Osterley and Spring Grove?", a: "Yes, all of TW7 including Osterley, Spring Grove and Old Isleworth." },
      { q: "How much is a repair in Isleworth?", a: "£75 for freestanding appliances, £90 for integrated and £110 for American-style fridge freezers, with parts quoted before fitting." },
      { q: "Can you come the same day?", a: "Call before 6pm and we aim to reach you the same day; next-day slots are always available." },
    ],
  },
  {
    slug: "twickenham",
    name: "Twickenham",
    short: "Twickenham",
    title: "Appliance Repair Twickenham (TW1, TW2) | Same-Day | £75",
    description:
      "Same-day appliance repair in Twickenham, Whitton and Strawberry Hill (TW1, TW2). Washing machine, fridge, oven and dishwasher repairs. 90-day warranty.",
    h1: "Appliance repair in Twickenham",
    postcodes: ["TW1", "TW2"],
    distance: "about 8 miles from our Stanwell base",
    intro: [
      "Twickenham, Whitton and Strawberry Hill are a straightforward drive from our Stanwell base, and we cover TW1 and TW2 for same-day and next-day repairs.",
      "We repair freestanding and integrated washing machines, built-in ovens, dishwashers, fridge freezers and tumble dryers, with a fixed repair price and a 90-day warranty on parts and labour.",
    ],
    neighbourhoods: ["Twickenham town centre", "Whitton", "Strawberry Hill", "St Margarets", "Twickenham Green", "Heatham"],
    local: {
      heading: "Fitted kitchens and premium brands",
      body: "Twickenham homes often have fitted kitchens with built-in Bosch, Neff, Siemens and Miele appliances. We repair integrated appliances in place for a £90 fixed repair price and use genuine or manufacturer-approved parts wherever possible.",
    },
    faqs: [
      { q: "Do you cover Whitton and Strawberry Hill?", a: "Yes, along with St Margarets, Twickenham Green and the rest of TW1 and TW2." },
      { q: "Do you repair Miele and Neff appliances?", a: "Yes. We repair premium brands including Miele, Neff, Siemens and Bosch." },
      { q: "How quickly can you get to Twickenham?", a: "Call before 6pm and we aim to visit the same day; otherwise next day." },
    ],
  },
  {
    slug: "teddington",
    name: "Teddington",
    short: "Teddington",
    title: "Appliance Repair Teddington (TW11) | Same-Day | £75 Fixed Price",
    description:
      "Same-day appliance repair in Teddington and Hampton Wick (TW11). Washing machines, fridge freezers, ovens, dishwashers and dryers. £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Teddington",
    postcodes: ["TW11", "TW12"],
    distance: "about 8 miles from our Stanwell base",
    intro: [
      "Teddington, Hampton and Hampton Wick are reached quickly via Sunbury and the A316, so our engineers can often fit in a same-day visit when you call before 6pm.",
      "We repair washing machines, fridges and freezers, ovens and cookers, dishwashers and tumble dryers across TW11 and TW12, with a fixed price before any work starts.",
    ],
    neighbourhoods: ["Teddington", "Hampton Wick", "Hampton", "Hampton Hill", "Fulwell", "Broom Road area"],
    local: {
      heading: "Family homes with hard-working appliances",
      body: "Larger family houses around Teddington and Hampton often run a washing machine and tumble dryer every day. Worn drum bearings, blocked dryer filters and failed heating elements are the faults we see most, and most are fixed in one visit.",
    },
    faqs: [
      { q: "Do you cover Hampton and Hampton Hill?", a: "Yes, as well as Teddington, Hampton Wick and Fulwell." },
      { q: "Is there a call-out charge?", a: "No separate call-out: our fixed repair price is £75 freestanding and £90 integrated, with parts quoted upfront." },
      { q: "What warranty do I get?", a: "Every repair is guaranteed for 90 days on parts and labour." },
    ],
  },
  {
    slug: "richmond",
    name: "Richmond",
    short: "Richmond",
    title: "Appliance Repair Richmond (TW9, TW10) | Same-Day | £75",
    description:
      "Same-day appliance repair in Richmond, Kew and Ham (TW9, TW10). Washing machine, fridge, oven and dishwasher repairs by local engineers. 90-day warranty.",
    h1: "Appliance repair in Richmond",
    postcodes: ["TW9", "TW10"],
    distance: "about 9 miles from our Stanwell base",
    intro: [
      "We repair domestic appliances across Richmond, Kew, Ham and Petersham, covering TW9 and TW10 for same-day and next-day visits.",
      "Washing machines, fridge freezers, built-in ovens, dishwashers and tumble dryers are all repaired on site wherever possible, with a fixed repair price and a 90-day warranty.",
    ],
    neighbourhoods: ["Richmond town centre", "Kew", "North Sheen", "East Sheen (TW10 side)", "Ham", "Petersham", "Richmond Hill"],
    local: {
      heading: "Flats, period homes and parking",
      body: "Richmond has many period conversions and flats with integrated kitchens. We repair integrated washing machines, dishwashers and fridge freezers in place, and plan our visits around local parking so the engineer can get to you on time.",
    },
    faqs: [
      { q: "Do you cover Kew and Ham?", a: "Yes, along with Richmond, North Sheen, Petersham and Richmond Hill." },
      { q: "Do you repair integrated appliances in flats?", a: "Yes. Integrated appliances are a fixed £90 repair price." },
      { q: "Can you come today?", a: "Call before 6pm and we aim to be with you the same day." },
    ],
  },
  {
    slug: "kingston-upon-thames",
    name: "Kingston upon Thames",
    short: "Kingston",
    title: "Appliance Repair Kingston upon Thames (KT1, KT2) | Same-Day",
    description:
      "Same-day appliance repair in Kingston upon Thames, Surbiton and Norbiton. Washing machines, fridges, ovens, dishwashers and dryers. £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Kingston upon Thames",
    postcodes: ["KT1", "KT2", "KT6"],
    distance: "about 10 miles from our Stanwell base",
    intro: [
      "Kingston upon Thames, Surbiton and Norbiton are well within our service area, reached via Hampton and Hampton Wick. We offer same-day visits when you call before 6pm.",
      "Our engineers repair washing machines, fridge freezers (including American-style), ovens, cookers, dishwashers and tumble dryers across KT1, KT2 and KT6.",
    ],
    neighbourhoods: ["Kingston town centre", "Norbiton", "Kingston Hill", "Coombe", "Canbury", "Surbiton"],
    local: {
      heading: "Student lets and new-build flats",
      body: "Kingston has a large student population and many newer apartment blocks. We regularly repair washing machines and fridges in shared houses and integrated appliances in new-build flats, and we can invoice landlords and letting agents directly.",
    },
    faqs: [
      { q: "Do you cover Surbiton?", a: "Yes, along with Kingston, Norbiton, Kingston Hill and Coombe." },
      { q: "Can I book as a tenant?", a: "Yes. If your landlord is paying, tell us when you book and we'll arrange the invoice with them." },
      { q: "How much does a repair cost?", a: "£75 for freestanding appliances, £90 integrated and £110 American-style fridge freezers." },
    ],
  },
  {
    slug: "chiswick",
    name: "Chiswick",
    short: "Chiswick",
    title: "Appliance Repair Chiswick (W4) | Same-Day | £75 Fixed Price",
    description:
      "Same-day appliance repair in Chiswick, Gunnersbury and Turnham Green (W4). Washing machine, fridge, oven and dishwasher repairs. 90-day warranty.",
    h1: "Appliance repair in Chiswick",
    postcodes: ["W4"],
    distance: "about 11 miles from our Stanwell base, straight along the A4",
    intro: [
      "Chiswick is a straight run along the A4 from our Stanwell base, and we cover all of W4 for same-day and next-day appliance repairs.",
      "We repair integrated and freestanding washing machines, dishwashers, fridge freezers, built-in ovens and tumble dryers, with a fixed price agreed before any work and a 90-day warranty.",
    ],
    neighbourhoods: ["Chiswick High Road", "Turnham Green", "Gunnersbury", "Grove Park", "Strand on the Green", "Bedford Park"],
    local: {
      heading: "Period houses, modern kitchens",
      body: "Chiswick's Victorian and Edwardian houses often have modern fitted kitchens with built-in ovens, integrated dishwashers and premium brands. Our engineers repair them carefully in place, using genuine or manufacturer-approved parts.",
    },
    faqs: [
      { q: "Do you cover Grove Park and Strand on the Green?", a: "Yes, along with Turnham Green, Gunnersbury, Bedford Park and the rest of W4." },
      { q: "Do you repair built-in ovens?", a: "Yes, built-in single and double ovens at a fixed £90 repair price." },
      { q: "Can you come the same day?", a: "Call before 6pm and we aim to reach you the same day." },
    ],
  },
  {
    slug: "hanwell-ealing",
    name: "Hanwell & Ealing",
    short: "Hanwell & Ealing",
    title: "Appliance Repair Hanwell & Ealing (W7, W13, W5) | Same-Day",
    description:
      "Same-day appliance repair in Hanwell, West Ealing and Ealing. Washing machines, fridges, ovens, dishwashers and dryers. £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Hanwell and Ealing",
    postcodes: ["W7", "W13", "W5"],
    distance: "about 10 miles from our Stanwell base",
    intro: [
      "Hanwell, West Ealing and Ealing are just east of Southall, an area our engineers already cover every week. We offer same-day visits when you call before 6pm.",
      "We repair washing machines, fridge freezers, ovens and cookers, dishwashers and tumble dryers across W7, W13 and W5, with a fixed repair price and a 90-day warranty.",
    ],
    neighbourhoods: ["Hanwell", "Boston Manor", "West Ealing", "Northfields", "Ealing Broadway", "Pitshanger"],
    local: {
      heading: "Busy family homes and conversions",
      body: "Hanwell and Ealing have a mix of family houses and flat conversions. Washing machines that won't drain and fridge freezers that have stopped cooling are the most common call-outs, and most are fixed in a single visit from parts we carry in the van.",
    },
    faqs: [
      { q: "Do you cover Northfields and Boston Manor?", a: "Yes, along with Hanwell, West Ealing, Ealing Broadway and Pitshanger." },
      { q: "How much is a washing machine repair in Hanwell?", a: "£75 for a freestanding washing machine, £90 for an integrated one, with any parts quoted before fitting." },
      { q: "Do you work weekends?", a: "Call us to check availability. We fit urgent repairs in as soon as we can." },
    ],
  },
  {
    slug: "harrow",
    name: "Harrow",
    short: "Harrow",
    title: "Appliance Repair Harrow (HA1, HA2, HA3) | Same-Day | £75",
    description:
      "Appliance repair in Harrow, South Harrow, Wealdstone and Rayners Lane. Washing machine, fridge, oven and dishwasher repairs. £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Harrow",
    postcodes: ["HA1", "HA2", "HA3"],
    distance: "about 14 miles from our Stanwell base",
    intro: [
      "Harrow is at the northern edge of our regular area, reached via Hillingdon and Ruislip. We cover Harrow, South Harrow, Wealdstone and Rayners Lane for same-day and next-day repairs.",
      "Our engineers repair washing machines, fridge freezers (including American-style), ovens, dishwashers and tumble dryers across HA1, HA2 and HA3, with the price agreed before any work.",
    ],
    neighbourhoods: ["Harrow town centre", "Harrow on the Hill", "South Harrow", "Wealdstone", "Rayners Lane", "Kenton", "West Harrow"],
    local: {
      heading: "Larger households, bigger appliances",
      body: "Many Harrow households run large-capacity washing machines and American-style fridge freezers. We repair both, including American fridge water dispensers and ice makers, at a fixed £110 repair price for American-style models.",
    },
    faqs: [
      { q: "Do you cover Wealdstone and Kenton?", a: "Yes, along with Harrow, Harrow on the Hill, South Harrow, West Harrow and Rayners Lane." },
      { q: "Can you come the same day to Harrow?", a: "Call early. Before 6pm we aim to reach you the same day, and next-day slots are always available." },
      { q: "How much does it cost?", a: "£75 freestanding, £90 integrated and £110 American-style fridge freezers, with parts quoted before fitting." },
    ],
  },
  {
    slug: "reading",
    name: "Reading",
    short: "Reading",
    title: "Appliance Repair Reading (RG1, RG2, RG4, RG30) | Same-Day | £75",
    description:
      "Appliance repair in Reading, Earley, Woodley, Caversham and Tilehurst. Washing machine, fridge, oven and dishwasher repairs. £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Reading",
    postcodes: ["RG1", "RG2", "RG4", "RG5", "RG6", "RG30", "RG31"],
    distance: "about 28 miles from our Stanwell base, straight down the M4",
    intro: [
      "Reading is a straight run down the M4 from our Stanwell base and well inside our 50-mile service area. We cover the town centre and the surrounding suburbs for same-day and next-day appliance repairs.",
      "We repair washing machines, fridge freezers (including American-style), ovens and cookers, dishwashers and tumble dryers in houses, new-build flats and student lets across Reading, with the price agreed before any work.",
    ],
    neighbourhoods: ["Reading town centre", "Caversham", "Earley", "Woodley", "Tilehurst", "Whitley", "Southcote", "Lower Earley", "Emmer Green"],
    local: {
      heading: "Plan ahead for the fastest slot",
      body: "Because Reading is further from our base, we group visits by area. Call in the morning and we can usually fit you in the same day; next-day slots in Reading are always available. You pay the same fixed price as everywhere else we cover, with no extra travel charge.",
    },
    faqs: [
      { q: "Do you charge extra to come to Reading?", a: "No. Our fixed repair price is the same across our whole area: £75 freestanding, £90 integrated and £110 American-style fridge freezers." },
      { q: "Do you cover Woodley, Earley and Caversham?", a: "Yes, along with Tilehurst, Whitley, Southcote, Emmer Green and the town centre." },
      { q: "Can you come the same day?", a: "Call in the morning for the best chance of a same-day visit in Reading; next-day appointments are always available." },
      { q: "Do you repair appliances in student houses?", a: "Yes, and we can invoice the landlord or letting agent directly." },
    ],
  },
  {
    slug: "wokingham-bracknell",
    name: "Wokingham & Bracknell",
    short: "Wokingham & Bracknell",
    title: "Appliance Repair Wokingham & Bracknell (RG40, RG12, RG42) | £75",
    description:
      "Appliance repair in Wokingham, Bracknell, Crowthorne, Binfield and Finchampstead. Washing machines, fridges, ovens and dishwashers. £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Wokingham and Bracknell",
    postcodes: ["RG40", "RG41", "RG12", "RG42", "RG45"],
    distance: "about 18 to 22 miles from our Stanwell base",
    intro: [
      "Wokingham and Bracknell are reached quickly via the M4 or through Windsor and Ascot. We cover both towns and the villages around them for same-day and next-day appliance repairs.",
      "Our engineers repair washing machines, fridge freezers, built-in ovens, dishwashers and tumble dryers across RG40, RG41, RG12, RG42 and RG45, at the same fixed price we charge everywhere.",
    ],
    neighbourhoods: ["Wokingham town centre", "Winnersh", "Finchampstead", "Crowthorne", "Bracknell", "Binfield", "Warfield", "Sandhurst"],
    local: {
      heading: "Newer estates and fitted kitchens",
      body: "Many homes around Wokingham, Bracknell and Warfield are on newer estates with fully fitted kitchens and integrated appliances. We repair integrated washing machines, dishwashers and fridge freezers in place for a fixed £90 repair price.",
    },
    faqs: [
      { q: "Do you cover Crowthorne and Sandhurst?", a: "Yes, along with Wokingham, Winnersh, Finchampstead, Bracknell, Binfield and Warfield." },
      { q: "Is there a travel charge for Wokingham?", a: "No. The fixed repair price is the same across our whole service area." },
      { q: "How soon can you come?", a: "Call before midday for the best chance of a same-day visit; next-day slots are always available." },
    ],
  },
  {
    slug: "maidenhead",
    name: "Maidenhead",
    short: "Maidenhead",
    title: "Appliance Repair Maidenhead (SL6) | Same-Day | £75 Fixed Price",
    description:
      "Same-day appliance repair in Maidenhead, Cookham, Bray and Twyford. Washing machine, fridge, oven and dishwasher repairs. £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Maidenhead",
    postcodes: ["SL6", "RG10"],
    distance: "about 14 miles from our Stanwell base along the M4",
    intro: [
      "Maidenhead sits between Slough and Reading on the M4, so our engineers pass through regularly. We cover Maidenhead, Cookham, Bray and Twyford for same-day and next-day repairs.",
      "We repair washing machines, fridge freezers (including American-style), ovens, dishwashers and tumble dryers across SL6 and RG10, with the price agreed before any work and a 90-day warranty.",
    ],
    neighbourhoods: ["Maidenhead town centre", "Furze Platt", "Pinkneys Green", "Cox Green", "Bray", "Cookham", "Holyport", "Twyford"],
    local: {
      heading: "Between Slough and Reading",
      body: "Because Maidenhead is on our route between Slough and Reading, it's often easy to fit in a same-day visit. Built-in ovens, integrated dishwashers and American-style fridge freezers are common here, and we repair all of them.",
    },
    faqs: [
      { q: "Do you cover Cookham and Bray?", a: "Yes, along with Maidenhead, Furze Platt, Cox Green, Holyport and Twyford." },
      { q: "How much is a fridge freezer repair in Maidenhead?", a: "£75 freestanding, £90 integrated and £110 for an American-style fridge freezer, with parts quoted before fitting." },
      { q: "Can you come today?", a: "Call before 6pm and we aim to reach you the same day." },
    ],
  },
  {
    slug: "harlow",
    name: "Harlow",
    short: "Harlow",
    title: "Appliance Repair Harlow (CM17-CM20) | Same-Day | £75",
    description:
      "Appliance repair in Harlow, Old Harlow, Church Langley and Potter Street. Washing machines, fridge freezers, ovens and dishwashers. £75 fixed price, 90-day warranty.",
    h1: "Appliance repair in Harlow",
    postcodes: ["CM17", "CM18", "CM19", "CM20"],
    distance: "at the far edge of our area, reached round the M25 and M11",
    intro: [
      "We cover Harlow and its neighbourhoods for washing machine, fridge freezer, oven, dishwasher and tumble dryer repairs. Harlow is at the far edge of our service area, so we plan Harlow visits in advance and group them together.",
      "Call or WhatsApp us with the appliance and the fault, and we'll book you the earliest slot. You pay the same fixed repair price as everywhere else we cover, with parts quoted before fitting and a 90-day warranty on the work.",
    ],
    neighbourhoods: ["Harlow town centre", "Old Harlow", "Church Langley", "Newhall", "Potter Street", "Great Parndon", "Harlow Mill", "The Stow"],
    local: {
      heading: "Booking a repair in Harlow",
      body: "Because Harlow is further from our Stanwell base, same-day visits aren't always possible. Most Harlow repairs are booked for the next day or a set day in the week. Send us the make, model and fault when you book, and the engineer can bring the likely parts so the repair is finished in one visit.",
    },
    faqs: [
      { q: "Do you really cover Harlow?", a: "Yes. Harlow is at the edge of our area, so we schedule visits in advance rather than promising same-day. Call 07827 045534 to book." },
      { q: "Is there a travel charge for Harlow?", a: "No. The fixed repair price is the same: £75 freestanding, £90 integrated and £110 American-style fridge freezers." },
      { q: "Do you cover Old Harlow, Church Langley and Newhall?", a: "Yes, along with Potter Street, Great Parndon, Harlow Mill and the rest of CM17 to CM20." },
      { q: "How can I help the repair go faster?", a: "Send us a photo of the appliance's model label and describe the fault. The engineer can then bring the most likely parts." },
    ],
  },
  ...EXTRA_AREAS,
];

export const findService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const findArea = (slug: string) => AREAS.find((a) => a.slug === slug);

// Service + town pages ("Washing machine repair in Staines") are built for the
// core towns closest to the Stanwell base, where same-day visits are most likely.
export const CORE_AREA_SLUGS = [
  "staines-upon-thames",
  "ashford",
  "stanwell",
  "feltham-hounslow",
  "hayes-southall",
  "uxbridge-west-drayton",
];
export const COMBO_SERVICE_SLUGS = [
  "washing-machine-repair",
  "fridge-freezer-repair",
  "oven-cooker-repair",
  "dishwasher-repair",
  "tumble-dryer-repair",
];
export const isComboPage = (serviceSlug: string, areaSlug: string) =>
  COMBO_SERVICE_SLUGS.includes(serviceSlug) && CORE_AREA_SLUGS.includes(areaSlug);
export const comboHref = (serviceSlug: string, areaSlug: string) => `/${serviceSlug}/${areaSlug}`;

export const SERVICE_IMAGES: Record<string, string> = {
  "washing-machine-repair": "/images/appliances/washer.webp",
  "fridge-freezer-repair": "/images/appliances/fridge.webp",
  "oven-cooker-repair": "/images/appliances/oven.webp",
  "dishwasher-repair": "/images/appliances/dishwasher.webp",
  "tumble-dryer-repair": "/images/appliances/dryer.webp",
  "microwave-repair": "/images/appliances/microwave.webp",
};
