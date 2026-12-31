// Content for the appliance (service) pages and the town (area) pages.
// Each page has its own wording so search engines treat it as a real page,
// not a copy of the homepage with a different town name.
import { EXTRA_AREAS } from "./seo-areas-extra";
import { MORE_AREAS } from "./seo-areas-more";
import { JOB_PHOTOS, SERVICE_HERO, type JobPhoto } from "./job-photos";

export const SITE_URL = "https://www.fastappliancesrepair.co.uk";
export const PHONE_DISPLAY = "07827 045534";
export const PHONE_TEL = "tel:+447827045534";
// Opens WhatsApp with the details we need already laid out for the customer to fill in.
export const WHATSAPP_URL = `https://wa.me/447827045534?text=${encodeURIComponent("Hello, I need a repair.\nAppliance and make: \nFault: \nPostcode: ")}`;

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
  // Extra sections, shown after the list of faults.
  more?: { heading: string; body: string[] }[];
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
  // Extra sections, used on the home-town pages closest to the Stanwell base.
  more?: { heading: string; body: string | string[]; photo?: JobPhoto }[];
  // Further from our base: ask for an early call instead of promising same-day visits until 9pm.
  callEarly?: boolean;
  // Fault guide slugs listed under "Quick checks before you book".
  guides?: string[];
  // Wider name and postcodes for the service + town pages, when they cover more than this page does.
  combo?: Pick<AreaPage, "name" | "short" | "postcodes" | "neighbourhoods" | "distance">;
  // Link to another town's service + town pages, when this town shares them.
  comboSlug?: string;
  // Fuller name for the titles of the service + town pages, when another town has the same name.
  titleName?: string;
  // County, added to the page's schema for the same reason.
  region?: string;
  faqs: Faq[];
};

// Fault guides linked from the home-town pages.
const HOME_TOWN_GUIDES = [
  "washing-machine-not-draining",
  "washing-machine-not-spinning",
  "fridge-not-cooling",
  "oven-not-heating-grill-works",
  "dishwasher-not-cleaning",
  "tumble-dryer-not-heating",
];

const BRANDS_COMMON =["Bosch", "Samsung", "Hotpoint", "Indesit", "Beko", "LG", "Whirlpool", "Zanussi", "AEG", "Siemens", "Hoover", "Candy", "Miele", "Neff"];

export const SERVICES: ServicePage[] = [
  {
    slug: "washing-machine-repair",
    name: "Washing machine",
    title: "Washing Machine Repair Staines & West London | £75 Fixed",
    description:
      "Washing machine not draining, spinning or turning on? Same-day washing machine repair in Staines, Hayes & West London. £75 fixed, 60-day parts warranty.",
    h1: "Washing machine repair in Staines & West London",
    intro: [
      "A washing machine that stops mid-cycle, won't drain or leaves clothes soaking wet can put a whole household on hold. Our local engineers repair freestanding and integrated washing machines across Staines, Ashford, Stanwell, Hayes and the surrounding towns, usually in a single visit.",
      "Call before 9pm and we'll aim to be with you the same day. You'll know the price before we start: a fixed repair price, with a 60-day warranty on any part we fit.",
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
    more: [
      {
        heading: "Won't drain or won't spin?",
        body: [
          "These two often go together. Most machines won't spin while there is water in the drum, so a blocked filter or a failed drain pump can look like a motor fault. If you can see water through the door, start with the filter and the hose. Our guide to [a washing machine that isn't draining](/guides/washing-machine-not-draining) shows how.",
          "If the drum is empty and it still won't spin, try a smaller, mixed load first. One heavy item, such as a bath mat, can stop the spin. After that, worn carbon brushes, the belt or the motor are more likely. See [washing machine not spinning](/guides/washing-machine-not-spinning).",
        ],
      },
      {
        heading: "Leaks, noise and shaking",
        body: [
          "Turn the machine off at the wall and close its water tap before you look at a leak. Water at the front is often the door seal or the drawer. Water underneath is more likely a hose, the pump or the tub. Our guide to [a washing machine leaking from the bottom](/guides/washing-machine-leaking-from-bottom) helps you narrow it down.",
          "A rumble that gets louder as the spin speeds up usually means worn drum bearings. A rattle can be a coin in the filter. If the whole machine walks across the floor, check that it's level. On a new machine, check that the transit bolts were taken out. Read more about [a noisy spin](/guides/washing-machine-noisy-when-spinning) and [a machine that shakes](/guides/washing-machine-shaking).",
        ],
      },
      {
        heading: "Door stuck, beeping or completely dead",
        body: [
          "Don't force the door. It stays locked while there is water inside, and for a few minutes after the cycle ends. Our guide to [a door that won't open](/guides/washing-machine-door-wont-open) explains the safe way to release it. If the machine [keeps beeping](/guides/washing-machine-keeps-beeping), note any code or flashing lights before you switch it off.",
          "If [nothing comes on](/guides/washing-machine-wont-turn-on), try the socket with a lamp and check the fuse box. If you notice [a burning smell](/guides/washing-machine-burning-smell), switch off at the wall and stop using it.",
        ],
      },
      {
        heading: "Repair or replace a washing machine?",
        body: [
          "Pumps, door locks, door seals, brushes and heaters are usually worth replacing. Drum bearings depend on the model: some machines have a sealed tub, so the whole tub has to be changed, and on an older freestanding machine a new one can be better value.",
          "Integrated machines cost more to buy and to fit, so a repair makes sense more often. The engineer tells you the part price first, and you decide.",
        ],
      },
    ],
    faqs: [
      { q: "Is it worth repairing my washing machine?", a: "If the machine is under about 10 years old and the drum and bearings are in good shape, a repair is usually much cheaper than a new machine. Our engineer will tell you honestly if it isn't worth fixing." },
      { q: "How much does a washing machine repair cost?", a: "£75 for a freestanding washing machine and £90 for an integrated one. That covers the visit, finding the fault and labour on most repairs. Parts are extra and agreed with you first." },
      { q: "Can you come today?", a: "Often, yes. Call before 9pm and we aim to visit the same day. If tomorrow is better, choose a 3-hour window online." },
      { q: "Do you repair washer dryers?", a: "Yes. We repair washer dryers as well as standard washing machines, including drying faults." },
      { q: "What should I have ready when I book?", a: "The make and model number, any error code and what the machine is doing. The model number is usually on a label inside the door or behind the filter flap. A photo of the label on WhatsApp is ideal." },
    ],
  },
  {
    slug: "fridge-freezer-repair",
    name: "Fridge freezer",
    title: "Fridge Freezer Repair Staines & West London | Same-Day",
    description:
      "Fridge not cooling or freezer icing up? Same-day fridge freezer repair, incl. American-style, in Staines, Hayes & West London. From £75, 60-day parts warranty.",
    h1: "Fridge and freezer repair in Staines & West London",
    intro: [
      "When a fridge or freezer stops cooling, every hour counts: food goes off and freezers start to defrost. We prioritise cooling faults and aim to reach you the same day if you call before 9pm.",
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
    more: [
      {
        heading: "Not cooling: what the clues mean",
        body: [
          "Fridge warm but freezer cold: air isn't reaching the fridge, usually because ice has blocked the channel or the fan has stopped. Both warm but the light works: the compressor, its relay or the control board is more likely. Everything dead: check the plug, the socket and the fuse box before you call.",
          "Tell us which one you have when you book. Our guide to [a fridge that isn't cooling](/guides/fridge-not-cooling) has the checks you can do safely yourself."
        ]
      },
      {
        heading: "Ice where it shouldn't be",
        body: [
          "Ice round the door usually means warm air is getting in through a worn or dirty seal. Ice across the back wall of a frost-free freezer points to the defrost system: a heater, a sensor or a control. Our guide to [a freezer that ices up](/guides/freezer-icing-up) shows how to tell them apart.",
          "Never chip ice off with a knife. It can pierce the cooling system, and that often costs more to fix than the fridge is worth. If food in the fridge is freezing instead, see [a fridge that freezes everything](/guides/fridge-freezing-everything).",
        ],
      },
      {
        heading: "Water inside or on the floor",
        body: [
          "Water under the salad drawers is often a blocked drain hole at the back of the fridge, and you may be able to clear it yourself. Water on the floor can come from the drip tray or, on an American-style model, the water pipe or filter. Start with our guide to [a fridge that's leaking water](/guides/fridge-leaking-water).",
        ],
      },
      {
        heading: "Noisy, clicking or beeping",
        body: [
          "A hum and the odd crack are normal. Grinding or ticking often means ice is touching a fan. A click every few minutes while the fridge gets warmer means the compressor may not be starting, so call us soon. Compare the sounds in our guide to [a fridge making a noise](/guides/fridge-making-noise).",
          "Beeping is an alarm: the door is open or the freezer has become too warm. See [fridge freezer beeping](/guides/fridge-freezer-beeping).",
        ],
      },
      {
        heading: "American-style: no ice or water",
        body: [
          "Check that the ice maker is switched on, the water tap is open and the filter isn't overdue. If it still makes no ice, the water pipe may have frozen or the ice maker may have failed. Our guide to [an American fridge not making ice](/guides/american-fridge-not-making-ice) covers the checks.",
        ],
      },
      {
        heading: "Repair or replace a fridge freezer?",
        body: [
          "Fans, thermostats, door seals, relays and defrost parts are usually worth replacing. A gas leak is a repair we don't carry out, and a failed compressor is a bigger job, and on an older freestanding fridge a new one is often better value.",
          "Built-in and American-style models cost much more to replace, so a repair makes sense more often. The engineer tells you which it is before you agree to any part."
        ]
      },
      {
        heading: "Fridge or freezer in a garage",
        body: [
          "Many fridge freezers aren't designed for a cold room. When the garage is colder than the fridge, the thermostat stops asking for cooling and the freezer slowly thaws. Try it indoors before paying for a repair, and read our guide to [a freezer that stops working in the garage](/guides/freezer-not-working-in-garage)."
        ]
      }
    ],
    faqs: [
      { q: "How much does a fridge freezer repair cost?", a: "£75 for a freestanding fridge or freezer, £90 for an integrated one and £110 for an American-style model. That covers the visit, finding the fault and labour on most repairs. Parts are extra and agreed with you first." },
      { q: "Is it worth repairing a fridge?", a: "Often, if the fault is a fan, thermostat, seal or defrost part. If the compressor has failed or gas has leaked on an older fridge, a new one may be better value, and we'll tell you." },
      { q: "Do you repair American-style fridge freezers?", a: "Yes. American-style fridge freezers are a fixed £110 repair price, including side-by-side and French-door models with ice makers." },
      { q: "Can you re-gas a fridge?", a: "No, we don't re-gas fridges or repair the sealed cooling system. We can tell you if that's the fault, and whether a new fridge would be better value." },
      { q: "How quickly can you come?", a: "Cooling faults are a priority. Call before 9pm and we aim to visit the same day, or tomorrow if that suits you better." },
      { q: "What should I have ready when I book?", a: "The make and model number, whether the fridge, the freezer or both are warm, and any code on the display. The model number is usually on a label inside the fridge, on the side wall. A photo of it on WhatsApp is ideal." },
      { q: "Should I switch it off?", a: "If it is making a burning smell or tripping the electrics, switch it off at the wall. Otherwise leave it running with the doors closed until we arrive." },
    ],
  },
  {
    slug: "oven-cooker-repair",
    name: "Oven and cooker",
    title: "Oven & Cooker Repair Staines & West London | £75 Fixed Price",
    description:
      "Oven not heating, fan not working or hob faulty? Same-day oven and cooker repair in Staines, Ashford, Hayes & West London. £75 fixed, 60-day parts warranty.",
    h1: "Oven and cooker repair in Staines & West London",
    intro: [
      "An oven that won't heat up or a fan that has gone quiet usually needs a single part, and most oven faults can be fixed in one visit. We repair electric ovens, built-in single and double ovens, freestanding cookers and electric hobs.",
      "Our engineers cover Staines, Ashford, Stanwell, Sunbury, Hounslow, Hayes and nearby towns, with same-day visits when you call before 9pm.",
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
    more: [
      {
        heading: "Grill works but the oven doesn't",
        body: [
          "The grill and the fan oven use separate elements. When the grill glows but the oven stays cool, the element around the fan has usually failed. If the fan isn't turning either, the motor may be the cause. Our guide to [an oven that won't heat when the grill works](/guides/oven-not-heating-grill-works) explains the difference."
        ]
      },
      {
        heading: "Slow to heat, or too hot",
        body: [
          "An oven that takes much longer than it used to may have lost one of its elements, or the door may be letting heat out. Check that the door closes fully and the seal isn't torn. Our article on [an oven that's slow to preheat](/blog/oven-slow-to-preheat-newbury-thatcham) lists the checks.",
          "If food burns at the usual setting, test the oven with a cheap oven thermometer before you book. This guide to [checking the oven temperature](/blog/check-oven-temperature-accurate-richmond) shows how. A big difference usually points to the thermostat or the temperature sensor.",
        ],
      },
      {
        heading: "Switching itself off, or a flashing clock",
        body: [
          "Many ovens won't heat until the clock is set, so a flashing display after a power cut may not be a fault at all. See [how to reset an oven clock](/blog/oven-clock-flashing-wont-turn-on-wimbledon).",
          "If the oven heats and then cuts out, it may be overheating. Let it cool and check that nothing covers the vents. Our guide to [an oven that keeps turning off](/guides/oven-keeps-turning-off) explains what to look for.",
        ],
      },
      {
        heading: "Noisy fan or smoke",
        body: [
          "Scraping or grinding from the back of the oven often means the fan is loose or its motor is wearing out. Stop using it if the noise is getting worse. Read more about [a noisy oven fan](/blog/noisy-grinding-oven-fan-maidenhead).",
          "A little smoke is often old grease burning off. Smoke with a smell of plastic or burning wire is different: switch the oven off at the cooker switch and leave it off. Our guide to [a smoking oven](/guides/oven-smoking) helps you tell them apart.",
        ],
      },
      {
        heading: "Door won't close, or won't open",
        body: [
          "A door that drops or leaves a gap usually needs new hinges or a new seal. See [oven door hinge and seal faults](/blog/oven-door-not-closing-heat-escaping-egham-windsor-slough). Don't slam it or prop it shut, because the glass can break.",
          "After a self-clean programme the door stays locked until the oven has cooled. Don't force it. Here is [what to do when the door stays locked](/blog/oven-door-locked-after-pyrolytic-clean-twickenham).",
        ],
      },
      {
        heading: "Electric hobs: rings, ceramic and induction",
        body: [
          "If one ring is cold or stuck on full, the ring itself or the switch behind its knob has usually failed. See [cooker rings not working](/blog/cooker-hob-rings-not-working-isleworth). If the whole hob is dead, check the cooker switch and the fuse box first.",
          "On an induction hob, beeping often means a spill on the controls or a pan it can't detect. Try our guide to [an induction hob that keeps beeping](/guides/induction-hob-beeping). If the glass is cracked, switch the hob off at the wall and don't use it.",
        ],
      },
      {
        heading: "Appliance engineer or electrician?",
        body: [
          "If the oven trips the electrics only when you switch it on, the fault is probably inside the oven, and that's our job. If the whole kitchen loses power, or the cooker switch is hot or scorched, call a registered electrician first and leave the cooker off."
        ]
      },
      {
        heading: "Repair or replace a built-in oven?",
        body: [
          "Elements, fan motors, thermostats and hinges are usually worth replacing. A new built-in oven also has to fit the housing and be connected, so include that cost when you compare. If the inside is badly corroded or a control board is no longer made, we'll say so."
        ]
      }
    ],
    faqs: [
      { q: "Is it worth repairing an oven?", a: "Usually, if it needs an element, fan motor or thermostat and the rest is in good condition. If it isn't worth it, you only pay the fixed price for the visit." },
      { q: "Why does my oven keep switching itself off?", a: "Overheating is a common reason. A blocked vent, a failed cooling fan or a faulty thermostat can make the safety cut-out switch it off. Let it cool, and book a repair if it happens again." },
      { q: "Do you repair gas cookers?", a: "No. We repair electric ovens, cookers and hobs only. For gas appliances, please use a Gas Safe registered engineer." },
      { q: "How much is an oven repair?", a: "Our fixed repair price is £75 for a freestanding cooker and £90 for a built-in oven." },
      { q: "Can you replace an oven element or fan the same day?", a: "We carry common elements and fan motors in the van, so many repairs are finished on the first visit." },
      { q: "What should I have ready when I book?", a: "The make and model number, whether the oven is built-in or freestanding, and which parts still work: the grill, the fan, the light and the hob. The model number is usually on a label on the frame, seen when you open the door. A photo of it on WhatsApp is ideal." },
      { q: "Do you repair double ovens?", a: "Yes, both built-in double ovens and freestanding cookers with two cavities." },
    ],
  },
  {
    slug: "dishwasher-repair",
    name: "Dishwasher",
    title: "Dishwasher Repair Staines & West London | £75 Fixed Price",
    description:
      "Dishwasher not draining, not cleaning or showing an error? Same-day dishwasher repair in Staines, Hayes & West London. £75 fixed, 60-day parts warranty.",
    h1: "Dishwasher repair in Staines & West London",
    intro: [
      "Most dishwasher problems come down to water not getting in, not getting out, or not getting hot. Our engineers repair freestanding, slimline and fully integrated dishwashers, usually on the first visit.",
      "We cover Staines, Ashford, Stanwell, Egham, Feltham, Hayes and the surrounding towns, with same-day visits when you call before 9pm and a 60-day warranty on the parts we fit.",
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
    more: [
      {
        heading: "Water left in the bottom",
        body: [
          "Scoop out the water, rinse the filter and check the hollow beneath it for glass or food, with the power off. Then look at the waste hose behind the machine and the pipe under the sink, because a blockage there stops the dishwasher emptying too.",
          "If it's all clear and the water stays, the drain pump has probably failed. Our guide to [a dishwasher that isn't draining](/guides/dishwasher-not-draining) takes you through it."
        ]
      },
      {
        heading: "Not filling, or stopping part-way",
        body: [
          "Check that the tap under the sink is fully open and the inlet hose isn't bent. If you hear the machine start and then only a hum, it may not be getting enough water, so it stops to protect itself.",
          "Some hoses have a safety valve that shuts for good once it senses a leak, and then the hose has to be replaced. Our guide to [a dishwasher that won't fill or is leaking](/guides/dishwasher-not-filling-or-leaking) helps you tell which it is.",
        ],
      },
      {
        heading: "Water on the kitchen floor",
        body: [
          "Switch the dishwasher off at the wall and close its water tap. Look along the bottom of the door first: food stuck to the seal, or a tall pan pushing the door, can let water out. Washing-up liquid is another cause, because it foams and overflows.",
          "If the floor still gets wet, a hose, the pump or the base is more likely. Don't run it again until it has been checked, especially in a flat.",
        ],
      },
      {
        heading: "White film or gritty plates",
        body: [
          "We work in a hard water area, so limescale is a common cause of cloudy glasses. Fill the salt, set the hardness level from the manual and run an empty hot wash with a dishwasher cleaner.",
          "Grit or food on the plates is different: that points to blocked spray arms, a tired wash pump or water that isn't getting hot. See our guides to [a dishwasher that isn't cleaning](/guides/dishwasher-not-cleaning) and [white residue on dishes](/guides/dishwasher-leaving-white-residue)."
        ]
      },
      {
        heading: "Dishes still wet at the end",
        body: [
          "Plastic nearly always comes out damp, and eco programmes dry less well than hot ones. Fill the rinse aid and open the door a little when the cycle ends. If plates and glasses are wet and cold, the heater may have failed. Read more about [a dishwasher that isn't drying](/guides/dishwasher-not-drying).",
        ],
      },
      {
        heading: "Error codes",
        body: [
          "A code tells the engineer where to start, but it rarely names the exact part. On many Bosch, Siemens and Neff models, E24 and E25 point to draining. Our guide to [Bosch E24 and E25 codes](/guides/bosch-dishwasher-e24-e25) explains what to check. Write the code down before you switch the machine off."
        ]
      },
      {
        heading: "Repair or replace a dishwasher?",
        body: [
          "Pumps, inlet valves, door seals and heaters are usually worth replacing. If the base has rusted through, or several parts have failed on an old freestanding machine, a new one is often better value.",
          "An integrated dishwasher also has to match your kitchen door and be fitted, so a repair makes sense more often. You hear the part price first, and you decide.",
        ],
      },
    ],
    faqs: [
      { q: "How much does a dishwasher repair cost?", a: "£75 for a freestanding dishwasher and £90 for an integrated one, covering the visit, diagnosis and labour on most repairs. Parts are extra and agreed with you first." },
      { q: "Do you repair slimline dishwashers?", a: "Yes. A slimline dishwasher is the same fixed price as a full-size one." },
      { q: "My Bosch dishwasher shows E15. What does it mean?", a: "E15 means water has been detected in the base, so the leak protection has switched on. We find and fix the leak, then reset the system." },
      { q: "Do you repair integrated dishwashers?", a: "Yes. Integrated dishwashers have a £90 fixed repair price because the unit has to be carefully slid out of the kitchen run." },
      { q: "Is it worth repairing a dishwasher?", a: "Pumps, valves and heaters are usually far cheaper than a new dishwasher plus fitting. We'll tell you if it isn't worth it." },
      { q: "What should I have ready when I book?", a: "The make and model number, any code on the display and whether the machine fills, washes and drains. The model number is usually on a label on the edge of the door. A photo of it on WhatsApp is ideal." },
      { q: "Can you come today?", a: "Call before 9pm and we aim to be with you the same day." },
    ],
  },
  {
    slug: "tumble-dryer-repair",
    name: "Tumble dryer",
    title: "Tumble Dryer Repair Staines & West London | £75 Fixed Price",
    description:
      "Tumble dryer not heating, not turning or stopping early? Same-day tumble dryer repair in Staines, Hayes & West London. £75 fixed, 60-day parts warranty.",
    h1: "Tumble dryer repair in Staines & West London",
    intro: [
      "We repair vented, condenser and heat-pump tumble dryers, freestanding and integrated. Most faults, from a dryer that won't heat to one that won't turn, can be fixed in a single visit.",
      "Our engineers cover Staines, Ashford, Stanwell, Shepperton, Hounslow, Hayes and nearby towns, with same-day visits when you call before 9pm.",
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
    more: [
      {
        heading: "Runs, but clothes stay damp",
        body: [
          "Clean the fluff filter and empty the water tank. On a condenser dryer, take out the condenser and rinse it. On a vented one, straighten the hose and check the outside vent isn't blocked. Then try a half load.",
          "If the drum turns but the air never gets warm, the heater, a thermostat or a cut-out has probably failed. Our guide to [a tumble dryer that isn't heating](/guides/tumble-dryer-not-heating) shows how to tell.",
        ],
      },
      {
        heading: "Humming, but the drum won't turn",
        body: [
          "Open the door and turn the drum by hand. If it spins with no resistance at all, the belt has probably snapped. If it's stiff, something is caught or a roller has seized. Stop using it, because a motor that can't turn gets hot.",
        ],
      },
      {
        heading: "Repair or replace a tumble dryer?",
        body: [
          "Belts, rollers, pumps and thermostats are usually worth replacing. A failed motor or control board on an older dryer may not be, and with a heat pump model it depends which part has gone. We tell you the full price before you decide.",
        ],
      },
    ],
    faqs: [
      { q: "Is it worth repairing a tumble dryer?", a: "Usually, if it needs a belt, roller, pump or thermostat. Compare the fixed price plus the part with about half the cost of a similar new dryer." },
      { q: "Why does my dryer stop after a few minutes?", a: "It may be overheating because the filter, condenser or vent hose is blocked, or the sensor may think the clothes are dry. Clean them first, then book a repair if it carries on." },
      { q: "Do you repair heat-pump dryers?", a: "Yes. We repair heat-pump, condenser and vented dryers." },
      { q: "My dryer smells of burning. What should I do?", a: "Switch it off at the wall straight away and don't use it until it has been checked. It is often fluff on the heater or a failing motor." },
      { q: "How much does a tumble dryer repair cost?", a: "Our fixed repair price is £75 for a freestanding dryer and £90 for an integrated one." },
      { q: "Do you repair washer dryers too?", a: "Yes, see our washing machine repair page. We fix the washing and the drying side." },
    ],
  },
  {
    slug: "microwave-repair",
    name: "Microwave",
    title: "Microwave Repair Staines & West London | From £75",
    description:
      "Microwave not heating, sparking or turntable stuck? Built-in & freestanding microwave repair in Staines, Ashford & West London. From £75, 60-day parts warranty.",
    h1: "Microwave repair in Staines & West London",
    intro: [
      "Built-in microwaves and combination microwave ovens are often worth repairing, especially when they sit in a matching bank of kitchen appliances and a replacement would mean refitting the housing. Our engineers repair built-in and freestanding microwaves across Staines, Ashford, Stanwell, Hayes and nearby towns.",
      "Call before 9pm and we aim to visit the same day. The repair price is fixed and agreed before we start, and any part we fit has a 60-day warranty.",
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
    more: [
      {
        heading: "Runs but doesn't heat",
        body: [
          "If the light and turntable work but food stays cold, a high-voltage part has usually failed. Don't open the case, even with the plug out: it can hold a dangerous charge. This is one repair never to try yourself.",
        ],
      },
      {
        heading: "Sparks, burning or a buzzing noise",
        body: [
          "Stop and unplug it. First look for metal: foil, a metal rim on a plate or a staple in packaging. If there was none, the small cover plate inside may be burnt or the lining damaged. Don't use it again until it has been checked.",
        ],
      },
      {
        heading: "When a new microwave makes more sense",
        body: [
          "For a basic freestanding microwave, a £75 repair often costs more than a new one, and we'd rather tell you before you book. Built-in and combination models are different: a replacement has to fit the same housing, so a repair is more often worthwhile. Send us the model number and we'll give you our honest view.",
        ],
      },
    ],
    faqs: [
      { q: "Is a microwave safe to use if the door is damaged?", a: "No. If the door is bent, cracked or doesn't close properly, unplug it and don't use it until it has been checked." },
      { q: "Do you repair combination microwave ovens?", a: "Yes, for £90 when built in. That includes faults with the grill, the fan and the microwave side." },
      { q: "Is it worth repairing a microwave?", a: "Built-in and combination microwaves usually are, because a replacement often means refitting the housing. For a cheap freestanding microwave, our engineer will tell you honestly if replacing it makes more sense." },
      { q: "How much does a microwave repair cost?", a: "Our fixed repair price is £75 for a freestanding microwave and £90 for a built-in or combination model." },
      { q: "Can you come today?", a: "We aim to, if you call before 9pm. You can also book a 3-hour window for tomorrow." },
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
      "Same-day appliance repair in Staines-upon-Thames. Washing machines, fridges, ovens, dishwashers and dryers. Local engineers, £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Staines-upon-Thames",
    postcodes: ["TW18"],
    distance: "about 2 miles from our Stanwell base",
    intro: [
      "Washing machine, fridge, oven or dishwasher not working? Our engineers are based in Stanwell, about two miles from Staines, so we can often be with you the same day.",
      "We cover the whole of TW18, from the town centre and the riverside to Laleham, Egham Hythe and Penton Park.",
      "When you book, send us the make, model and fault, or a photo of the model label on WhatsApp. It helps the engineer bring the right parts.",
    ],
    neighbourhoods: ["Staines town centre", "Laleham", "Egham Hythe", "Knowle Green", "Shortwood", "Riverside", "Penton Park"],
    local: {
      heading: "Flats, rentals and fitted kitchens",
      body: "Built-in washing machines, dishwashers and fridge freezers are a fixed £90. In a flat, tell us the floor, the entry code and where to park. If a landlord or letting agent is paying, give us their details when you book and we'll send them the invoice.",
    },
    guides: HOME_TOWN_GUIDES,
    faqs: [
      { q: "Do you cover all of TW18?", a: "Yes, all of Staines-upon-Thames and Laleham are well within our 50-mile service area." },
      { q: "How quickly can you get to Staines?", a: "Staines is a short drive from our base, so if you call before 9pm we can usually reach you the same day." },
      { q: "Can you work with my landlord or agent?", a: "Yes. We can invoice a landlord or letting agent directly; just let us know when you book." },
      { q: "Is there a call-out fee in Staines?", a: "No separate call-out fee. The fixed price covers the visit, diagnosis and labour on most repairs. If a part is needed, we tell you its price and ask before fitting it." },
      { q: "Do you cover Laleham and Egham Hythe?", a: "Yes, both are covered, along with the rest of TW18." },
      { q: "What if my appliance isn't worth repairing?", a: "The engineer will tell you honestly. If you decide not to go ahead with a part, you only pay the fixed price for the visit." },
      { q: "How do I pay?", a: "The fixed price is paid to the engineer at the start of the visit, by cash or card. If a part is needed, you pay for it once you have agreed the price, before it is ordered or fitted." },
      { q: "What does the 60-day parts warranty cover?", a: "The parts we fit. If one of them fails within 60 days, the replacement part is free. Labour for the return visit is charged at our usual fixed price. This doesn't affect your statutory rights." },
      { q: "How do I book a repair in Staines?", a: "Call or WhatsApp 07827 045534, or book online on this website. Tell us the make, model and fault. Online, you choose a 3-hour window yourself." },
      { q: "My appliance is still under the manufacturer's warranty. Can you help?", a: "Contact the manufacturer first, because a repair by someone else may affect their warranty. Once it's out of warranty, we can repair it." },
      { q: "Do you repair American-style fridge freezers in Staines?", a: "Yes. The fixed price for an American-style fridge freezer is £110, covering the visit, diagnosis and labour on most repairs. Parts are priced and agreed with you first." },
      { q: "Can I book for tomorrow?", a: "Yes. Choose Tomorrow on the booking form, then the 3-hour window you want. Same-day visits are often possible too, if you call before 9pm." },
      { q: "Do you repair gas cookers in Staines?", a: "No. We repair electric ovens, cookers and hobs only. For gas, you need a Gas Safe registered engineer." },
    ],
  },
  {
    slug: "ashford",
    name: "Ashford, Middlesex",
    short: "Ashford",
    titleName: "Ashford, Middlesex",
    region: "Middlesex",
    title: "Appliance Repair Ashford, Middlesex TW15 (Near Staines)",
    description:
      "Appliance repair in Ashford, Middlesex (TW15), near Staines and Heathrow. Washing machines, fridges, ovens and dishwashers. £75 fixed price, parts extra.",
    h1: "Appliance repair in Ashford, Middlesex",
    postcodes: ["TW15"],
    distance: "about 2 miles from our Stanwell base",
    intro: [
      "Washing machine, fridge, oven or dishwasher broken in TW15? Our engineers are based in Stanwell, about two miles from Ashford. Call before 9pm and we aim to visit the same day.",
      "Ashford, Middlesex is between Staines and Feltham and close to Heathrow. We cover all of TW15: the town centre, Ashford Common, Chattern Hill, Clockhouse Lane and the streets around the station.",
      "When you book, tell us what the appliance is doing and read us the model number if you can find it. The engineer can then bring the parts that fault usually needs.",
    ],
    neighbourhoods: ["Ashford town centre", "Ashford Common", "Chattern Hill", "Clockhouse Lane", "Ashford Manor", "near Ashford station"],
    local: {
      heading: "Is it worth repairing?",
      body: "As a rough guide, a repair makes sense when the total comes to less than half the price of a similar new appliance. If yours isn't worth fixing, the engineer will say so, and you only pay the fixed price for the visit.",
    },
    more: [
      {
        heading: "Fridge not cold enough?",
        body: "Check that the dial hasn't been knocked, the door closes fully and food isn't blocking the vents inside. If it's still warm the next day, or frozen food is thawing, book a visit. Our [Ashford fridge freezer page](/fridge-freezer-repair/ashford) has prices and common faults.",
      },
      {
        heading: "Washing machine full of water or making a noise?",
        body: "Turn it off at the socket and leave the door shut while there's water inside. Our page on [washing machine repair in Ashford](/washing-machine-repair/ashford) explains what each sign means and what it costs to put right.",
      },
      {
        heading: "Oven slow to heat, or hob ring not working?",
        body: "One dead ring usually means that ring or its switch. A slow oven usually means a tired element. We repair electric ovens, cookers and hobs, and our page on [oven and cooker repair in Ashford](/oven-cooker-repair/ashford) has more.",
      },
      {
        heading: "Dishwashers and tumble dryers",
        body: [
          "For water left in the bottom or plates that come out dirty, see [dishwasher repair in Ashford](/dishwasher-repair/ashford). For a dryer that runs but doesn't dry, see [tumble dryer repair in Ashford](/tumble-dryer-repair/ashford).",
          "If two appliances have a fault, tell us about both when you book, so we can allow enough time and bring the right parts.",
        ],
      },
      {
        heading: "Your nearest repair base",
        body: "We work from Stanwell, just north of Ashford. That makes Ashford, Middlesex one of the quickest places for us to reach, along with [Stanwell](/areas/stanwell) and [Staines](/areas/staines-upon-thames).",
      },
    ],
    guides: HOME_TOWN_GUIDES,
    faqs: [
      { q: "How much is an appliance repair in Ashford, Middlesex?", a: "£75 for a freestanding appliance, £90 for an integrated one and £110 for an American-style fridge freezer. That covers the visit, diagnosis and labour on most repairs. Parts are extra and agreed first." },
      { q: "Which Ashford do you cover?", a: "Ashford, Middlesex, postcode TW15. It is in the borough of Spelthorne in Surrey, near Staines and Heathrow." },
      { q: "Do you charge a call-out fee on top?", a: "No extra call-out fee is added. Our fixed price of £75 for freestanding and £90 for integrated appliances includes the visit, diagnosis and labour on most repairs." },
      { q: "Can I book for tomorrow morning?", a: "Yes. Choose 8am to 11am or 11am to 2pm when you book online, or tell us on the phone." },
      { q: "Do you cover Ashford Common and Chattern Hill?", a: "Yes, along with the rest of TW15, including the streets around Ashford station and Clockhouse Lane." },
      { q: "Which brands do you repair?", a: "All the major brands, including Bosch, Hotpoint, Indesit, Beko, Samsung, LG, Whirlpool, AEG and Miele." },
      { q: "Do you repair gas cookers in Ashford?", a: "No. We repair electric ovens, cookers and hobs only. For gas, please use a Gas Safe registered engineer." },
      { q: "When do I pay?", a: "At the start of the visit, by cash or card. Any replacement part is priced and agreed with you first, and paid for before it is ordered or fitted." },
      { q: "Do you repair American-style fridge freezers in Ashford?", a: "Yes. The fixed price for an American-style fridge freezer is £110, covering the visit, diagnosis and labour on most repairs." },
      { q: "What if the part fails after the repair?", a: "Call or WhatsApp us. If a part we fitted fails within 60 days, the replacement part is free and you pay our usual fixed price for the return visit." },
      { q: "Can I book on WhatsApp?", a: "Yes. Send the make, model and fault to 07827 045534 on WhatsApp, with a photo of the model label if you can, and we'll agree a 3-hour window with you." },
      { q: "What if my appliance isn't worth repairing?", a: "The engineer will tell you honestly if a repair isn't worth it. If you decide not to go ahead with a part, you only pay the fixed price." },
      { q: "My appliance is still under the manufacturer's warranty. What should I do?", a: "Contact the manufacturer first, because a repair by someone else may affect their warranty. Once it's out of warranty, we can repair it." },
      { q: "Can you work with my landlord or letting agent?", a: "Yes. Tenants can book directly, and we can send the invoice to the landlord or letting agent." },
    ],
  },
  {
    slug: "stanwell",
    name: "Stanwell",
    short: "Stanwell",
    title: "Appliance Repair Stanwell (TW19) | Local Same-Day Engineers",
    description:
      "Appliance repair in Stanwell and Stanwell Moor (TW19), our engineers' base. Same-day washer, fridge, oven and dishwasher repairs. £75 fixed price.",
    h1: "Appliance repair in Stanwell",
    postcodes: ["TW19"],
    distance: "where our engineers are based",
    intro: [
      "Our engineers are based here in Stanwell, so this is the area we can usually reach fastest. Call before 9pm and we aim to visit the same day.",
      "TW19 covers Stanwell, Stanwell Moor and Wraysbury, and we visit all three.",
      "Tell us the make, model and fault when you book, so the engineer can bring the parts that fault usually needs.",
    ],
    neighbourhoods: ["Stanwell village", "Stanwell Moor", "Wraysbury", "Town Lane", "Long Lane", "Bedfont Road area"],
    local: {
      heading: "Urgent repairs close to base",
      body: "Short journeys make it easier to fit an urgent visit between other jobs, such as a freezer that is thawing or a washing machine stuck full of water. Tell us if it's urgent when you call. The price is the same as in every other town.",
    },
    guides: HOME_TOWN_GUIDES,
    faqs: [
      { q: "Where are you based?", a: "Our engineers are based in Stanwell, TW19, and cover up to 50 miles around." },
      { q: "Can you come within a few hours?", a: "In Stanwell we often can. Call before 9pm and we'll tell you which 3-hour window we can do." },
      { q: "Do you repair appliances in Stanwell Moor?", a: "Yes, Stanwell Moor and the whole of TW19 are covered." },
      { q: "Do you cover Wraysbury?", a: "Yes. Wraysbury is in TW19, a short drive from our base." },
      { q: "Is there a call-out fee?", a: "No separate call-out fee. The fixed price, £75 for freestanding and £90 for integrated appliances, covers the visit, diagnosis and labour on most repairs." },
      { q: "Do you repair gas cookers?", a: "No. We repair electric appliances only. For gas, please use a Gas Safe registered engineer." },
      { q: "How do I pay?", a: "Pay the engineer at the start of the visit, by cash or card. Parts are priced and agreed with you first, and paid for before they are ordered or fitted." },
      { q: "Do you repair integrated appliances?", a: "Yes. Integrated washing machines, dishwashers and fridge freezers are repaired in place for a fixed £90, without taking the kitchen units apart." },
      { q: "Is the repair guaranteed?", a: "The parts we fit are, for 60 days. If one fails in that time, the new part is free. Labour for the return visit is our usual fixed price." },
      { q: "What if a part has to be ordered?", a: "We tell you the price first. Once you agree and pay for it, we order it. If you cancel before it is ordered or fitted, you get the part payment back in full." },
      { q: "Do you repair American-style fridge freezers?", a: "Yes. The fixed price for an American-style fridge freezer is £110, covering the visit, diagnosis and labour on most repairs." },
      { q: "Can you work with my landlord or letting agent?", a: "Yes. Tenants can book directly, and we can send the invoice to the landlord or letting agent." },
      { q: "How do I book a repair in Stanwell?", a: "Call or WhatsApp 07827 045534, or book online on this website. Tell us the make, model and fault when you book." },
    ],
  },
  {
    slug: "feltham-hounslow",
    name: "Feltham, Bedfont & Hanworth",
    short: "Feltham",
    title: "Appliance Repair Feltham, Bedfont & Hanworth | £75 Fixed",
    description:
      "Appliance repair in Feltham, Bedfont, Hanworth and Hatton (TW13, TW14). Washing machines, fridges, ovens and dishwashers. £75 fixed, parts agreed first.",
    h1: "Appliance repair in Feltham, Bedfont and Hanworth",
    postcodes: ["TW13", "TW14"],
    distance: "about 4 miles from our Stanwell base",
    intro: [
      "Feltham, Bedfont, Hanworth and Hatton are about four miles from our Stanwell base. Call before 9pm and we aim to visit the same day.",
      "We repair freestanding and built-in appliances in houses and flats across TW13 and TW14, and you know the price before we start.",
      "Send the make, model and fault when you book, with a photo of the model label if you can.",
    ],
    neighbourhoods: ["Feltham", "Bedfont", "East Bedfont", "Hanworth", "Hatton"],
    local: {
      heading: "Before the engineer arrives",
      body: "Clear the space around the appliance and check you can reach its plug or switch. If a washing machine or dishwasher is leaking, turn off its water tap and leave the machine switched off until the visit.",
    },
    more: [
      {
        heading: "Working shifts?",
        body: "Tell us when you're home and awake, and we'll suggest a visit around it. If someone else will be letting us in, give us their name and number when you book.",
      },
      {
        heading: "Looking for Hounslow?",
        body: "Hounslow, Heston and Cranford have [their own page](/areas/hounslow).",
      },
    ],
    guides: HOME_TOWN_GUIDES,
    combo: {
      name: "Feltham & Hounslow",
      short: "Feltham & Hounslow",
      postcodes: ["TW13", "TW14", "TW3", "TW4", "TW5"],
      neighbourhoods: ["Feltham", "Bedfont", "East Bedfont", "Hanworth", "Hatton", "Hounslow", "Hounslow West", "Cranford", "Heston"],
      distance: "about 4 to 6 miles from our Stanwell base",
    },
    faqs: [
      { q: "Do you cover Hatton and Hanworth?", a: "Yes. Both are covered, along with Feltham, Bedfont and East Bedfont." },
      { q: "Do you offer weekend visits?", a: "Call us to check availability. We aim to fit urgent repairs in as soon as we can." },
      { q: "How do I book a repair in Feltham?", a: "Call or WhatsApp 07827 045534, or book online on this website." },
      { q: "How much is a repair in Feltham?", a: "£75 for a freestanding appliance, £90 for a built-in one and £110 for an American-style fridge freezer. That covers the visit, finding the fault and labour on most repairs. Parts are extra and agreed with you first." },
      { q: "Do you repair gas cookers in Feltham?", a: "No. We repair electric ovens, cookers and hobs only. For gas, please use a Gas Safe registered engineer." },
      { q: "Can you invoice my landlord?", a: "Yes. Give us the landlord's or agent's details when you book and we'll send them the invoice." },
    ],
  },
  {
    slug: "hounslow",
    name: "Hounslow",
    short: "Hounslow",
    title: "Appliance Repair Hounslow (TW3, TW4, TW5) | £75 Fixed",
    description:
      "Appliance repair in Hounslow, Heston and Cranford. Washing machines, fridges, ovens and more from £75 fixed. Call before 9pm for a same-day visit.",
    h1: "Appliance repair in Hounslow",
    postcodes: ["TW3", "TW4", "TW5"],
    distance: "about 5 miles from our Stanwell base",
    intro: [
      "Washing machine stuck full of water, or an oven that won't heat? We repair appliances in homes across Hounslow, from flats near the High Street to family houses in Heston.",
    ],
    neighbourhoods: ["Hounslow town centre", "Hounslow East", "Hounslow West", "Lampton", "Heston", "Cranford"],
    local: {
      heading: "Repairs in flats and apartments",
      body: "A little information before the visit saves time. Tell us the floor, the entry code or buzzer number, and whether there is a lift. Let us know if parking needs a permit. If the appliance sits behind a kitchen door, say so when you book, because integrated repairs are £90 rather than £75.",
    },
    more: [
      {
        heading: "Two recent jobs in Hounslow",
        body: [
          "Both were in TW5 on 28 December 2026. A Bosch washing machine was leaking from the back. The cause was a blocked filter: we cleared it and the leak stopped, with no new part needed.",
          "The other was a Samsung American-style fridge freezer with a freezer that had stopped working. The engineer brought a new defrost sensor and finished the job on that visit.",
        ],
      },
      {
        heading: "American-style fridge freezers",
        body: "They cost £110 to repair, because they take longer to move and test. If one side has stopped cooling, tell us which side, whether there's ice on the back panel and whether the display shows a code. Our guide to [a fridge that isn't cooling](/guides/fridge-not-cooling) covers the safe checks.",
      },
      {
        heading: "Heston, Cranford and Hounslow West",
        body: "These are on our way between Stanwell and Hayes, so visits there are easy to fit in. We also have a page for [Feltham, Bedfont and Hanworth](/areas/feltham-hounslow) and one for [Isleworth](/areas/isleworth).",
      },
      {
        heading: "Washer dryers: washing but not drying?",
        body: [
          "If yours washes properly but leaves clothes damp, try a smaller load first. Most can't dry as much as they can wash, so a full wash often needs drying in two halves.",
          "If a half load still comes out wet, the cause may be a build-up of fluff, a failed heater or a faulty fan. That needs an engineer.",
        ],
      },
      {
        heading: "Appliance tripping the electrics?",
        body: [
          "Switch the appliance off, unplug it if you can reach the plug safely, and reset the switch at the fuse box. If the power stays on, leave that appliance unplugged until it has been checked.",
          "If the switch trips again with the appliance unplugged, call an electrician, because the fault may be in the wiring. Our guide to [an appliance that keeps tripping the electrics](/guides/appliance-keeps-tripping-electrics) explains more.",
        ],
      },
    ],
    comboSlug: "feltham-hounslow",
    guides: HOME_TOWN_GUIDES,
    faqs: [
      { q: "How much is an appliance repair in Hounslow?", a: "£75 for a freestanding appliance, £90 for an integrated one and £110 for an American-style fridge freezer. Parts are extra, and you agree the price before we fit one." },
      { q: "Can you come to Hounslow today?", a: "Call before 9pm and we aim to be with you the same day. Hounslow is about 5 miles from our base." },
      { q: "Do you cover all of Hounslow?", a: "Yes. We cover TW3, TW4 and TW5, including Heston, Cranford and Hounslow West." },
      { q: "Can you repair a washing machine in an upstairs flat?", a: "Yes. Tell us the floor and how to get in when you book, so the engineer is ready." },
      { q: "I rent my flat. Who should book?", a: "You can book it yourself, but check with your landlord or agent first if they are paying. We can send them the invoice." },
    ],
  },
  {
    slug: "hayes",
    name: "Hayes",
    short: "Hayes",
    title: "Appliance Repair Hayes (UB3, UB4) | Same-Day | £75 Fixed",
    description:
      "Appliance repair in Hayes, Harlington and Yeading (UB3, UB4). Same-day washing machine, fridge, oven and dishwasher repairs. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Hayes",
    postcodes: ["UB3", "UB4"],
    distance: "about 6 miles from our Stanwell base, straight up the A312 or the M4",
    intro: [
      "Hayes is about six miles from our Stanwell base. Call before 9pm and we aim to visit Hayes Town, Harlington or Yeading the same day.",
      "We repair freestanding and built-in appliances in houses and flats across UB3 and UB4, at one fixed price with a 60-day warranty on the parts we fit.",
    ],
    neighbourhoods: ["Hayes Town", "Botwell", "Harlington", "Hayes End", "Yeading", "Wood End", "Hayes Park"],
    local: {
      heading: "Integrated and freestanding appliances",
      body: "We repair integrated washer dryers, dishwashers and fridges in place, without taking the kitchen apart, for a fixed £90. Freestanding washing machines, cookers and fridge freezers are a fixed £75.",
    },
    more: [
      {
        heading: "Two recent jobs in Hayes",
        body: [
          "On 31 December 2026 we repaired the Hoover H-Wash 500 washing machine in this photo, for a customer in UB3.",
          "On 22 December another customer in UB3 sent us a WhatsApp message in the morning about their washing machine and asked for a visit after 7pm. We finished the job the same day.",
        ],
        photo: JOB_PHOTOS.hooverWasherHayes,
      },
      {
        heading: "Washing machine trouble?",
        body: "It's the repair people in Hayes look for most, so it has its own page: [washing machine repair in Hayes](/washing-machine-repair/hayes) covers washer dryers, water stuck in the drum and what a repair costs.",
      },
      {
        heading: "Fridge warm but the freezer still cold?",
        body: [
          "Ice is probably blocking the air between the two. Check that food isn't covering the vents at the back and that the door closes fully, then give it a day.",
          "If the fridge is still warm, a fan, sensor or defrost part has likely failed. See our page on [fridge freezer repair in Hayes](/fridge-freezer-repair/hayes).",
        ],
      },
      {
        heading: "Evening visits",
        body: "If you're at work all day, tell us when you get home. Online you can choose an evening window for tomorrow. For the same evening, call and we'll tell you what is free.",
      },
    ],
    guides: HOME_TOWN_GUIDES,
    faqs: [
      { q: "Can you come to Hayes in the evening?", a: "Often, yes. Call us for today, or book online and choose an evening window tomorrow." },
      { q: "Which appliances do you repair in Hayes?", a: "Washing machines, washer dryers, fridge freezers, electric ovens, cookers and hobs, dishwashers, tumble dryers and microwaves. We don't work on gas." },
      { q: "How quickly can you get to Hayes?", a: "We're about 20 minutes away in Stanwell. Call before 9pm and we aim to visit the same day. If you'd rather wait, book tomorrow online." },
      { q: "Do you cover Harlington, Yeading and Hayes End?", a: "Yes, all of UB3 and UB4, including Botwell, Wood End and Hayes Park." },
      { q: "Can you repair integrated appliances in new-build flats?", a: "Yes. Integrated washing machines, washer dryers, dishwashers and fridges are a fixed £90 repair price, and we work without damaging the kitchen units." },
      { q: "Do you work for landlords in Hayes?", a: "Yes. Tenants can book directly, and we can send the invoice to the landlord or letting agent." },
      { q: "How much is an appliance repair in Hayes?", a: "£75 for a freestanding appliance, £90 for an integrated one and £110 for an American-style fridge freezer. That covers the visit, diagnosis and labour on most repairs. Any part is priced and agreed with you first." },
      { q: "What should I have ready when I call?", a: "The make, the model number, what the appliance is doing and your postcode. A photo of the model label on WhatsApp helps us bring the right parts." },
    ],
  },
  {
    slug: "southall",
    name: "Southall",
    short: "Southall",
    title: "Appliance Repair Southall (UB1, UB2) | Same-Day | £75 Fixed",
    description:
      "Appliance repair in Southall, Norwood Green and Dormers Wells (UB1, UB2). Same-day washer, fridge, oven and cooker repairs. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Southall",
    postcodes: ["UB1", "UB2"],
    distance: "about 8 miles from our Stanwell base",
    intro: [
      "We repair appliances across Southall, from the streets around The Broadway and King Street to Norwood Green, Dormers Wells and Havelock. Call before 9pm and we aim to be with you the same day.",
      "The price is fixed across UB1 and UB2, and every part we fit has a 60-day warranty.",
    ],
    neighbourhoods: ["Southall Broadway", "Old Southall", "Norwood Green", "Dormers Wells", "Havelock", "Mount Pleasant", "Southall Green", "Featherstone"],
    local: {
      heading: "Large washers, range cookers and American fridges",
      body: "We repair large-capacity washing machines, electric range cookers, double ovens and electric hobs, plus American-style fridge freezers with water and ice dispensers for a fixed £110.",
    },
    more: [
      {
        heading: "A recent job in Southall",
        body: "On 27 December 2026 a customer in UB1 booked online because their Beko washing machine wouldn't spin or drain. We finished the job the same day. Read more about [washing machine repair in Southall](/washing-machine-repair/southall).",
      },
      {
        heading: "Two fridges, or a chest freezer in the garage?",
        body: "Tell us which one has the fault and where it stands. A freezer in a cold garage can stop working properly without being broken, so check that first with our guide to [a freezer that stops working in the garage](/guides/freezer-not-working-in-garage).",
      },
      {
        heading: "Cooker used every day",
        body: [
          "An oven that takes longer to heat than it used to usually has a tired element or a leaking door seal. Heat coming out around the door is the clue for the seal.",
          "A hob zone that stays on full, or won't come on at all, points to its switch or the zone itself. Our page on [oven and cooker repair in Southall](/oven-cooker-repair/southall) has more.",
        ],
      },
      {
        heading: "Before the engineer arrives",
        body: "Clear the worktop above the appliance and the floor in front of it. If parking is difficult on your street, tell us the best place to stop when you book.",
      },
    ],
    guides: HOME_TOWN_GUIDES,
    faqs: [
      { q: "How much is a washing machine repair in Southall?", a: "£75 for a freestanding machine and £90 for an integrated one, for the visit, diagnosis and labour on most repairs. Parts are extra and agreed first." },
      { q: "Can you come to Southall today?", a: "Call before 9pm and we aim to visit the same day. You can also book online and choose a 3-hour window tomorrow." },
      { q: "Do you cover all of Southall?", a: "Yes, all of UB1 and UB2, including Norwood Green, Dormers Wells, Havelock and Southall Green." },
      { q: "Can you repair range cookers and double ovens?", a: "Yes, electric ones. We repair electric range cookers, double ovens and hobs, including fan, element and thermostat faults. For gas, please use a Gas Safe registered engineer." },
      { q: "Do you repair American-style fridge freezers in Southall?", a: "Yes, for a fixed £110, including ice makers and water dispensers." },
      { q: "Is the price the same in Southall?", a: "Yes. Our fixed repair price is the same everywhere we cover: £75 freestanding, £90 integrated and £110 American-style." },
      { q: "How do I book a repair in Southall?", a: "Call or WhatsApp 07827 045534, or book online on this website. Give us the make, model, fault and your postcode, then choose the 3 hours that suit you." },
    ],
  },
  {
    slug: "uxbridge",
    name: "Uxbridge",
    short: "Uxbridge",
    title: "Appliance Repair Uxbridge (UB8, UB10) | Same-Day | £75 Fixed",
    description:
      "Appliance repair in Uxbridge, Hillingdon, Ickenham and Cowley (UB8, UB10). Same-day washing machine, fridge, oven and dishwasher repairs. £75 fixed price.",
    h1: "Appliance repair in Uxbridge",
    postcodes: ["UB8", "UB10"],
    distance: "about 8 miles from our Stanwell base, up the A408",
    intro: [
      "We cover Uxbridge town centre, Hillingdon, Ickenham, Cowley and the streets around Brunel University. Call before 9pm and we aim to visit the same day.",
      "We repair appliances in family homes, flats and shared houses across UB8 and UB10, at one fixed price with a 60-day warranty on the parts we fit.",
    ],
    neighbourhoods: ["Uxbridge town centre", "Hillingdon", "Ickenham", "Cowley", "Hillingdon Heath", "Swakeleys", "Brunel University area", "Colham Green"],
    local: {
      heading: "Student lets and shared houses",
      body: "We repair washing machines and fridges in shared and rented houses for tenants, landlords and letting agents, and we can invoice the landlord or agent directly.",
    },
    more: [
      {
        heading: "What our Uxbridge customers say",
        body: "One customer in Uxbridge had an Electrolux oven repaired within an hour, and another had a same-day visit. Both told us so in Google reviews, which you can read on this page.",
      },
      {
        heading: "Washing machine or washer dryer?",
        body: "Tell us which you have, because they share faults but not all parts. Our page on [washing machine repair in Uxbridge](/washing-machine-repair/uxbridge) explains what to check and what to send us before the visit.",
      },
      {
        heading: "Shared house: who should book?",
        body: "One person should be the contact. Give us that person's number, tell us who owns the appliance and who is paying, and make sure someone will be in for the 3-hour window. If a part is needed, we'll ask the person who is paying before we fit it.",
      },
      {
        heading: "Oven tripping the power?",
        body: "Turn it off at the cooker switch and leave it off. If the power then stays on, the fault is likely in the oven. See [oven and cooker repair in Uxbridge](/oven-cooker-repair/uxbridge), which also explains when to call an electrician instead.",
      },
    ],
    guides: HOME_TOWN_GUIDES,
    faqs: [
      { q: "Do you repair fridge freezers in Uxbridge?", a: "Yes, freestanding, integrated and American-style. Keep the doors closed until we arrive, because a closed freezer stays cold for much longer." },
      { q: "Is there a call-out charge for Uxbridge?", a: "No separate one. The fixed price covers the visit, finding the fault and labour on most repairs." },
      { q: "Do you cover Hillingdon and Ickenham?", a: "Yes, along with Cowley, Hillingdon Heath, Swakeleys and all of UB8 and UB10." },
      { q: "Can a tenant book a repair?", a: "Yes. Tenants can book directly. If your landlord is paying, let us know and we'll invoice them." },
      { q: "How fast can you come to Uxbridge?", a: "Call before 9pm and we aim to visit the same day. For tomorrow, pick a morning, afternoon or evening window online." },
      { q: "How much is an appliance repair in Uxbridge?", a: "£75 for a freestanding appliance, £90 for an integrated one and £110 for an American-style fridge freezer. That covers the visit, diagnosis and labour on most repairs. Any part is priced and agreed with you first." },
      { q: "What if my appliance isn't worth repairing?", a: "The engineer will tell you honestly. If you decide not to go ahead with a part, you only pay the fixed price for the visit." },
    ],
  },
  {
    slug: "west-drayton",
    name: "West Drayton",
    short: "West Drayton",
    title: "Appliance Repair West Drayton & Yiewsley (UB7) | £75 Fixed",
    description:
      "Appliance repair in West Drayton, Yiewsley, Harmondsworth and Sipson (UB7). Same-day washing machine, fridge, oven and dishwasher repairs. £75 fixed price.",
    h1: "Appliance repair in West Drayton",
    postcodes: ["UB7"],
    distance: "about 4 miles from our Stanwell base, just north of Heathrow",
    intro: [
      "West Drayton is about four miles from our Stanwell base, just the other side of Heathrow. Call before 9pm and we aim to visit the same day.",
      "We cover all of UB7, including Yiewsley, Harmondsworth, Sipson and Longford, at one fixed price with a 60-day warranty on the parts we fit.",
    ],
    neighbourhoods: ["West Drayton", "Yiewsley", "Harmondsworth", "Sipson", "Longford", "Drayton Garden Village", "Thorney"],
    local: {
      heading: "A time that suits you",
      body: "Choose the 3 hours when you'll be home, today or tomorrow. The last window runs from 7pm to 10pm.",
    },
    guides: HOME_TOWN_GUIDES,
    faqs: [
      { q: "Do you cover Yiewsley, Harmondsworth and Sipson?", a: "Yes, all of UB7, including Longford and Drayton Garden Village." },
      { q: "How quickly can you get to West Drayton?", a: "We're around 15 minutes away in Stanwell, so same-day visits are usually possible when you call before 9pm." },
      { q: "Can you come early or in the evening?", a: "Often, yes. Tell us when you're home and we'll do our best to fit an early or evening slot." },
    ],
  },
  {
    slug: "sunbury-shepperton",
    name: "Sunbury & Shepperton",
    short: "Sunbury & Shepperton",
    title: "Appliance Repair Sunbury-on-Thames & Shepperton (TW16, TW17)",
    description:
      "Same-day appliance repair in Sunbury-on-Thames, Shepperton and Upper Halliford. Washers, fridges, ovens and dishwashers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Sunbury-on-Thames and Shepperton",
    postcodes: ["TW16", "TW17"],
    distance: "about 5 miles from our Stanwell base",
    intro: [
      "Sunbury-on-Thames and Shepperton are just south of Ashford, about five miles from our Stanwell base. Call before 9pm and we aim to visit the same day.",
      "We cover all of TW16 and TW17, from Sunbury Common and Lower Sunbury to Charlton Village, Upper Halliford, Shepperton and Littleton.",
      "Send the make, model and fault when you book, or a photo of the model label on WhatsApp. It helps the engineer bring the right part.",
    ],
    neighbourhoods: ["Sunbury-on-Thames", "Sunbury Common", "Lower Sunbury", "Shepperton", "Upper Halliford", "Charlton Village", "Littleton"],
    local: {
      heading: "Built-in appliances",
      body: "Built-in ovens, dishwashers, washing machines and fridge freezers are a fixed £90. Before the visit, empty the appliance and clear the floor in front of it, so the engineer has room to slide it out without marking your kitchen.",
    },
    more: [
      {
        heading: "Washing machine leaking?",
        body: "Stop the machine and turn off its water tap. Then check the rubber door seal for a split, or for something caught in the fold. Our guide to [a washing machine leaking from the bottom](/guides/washing-machine-leaking-from-bottom) shows where else to look.",
      },
      {
        heading: "Freezer in the garage?",
        body: "Many fridge freezers stop freezing in a cold garage even though nothing is broken. Read [our garage freezer guide](/guides/freezer-not-working-in-garage) first. It could save you a visit.",
      },
      {
        heading: "American-style fridge freezers",
        body: "The fixed price is £110. If yours is connected to the water supply, find its water valve before we arrive, and move any food you need to keep cold.",
      },
    ],
    guides: HOME_TOWN_GUIDES,
    faqs: [
      { q: "Do you cover Upper Halliford and Littleton?", a: "Yes, as well as Sunbury-on-Thames, Sunbury Common and Shepperton." },
      { q: "How much is a built-in oven repair?", a: "Integrated (built-in) appliances are a fixed £90 repair price." },
      { q: "Is there a warranty?", a: "Yes, 60 days on every part we fit. If one fails, the replacement is free and the return visit is charged at our usual fixed price." },
      { q: "Is there a call-out fee in Sunbury or Shepperton?", a: "No separate call-out fee. The fixed price covers the visit, finding the fault and labour on most repairs. Parts are extra and agreed with you first." },
      { q: "Do you repair washer dryers in Shepperton?", a: "Yes. A freestanding washer dryer is £75 and a built-in one is £90. Tell us whether the washing or the drying has stopped working." },
      { q: "Do you repair gas cookers?", a: "No. We repair electric appliances only. For gas, please use a Gas Safe registered engineer." },
    ],
  },
  {
    slug: "egham-windsor-slough",
    name: "Egham & Virginia Water",
    short: "Egham",
    title: "Appliance Repair Egham & Virginia Water (TW20, GU25) | £75",
    description:
      "Appliance repair in Egham, Englefield Green, Thorpe and Virginia Water. Washers, fridges, ovens and dishwashers from £75 fixed. Student lets welcome.",
    h1: "Appliance repair in Egham and Virginia Water",
    postcodes: ["TW20", "GU25"],
    distance: "about 4 miles from our Stanwell base",
    intro: [
      "Egham is just across the river from Staines, about four miles from our Stanwell base. Call before 9pm and we aim to visit the same day.",
      "We repair washing machines, fridge freezers, electric ovens, dishwashers and tumble dryers across TW20 and GU25, including Englefield Green, Thorpe and Virginia Water.",
      "Tell us the make, model and fault when you book, so the engineer can bring the parts that fault usually needs.",
    ],
    neighbourhoods: ["Egham", "Englefield Green", "Thorpe", "Virginia Water"],
    local: {
      heading: "Student houses near Royal Holloway",
      body: "In a shared house, check who owns the appliance before you book. If it belongs to the landlord, ask them to approve the visit, and we can invoice them directly.",
    },
    more: [
      {
        heading: "Dishwasher full of water?",
        body: "Clean the filter in the bottom of the machine and check the waste hose behind it isn't bent. If the water still won't go, our guide to [a dishwasher that isn't draining](/guides/dishwasher-not-draining) has the next checks.",
      },
      {
        heading: "Oven losing heat?",
        body: "If the door won't stay shut, the hinges or the seal may have worn. Our advice on [an oven door that won't close](/blog/oven-door-not-closing-heat-escaping-egham-windsor-slough) helps you tell which.",
      },
      {
        heading: "Windsor and Slough",
        body: "Both towns have their own page: [appliance repair in Windsor](/areas/windsor) and [appliance repair in Slough](/areas/slough).",
      },
    ],
    guides: HOME_TOWN_GUIDES,
    faqs: [
      { q: "Do you cover Virginia Water and Thorpe?", a: "Yes, along with Egham and Englefield Green." },
      { q: "How much is a repair in Egham?", a: "£75 for a freestanding appliance, £90 for a built-in one and £110 for an American-style fridge freezer. Parts are extra and agreed with you first." },
      { q: "Do you repair electric ovens in Egham?", a: "Yes, both built-in ovens and freestanding electric cookers. We don't repair gas ovens or hobs." },
      { q: "Can you send the invoice to my landlord?", a: "Yes. Ask them to approve the visit first, then give us their details when you book." },
      { q: "Can housemates split the bill?", a: "One person pays the engineer at the visit, by cash or card, and you can share the cost between you afterwards." },
    ],
  },
  {
    slug: "slough",
    name: "Slough",
    short: "Slough",
    title: "Appliance Repair Slough (SL1, SL2, SL3) | £75 Fixed Price",
    description:
      "Appliance repair in Slough, Langley and Cippenham. Fridges, washing machines, ovens and more from £75 fixed. Homeowners, tenants and landlords.",
    h1: "Appliance repair in Slough",
    postcodes: ["SL1", "SL2", "SL3"],
    distance: "about 6 miles from our Stanwell base",
    intro: [
      "When the fridge stops cooling or the washing machine gives up in a busy house, you need it sorted quickly. We repair household appliances across Slough, Langley and Cippenham for homeowners, tenants and landlords.",
    ],
    neighbourhoods: ["Central Slough", "Chalvey", "Cippenham", "Britwell", "Manor Park", "Wexham", "Langley", "Colnbrook"],
    local: {
      heading: "For landlords and letting agents",
      body: "Send us the property address, the tenant's phone number, the make, model and fault, and who can approve the cost of a part. We can arrange the visit with your tenant and invoice you. If a part is needed, we'll ask the person you named before fitting it.",
    },
    more: [
      {
        heading: "Fridge or freezer not cold? Do this first",
        body: [
          "Keep the doors shut, because a closed freezer holds its temperature far longer. Check that the plug, socket and temperature setting haven't been knocked, and look for thick ice on the back wall. Move milk, meat and cooked food to another fridge or a cool box.",
          "Then tell us what you found. A fridge that has warmed up while the freezer still works points to different parts from one that is completely dead. Our guide to [a fridge that isn't cooling](/guides/fridge-not-cooling) goes further.",
        ],
      },
      {
        heading: "Two recent jobs in Slough",
        body: [
          "On 30 December 2026 we repaired the Hotpoint washing machine in this photo, for a customer in SL2. We already had the part it needed, and tested the machine after fitting it.",
          "Two days earlier we finished another washing machine repair in SL2, for a customer who came to us through Checkatrade. If yours has stopped working, tell us the make, the model and what it does when it stops.",
        ],
        photo: JOB_PHOTOS.hotpointWasher,
      },
      {
        heading: "When one machine washes for the whole house",
        body: "Don't pack the drum tight, as overloading strains the bearings and suspension. Clean the filter regularly, since coins, hair grips and fluff often cause poor draining. Stop using the machine if it starts to bang or grind, because one worn part can damage others.",
      },
    ],
    faqs: [
      { q: "Do you charge more to come to Slough?", a: "No. The price is the same in every town we cover, with no travel charge." },
      { q: "Do you come out to Langley and Colnbrook?", a: "Yes, we cover both, along with the rest of SL3." },
      { q: "Is my old fridge worth repairing?", a: "It depends on the fault, the part price and the fridge's age. The engineer will give you an honest view before you pay for any part." },
    ],
  },
  {
    slug: "windsor",
    name: "Windsor",
    short: "Windsor",
    title: "Appliance Repair Windsor (SL4) | Built-In & Freestanding",
    description:
      "Oven, dishwasher, washing machine and fridge repair in Windsor, Old Windsor and Eton. Built-in appliances £90, freestanding £75. Call 07827 045534.",
    h1: "Appliance repair in Windsor",
    postcodes: ["SL4", "SL3"],
    distance: "about 6 miles from our Stanwell base",
    intro: [
      "We repair ovens, dishwashers, washing machines, fridges and dryers in Windsor homes, including appliances built into fitted kitchens. We cover Windsor, Old Windsor and Eton, and nearby Datchet.",
      "Windsor is about six miles from our base in Stanwell. Call before 9pm and we aim to visit the same day, or book online and choose a 3-hour window tomorrow.",
      "Send us the make, model and fault when you book. For a built-in appliance, a photo of the model label saves the most time.",
    ],
    neighbourhoods: ["Windsor town centre", "Clewer", "Dedworth", "Old Windsor", "Eton", "Eton Wick", "Datchet"],
    local: {
      heading: "Built-in ovens, dishwashers and fridges",
      body: "Before we visit, send a photo of the whole appliance, including the cupboard doors around it, and one of the model label. Clear the worktop and the cupboards on either side, and tell us about delicate flooring so we can take care when moving the appliance.",
    },
    more: [
      {
        heading: "Hard water and your dishwasher",
        body: [
          "Windsor is in a hard water area. Over time, limescale can coat heating elements, block spray arms and leave a white film on glasses. Top up the dishwasher salt, even if you use all-in-one tablets, and check the hardness setting against your manual.",
          "If plates are still dirty, or the water stays cold, there could be a fault with the heater, pump or water supply. See our guide to [a dishwasher leaving white residue](/guides/dishwasher-leaving-white-residue).",
        ],
      },
      {
        heading: "Parking near the town centre",
        body: "Parking is limited on many central Windsor streets. If you have a driveway, a visitor permit or a good place to stop, mention it when you book. It also helps to warn us about road closures for events near the castle.",
      },
      {
        heading: "Oven not heating properly?",
        body: [
          "If the grill works but the fan oven stays cool, the fan element is a common cause. If everything heats but food burns on one side, look at the fan or the thermostat instead.",
          "Our guide to [an oven that won't heat when the grill works](/guides/oven-not-heating-grill-works) shows how to tell them apart safely.",
        ],
      },
      {
        heading: "Villages and towns nearby",
        body: "See our pages for [Datchet, Langley and Wraysbury](/areas/datchet-langley-wraysbury), [Egham and Virginia Water](/areas/egham-windsor-slough), [Ascot and Sunningdale](/areas/ascot-sunningdale), [Slough](/areas/slough) and [Maidenhead](/areas/maidenhead).",
      },
    ],
    guides: HOME_TOWN_GUIDES,
    faqs: [
      { q: "How much is an oven repair in Windsor?", a: "£90 for a built-in oven and £75 for a freestanding electric cooker. That covers the visit, finding the fault and labour on most repairs. Any part is priced and agreed first." },
      { q: "How quickly can you get to Windsor?", a: "It's about six miles from our base. Call before 9pm and we aim to be with you the same day." },
      { q: "Will you need to take my kitchen apart?", a: "No. We repair integrated appliances in place, without taking the kitchen units apart." },
      { q: "Do you visit Old Windsor and Eton?", a: "Yes, both are in our Windsor area." },
      { q: "Can you repair a range cooker?", a: "We repair electric range cookers. We don't work on gas or the gas side of dual-fuel models, so please use a Gas Safe registered engineer for those." },
    ],
  },
  {
    slug: "isleworth",
    name: "Isleworth",
    short: "Isleworth",
    title: "Appliance Repair Isleworth (TW7) | Same-Day | £75 Fixed",
    description:
      "Same-day appliance repair in Isleworth, Osterley and Spring Grove (TW7). Washers, fridges, ovens, dishwashers and dryers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Isleworth",
    postcodes: ["TW7"],
    distance: "about 7 miles from our Stanwell base",
    intro: [
      "Isleworth sits between Hounslow and the river, an easy run along the A30 and A4 for our engineers. We cover the whole of TW7 for same-day and next-day appliance repairs.",
      "In Old Isleworth, Spring Grove, Osterley and Worton, we repair washing machines, fridge freezers, ovens, dishwashers and tumble dryers, with the price agreed before we start.",
    ],
    neighbourhoods: ["Old Isleworth", "Spring Grove", "Osterley", "Worton", "Busch Corner", "Woodlands"],
    local: {
      heading: "Tight kitchens",
      body: "If your washing machine or dishwasher is squeezed into a narrow gap, we slide it out and back carefully without damaging worktops or flooring, and check the hoses and waste pipes while it's out.",
    },
    more: [
      {
        heading: "Hob ring not working?",
        body: "If one ring on an electric hob is dead and the others work, the element or its switch has usually failed. If the whole hob is dead, check the cooker switch and the fuse box first. Our advice on [electric hob rings that stop working](/blog/cooker-hob-rings-not-working-isleworth) helps you tell which.",
      },
      {
        heading: "Dishwasher finishing dirty?",
        body: "Rinse the filter, clear the holes in the spray arms with a cocktail stick and check that nothing stops the arms turning. Still dirty, or the water never gets hot? Then the pump or heater needs testing. See our guide to [a dishwasher that isn't cleaning](/guides/dishwasher-not-cleaning).",
      },
      {
        heading: "Towns next door",
        body: "We also cover [Hounslow](/areas/hounslow), [Brentford](/areas/brentford) and [Twickenham](/areas/twickenham), at the same fixed price.",
      },
    ],
    guides: HOME_TOWN_GUIDES,
    faqs: [
      { q: "What postcode do you cover in Isleworth?", a: "All of TW7: Old Isleworth, Spring Grove, Osterley, Worton and Woodlands. St Margarets is mostly TW1, which is on our Twickenham page." },
      { q: "Can you repair a washing machine in Isleworth?", a: "Yes, freestanding, integrated and washer dryers. Tell us the make, model and what it's doing, and the engineer can bring the parts that fault usually needs." },
      { q: "Can my landlord pay for the repair?", a: "Yes. Ask them to approve the visit first, then give us their details when you book and we'll send them the invoice." },
      { q: "Do you cover Osterley and Spring Grove?", a: "Yes, all of TW7 including Osterley, Spring Grove and Old Isleworth." },
      { q: "How much is a repair in Isleworth?", a: "£75 for freestanding appliances, £90 for integrated and £110 for American-style fridge freezers." },
      { q: "Can you come the same day?", a: "Call before 9pm and we aim to reach you the same day. Tomorrow is fine too: book online and choose your window." },
    ],
  },
  {
    slug: "twickenham",
    name: "Twickenham",
    short: "Twickenham",
    title: "Appliance Repair Twickenham (TW1, TW2) | Same-Day | £75",
    description:
      "Same-day appliance repair in Twickenham, Whitton and Strawberry Hill (TW1, TW2). Washing machine, fridge, oven and dishwasher repairs. 60-day parts warranty.",
    h1: "Appliance repair in Twickenham",
    postcodes: ["TW1", "TW2"],
    distance: "about 8 miles from our Stanwell base",
    intro: [
      "Twickenham, Whitton and Strawberry Hill are a straightforward drive from our Stanwell base, and we cover TW1 and TW2 for same-day and next-day repairs.",
      "We repair freestanding and integrated washing machines, built-in ovens, dishwashers, fridge freezers and tumble dryers, with a fixed repair price and a 60-day warranty on parts.",
    ],
    neighbourhoods: ["Twickenham town centre", "Whitton", "Strawberry Hill", "St Margarets", "Twickenham Green", "Heatham"],
    local: {
      heading: "Fitted kitchens and premium brands",
      body: "We repair integrated Bosch, Neff, Siemens and Miele appliances in place for a £90 fixed price, using genuine or manufacturer-approved parts wherever possible.",
    },
    faqs: [
      { q: "Do you cover Whitton and Strawberry Hill?", a: "Yes, along with St Margarets, Twickenham Green and the rest of TW1 and TW2." },
      { q: "Do you repair Miele and Neff appliances?", a: "Yes. We repair premium brands including Miele, Neff, Siemens and Bosch." },
      { q: "How quickly can you get to Twickenham?", a: "Call before 9pm and we aim to visit the same day; otherwise next day." },
    ],
  },
  {
    slug: "teddington",
    name: "Teddington",
    short: "Teddington",
    title: "Appliance Repair Teddington (TW11) | Same-Day | £75 Fixed",
    description:
      "Same-day appliance repair in Teddington (TW11) and Hampton Wick (KT1). Washers, fridge freezers, ovens, dishwashers and dryers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Teddington",
    postcodes: ["TW11", "TW12", "KT1"],
    distance: "about 8 miles from our Stanwell base",
    intro: [
      "Teddington, Hampton and Hampton Wick are reached quickly via Sunbury and the A316, so our engineers can often fit in a same-day visit when you call before 9pm.",
      "We repair washing machines, fridges and freezers, ovens and cookers, dishwashers and tumble dryers across TW11 and TW12, with a fixed price before any work starts.",
    ],
    neighbourhoods: ["Teddington", "Hampton Wick", "Hampton", "Hampton Hill", "Fulwell", "Broom Road area"],
    local: {
      heading: "Washers and dryers that run every day",
      body: "Worn drum bearings, blocked dryer filters and failed heating elements are common faults on machines that get used a lot. Most are fixed in one visit.",
    },
    faqs: [
      { q: "Do you cover Hampton and Hampton Hill?", a: "Yes, as well as Teddington, Hampton Wick and Fulwell." },
      { q: "Is there a call-out charge?", a: "No extra call-out charge is added. Our fixed price of £75 freestanding and £90 integrated includes the visit, diagnosis and labour on most repairs." },
      { q: "What warranty do I get?", a: "60 days on the parts we fit. A failed part is replaced free, and you pay our usual fixed price for the return visit." },
    ],
  },
  {
    slug: "richmond",
    name: "Richmond",
    short: "Richmond",
    title: "Appliance Repair Richmond (TW9, TW10) | Same-Day | £75",
    description:
      "Same-day appliance repair in Richmond, Kew and Ham (TW9, TW10). Washing machine, fridge, oven and dishwasher repairs by local engineers. 60-day parts warranty.",
    h1: "Appliance repair in Richmond",
    postcodes: ["TW9", "TW10"],
    distance: "about 9 miles from our Stanwell base",
    intro: [
      "We repair domestic appliances across Richmond, Kew, Ham and Petersham, covering TW9 and TW10 for same-day and next-day visits.",
      "Washing machines, fridge freezers, built-in ovens, dishwashers and tumble dryers are all repaired on site wherever possible, with a fixed repair price and a 60-day parts warranty.",
    ],
    neighbourhoods: ["Richmond town centre", "Kew", "North Sheen", "East Sheen (TW10 side)", "Ham", "Petersham", "Richmond Hill"],
    local: {
      heading: "Flats, period homes and parking",
      body: "We repair integrated washing machines, dishwashers and fridge freezers in place, and plan visits around local parking so the engineer gets to you on time.",
    },
    faqs: [
      { q: "Do you cover Kew and Ham?", a: "Yes, along with Richmond, North Sheen, Petersham and Richmond Hill." },
      { q: "Do you repair integrated appliances in flats?", a: "Yes. Integrated appliances are a fixed £90 repair price." },
      { q: "Can you come today?", a: "Call before 9pm and we aim to be with you the same day." },
    ],
  },
  {
    slug: "kingston-upon-thames",
    name: "Kingston upon Thames",
    short: "Kingston",
    title: "Appliance Repair Kingston upon Thames (KT1, KT2) | Same-Day",
    description:
      "Same-day appliance repair in Kingston upon Thames, Surbiton and Norbiton. Washers, fridges, ovens, dishwashers and dryers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Kingston upon Thames",
    postcodes: ["KT1", "KT2", "KT6"],
    distance: "about 10 miles from our Stanwell base",
    intro: [
      "Kingston upon Thames, Surbiton and Norbiton are well within our service area, reached via Hampton and Hampton Wick. We offer same-day visits when you call before 9pm.",
      "Our engineers repair washing machines, fridge freezers (including American-style), ovens, cookers, dishwashers and tumble dryers across KT1, KT2 and KT6.",
    ],
    neighbourhoods: ["Kingston town centre", "Norbiton", "Kingston Hill", "Coombe", "Canbury", "Surbiton"],
    local: {
      heading: "Student lets and new-build flats",
      body: "We repair washing machines and fridges in shared houses and integrated appliances in newer flats, and we can invoice landlords and letting agents directly.",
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
      "Same-day appliance repair in Chiswick, Gunnersbury and Turnham Green (W4). Washing machine, fridge, oven and dishwasher repairs. 60-day parts warranty.",
    h1: "Appliance repair in Chiswick",
    postcodes: ["W4"],
    distance: "about 11 miles from our Stanwell base, straight along the A4",
    intro: [
      "Chiswick is a straight run along the A4 from our Stanwell base, and we cover all of W4 for same-day and next-day appliance repairs.",
      "We repair integrated and freestanding washing machines, dishwashers, fridge freezers, built-in ovens and tumble dryers, with a fixed price agreed before any work and a 60-day parts warranty.",
    ],
    neighbourhoods: ["Chiswick High Road", "Turnham Green", "Gunnersbury", "Grove Park", "Strand on the Green", "Bedford Park"],
    local: {
      heading: "Period houses, modern kitchens",
      body: "We repair built-in ovens, integrated dishwashers and premium brands carefully in place, using genuine or manufacturer-approved parts.",
    },
    faqs: [
      { q: "Do you cover Grove Park and Strand on the Green?", a: "Yes, along with Turnham Green, Gunnersbury, Bedford Park and the rest of W4." },
      { q: "Do you repair built-in ovens?", a: "Yes, built-in single and double ovens at a fixed £90 repair price." },
      { q: "Can you come the same day?", a: "Call before 9pm and we aim to reach you the same day." },
    ],
  },
  {
    slug: "hanwell-ealing",
    name: "Hanwell & West Ealing",
    short: "Hanwell & West Ealing",
    title: "Appliance Repair Hanwell & West Ealing (W7, W13) | Same-Day",
    description:
      "Same-day appliance repair in Hanwell, West Ealing and Boston Manor. Washing machines, fridges, ovens and dishwashers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Hanwell and West Ealing",
    postcodes: ["W7", "W13"],
    distance: "about 10 miles from our Stanwell base",
    intro: [
      "Hanwell and West Ealing are just east of Southall, an area our engineers already cover every week. We offer same-day visits when you call before 9pm.",
      "We repair washing machines, fridge freezers, ovens and cookers, dishwashers and tumble dryers across W7 and W13, with a fixed repair price and a 60-day parts warranty.",
    ],
    neighbourhoods: ["Hanwell", "West Ealing", "Boston Manor", "Drayton Green", "Elthorne"],
    local: {
      heading: "Common repairs in Hanwell",
      body: "Washing machines that won't drain and fridge freezers that won't cool are common call-outs, and most are fixed in a single visit from parts we carry in the van.",
    },
    more: [
      {
        heading: "Closer to Ealing Broadway?",
        body: "For W5, including Ealing Broadway, South Ealing and Ealing Common, see [appliance repair in Ealing](/areas/ealing). The price is the same.",
      },
    ],
    faqs: [
      { q: "Do you cover Boston Manor and Drayton Green?", a: "Yes, along with the rest of W7 and W13." },
      { q: "How much is a washing machine repair in Hanwell?", a: "£75 for a freestanding washing machine, £90 for an integrated one." },
      { q: "Do you work weekends?", a: "Call us to check availability. We fit urgent repairs in as soon as we can." },
    ],
  },
  {
    slug: "harrow",
    name: "Harrow",
    short: "Harrow",
    title: "Appliance Repair Harrow (HA1, HA2, HA3) | Same-Day | £75",
    description:
      "Appliance repair in Harrow, South Harrow, Wealdstone and Rayners Lane. Washing machine, fridge, oven and dishwasher repairs. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Harrow",
    postcodes: ["HA1", "HA2", "HA3"],
    distance: "about 14 miles from our Stanwell base",
    intro: [
      "Harrow is at the northern edge of our regular area, reached via Hillingdon and Ruislip. We cover Harrow, South Harrow, Wealdstone and Rayners Lane for same-day and next-day repairs.",
      "Our engineers repair washing machines, fridge freezers (including American-style), ovens, dishwashers and tumble dryers across HA1, HA2 and HA3, with the price agreed before any work.",
    ],
    neighbourhoods: ["Harrow town centre", "Harrow on the Hill", "South Harrow", "Wealdstone", "Rayners Lane", "Kenton", "West Harrow"],
    local: {
      heading: "Large washing machines and American fridges",
      body: "From big-drum washing machines to American-style fridge freezers with ice makers, we repair both. American-style fridge freezers are a fixed £110.",
    },
    faqs: [
      { q: "Do you cover Wealdstone and Kenton?", a: "Yes, along with Harrow, Harrow on the Hill, South Harrow, West Harrow and Rayners Lane." },
      { q: "Can you come the same day to Harrow?", a: "Often. The earlier you call, the better the chance, and we take calls for same-day visits until 9pm." },
      { q: "How much does it cost?", a: "£75 freestanding, £90 integrated and £110 American-style fridge freezers." },
    ],
  },
  {
    slug: "reading",
    name: "Reading",
    short: "Reading",
    title: "Washing Machine & Appliance Repair Reading | £75 Fixed",
    description:
      "Washing machine, dishwasher, oven, fridge and microwave repair in Reading, Caversham, Earley, Woodley and Tilehurst. From £75 fixed, no travel charge.",
    h1: "Appliance repair in Reading",
    postcodes: ["RG1", "RG2", "RG4", "RG5", "RG6", "RG30", "RG31"],
    distance: "about 28 miles from our Stanwell base, straight down the M4",
    intro: [
      "Washing machine, dishwasher, oven or fridge broken down in Reading? We repair it at your home for one fixed price, from £75, with no extra charge for travel.",
      "We cover the town centre and the suburbs on both sides of the Thames, from Caversham and Emmer Green to Whitley and Lower Earley. Most repairs need one visit. If yours needs a part, we tell you the price first and you decide.",
    ],
    neighbourhoods: ["Reading town centre", "Caversham", "Earley", "Woodley", "Tilehurst", "Whitley", "Southcote", "Lower Earley", "Emmer Green"],
    callEarly: true,
    local: {
      heading: "How visits to Reading work",
      body: "Reading is further from our base than most towns we cover, so we plan visits there together. The earlier you call, the better your chance of a visit the same day. If today is full, you can book a 3-hour window for tomorrow.",
    },
    more: [
      {
        heading: "Washing machine repair in Reading",
        body: "First note what it does when it stops: water left in the drum, no spin, a loud noise or a code on the display. Then try our checks for a machine that is [not draining](/guides/washing-machine-not-draining) or [not spinning](/guides/washing-machine-not-spinning). Still stuck? See the faults we fix on our [washing machine repair](/washing-machine-repair) page.",
      },
      {
        heading: "Dishwasher repair in Reading",
        body: "Reading has hard water, so limescale is worth ruling out first. Top up the salt, clean the filter and check the holes in the spray arms. If plates still come out dirty or water stays in the bottom, our [dishwasher repair](/dishwasher-repair) page explains the likely fault.",
      },
      {
        heading: "Oven repair in Reading",
        body: "We repair electric ovens, cookers and hobs. If the grill works but the oven stays cold, it is often the fan element, a common [oven repair](/oven-cooker-repair). If the oven trips the power, switch it off at the cooker switch and leave it off until it has been checked.",
      },
      {
        heading: "Fridge freezer not cold?",
        body: "Keep the doors shut and call us as early as you can. Tell us whether the fridge, the freezer or both are warm, and whether you can hear it running. That helps the engineer bring the right part. We also repair American-style [fridge freezers](/fridge-freezer-repair).",
      },
      {
        heading: "Microwave repair in Reading",
        body: "Built-in and combination microwaves are often worth repairing, because a new one has to fit the same space. A basic freestanding one often isn't, and we'll say so before you book. Never take the cover off yourself. More on [microwave repair](/microwave-repair).",
      },
      {
        heading: "Renting, or letting a home?",
        body: "Tenants can book directly, including in shared and student houses. Tell us who owns the appliance and who is paying. We can invoice the landlord or letting agent, and we ask whoever is paying before we fit a part.",
      },
    ],
    guides: HOME_TOWN_GUIDES,
    faqs: [
      { q: "How much does an appliance repair cost in Reading?", a: "£75 for a freestanding appliance, £90 for an integrated one and £110 for an American-style fridge freezer. That covers the visit, finding the fault and labour on most repairs. Parts are extra, and you agree the price first." },
      { q: "Do you charge extra to come to Reading?", a: "No. You pay the same fixed price as customers next door to our base, with no travel charge." },
      { q: "Can you come to Reading the same day?", a: "Sometimes. We plan Reading visits together, so call as early as you can and we'll tell you honestly whether we can make it. You can also book online for tomorrow." },
      { q: "Do you cover Woodley, Earley and Caversham?", a: "Yes, along with Tilehurst, Whitley, Southcote, Lower Earley, Emmer Green and the town centre." },
      { q: "What should I have ready when I call?", a: "The make, the model number, what the appliance is doing and your postcode. The model number is on a sticker, usually inside the door or on its frame. A photo of it by WhatsApp is ideal." },
      { q: "Do you repair gas ovens or hobs?", a: "No, electric only. For gas, please use a Gas Safe registered engineer." },
    ],
  },
  {
    slug: "wokingham-bracknell",
    name: "Wokingham & Bracknell",
    short: "Wokingham & Bracknell",
    title: "Appliance Repair Wokingham & Bracknell | Same-Day | £75",
    description:
      "Appliance repair in Wokingham, Bracknell, Crowthorne, Binfield and Finchampstead. Washers, fridges, ovens and dishwashers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Wokingham and Bracknell",
    postcodes: ["RG40", "RG41", "RG12", "RG42", "RG45", "GU47"],
    distance: "about 18 to 22 miles from our Stanwell base",
    intro: [
      "Wokingham and Bracknell are reached quickly via the M4 or through Windsor and Ascot. We cover both towns and the villages around them for same-day and next-day appliance repairs.",
      "Our engineers repair washing machines, fridge freezers, built-in ovens, dishwashers and tumble dryers across RG40, RG41, RG12, RG42 and RG45, at the same fixed price we charge everywhere.",
    ],
    neighbourhoods: ["Wokingham town centre", "Winnersh", "Finchampstead", "Crowthorne", "Bracknell", "Binfield", "Warfield", "Sandhurst"],
    local: {
      heading: "Fitted kitchens and integrated appliances",
      body: "We repair integrated washing machines, dishwashers and fridge freezers in place for a fixed £90.",
    },
    faqs: [
      { q: "Do you cover Crowthorne and Sandhurst?", a: "Yes, along with Wokingham, Winnersh, Finchampstead, Bracknell, Binfield and Warfield." },
      { q: "Is there a travel charge for Wokingham?", a: "No. The fixed repair price is the same across our whole service area." },
      { q: "How soon can you come?", a: "Call before midday and we may be able to come today. Otherwise, choose a 3-hour window tomorrow." },
    ],
  },
  {
    slug: "maidenhead",
    name: "Maidenhead",
    short: "Maidenhead",
    title: "Appliance Repair Maidenhead (SL6) | Same-Day | £75 Fixed",
    description:
      "Same-day appliance repair in Maidenhead, Cookham, Bray and Twyford. Washing machine, fridge, oven and dishwasher repairs. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Maidenhead",
    postcodes: ["SL6", "RG10"],
    distance: "about 14 miles from our Stanwell base along the M4",
    intro: [
      "Maidenhead sits between Slough and Reading on the M4, so our engineers pass through regularly. We cover Maidenhead, Cookham, Bray and Twyford for same-day and next-day repairs.",
      "We repair washing machines, fridge freezers (including American-style), ovens, dishwashers and tumble dryers across SL6 and RG10, with the price agreed before any work and a 60-day parts warranty.",
    ],
    neighbourhoods: ["Maidenhead town centre", "Furze Platt", "Pinkneys Green", "Cox Green", "Bray", "Cookham", "Holyport", "Twyford"],
    local: {
      heading: "Between Slough and Reading",
      body: "Maidenhead is on our route between Slough and Reading, so it's often easy to fit in a same-day visit. We repair built-in ovens, integrated dishwashers and American-style fridge freezers.",
    },
    faqs: [
      { q: "Do you cover Cookham and Bray?", a: "Yes, along with Maidenhead, Furze Platt, Cox Green, Holyport and Twyford." },
      { q: "How much is a fridge freezer repair in Maidenhead?", a: "£75 freestanding, £90 integrated and £110 for an American-style fridge freezer." },
      { q: "Can you come today?", a: "Call before 9pm and we aim to reach you the same day." },
    ],
  },
  {
    slug: "harlow",
    name: "Harlow",
    short: "Harlow",
    title: "Appliance Repair Harlow (CM17-CM20) | £75 Fixed",
    description:
      "Appliance repair in Harlow, Old Harlow, Church Langley and Potter Street. Washers, fridge freezers, ovens and dishwashers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Harlow",
    postcodes: ["CM17", "CM18", "CM19", "CM20"],
    distance: "at the far edge of our area, reached round the M25 and M11",
    intro: [
      "We cover Harlow and its neighbourhoods for washing machine, fridge freezer, oven, dishwasher and tumble dryer repairs. Harlow is at the far edge of our service area, so we plan Harlow visits in advance and group them together.",
      "Call or WhatsApp us with the appliance and the fault, and we'll book you the earliest slot. You pay the same fixed repair price as everywhere else we cover, and any part we fit has a 60-day warranty.",
    ],
    neighbourhoods: ["Harlow town centre", "Old Harlow", "Church Langley", "Newhall", "Potter Street", "Great Parndon", "Harlow Mill", "The Stow"],
    local: {
      heading: "Booking a repair in Harlow",
      body: "Because Harlow is further from our Stanwell base, same-day visits aren't always possible. Most Harlow repairs are booked for the next day or a set day in the week. Send us the make, model and fault when you book, and the engineer can bring the likely parts so the repair can often be finished in one visit.",
    },
    faqs: [
      { q: "Do you really cover Harlow?", a: "Yes. Harlow is at the edge of our area, so we schedule visits in advance rather than promising same-day. Call 07827 045534 to book." },
      { q: "Is there a travel charge for Harlow?", a: "No. The fixed repair price is the same: £75 freestanding, £90 integrated and £110 American-style fridge freezers." },
      { q: "Do you cover Old Harlow, Church Langley and Newhall?", a: "Yes, along with Potter Street, Great Parndon, Harlow Mill and the rest of CM17 to CM20." },
      { q: "How can I help the repair go faster?", a: "Send us a photo of the appliance's model label and describe the fault. The engineer can then bring the most likely parts." },
    ],
  },
  ...EXTRA_AREAS,
  ...MORE_AREAS,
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
  "hayes",
  "southall",
  "uxbridge",
  "west-drayton",
];
export const COMBO_SERVICE_SLUGS = [
  "washing-machine-repair",
  "fridge-freezer-repair",
  "oven-cooker-repair",
  "dishwasher-repair",
  "tumble-dryer-repair",
];
// One service page for a town outside the core towns, only where people search for it.
export const SINGLE_COMBOS = ["washing-machine-repair/ealing", "washing-machine-repair/isleworth"];
export const isComboPage = (serviceSlug: string, areaSlug: string) =>
  (COMBO_SERVICE_SLUGS.includes(serviceSlug) && CORE_AREA_SLUGS.includes(areaSlug)) || SINGLE_COMBOS.includes(`${serviceSlug}/${areaSlug}`);
export const comboHref = (serviceSlug: string, areaSlug: string) => `/${serviceSlug}/${areaSlug}`;

// Photo at the top of each service page: a real photo from one of our jobs (see job-photos.ts).
export const SERVICE_IMAGES: Record<string, string> = Object.fromEntries(
  Object.entries(SERVICE_HERO).map(([slug, p]) => [slug, p.src]),
);
