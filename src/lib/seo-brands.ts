// Brand repair pages (/brands/<slug>) and fault guides (/guides/<slug>).
import type { Faq } from "./seo-pages";
import { MORE_GUIDES } from "./guides-more";

export type BrandPage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string[];
  appliances: { service: string; label: string; note: string }[];
  faults: { name: string; detail: string }[];
  faqs: Faq[];
};

const PRICE_ANSWER =
  "The same fixed repair price as any brand: £75 for a freestanding appliance, £90 for an integrated one and £110 for an American-style fridge freezer.";

export const BRANDS: BrandPage[] = [
  {
    slug: "bosch",
    name: "Bosch",
    title: "Bosch Appliance Repair Staines & West London | From £75",
    description:
      "Bosch washer, dishwasher, oven and fridge repair in Staines, Ashford, Hayes and West London. Local engineers, fixed price from £75, 60-day parts warranty.",
    intro: [
      "Bosch makes some of the most common appliances in local kitchens, especially integrated dishwashers and washing machines in newer flats and houses. Our engineers repair Bosch appliances every week across Staines, Ashford, Stanwell, Hayes and West London.",
      "We're an independent repairer, not Bosch's own service team. That means a fixed price agreed upfront, a same-day visit when you call before 9pm, and a 60-day warranty on parts.",
    ],
    appliances: [
      { service: "dishwasher-repair", label: "Bosch dishwasher repair", note: "Freestanding and integrated Serie 2, 4, 6 and 8 models." },
      { service: "washing-machine-repair", label: "Bosch washing machine repair", note: "Including Serie 4, 6 and 8 and washer dryers." },
      { service: "oven-cooker-repair", label: "Bosch oven repair", note: "Built-in single and double ovens." },
      { service: "fridge-freezer-repair", label: "Bosch fridge freezer repair", note: "Freestanding and integrated fridge freezers." },
    ],
    faults: [
      { name: "Dishwasher E24 or E25", detail: "Water isn't draining away. Usually a blocked filter, a kinked drain hose or debris in the drain pump." },
      { name: "Dishwasher E15", detail: "The leak protection has triggered because water has collected in the base. We find and fix the leak." },
      { name: "Washing machine E18 / F18", detail: "A drainage fault: blocked pump filter, blocked hose or a failed drain pump." },
      { name: "Oven fan not working", detail: "Usually a worn fan motor, which leaves the oven heating unevenly or not at all." },
    ],
    faqs: [
      { q: "How much does a Bosch repair cost?", a: PRICE_ANSWER },
      { q: "Do you use genuine Bosch parts?", a: "We fit genuine or manufacturer-approved parts wherever they are available, and every part we fit has a 60-day warranty." },
      { q: "My Bosch is still under the manufacturer's guarantee. Should I call you?", a: "If it's under Bosch's own guarantee, contact Bosch first, because a third-party repair may affect that cover. Once it's out of guarantee, we can help." },
    ],
  },
  {
    slug: "hotpoint",
    name: "Hotpoint",
    title: "Hotpoint Repair Staines & West London | From £75",
    description:
      "Hotpoint washer, dryer, oven, dishwasher and fridge freezer repair in Staines, Ashford, Hayes & West London. From £75, 60-day parts warranty.",
    intro: [
      "Hotpoint is one of the most common brands we repair, from washing machines and tumble dryers to built-in ovens and fridge freezers. Our local engineers carry common Hotpoint parts, so many repairs are finished in one visit.",
      "Call before 9pm and we'll aim to visit the same day in Staines, Ashford, Stanwell, Feltham, Hayes and nearby towns. The price is fixed and agreed before we start.",
    ],
    appliances: [
      { service: "washing-machine-repair", label: "Hotpoint washing machine repair", note: "Freestanding, integrated and washer dryers." },
      { service: "tumble-dryer-repair", label: "Hotpoint tumble dryer repair", note: "Condenser, vented and heat-pump dryers." },
      { service: "oven-cooker-repair", label: "Hotpoint oven and cooker repair", note: "Built-in ovens and freestanding cookers." },
      { service: "dishwasher-repair", label: "Hotpoint dishwasher repair", note: "Freestanding and integrated." },
    ],
    faults: [
      { name: "Washing machine F05", detail: "The machine can't drain. Usually a blocked filter or hose, or a failed drain pump." },
      { name: "Washing machine not spinning", detail: "Worn carbon brushes, a broken drive belt or a motor fault." },
      { name: "Tumble dryer not heating", detail: "A failed heater, thermostat or thermal cut-out, often caused by a blocked filter." },
      { name: "Oven not heating", detail: "A failed fan element, top or bottom element, or a faulty thermostat." },
    ],
    faqs: [
      { q: "How much does a Hotpoint repair cost?", a: PRICE_ANSWER },
      { q: "Is my old Hotpoint worth repairing?", a: "Usually, if it's under about 10 years old and the drum or body is in good condition. Our engineer will tell you honestly if replacing makes more sense." },
      { q: "Can you come today?", a: "Call before 9pm and we aim to visit the same day. If tomorrow suits you better, book a 3-hour window online." },
    ],
  },
  {
    slug: "samsung",
    name: "Samsung",
    title: "Samsung Repair Staines | American Fridges & Washers",
    description:
      "Samsung washing machine and American fridge freezer repair in Staines, Ashford, Hayes & West London. Local engineers, from £75, 60-day parts warranty.",
    intro: [
      "Samsung washing machines and American-style fridge freezers are common in homes across West London. We repair cooling faults, ice and water dispenser problems, and washing machine errors, usually in one visit.",
      "American-style fridge freezers have a fixed £110 repair price; freestanding washing machines are £75. Every part we fit has a 60-day warranty.",
    ],
    appliances: [
      { service: "fridge-freezer-repair", label: "Samsung American fridge freezer repair", note: "Side-by-side and French-door models, ice makers and water dispensers." },
      { service: "washing-machine-repair", label: "Samsung washing machine repair", note: "EcoBubble, AddWash and washer dryers." },
      { service: "tumble-dryer-repair", label: "Samsung tumble dryer repair", note: "Heat-pump and condenser dryers." },
    ],
    faults: [
      { name: "Fridge not cooling, freezer fine", detail: "Often an iced-up evaporator or a failed fan, which blocks cold air from reaching the fridge section." },
      { name: "Ice maker not working", detail: "A frozen water line, a faulty inlet valve or a failed ice maker unit." },
      { name: "Washing machine 4C / 4E", detail: "The machine isn't getting enough water: check the tap is on, then the inlet hose and inlet valve." },
      { name: "Washing machine 5C / 5E", detail: "A drainage fault, usually a blocked filter or drain pump." },
    ],
    faqs: [
      { q: "How much is a Samsung American fridge freezer repair?", a: "A fixed £110 repair price." },
      { q: "Can you fix a Samsung fridge that's leaking water?", a: "Yes. Leaks usually come from a blocked defrost drain, the water filter or the dispenser line." },
      { q: "How much does a Samsung washing machine repair cost?", a: "£75 for a freestanding washing machine." },
    ],
  },
  {
    slug: "beko",
    name: "Beko",
    title: "Beko Appliance Repair Staines & West London | From £75",
    description:
      "Beko washing machine, fridge freezer, cooker and dishwasher repair in Staines, Ashford, Hayes and West London. Fixed price from £75, 60-day parts warranty.",
    intro: [
      "Beko appliances are popular in rented homes and new builds across Staines, Ashford and Hayes. Our engineers repair Beko washing machines, fridge freezers, cookers, dishwashers and tumble dryers.",
      "We work with landlords and letting agents too, and can invoice them directly. Call before 9pm and we'll aim to visit the same day.",
    ],
    appliances: [
      { service: "washing-machine-repair", label: "Beko washing machine repair", note: "Freestanding and integrated." },
      { service: "fridge-freezer-repair", label: "Beko fridge freezer repair", note: "Frost-free and standard models." },
      { service: "oven-cooker-repair", label: "Beko cooker and oven repair", note: "Electric cookers and built-in ovens." },
      { service: "dishwasher-repair", label: "Beko dishwasher repair", note: "Freestanding and integrated." },
    ],
    faults: [
      { name: "Fridge freezer not cooling", detail: "A failed fan, thermostat or compressor relay, or a frozen air duct on frost-free models." },
      { name: "Washing machine not draining", detail: "A blocked filter, hose or drain pump." },
      { name: "Cooker oven not heating", detail: "A failed element, thermostat or selector switch." },
      { name: "Dishwasher leaving dishes dirty", detail: "Blocked spray arms or filters, a failed wash pump or a heater fault." },
    ],
    faqs: [
      { q: "How much does a Beko repair cost?", a: PRICE_ANSWER },
      { q: "Can you work with my landlord?", a: "Yes. We can invoice a landlord or letting agent directly; just tell us when you book." },
      { q: "Can you come today?", a: "Call before 9pm and we aim to visit the same day." },
    ],
  },
  {
    slug: "lg",
    name: "LG",
    title: "LG Appliance Repair Staines | Washing Machines & Fridges",
    description:
      "LG washing machine and American fridge freezer repair in Staines, Ashford, Hayes and West London. Local engineers, fixed price from £75, 60-day parts warranty.",
    intro: [
      "We repair LG direct-drive washing machines, washer dryers and American-style fridge freezers across Staines, Ashford, Stanwell, Hayes and West London.",
      "The repair price is fixed: £75 for a freestanding washing machine and £110 for an American-style fridge freezer, and every part we fit has a 60-day warranty.",
    ],
    appliances: [
      { service: "washing-machine-repair", label: "LG washing machine repair", note: "Direct-drive washers and washer dryers." },
      { service: "fridge-freezer-repair", label: "LG American fridge freezer repair", note: "Including ice and water dispensers." },
    ],
    faults: [
      { name: "Washing machine OE", detail: "The machine can't drain: a blocked filter, hose or drain pump." },
      { name: "Washing machine IE", detail: "Not enough water coming in: check the tap, then the inlet hose and inlet valve." },
      { name: "Washing machine UE", detail: "The load is unbalanced. If it keeps happening with normal loads, the suspension may be worn." },
      { name: "Fridge not cooling", detail: "Often an iced-up evaporator, a failed fan or a compressor fault." },
    ],
    faqs: [
      { q: "How much does an LG repair cost?", a: PRICE_ANSWER },
      { q: "Do you repair LG washer dryers?", a: "Yes, both the washing and drying side." },
      { q: "Can you come today?", a: "Call before 9pm and we aim to visit the same day." },
    ],
  },
  {
    slug: "indesit",
    name: "Indesit",
    title: "Indesit Repair Staines & West London | From £75 Fixed Price",
    description:
      "Indesit washing machine, tumble dryer, oven and fridge freezer repair in Staines, Ashford, Hayes and West London. Fixed price from £75, 60-day parts warranty.",
    intro: [
      "Indesit appliances are in many homes and rentals across West London. Our engineers repair Indesit washing machines, tumble dryers, ovens, cookers and fridge freezers, usually in one visit.",
      "Call before 9pm and we'll aim to visit the same day. The repair price is fixed and agreed before we start, and every part we fit has a 60-day warranty.",
    ],
    appliances: [
      { service: "washing-machine-repair", label: "Indesit washing machine repair", note: "Freestanding and integrated." },
      { service: "tumble-dryer-repair", label: "Indesit tumble dryer repair", note: "Condenser and vented dryers." },
      { service: "oven-cooker-repair", label: "Indesit oven and cooker repair", note: "Built-in ovens and freestanding cookers." },
      { service: "fridge-freezer-repair", label: "Indesit fridge freezer repair", note: "Freestanding and integrated." },
    ],
    faults: [
      { name: "Washing machine F05", detail: "A drainage fault, usually a blocked filter, hose or drain pump." },
      { name: "Washing machine drum not turning", detail: "A broken belt, worn carbon brushes or a motor fault." },
      { name: "Tumble dryer not heating", detail: "A failed heater or thermal cut-out, often after a blocked filter." },
      { name: "Fridge freezer icing up", detail: "A worn door seal, a defrost fault or a blocked drain." },
    ],
    faqs: [
      { q: "How much does an Indesit repair cost?", a: PRICE_ANSWER },
      { q: "Is it worth repairing an Indesit?", a: "Usually, for common faults like pumps, belts, heaters and seals. Our engineer will tell you honestly if it isn't worth it." },
      { q: "Can you come today?", a: "Call before 9pm and we aim to visit the same day." },
    ],
  },
];

export type GuidePage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  service: string; // related service slug
  safety?: string;
  published?: string; // YYYY-MM-DD; older guides default to 2026-12-14
  sections: { heading: string; body: string[] }[];
  faqs: Faq[];
};

export const GUIDES: GuidePage[] = [
  {
    slug: "washing-machine-not-draining",
    title: "Washing Machine Not Draining? 3 Checks Before You Call",
    description:
      "Washing machine full of water and won't drain? Three safe checks you can do yourself, what usually causes it, and what a repair costs (from £75).",
    h1: "Washing machine not draining: 3 checks before you call",
    lead: "Most washing machines that won't drain have a blockage you can clear yourself in ten minutes. If these checks don't fix it, the drain pump has usually failed, which is a single-visit repair.",
    service: "washing-machine-repair",
    safety: "Switch the machine off at the wall and unplug it before you start. The water inside may be hot if it stopped mid-wash, so let it cool first.",
    sections: [
      {
        heading: "1. Clean the pump filter",
        body: [
          "The filter is behind a small flap at the bottom front of most machines. Put towels down and a shallow tray underneath, because a lot of water will come out.",
          "Unscrew the filter slowly to let the water drain, then pull it out and clear any coins, hair grips, fluff or tissue. Screw it back in firmly so it doesn't leak.",
        ],
      },
      {
        heading: "2. Check the drain hose",
        body: [
          "Pull the machine out carefully and check the grey drain hose at the back isn't kinked or squashed against the wall.",
          "If it connects under the sink, the trap or spigot it connects to can block too. A new sink or dishwasher fitting sometimes leaves a blanking cap in place.",
        ],
      },
      {
        heading: "3. Try a rinse and spin",
        body: [
          "Plug back in and run a rinse and spin programme on its own. If it now drains, the blockage is cleared.",
          "If you hear the pump humming but no water moves, or there's no pump sound at all, the drain pump has probably failed.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Call us if the filter and hose are clear but it still won't drain, if it shows a drain error code (such as Bosch E18, Hotpoint or Indesit F05, LG OE or Samsung 5C), or if water leaks from underneath.",
          "Replacing a drain pump is usually done in one visit. Our fixed repair price is £75 for a freestanding machine and £90 for an integrated one.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my washing machine full of water?", a: "Almost always a blocked filter, a kinked or blocked drain hose, or a failed drain pump." },
      { q: "Can I use the machine if it won't drain?", a: "No. Clear the blockage first or have it repaired, otherwise water can leak and the pump can overheat." },
    ],
  },
  {
    slug: "bosch-dishwasher-e24-e25",
    title: "Bosch Dishwasher E24 / E25 Error: Meaning & Fix",
    description:
      "Bosch, Neff or Siemens dishwasher showing E24 or E25? It means water isn't draining. Safe checks to try first, and when to book a repair (from £75).",
    h1: "Bosch dishwasher E24 or E25 error",
    lead: "E24 and E25 on a Bosch, Neff or Siemens dishwasher both mean water isn't draining away. E24 usually points to a blocked filter or drain hose, and E25 to a blockage at the drain pump.",
    service: "dishwasher-repair",
    safety: "Switch the dishwasher off at the wall before you start, and let any hot water cool.",
    sections: [
      {
        heading: "Clean the filters",
        body: [
          "Lift out the bottom basket, twist and remove the filter assembly, and rinse it under the tap. Food, labels and broken glass are common culprits.",
          "Scoop out any standing water with a cup and a sponge.",
        ],
      },
      {
        heading: "Check the pump cover (E25)",
        body: [
          "Under the filter there's a small cover over the drain pump. On many models it unclips with a spoon handle. Remove any glass or debris, taking care with sharp pieces, then clip it back.",
        ],
      },
      {
        heading: "Check the drain hose and sink connection",
        body: [
          "Make sure the drain hose isn't kinked behind the unit, and that the sink waste or trap it connects to isn't blocked. A new sink waste can still have a blanking cap fitted.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "If the error comes back after cleaning, the drain pump or its non-return valve has usually failed. That's a common single-visit repair.",
          "Our fixed price is £75 for a freestanding dishwasher and £90 for an integrated one, and every part we fit has a 60-day warranty.",
        ],
      },
    ],
    faqs: [
      { q: "What's the difference between E24 and E25?", a: "Both are drainage errors. E24 usually means a blocked filter or hose; E25 usually means a blockage at or in the drain pump." },
      { q: "Does this apply to Neff and Siemens?", a: "Yes. Bosch, Neff and Siemens dishwashers share the same error codes." },
    ],
  },
  {
    slug: "hotpoint-washing-machine-f05",
    title: "Hotpoint Washing Machine F05 Error: Causes & Fix",
    description:
      "Hotpoint or Indesit washing machine showing F05? It's a drainage fault. Simple checks to try first, and when to book a repair (from £75).",
    h1: "Hotpoint washing machine F05 error",
    lead: "F05 on a Hotpoint or Indesit washing machine means it can't pump the water out. Most of the time it's a blocked filter or hose; otherwise the drain pump needs replacing.",
    service: "washing-machine-repair",
    safety: "Unplug the machine first, and let the water cool if it stopped during a hot wash.",
    sections: [
      {
        heading: "Clear the filter",
        body: [
          "Open the flap at the bottom front, put down towels and a tray, and slowly unscrew the filter to let the water out. Clear any debris and screw it back firmly.",
        ],
      },
      {
        heading: "Check the hose and outlet",
        body: [
          "Make sure the drain hose isn't kinked and the sink connection or standpipe isn't blocked.",
        ],
      },
      {
        heading: "Reset and test",
        body: [
          "Plug back in, switch on and run a drain or spin programme. If F05 comes straight back, or you hear the pump hum without draining, the pump has probably failed.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "We replace Hotpoint and Indesit drain pumps in one visit. Our fixed price is £75 for a freestanding machine and £90 for an integrated one.",
        ],
      },
    ],
    faqs: [
      { q: "Does F05 mean the same on Indesit?", a: "Yes. Hotpoint and Indesit use the same F05 drainage code." },
      { q: "Is F05 expensive to fix?", a: "Usually not. Most cases are a blockage or a replacement drain pump." },
    ],
  },
  {
    slug: "oven-not-heating-grill-works",
    title: "Oven Not Heating But Grill Works? Causes & Repair Cost",
    description:
      "Electric oven not heating but the grill works? Usually a failed fan element or thermostat. What causes it and what a repair costs (from £75).",
    h1: "Oven not heating but the grill works",
    lead: "If the grill heats but the main oven doesn't, the power supply is fine. The fault is in the oven's own heating circuit, most often the fan element.",
    service: "oven-cooker-repair",
    safety: "Oven repairs involve mains electrics. Don't remove panels yourself; switch the oven off at the isolator if it trips the electrics or smells of burning.",
    sections: [
      {
        heading: "Quick checks",
        body: [
          "Make sure the clock or timer isn't set to an automatic programme, which stops many ovens heating until it's cleared. Check the oven function knob is on a fan or conventional setting, not defrost.",
        ],
      },
      {
        heading: "Most likely causes",
        body: [
          "Fan oven not heating but the fan turns: usually a failed fan element (the circular element behind the back panel).",
          "Fan not turning either: a failed fan motor or a fault on the selector switch.",
          "Heats slowly or not to temperature: a faulty thermostat or temperature sensor.",
          "Oven cuts out after a while: often a failed cooling fan making the safety cut-out trip, or a faulty cut-out.",
        ],
      },
      {
        heading: "Repair cost",
        body: [
          "These are common, single-visit repairs. Our fixed price is £75 for a freestanding cooker and £90 for a built-in oven, and every part we fit has a 60-day warranty.",
        ],
      },
    ],
    faqs: [
      { q: "Is it worth repairing an oven that won't heat?", a: "Almost always. Fan elements and thermostats are inexpensive parts compared with a new built-in oven." },
      { q: "Do you repair gas ovens?", a: "No. We repair electric appliances only. For gas ovens, cookers or hobs, please use a Gas Safe registered engineer." },
    ],
  },
  {
    slug: "fridge-not-cooling",
    title: "Fridge Not Cooling But Freezer Works? Causes & Fixes",
    description:
      "Fridge warm but the freezer still cold? Safe checks you can do yourself, the usual causes, and when to book a fridge freezer repair (from £75).",
    h1: "Fridge not cooling: causes and what to check",
    lead: "When the freezer stays cold but the fridge goes warm, the cold air usually isn't reaching the fridge. Often that's ice blocking the vent or a fan that has stopped, and some causes you can check yourself. If both sides are warm, the cause is different: see below.",
    service: "fridge-freezer-repair",
    safety: "Move food you want to keep into a cool box or another fridge before you start. Unplug the appliance before touching anything at the back.",
    sections: [
      {
        heading: "Start here: which part is warm?",
        body: [
          "Fridge warm, freezer cold: cold air isn't getting through. Suspect ice, the fan or a blocked vent, and follow steps 1 to 3.",
          "Fridge and freezer both warm, light on: the cooling itself has stopped. Go to \"Both sides are warm\".",
          "No light and no sound: it has no power. Try the socket with a lamp, then check the plug fuse and the fuse box.",
          "Just switched on, moved or filled with shopping: give it time. A new fridge can take up to a day to get cold.",
        ],
      },
      {
        heading: "1. Check the temperature setting and door seal",
        body: [
          "Make sure the fridge dial hasn't been knocked to a warmer setting. Most fridges should sit between 3°C and 5°C.",
          "Close the door on a sheet of paper. If it slides out easily, the seal isn't closing properly and warm air is getting in.",
        ],
      },
      {
        heading: "2. Look for ice on the back wall of the freezer",
        body: [
          "On frost-free fridge freezers, cold air passes from the freezer to the fridge through a vent. A thick sheet of ice on the back panel of the freezer usually means the defrost system has failed and the vent is blocked.",
          "A full manual defrost (switch off, doors open, towels down, for 24 hours) often brings it back for a while, but the fault usually returns if a defrost part has failed.",
        ],
      },
      {
        heading: "3. Listen for the fan",
        body: [
          "With the freezer door open, press the door switch. On most frost-free models you should hear a fan running. Silence can mean a failed fan motor.",
          "Also check the vents inside the fridge aren't blocked by food packed against them.",
        ],
      },
      {
        heading: "Both sides are warm but the light works",
        body: [
          "First check that it isn't in demo or showroom mode. Some models light up but don't cool in this mode, and the manual says how to turn it off.",
          "Feel for air space next. A fridge pushed hard against the wall, or with thick dust on the coils at the back, can't lose its heat. Switch it off at the wall, pull it forward and vacuum the dust gently.",
          "If you hear a click every few minutes but no steady hum, the compressor is trying to start and failing. The start relay is a common cause. If it hums all day and never gets cold, it may have lost its gas, which is a bigger repair.",
        ],
      },
      {
        heading: "Fridge with one door and no freezer",
        body: [
          "Many larder fridges cool through the back wall inside. Drops of water or a little frost there are normal, and they clear by themselves. A thick layer of ice isn't normal: check the door seal and the thermostat setting.",
          "If the back wall is dry and warm hours after you turned the dial up, the thermostat or the compressor may have failed.",
        ],
      },
      {
        heading: "What not to do",
        body: [
          "Don't chip ice off with a knife or screwdriver, and don't use a hairdryer or heat gun inside. You can pierce the cooling pipes or melt the lining. Let the ice melt with the door open.",
          "Don't keep turning the dial colder. If a vent is blocked, it won't help, and it can make more ice. If you see ice coming back, read our guide to [a freezer icing up](/guides/freezer-icing-up).",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if the fridge stays warm after these checks, if ice keeps building up after a defrost, or if the compressor clicks on and off without cooling.",
          "Our fixed repair price is £75 for a freestanding fridge freezer, £90 for an integrated one and £110 for an American-style model.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my fridge warm but the freezer cold?", a: "Most often a blocked air vent from iced-up defrost parts, or a failed evaporator fan. Both stop cold air reaching the fridge." },
      { q: "Is the food safe?", a: "If the fridge has been above 8°C for more than a few hours, throw away high-risk foods such as meat, fish, dairy and cooked leftovers." },
      { q: "Why is my fridge not cooling but the light is on?", a: "The light only shows that it has power. If the fridge is warm, the fan, thermostat, start relay or compressor may have failed, or ice may be blocking the cold air." },
      { q: "How long should a fridge take to get cold?", a: "Often several hours, and up to a day for a new or freshly defrosted fridge. Keep the door shut and check it with a fridge thermometer." },
      { q: "Is it worth repairing a fridge that isn't cooling?", a: "Usually yes if it's a fan, thermostat, relay or defrost part. If the compressor has failed or gas has leaked on an older freestanding fridge, a new one may be better value. We tell you before you agree to any part." },
    ],
  },
  {
    slug: "tumble-dryer-not-heating",
    title: "Tumble Dryer Not Heating? Checks Before You Call",
    description:
      "Tumble dryer turning but not getting hot? Safe checks for condenser, vented and heat-pump dryers, the common causes, and repair prices (from £75).",
    h1: "Tumble dryer not heating up",
    lead: "If your dryer turns but the clothes come out cold and damp, the problem is usually blocked airflow that has tripped a safety cut-out, or a failed heater or thermostat.",
    service: "tumble-dryer-repair",
    safety: "Unplug the dryer before you clean anything inside it. Never run a dryer with a blocked filter or hose, because overheating is a fire risk.",
    sections: [
      {
        heading: "1. Clean the lint filter",
        body: [
          "Pull out the lint filter (usually inside the door rim) and clear all the fluff. A blocked filter is the most common reason a dryer overheats and then stops heating.",
          "On condenser dryers, also empty the water tank. Many models stop heating when it's full.",
        ],
      },
      {
        heading: "2. Clean the condenser or check the vent hose",
        body: [
          "Condenser dryers have a condenser unit behind a panel at the bottom front. Take it out and rinse the fluff off under the tap, then let it dry.",
          "Vented dryers have a hose out of the back. Make sure it isn't squashed, kinked or packed with fluff.",
        ],
      },
      {
        heading: "3. Try a short heated programme",
        body: [
          "Run a 20-minute heated programme with a few damp towels. If it now gets warm, the blockage was the cause.",
          "Heat-pump dryers run cooler and take longer than older dryers, so lukewarm air on those can be normal.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if it still won't heat after the filter, condenser and hose are clean, or if you smell burning. A failed heater, thermostat or thermal fuse is usually a single-visit repair.",
          "Our fixed repair price is £75 for a freestanding dryer and £90 for an integrated one.",
        ],
      },
    ],
    faqs: [
      { q: "Why does my dryer turn but not heat?", a: "Usually a blocked filter, condenser or vent hose has tripped the thermal cut-out, or the heater element has failed." },
      { q: "Is it safe to keep using it?", a: "No. Stop using it until the cause is found, especially if you smell burning." },
    ],
  },
  {
    slug: "washing-machine-not-spinning",
    title: "Washing Machine Not Spinning? Causes & What To Check",
    description:
      "Washing machine finishing with soaking wet clothes? Why it won't spin, what to check first, and when to book a washing machine repair (from £75).",
    h1: "Washing machine not spinning",
    lead: "A machine that won't spin is often protecting itself: an unbalanced load or water that hasn't drained. If those aren't the cause, worn motor brushes or a broken belt are common and repairable.",
    service: "washing-machine-repair",
    safety: "Switch off and unplug before checking the filter or moving the machine.",
    sections: [
      {
        heading: "Start here: what does it do?",
        body: [
          "Water left in the drum: it hasn't drained, so go to step 2.",
          "Drum empty, clothes soaking, and it turns slowly but never speeds up: check the load and the programme, steps 1 and 3.",
          "Motor hums or runs but the drum stays still: the belt may have broken or come off.",
          "Nothing turns at all, in the wash or the spin: this is more likely the motor, its brushes or the electronics.",
        ],
      },
      {
        heading: "1. Check the load",
        body: [
          "One heavy item, like a bath mat or a duvet, can stop the machine spinning because it can't balance the drum. Add a couple of towels or spread the load out and run a spin again.",
          "Very small loads can do the same. A single item rarely balances well.",
        ],
      },
      {
        heading: "2. Make sure it has drained",
        body: [
          "Machines won't spin while water is still in the drum. If water is left in the bottom, clean the pump filter and check the drain hose, as in our guide to [a washing machine not draining](/guides/washing-machine-not-draining).",
        ],
      },
      {
        heading: "3. Check the programme",
        body: [
          "Some settings (wool, hand wash, rinse hold) use very low spin or none. Check the spin speed hasn't been set to 0 or 'no spin'.",
        ],
      },
      {
        heading: "4. Try a spin on its own",
        body: [
          "Take everything out, choose a drain and spin programme and watch. If the empty drum spins fast, the machine works and the load was the problem. If it doesn't, write down any code and where the programme stops.",
        ],
      },
      {
        heading: "5. Check it stands level",
        body: [
          "A machine that rocks may slow the spin or give up. Press on each top corner in turn. If it moves, adjust the feet and tighten their locking nuts. Our guide to [a washing machine that shakes](/guides/washing-machine-shaking) covers this.",
        ],
      },
      {
        heading: "6. Look for a code",
        body: [
          "On many LG machines UE means the load is unbalanced, and many Samsung machines show UE or UB for the same thing. Spread the load out and try again. Other codes depend on the make, so look yours up in the manual before you switch the machine off.",
        ],
      },
      {
        heading: "Turn the drum by hand",
        body: [
          "With the machine unplugged and empty, turn the drum gently. It should move smoothly with a little resistance. If it spins very freely and silently, the belt may be off. If it grates or feels rough, the bearings may be worn. If it won't move, something may be caught between the drum and the tub.",
          "Leave the back panel on. The belt, brushes and motor are a job for an engineer. If you hear a rumble in the spin, compare it with our guide to [a noisy spin](/guides/washing-machine-noisy-when-spinning).",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if the drum doesn't turn at all, if you hear a hum or burning smell, or if it still won't spin with a balanced load. Worn carbon brushes, a snapped drive belt or a motor fault are the usual causes.",
          "Our fixed repair price is £75 for a freestanding machine and £90 for an integrated one.",
        ],
      },
    ],
    faqs: [
      { q: "Why are my clothes soaking wet at the end?", a: "Either the load was unbalanced, the water didn't drain, or the motor, brushes or belt have a fault." },
      { q: "Is it worth repairing?", a: "Usually, for machines under about 10 years old. Brushes and belts are among the cheaper repairs." },
      { q: "Why does my washing machine drain but not spin?", a: "Usually the load is unbalanced or the programme has a low spin. If an empty spin fails too, the brushes, the belt, the motor or a speed sensor may be at fault." },
      { q: "Why won't my washing machine spin with clothes in it, but it spins when empty?", a: "The load is probably out of balance or too heavy. Take half out, mix large and small items, and run the spin again. If it only happens with normal loads, worn suspension can be the cause." },
      { q: "Can I keep using it?", a: "Not if you smell burning, hear grinding or it trips the electrics: switch it off at the wall. Otherwise it's safest to stop until you know the cause, because a slipping belt or worn part can do more damage." },
    ],
  },
  {
    slug: "dishwasher-not-cleaning",
    title: "Dishwasher Not Cleaning Properly? 5 Things to Check",
    description:
      "Dishes coming out dirty or gritty? Five simple checks for any dishwasher, and when it's time to book a repair (from £75).",
    h1: "Dishwasher not cleaning properly",
    lead: "Dirty dishes are usually down to a blocked filter or spray arm, or water that isn't getting hot. Most of the checks take five minutes.",
    service: "dishwasher-repair",
    safety: "Switch the dishwasher off before taking out the filter or spray arms.",
    sections: [
      {
        heading: "1. Clean the filter",
        body: [
          "Twist out the filter from the base of the tub and rinse it under the tap. A clogged filter means dirty water gets sprayed back onto the dishes.",
        ],
      },
      {
        heading: "2. Clear the spray arms",
        body: [
          "Unclip the spray arms and run water through them. Use a cocktail stick to clear any holes blocked with food or limescale. Check they spin freely when back in place.",
        ],
      },
      {
        heading: "3. Check salt, rinse aid and detergent",
        body: [
          "In hard-water areas like Staines and West London, empty salt and rinse aid leave a white film and spots. Top both up and use a dishwasher cleaner once a month.",
        ],
      },
      {
        heading: "4. Load it so the water can reach",
        body: [
          "Tall pans or trays can block the spray arms or the detergent drawer. Make sure the arms can turn before you start a cycle.",
        ],
      },
      {
        heading: "5. Feel whether it heats",
        body: [
          "Pause the programme mid-wash, wait a minute for the spray to stop, then open the door slowly and stand back from the steam. If the dishes and water are cold, the heater or its control has probably failed and needs a repair.",
          "Our fixed repair price is £75 for a freestanding dishwasher and £90 for an integrated one.",
        ],
      },
    ],
    faqs: [
      { q: "Why are my glasses cloudy?", a: "Usually hard water with no salt or rinse aid. If it's etching that won't wash off, the water softener setting may need adjusting." },
      { q: "Why is there grit on my dishes?", a: "A blocked filter or spray arm is recirculating dirty water. Clean both and run a hot empty cycle." },
    ],
  },
  {
    slug: "washing-machine-noisy-when-spinning",
    title: "Washing Machine Noisy When Spinning? Causes & Fixes",
    description:
      "Washing machine making a grinding, rattling or loud noise when spinning? What each sound usually means, what to check first, and when to book (from £75)",
    h1: "Washing machine noisy when spinning",
    lead: "A loud spin is usually one of three things: something loose in the drum, the machine not standing level, or worn drum bearings. The kind of noise is a good clue to which one it is.",
    service: "washing-machine-repair",
    safety: "Switch off and unplug the machine before checking the drum, the pump filter or the feet.",
    sections: [
      {
        heading: "1. Rattling or clanking: look for something loose",
        body: [
          "Coins, hair clips, keys and bra wires often slip between the drum and the outer tub. You'll hear a metallic rattle that gets faster as the drum speeds up.",
          "Check the pump filter behind the small door at the bottom front, with a towel and a shallow tray ready, because small items often end up there. Always empty pockets before a wash.",
        ],
      },
      {
        heading: "2. Banging or moving across the floor: check the load and the feet",
        body: [
          "One heavy item, such as a bath mat or a wet duvet, can throw the drum off balance and make the machine bang or walk. Stop the cycle, spread the load out and spin again.",
          "Make sure the machine stands level and all four feet touch the floor. If it is new or has just been moved, check the transit bolts at the back have been taken out: running with them in causes violent shaking and damage.",
        ],
      },
      {
        heading: "3. Grinding or roaring that gets louder with speed: the bearings",
        body: [
          "With the machine empty and unplugged, turn the drum slowly by hand. If it feels rough or rumbles, or the metal drum lifts separately from the outer tub, the drum bearings are probably worn.",
          "Worn bearings get worse quickly and can let water leak onto the motor, so stop using the machine and book a repair.",
        ],
      },
      {
        heading: "4. Squeaking or squealing",
        body: [
          "A squeal as the drum starts to turn often comes from a worn drive belt or worn motor brushes. Both are common repairs and usually cheaper than bearings.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if you hear grinding, if the metal drum lifts separately from the outer tub, if you smell burning, or if the noise is still there after the checks above. We find the cause and tell you the price of any part before we fit it.",
          "Our fixed repair price is £75 for a freestanding machine and £90 for an integrated one. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Is it safe to keep using a noisy washing machine?", a: "A rattle from a coin is harmless once the coin is removed. A grinding noise from worn bearings gets worse and can damage the drum and motor, so stop using the machine and book a repair." },
      { q: "Is it worth replacing washing machine bearings?", a: "Often, on machines under about 8 to 10 years old. Some makes seal the bearings into the tub, which makes the part dearer, so we give you the price before ordering anything." },
    ],
  },
  {
    slug: "washing-machine-leaking-from-bottom",
    title: "Washing Machine Leaking From the Bottom? Causes & Fixes",
    description:
      "Water under your washing machine? How to find where it's leaking from, the simple fixes to try, and when to book a repair (from £75).",
    h1: "Washing machine leaking from the bottom",
    lead: "Water under a washing machine usually comes from the pump filter, a hose, or the door seal. Noticing when it leaks, while filling, washing or draining, points you straight to the cause.",
    service: "washing-machine-repair",
    safety: "Switch off and unplug at the wall before checking anything near water. If water has reached the plug or socket, don't touch them: switch the power off at the fuse box first.",
    sections: [
      {
        heading: "1. Work out when it leaks",
        body: [
          "Leaks while filling usually come from the inlet hose at the back. Leaks during the wash point to the door seal or the detergent drawer. Leaks while draining or spinning usually come from the pump filter, the drain hose or the pump itself.",
        ],
      },
      {
        heading: "2. Check the pump filter",
        body: [
          "The filter is usually behind a small door at the bottom front. If it was cleaned recently, it may not be screwed fully closed, or its rubber seal may be damaged or dirty.",
          "Put a towel and a shallow tray down, unscrew it slowly, clean it, and screw it back in firmly until it stops.",
        ],
      },
      {
        heading: "3. Check the hoses at the back",
        body: [
          "Pull the machine out carefully and check both hoses. The inlet hose has a rubber washer at the tap end that can perish and drip. The drain hose can split or come loose from the standpipe or sink trap.",
          "If water comes out of the top of the standpipe while the machine drains, the drain itself is blocked, not the machine.",
        ],
      },
      {
        heading: "4. Check the door seal and the detergent drawer",
        body: [
          "Open the door and look all round the rubber seal for tears, holes or trapped socks and coins. Clean out the detergent drawer: a drawer clogged with powder overflows down the front.",
          "Too much detergent, or one not made for front loaders, creates foam that can push water out of the seal or the drawer.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "If the filter, hoses and seal all look fine but water still appears underneath, the leak is inside the machine: usually the pump, an internal hose or the drum seal. Stop using it and book a repair, because water inside can damage the motor and electrics.",
          "Our fixed repair price is £75 for a freestanding machine and £90 for an integrated one. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Why does my washing machine only leak when draining?", a: "Usually the pump filter isn't sealed properly, the drain hose is loose or split, or the pump itself is leaking." },
      { q: "Can too much detergent make a washing machine leak?", a: "Yes. Too much detergent, or the wrong kind, makes foam that can push out through the door seal or the detergent drawer." },
    ],
  },
  {
    slug: "appliance-keeps-tripping-electrics",
    title: "Appliance Keeps Tripping the Electrics? What To Do",
    description:
      "Washing machine, oven or tumble dryer tripping the fuse box? Why it happens, the safe checks to make, and when to book an engineer (from £75).",
    h1: "Appliance keeps tripping the electrics",
    lead: "When an appliance trips the RCD or a breaker, the fuse box is doing its job: it has detected a fault. On washing machines, ovens and dryers the cause is usually a failed heating element, a damp connection or a worn motor, and it needs finding rather than resetting again and again.",
    service: "oven-cooker-repair",
    safety: "Electricity and water are a dangerous mix. Don't keep resetting the switch, and never take the appliance's panels off. If you see scorch marks or smell burning at the plug, socket or cooker switch, leave it switched off.",
    sections: [
      {
        heading: "1. Check it really is the appliance",
        body: [
          "Unplug the appliance, or switch it off at the cooker switch, and reset the fuse box. If it trips again with the appliance disconnected, the fault is in another appliance or the house wiring. Unplug everything else on that circuit. If it still trips, call an electrician.",
          "If everything stays on until you switch the appliance back on, the fault is in the appliance.",
        ],
      },
      {
        heading: "2. Notice when it trips",
        body: [
          "A washing machine that trips as soon as it starts heating usually has a failed heating element. One that trips during the spin often has a motor fault. One that trips straight away may have water on its electrics from a leak.",
          "An oven that trips as it heats up, often after a bang, usually has a blown element. If it only trips on the fan setting, the fan element is the likely cause. Tumble dryers that trip usually have a heater fault.",
        ],
      },
      {
        heading: "3. Simple, safe checks",
        body: [
          "Plug the washing machine or dryer straight into a wall socket, not an extension lead. Look for water under the machine, which points to a leak reaching the electrics.",
          "If an appliance has been in a flood or a big leak, leave it unplugged and don't use it until an engineer has checked it. It can look dry and still be dangerous inside.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "If an appliance keeps tripping, leave it off and book a repair. A heating element is one of the most common single-visit repairs, and we test the wiring before we leave. We repair electric appliances only, not gas.",
          "Our fixed repair price is £75 for a freestanding appliance and £90 for an integrated one. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Why does my oven trip the electrics when I turn it on?", a: "Most often a heating element has failed and is leaking current to earth. It's a common repair: the element is replaced and the oven is tested before we leave." },
      { q: "Is it safe to keep resetting the trip switch?", a: "No. Repeated tripping means there is a fault. Leave the appliance unplugged, or off at the cooker switch, until it has been checked." },
    ],
  },
  {
    slug: "washing-machine-door-wont-open",
    title: "Washing Machine Door Won't Open or Unlock? What To Do",
    description:
      "Washing machine door stuck locked after a wash? Why it happens, how to open it safely, and when to book a repair (from £75).",
    h1: "Washing machine door won't open",
    lead: "Most machines keep the door locked for a minute or two after a cycle, and won't unlock at all while there is water in the drum. If it stays locked after that, the cause is usually water that hasn't drained or a faulty door lock.",
    service: "washing-machine-repair",
    safety: "Never force the handle: it snaps easily and makes the repair dearer. Switch off and unplug the machine before using the emergency release.",
    sections: [
      {
        heading: "1. Wait two or three minutes",
        body: [
          "The door lock releases slowly after the cycle ends, so give it a couple of minutes. Check the display for a child lock symbol too: if the child lock is on, the door may stay shut until you turn it off (your manual shows which buttons to hold).",
        ],
      },
      {
        heading: "2. Make sure no water is left in the drum",
        body: [
          "If you can see water through the glass, the machine won't unlock. Run a drain or spin-only programme. If it won't drain, clean the pump filter, as in our guide to a washing machine not draining.",
        ],
      },
      {
        heading: "3. Switch it off for five minutes",
        body: [
          "Unplug the machine for five minutes to reset its electronics, then plug it back in and try the door again.",
        ],
      },
      {
        heading: "4. Use the emergency release",
        body: [
          "Many machines have a small cord or tab behind the pump filter door at the bottom front. With the drum drained and towels down, pull it gently and the door should open. Only do this when there is no water left inside.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if the door stays locked after these checks, if the handle has broken, or if the machine won't start because the door won't lock. A door lock is a common single-visit repair, and we tell you the part price before fitting it.",
          "Our fixed repair price is £75 for a freestanding machine and £90 for an integrated one. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my washing machine door locked when the cycle has finished?", a: "Usually the lock hasn't released yet, there is water left in the drum, or the child lock is on. If it's none of those, the door lock may have failed." },
      { q: "Can a faulty door lock stop the machine starting?", a: "Yes. If the lock can't confirm the door is shut, the machine won't fill or start. It's the same part that keeps the door locked during a wash." },
    ],
  },
  {
    slug: "washing-machine-shaking",
    title: "Washing Machine Shaking or Moving on Spin? How To Fix",
    description:
      "Washing machine shaking violently, banging or walking across the floor on spin? The causes, the fixes you can do yourself, and when to book (from £75)",
    h1: "Washing machine shaking or moving",
    lead: "Some movement on a fast spin is normal. Violent shaking, banging or the machine walking across the floor usually means an unbalanced load, uneven feet, transit bolts left in, or worn shock absorbers.",
    service: "washing-machine-repair",
    safety: "Stop the cycle and unplug the machine before moving it or adjusting the feet. Washing machines are heavy, so get help to move one.",
    sections: [
      {
        heading: "1. Balance the load",
        body: [
          "A single heavy item, such as a bath mat, a duvet or a pair of jeans on their own, can throw the drum off balance. So can a very small load. Stop the cycle, spread the washing out or add a couple of towels, and spin again.",
        ],
      },
      {
        heading: "2. Level the machine",
        body: [
          "Put a spirit level on top and adjust the feet until it sits level and all four feet touch the floor firmly. Tighten the lock nuts on the feet so they don't unwind.",
          "Wooden floors flex more than concrete. An anti-vibration mat, or a firm board under the machine, can help a lot.",
        ],
      },
      {
        heading: "3. Check the transit bolts",
        body: [
          "If the machine is new or has just been moved, look at the back for transit bolts. They hold the drum still for delivery and must be taken out before use, or the machine will shake violently and can be damaged.",
        ],
      },
      {
        heading: "4. Check the shock absorbers",
        body: [
          "With the machine unplugged and the door open, press down firmly on the top of the drum and let go. It should rise back and settle straight away. If it bounces several times, clunks, or sits lower than usual, the shock absorbers or springs are likely worn.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if it still shakes with a balanced load and level feet, if you hear the drum knocking against the cabinet, or if the drum feels loose. Shock absorbers and springs are usually replaced in a single visit.",
          "Our fixed repair price is £75 for a freestanding machine and £90 for an integrated one. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Why does my washing machine shake only on spin?", a: "At high speed any imbalance is magnified. An unbalanced load or uneven feet are the usual causes, and worn shock absorbers make it worse." },
      { q: "Is a shaking washing machine dangerous?", a: "It can damage the machine, the floor and nearby units, and can pull a hose loose. Stop using it until it is level and balanced, and book a repair if it still shakes." },
    ],
  },
  {
    slug: "washing-machine-keeps-beeping",
    published: "2026-12-24",
    title: "Washing Machine Keeps Beeping? Causes and Safe Checks",
    description:
      "Washing machine beeping during a cycle, with or without an error code? See what it usually means, the safe checks to try and when to book a repair.",
    h1: "Why does my washing machine keep beeping?",
    lead: "A washing machine that keeps beeping is usually telling you one of two things: the wash has finished, or it has stopped because it can't complete a step. The most common reasons are a door that isn't fully shut, water that isn't getting in or draining out, or an unbalanced load.",
    service: "washing-machine-repair",
    safety: "Write down any code on the display, then switch the machine off and unplug it before you check anything. Let hot water cool. If you can't reach the plug on a built-in machine, use its wall switch if it has one, or leave the checks to us. Never remove the back, top or any fixed panel.",
    sections: [
      {
        heading: "When does it beep?",
        body: [
          "At the end of the wash: often just the finished signal. Some machines repeat it until you open the door or turn the dial to off. Many let you turn the sound down or off; your manual shows how.",
          "When you press start: check the door and the child lock first.",
          "Early in the wash: the machine may not be filling with water.",
          "Before or during the spin: it may not be draining, or the load may be unbalanced.",
          "With a code or flashing lights: the machine has found a problem. Look the code up in your manual.",
        ],
      },
      {
        heading: "1. Write down the code or flashing lights",
        body: [
          "Take a photo of the display before you switch off, as the code may disappear. If your machine has no display, note which lights are flashing.",
          "Codes differ between makes, so use the manual for your exact model. For example, E18 is a drainage fault on Bosch washing machines, but the same code can mean something else on another make.",
        ],
      },
      {
        heading: "2. Check the door and child lock",
        body: [
          "Open the door if it will release, move any clothing caught in the seal, and close it firmly until it clicks. Don't force a locked door. There may still be water inside.",
          "A key or padlock symbol usually means the child lock is on. It can stop the buttons working and make the machine beep when you press them. Your manual shows which buttons turn it off once the machine is plugged back in.",
        ],
      },
      {
        heading: "3. Check the water supply",
        body: [
          "Make sure the tap behind the machine is fully open and the fill hose isn't kinked or squashed. If your kitchen cold tap is also weak, the problem may be your water supply rather than the machine.",
        ],
      },
      {
        heading: "4. Check it can drain",
        body: [
          "If there is water in the drum, the pump filter may be blocked. It is usually behind a small flap at the bottom front. Put down towels and a shallow tray, unscrew the filter slowly, and clear out any coins, fluff or hair grips. Screw it back in firmly.",
          "Check that the drain hose isn't kinked too. Our guide to a [washing machine that's not draining](/guides/washing-machine-not-draining) covers this step by step.",
        ],
      },
      {
        heading: "5. Spread out the load",
        body: [
          "One heavy item, such as a bath mat or a duvet cover full of socks, can bunch up on one side. The machine may then stop and beep instead of spinning. Once the door releases, separate the washing, take some out if the drum is packed, or add a towel or two to a very small load.",
        ],
      },
      {
        heading: "6. Restart it once",
        body: [
          "Leave the machine unplugged for a few minutes, plug it back in and run a short rinse and spin. If the beeping has gone, it was probably a one-off. If the same code or beep returns, don't keep resetting it.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if the same code or beeping comes back after these checks, if the pump hums but the water doesn't drain, if there is no pump sound at all, if the tap is open but the machine won't fill, or if the door won't lock or stays locked after the water has gone.",
          "Stop using the machine and leave it switched off if it trips the electrics, smells of burning or leaks.",
          "Possible faults include the drain pump, water inlet valve, door lock or a sensor. An engineer needs to test the machine to find out which.",
        ],
      },
      {
        heading: "What does the repair cost?",
        body: [
          "Our fixed price is £75 for a freestanding washing machine and £90 for an integrated one. That covers the visit, finding the fault and the labour on most repairs. Parts are extra, and we quote for them after finding the fault. Parts we fit have a 60-day warranty. See our [repair prices](/pricing).",
        ],
      },
      {
        heading: "Areas we cover",
        body: [
          "We repair washing machines in Staines, Ashford, Stanwell, Feltham, Hounslow, Hayes, Southall, West Drayton, Uxbridge, Ealing, Hanwell and Slough. Call before 9pm and we'll aim to visit the same day. See [washing machine repair in Southall](/washing-machine-repair/southall), [Hayes](/washing-machine-repair/hayes), [Staines](/washing-machine-repair/staines-upon-thames) or [Uxbridge](/washing-machine-repair/uxbridge).",
          "Call or WhatsApp 07827 045534 with the make, model number and any code on the display. You can also read more about our [washing machine repair service](/washing-machine-repair).",
        ],
      },
    ],
    faqs: [
      { q: "Why is my washing machine beeping with no error code?", a: "It may just be the end-of-wash signal, the child lock or a door that isn't fully shut. Some machines use flashing lights instead of a code, so check which lights are on and look them up in your manual." },
      { q: "Why does my washing machine beep in the middle of a cycle?", a: "It has usually paused because it can't finish a step. Check that the tap is open, the pump filter is clear and the load is spread evenly." },
      { q: "Can I turn off the beeping?", a: "On many machines you can turn the end-of-wash sound down or off. Your manual shows how. Warning beeps may still sound, and they need checking rather than silencing." },
      { q: "Is it safe to keep using a washing machine that beeps?", a: "If it's only the end-of-wash signal, yes. If the machine stops, shows a code, leaks, trips the electrics or smells of burning, switch it off and don't use it until it has been checked." },
      { q: "How much does it cost to repair a beeping washing machine?", a: "Our fixed price is £75 for a freestanding machine and £90 for an integrated one. Parts are extra and quoted after we find the fault." },
    ],
  },
  {
    slug: "washing-machine-keeps-stopping",
    title: "Washing Machine Keeps Stopping Mid-Cycle? What to Check",
    description:
      "Washing machine stopping mid-cycle, adding time, or filling and draining over and over? What each one means and when to book a repair (from £75).",
    h1: "Washing machine keeps stopping mid-cycle",
    lead: "A machine that stops, beeps or keeps adding time is usually telling you it can't finish a step: it can't drain, can't balance the load, or isn't getting enough water. Sorting out that step usually fixes the whole cycle.",
    service: "washing-machine-repair",
    safety: "Switch off and unplug the machine before checking the filter or the hoses.",
    sections: [
      {
        heading: "1. It stops before the spin or keeps adding time",
        body: [
          "Before spinning, the machine checks the load is balanced. If it isn't, it tumbles the drum to rearrange the washing and adds time, sometimes again and again. Spread the load out, or add a towel to a very small load.",
          "Slow draining has the same effect, so clean the pump filter at the bottom front.",
        ],
      },
      {
        heading: "2. It beeps and stops",
        body: [
          "Most machines beep and show an error code when something is wrong. Write the code down and look it up in your manual. Common simple causes are a door that isn't fully shut, a water tap turned off or low water pressure, and the child lock being on. See our guide to a [washing machine that keeps beeping](/guides/washing-machine-keeps-beeping).",
        ],
      },
      {
        heading: "3. It fills and drains over and over",
        body: [
          "If water drains away while the machine is still filling, the drain hose is usually too low or pushed too far into the standpipe, so the water siphons out. The hose should loop up high at the back of the machine, and only the end should sit in the standpipe.",
          "If the hose is set up correctly and it still happens, the water level sensor or the inlet valve may be faulty.",
        ],
      },
      {
        heading: "4. It stops when it starts to heat",
        body: [
          "If the machine stops, or trips the electrics, as it begins heating, the heating element may have failed. See our guide to an appliance that keeps tripping the electrics.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if the same error code keeps coming back, if it keeps siphoning with the hose set up correctly, or if it still stops after these checks. Tell us the error code when you book, because it helps us bring the right part.",
          "Our fixed repair price is £75 for a freestanding machine and £90 for an integrated one. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Why does my washing machine keep adding time?", a: "It's usually trying to balance the load before spinning, or waiting for water to drain. Spread the load out and clean the pump filter." },
      { q: "Why does my washing machine fill and drain at the same time?", a: "Most often the drain hose is too low or pushed too far into the standpipe, so water siphons out. If the hose is set up correctly, the water level sensor or the inlet valve may be faulty." },
    ],
  },
  {
    slug: "fridge-leaking-water",
    title: "Fridge Leaking Water Inside or on the Floor? Fixes",
    description:
      "Water pooling under your fridge's salad drawers or on the floor? The usual causes, the fixes you can try, and when to book a fridge repair (from £75).",
    h1: "Fridge leaking water",
    lead: "Most fridge leaks come from the defrost drain: a small hole at the back of the fridge that carries melted frost to a tray above the compressor. When it blocks, water pools under the salad drawers or runs onto the floor.",
    service: "fridge-freezer-repair",
    safety: "Switch the fridge off at the wall before pulling it out or reaching behind it. If water is near the plug or socket, don't touch them. Switch the power off at the fuse box first, then dry the floor.",
    sections: [
      {
        heading: "Start here: where is the water?",
        body: [
          "Inside, under the salad drawers: a blocked drain hole is most likely. Go to step 1.",
          "On the floor behind or under the fridge: check the drip tray, step 2.",
          "On the floor by an American-style fridge: check the water pipe and filter, step 3.",
          "At the front, or drops all over the shelves: look at the door seal, step 4.",
        ],
      },
      {
        heading: "1. Water under the salad drawers: clear the drain hole",
        body: [
          "Look at the back wall of the fridge, just above the salad drawers, for a small channel and drain hole. Bits of food often block it, so melted frost has nowhere to go.",
          "Clear it gently with a pipe cleaner or cotton bud, then flush it with a little warm water from a bottle or syringe. Don't use anything sharp, because the pipe behind is easy to puncture.",
        ],
      },
      {
        heading: "2. Water on the floor: check the drip tray",
        body: [
          "With the fridge switched off, pull it out and look at the back, low down. The drain pipe runs into a tray on top of the compressor, where the water evaporates. If the tray is cracked or out of place, or the pipe has come out of it, water ends up on the floor.",
        ],
      },
      {
        heading: "3. Fridges with an ice and water dispenser",
        body: [
          "On American-style fridges, leaks often come from the water supply pipe or the filter. Check the filter is pushed fully home and the pipe connections at the back are tight and not kinked.",
        ],
      },
      {
        heading: "4. Check the door seal and the tilt",
        body: [
          "A damaged door seal lets warm air in, which makes extra frost and so extra water. Close the door on a piece of paper: if it slides out easily, the seal needs replacing.",
          "The fridge should lean back very slightly so the doors swing shut by themselves and water runs towards the drain.",
        ],
      },
      {
        heading: "5. Drops on the back wall or shelves",
        body: [
          "Drops on the back wall of a larder fridge are normal. They run down to the drain hole as the fridge cools. Drops on the shelves and food usually mean damp air: hot food put in too soon, uncovered liquids or a door left open.",
          "Keep food a little away from the back wall. A packet touching it can send the water onto the shelf instead of down to the drain.",
        ],
      },
      {
        heading: "After a power cut or a defrost",
        body: [
          "Melting ice can leave a surprising amount of water, and that isn't a fault. Dry it up, switch the fridge back on and watch it for a day. If the water comes back, start again at step 1.",
        ],
      },
      {
        heading: "If the drain keeps blocking",
        body: [
          "When the drain hole blocks again within days, ice is probably forming inside the pipe. On frost-free models this points to the defrost system, and clearing the hole only helps for a while. Our guide to [a freezer icing up](/guides/freezer-icing-up) explains the signs. If the fridge is also getting warm, see [a fridge that isn't cooling](/guides/fridge-not-cooling).",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if it keeps leaking after you clear the drain, if ice builds up on the back wall inside, or if water comes from under the fridge itself. These usually point to a defrost fault, a split drain pipe or, on American fridges, a faulty water valve.",
          "Our fixed repair price is £75 for a freestanding fridge freezer, £90 for an integrated one and £110 for an American-style fridge freezer. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Why is there water in the bottom of my fridge?", a: "Almost always a blocked defrost drain hole at the back of the fridge. Clearing it usually stops the leak." },
      { q: "Is a leaking fridge dangerous?", a: "It can be. Water on the floor is a slip risk, and water near electrics can give a shock. If water is near the plug or socket, don't touch them. Turn the power off at the fuse box if you can reach it without standing in water, then call us. If the plug and socket are dry, switch the fridge off at the wall, dry the floor, then find the cause." },
      { q: "Why is my fridge leaking water onto the floor?", a: "Often the drain is blocked, or the drip tray at the back is cracked or out of place. On American-style fridges, also check the water pipe and the filter." },
      { q: "Why is my freezer leaking water?", a: "Usually ice is melting: the door wasn't shut, the power was off or the defrost drain has frozen. If the food is soft too, the freezer isn't cooling properly and needs checking soon." },
      { q: "Can I still use a fridge that is leaking?", a: "If it stays cold and the water is only inside, usually yes while you clear the drain. If water is reaching the plug or socket, switch it off and don't use it until the leak is fixed." },
    ],
  },
  {
    slug: "fridge-making-noise",
    title: "Fridge Making a Loud Noise? What Each Sound Means",
    description:
      "Fridge suddenly buzzing, humming, clicking, rattling or knocking? See what each noise means, which are normal, what to check and when to book a repair.",
    h1: "Fridge making a loud noise: what each sound means",
    lead: "Fridges hum, gurgle and click quietly as they work, and that's normal. A loud noise that starts all of a sudden usually comes from a fan, the compressor, or something touching the fridge. Find your sound below.",
    service: "fridge-freezer-repair",
    safety: "Switch the fridge off at the wall before moving it or cleaning behind it.",
    sections: [
      {
        heading: "Sounds that are normal",
        body: [
          "A steady low hum from the compressor, gurgling or bubbling as the refrigerant flows, and a single click when the thermostat switches on or off are all normal. So are loud cracks and pops, as the plastic warms and cools.",
          "They often seem louder at night, when the house is quiet. A new fridge can also sound different from your old one, because many modern compressors run for longer at a lower speed.",
        ],
      },
      {
        heading: "Rattling or vibrating: check it stands level and clear",
        body: [
          "Make sure the fridge isn't touching the wall or the units beside it, and that nothing on top is vibrating. Check the drip tray at the back is seated properly. Adjust the feet so it stands firmly on an uneven floor.",
          "Look inside too. Bottles and jars that touch each other can rattle each time the compressor starts.",
        ],
      },
      {
        heading: "Buzzing, whirring or grinding: the fans",
        body: [
          "Frost-free fridge freezers have a fan inside the freezer, and many have another at the back. If ice builds up and touches a fan blade, or a fan motor wears out, you'll hear buzzing, ticking or grinding.",
          "Open the freezer door and listen. On many models the inside fan stops when the door opens. If the noise stops with it, that fan or the ice around it is the likely cause. Our guide to [a freezer icing up](/guides/freezer-icing-up) explains why the ice forms.",
        ],
      },
      {
        heading: "Loud humming or a high-pitched noise",
        body: [
          "If the hum has become louder, first check that the fridge has space around it and the back is free of dust. A compressor that can't lose its heat has to work harder and runs for longer.",
          "A faint high-pitched hum can be normal on newer models. A whine or squeal that is new, or getting louder, more often means a fan motor is wearing out.",
        ],
      },
      {
        heading: "Knocking when it starts or stops",
        body: [
          "One knock as the motor starts or stops usually means the compressor is moving on its rubber mounts, or a pipe at the back is touching the cabinet or the wall. Pull the fridge forward a little and listen again. Don't bend the pipes yourself, because they can crack.",
          "If the knocking is loud and getting worse, have it checked.",
        ],
      },
      {
        heading: "Clicking every few minutes, and getting warm",
        body: [
          "A click every few minutes, with the fridge getting warmer, usually means the compressor is trying to start and failing. The start relay is a common cause. Book a repair soon, before food spoils, and see our guide to [a fridge that isn't cooling](/guides/fridge-not-cooling).",
        ],
      },
      {
        heading: "Beeping",
        body: [
          "That's an alarm, not a worn part. A door is open or the freezer has become too warm. See [how to stop a fridge freezer beeping](/guides/fridge-freezer-beeping).",
        ],
      },
      {
        heading: "Clean the back",
        body: [
          "With the power off, gently vacuum the coils and grille at the back or underneath. Dust makes the fridge run longer and louder.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if it clicks and isn't cooling, if you hear grinding or screeching, or if it runs loudly all the time. Fan motors and start relays are usually fixed in a single visit. A short video of the noise on WhatsApp helps us bring the right part.",
          "Our fixed repair price is £75 for a freestanding fridge freezer, £90 for an integrated one and £110 for an American-style fridge freezer. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my fridge making a loud noise all of a sudden?", a: "Most often a fan is catching on ice, or something is touching the fridge and vibrating. Check it stands clear of the wall, then open the freezer door: if the noise stops, the fan inside is the likely cause." },
      { q: "Why is my fridge making a clicking noise and not cooling?", a: "Usually the compressor's start relay is trying and failing to start it. It's a common repair, but book soon, before your food spoils." },
      { q: "Is a noisy fridge dangerous?", a: "Usually not. It is more often a sign that a part is wearing out. If you smell burning, see sparks or it trips the electrics, switch it off at the wall and don't use it until it has been checked." },
      { q: "Should you hear your fridge running all the time?", a: "Not all the time on older models, which switch on and off. Many newer ones run quietly for most of the day. If yours has started running loudly without a break, check the door seal and clean the back." },
      { q: "Is it normal for a fridge to make noise at night?", a: "A gentle hum and the odd crack are normal, and seem louder when the house is quiet. A new rattle, buzz or grinding isn't." },
    ],
  },
  {
    slug: "fridge-freezing-everything",
    title: "Fridge Freezing Food or Freezer Not Freezing? Fixes",
    description:
      "Fridge freezing your food, or the freezer not cold enough while the fridge works? Why it happens, what to check, and when to book a repair (from £75).",
    h1: "Fridge freezing food or freezer not freezing",
    lead: "Both problems come down to cold air in the wrong place. Settings, blocked vents and door seals cause many of them. A faulty thermostat, fan or defrost system causes the rest.",
    service: "fridge-freezer-repair",
    safety: "Switch the fridge off at the wall before cleaning behind it or looking at the back panel inside.",
    sections: [
      {
        heading: "1. Check the settings",
        body: [
          "The fridge should be 3 to 5°C and the freezer -18°C. A cheap fridge thermometer tells you for sure. On many dials a higher number means colder, not warmer.",
          "Check that a fast-freeze, super-cool or holiday mode hasn't been left on.",
        ],
      },
      {
        heading: "2. Food freezing at the back of the fridge",
        body: [
          "Cold air usually comes into the fridge through a vent at the back or top. Food pressed against the back wall or in front of the vent can freeze. Leave a small gap and don't block the vents.",
        ],
      },
      {
        heading: "3. Freezer not cold enough, but the fridge works",
        body: [
          "On frost-free models, ice can build up over the freezer fan or vents when the defrost system fails, and the freezer slowly warms. On manual models, thick ice simply needs defrosting.",
          "Check the freezer door seal with the paper test, make sure the door isn't being left ajar by a drawer, and avoid putting in lots of warm food at once.",
        ],
      },
      {
        heading: "4. Fridges in a garage or a cold room",
        body: [
          "Many fridge freezers aren't designed to work below about 10°C. In a cold garage the fridge part may barely run, so the freezer warms up, or the controls behave oddly. Our guide to a [freezer that stops working in the garage](/guides/freezer-not-working-in-garage) explains how to tell this from a fault.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if the settings are right but the temperature is still wrong after 24 hours, if ice is building up on the back panel of a frost-free freezer, or if frozen food is starting to thaw. Thermostats, sensors, fans and defrost heaters are common repairs.",
          "Our fixed repair price is £75 for a freestanding fridge freezer, £90 for an integrated one and £110 for an American-style fridge freezer. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my fridge freezing everything on the lowest setting?", a: "Check which way your dial works: on many fridges a higher number is colder. If it's set correctly, the thermostat or the air damper may be stuck." },
      { q: "Why is my freezer not freezing but my fridge is cold?", a: "On frost-free models, ice often blocks the freezer fan or vents because the defrost system has failed. On manual models, the freezer may just need defrosting." },
    ],
  },
  {
    slug: "american-fridge-not-making-ice",
    title: "American Fridge Freezer Not Making Ice? Causes & Fixes",
    description:
      "American-style fridge freezer ice maker not working, or the water dispenser stopped? What to check first and when to book a repair (£110 fixed price).",
    h1: "American fridge freezer not making ice",
    lead: "When an American-style fridge freezer stops making ice, the cause is usually the water supply, a blocked filter, the ice maker being switched off, or the freezer not being cold enough. Most of these are quick to check.",
    service: "fridge-freezer-repair",
    safety: "Switch the fridge off at the wall before pulling it out or touching the water connections at the back.",
    sections: [
      {
        heading: "1. Check the ice maker is switched on",
        body: [
          "Many ice makers have an on/off switch, a lifting arm, or an 'ice off' setting on the display. Check it hasn't been turned off, and that the child lock isn't stopping the controls.",
          "Make sure the ice bucket is pushed fully into place. If it isn't, a sensor can stop the ice maker filling it.",
        ],
      },
      {
        heading: "2. Check the water supply",
        body: [
          "Press the water dispenser. If you get neither water nor ice, the supply is the likely problem. Check the tap or valve feeding the fridge is open and the pipe behind it isn't kinked or squashed.",
          "If your fridge isn't plumbed in, check the water tank inside is filled and seated properly.",
        ],
      },
      {
        heading: "3. Change the water filter",
        body: [
          "A clogged filter slows the water down until the ice maker barely fills. Most need changing about every six months.",
          "After fitting a new filter, run the amount your manual gives, often 4 to 10 litres, through the dispenser to clear the air out of the pipes.",
        ],
      },
      {
        heading: "4. Check the freezer is cold enough",
        body: [
          "The ice maker needs the freezer at around -18°C. If the freezer isn't cold enough, see our guide to a fridge freezing food or a freezer not freezing.",
        ],
      },
      {
        heading: "5. Look for an ice jam or a frozen fill tube",
        body: [
          "Clumped ice in the bucket can jam the dispenser. Empty the bucket and break up any lumps.",
          "If the small water tube at the back of the ice maker has frozen, switch the fridge off at the wall, put towels down, and let it thaw naturally with the doors open.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if the water supply is fine but neither water nor ice comes out, if the ice maker never fills, or if there is a leak. A faulty water inlet valve or ice maker is the usual cause.",
          "Our fixed repair price for an American-style fridge freezer is £110. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my water dispenser working but there's no ice?", a: "The water supply is fine, so check the ice maker is switched on, the bucket is seated properly and the freezer is cold enough. A frozen fill tube or a faulty ice maker are the other common causes." },
      { q: "How often should I change my fridge water filter?", a: "Usually every six months, or sooner if the water flow slows down. Your manual shows the right filter for your model." },
    ],
  },
  {
    slug: "oven-keeps-turning-off",
    title: "Oven Keeps Turning Off or Losing Heat? Causes & Fixes",
    description:
      "Electric oven turning itself off, not reaching temperature or cooking unevenly? Why it happens, what to check, and when to book an oven repair (from £75).",
    h1: "Oven keeps turning off or won't hold temperature",
    lead: "An electric oven that switches itself off, or never gets properly hot, usually has a fault in the parts that control the heat: the thermostat, the temperature sensor, the cooling fan or the safety cut-out. The clock and timer settings cause some of it too.",
    service: "oven-cooker-repair",
    safety: "Switch the oven off at the wall or cooker switch and let it cool completely before checking anything. We repair electric ovens only, not gas.",
    sections: [
      {
        heading: "1. Check the clock and timer",
        body: [
          "Many ovens won't heat until the clock has been set, which catches people out after a power cut. An automatic timer left programmed can also end cooking early. Set the clock and cancel any auto or timer mode.",
        ],
      },
      {
        heading: "2. Check the real temperature",
        body: [
          "Put an oven thermometer in the middle, set 180°C and wait 20 minutes. Within about 10°C is normal. If it's far out, the thermostat or temperature sensor is likely faulty.",
        ],
      },
      {
        heading: "3. It switches off in the middle of cooking",
        body: [
          "Most ovens have a cooling fan behind the controls that keeps running after you finish cooking. If it stops working, the oven overheats and a safety cut-out switches it off. If you never hear the cooling fan, or the controls get very hot, book a repair.",
        ],
      },
      {
        heading: "4. Check the door seal",
        body: [
          "A torn or flattened seal round the door lets heat escape, so the oven takes longer to heat and struggles to stay at temperature. Look all the way round the seal for gaps.",
        ],
      },
      {
        heading: "5. It trips the electrics",
        body: [
          "If the oven trips the fuse box rather than just switching off, see our guide to an appliance that keeps tripping the electrics.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if the oven keeps switching off, stays well below the set temperature, or cooks unevenly after these checks. Thermostats, sensors, cooling fans, cut-outs and door seals are common single-visit repairs.",
          "Our fixed repair price is £75 for a freestanding oven or cooker and £90 for a built-in one. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Why does my oven turn off by itself?", a: "Most often the safety cut-out has tripped because the cooling fan has stopped, or an auto timer is set. It needs checking, because the cut-out is stopping the oven from overheating." },
      { q: "Why won't my oven get up to temperature?", a: "Usually a failed element, thermostat or temperature sensor, or a worn door seal letting heat escape." },
    ],
  },
  {
    slug: "oven-smoking",
    title: "Oven Smoking When You Turn It On? Causes & What To Do",
    description:
      "Oven smoking, smelling of burning or setting off the smoke alarm? The common causes, how to clean it safely, and when it needs a repair (from £75)",
    h1: "Oven smoking when you turn it on",
    lead: "Most oven smoke comes from grease and food spills burning off, and a new oven smokes a little the first few times. Smoke from behind the controls, a burning plastic smell or sparks are different: switch off and book a repair.",
    service: "oven-cooker-repair",
    safety: "If you see flames inside, keep the door shut and switch off at the wall or cooker switch. If smoke comes from the controls, or you smell burning plastic or electrics, switch off and don't use the oven until it has been checked.",
    sections: [
      {
        heading: "1. Spills and grease",
        body: [
          "Fat and food on the oven floor, the sides or the back burn every time the oven heats up. Clean it once the oven is completely cool.",
          "Don't line the oven floor with foil. It traps heat and can damage the enamel and the element.",
        ],
      },
      {
        heading: "2. A new oven or a new element",
        body: [
          "New ovens and new elements have a protective coating that burns off the first few times. Run the oven empty at about 200°C for 30 to 60 minutes with a window open.",
        ],
      },
      {
        heading: "3. Self-cleaning cycle",
        body: [
          "A pyrolytic self-clean burns food to ash at a very high temperature, so some smoke and smell is normal. Take out the racks and any large bits of food before you start.",
        ],
      },
      {
        heading: "4. The grill is smoking",
        body: [
          "Old fat in the grill pan smokes as soon as the grill heats. Clean the pan after use, and don't leave it in the oven when you're not grilling.",
        ],
      },
      {
        heading: "5. Signs of an electrical fault",
        body: [
          "Smoke from behind the controls, or from the vents when the oven is clean, sparks from an element, a burning plastic smell, or an element that looks blistered or split all point to a fault. Stop using the oven and book a repair.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair for any of the electrical signs above, or if the oven still smokes after a thorough clean. Element replacements are common single-visit repairs.",
          "Our fixed repair price is £75 for a freestanding oven or cooker and £90 for a built-in one. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Is it normal for a new oven to smoke?", a: "Yes, a little, the first few times, as the protective coating burns off. Run it empty on a high heat with a window open." },
      { q: "Why does my oven smell of burning plastic?", a: "Something plastic may have been left inside or melted onto the element, or there may be an electrical fault. Switch off and check. If it isn't a stray item, book a repair." },
    ],
  },
  {
    slug: "dishwasher-leaving-white-residue",
    title: "Dishwasher Leaving White Residue on Dishes? Fixes",
    description:
      "Glasses cloudy and plates gritty after a wash? The usual causes of white film or soap residue from a dishwasher, what to try, and when to book (from £75)",
    h1: "Dishwasher leaving white film or residue",
    lead: "A white film on glasses and dishes is usually limescale from hard water, which is common round Staines, Ashford and Stanwell. Gritty or soapy residue is more often too much detergent or a tablet that hasn't dissolved. Most of it you can fix yourself.",
    service: "dishwasher-repair",
    safety: "Switch the dishwasher off at the wall before removing the filter or spray arms.",
    sections: [
      {
        heading: "1. Film or residue? Try the vinegar test",
        body: [
          "Soak a cloudy glass in white vinegar for five minutes. If it comes out clear, the film is limescale. If it stays cloudy, the glass may be etched, which is permanent damage from soft water or too much detergent.",
        ],
      },
      {
        heading: "2. Top up the salt and rinse aid",
        body: [
          "Dishwasher salt softens the water and rinse aid helps it run off without leaving marks. Many people stop filling them because they use all-in-one tablets, but in hard-water areas the tablets alone often aren't enough.",
          "Set the water hardness on the dishwasher to match your area. Your water company's website tells you how hard your water is.",
        ],
      },
      {
        heading: "3. Use the right amount of detergent",
        body: [
          "Too much powder or gel leaves a soapy, gritty film. Use the amount on the pack for your water hardness. If a tablet is often still in the dispenser at the end, check nothing tall is blocking the flap from opening.",
        ],
      },
      {
        heading: "4. Clean the filter and spray arms",
        body: [
          "A blocked filter means the same dirty water is sprayed back over the dishes. Twist out the filter at the bottom, rinse it under the tap and refit it firmly.",
          "Lift out the spray arms and clear the small holes with a cocktail stick. Then run an empty hot wash with a dishwasher cleaner to remove built-up scale.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if the dishes come out cold, the salt or rinse aid never seems to go down, or the film stays after these fixes. The heater, the water softener unit or the rinse aid dispenser may be faulty.",
          "Our fixed repair price is £75 for a freestanding dishwasher and £90 for an integrated one. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my dishwasher leaving a white residue on everything?", a: "Usually limescale from hard water, because the salt or rinse aid has run out or the hardness setting is too low. Too much detergent leaves a similar gritty film." },
      { q: "Do I need dishwasher salt if I use all-in-one tablets?", a: "In hard-water areas, usually yes. The tablets contain some softener, but often not enough to stop limescale building up." },
    ],
  },
  {
    slug: "dishwasher-not-filling-or-leaking",
    title: "Dishwasher Not Filling or Leaking From the Bottom?",
    description:
      "Dishwasher not filling with water, not turning on, or leaking from underneath? The common causes, what is safe to check, and when to book (from £75)",
    h1: "Dishwasher won't fill, won't turn on or leaks from the bottom",
    lead: "These three faults often have simple causes: a closed tap, a door not catching, too much foam, or a blocked filter. If those aren't it, the usual culprits are the inlet valve, the door switch or a worn seal, all of which an engineer can replace in one visit.",
    service: "dishwasher-repair",
    safety: "Switch the dishwasher off at the wall before checking anything. If water is near the plug or the socket, switch off at the fuse box first and dry the floor.",
    sections: [
      {
        heading: "1. It won't turn on",
        body: [
          "Check the plug, the socket and the fuse in the plug. Close the door firmly: most dishwashers won't start unless the door catch clicks shut. Check the child lock and any delay timer aren't set.",
          "If the display lights up but nothing happens when you press start, the door switch or the control board may be faulty.",
        ],
      },
      {
        heading: "2. It won't fill with water",
        body: [
          "Make sure the tap feeding the dishwasher is fully open and the inlet hose behind it isn't kinked or squashed. If you can, turn the water off, unscrew the hose at the tap end and clean the small mesh filter inside it.",
          "If water reaches the machine but it still won't fill, the inlet valve or a float switch is the likely fault.",
        ],
      },
      {
        heading: "3. It leaks from the bottom",
        body: [
          "Washing-up liquid instead of dishwasher detergent makes so much foam that it pours out of the door. If you've done that, scoop out the foam, then run cold rinses until it has gone.",
          "Check the door seal for splits or food stuck in it, make sure the filter is fitted firmly, and check the dishwasher is level so water doesn't run to the front. Look at the inlet and drain hose connections behind the machine for drips.",
        ],
      },
      {
        heading: "4. It won't stop running",
        body: [
          "A dishwasher stuck on the same stage, or that keeps filling and draining, often has a blocked filter, a kinked drain hose or a faulty heater. Clean the filter, check the drain hose, then try a short programme.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if it still won't fill with the tap open, if water comes from underneath the machine itself, or if it won't start with the door shut. Inlet valves, pumps, door switches and seals are common single-visit repairs.",
          "Our fixed repair price is £75 for a freestanding dishwasher and £90 for an integrated one. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my dishwasher leaking from the bottom?", a: "Most often too much foam, a worn or dirty door seal, a loose filter, or a leaking hose or pump. If it leaks from underneath the machine, the pump or a hose inside usually needs replacing." },
      { q: "Why won't my dishwasher fill with water?", a: "Check the tap is open and the inlet hose isn't kinked. If water is reaching it, the inlet valve or float switch has probably failed." },
    ],
  },
  {
    slug: "condenser-dryer-not-collecting-water",
    title: "Condenser Dryer Not Collecting Water or Taking Hours to Dry?",
    description:
      "Condenser dryer not filling its water tank, or clothes still damp? Why it happens, the cleaning that usually fixes it, and when to book (from £75).",
    h1: "Condenser dryer not collecting water or taking hours to dry",
    lead: "A condenser dryer takes the water out of your clothes and collects it in a tank. When the tank stays empty or drying takes far too long, the condenser or filters are usually blocked with fluff. Cleaning them fixes most cases.",
    service: "tumble-dryer-repair",
    safety: "Switch the dryer off at the wall and let it cool before cleaning it. A blocked dryer gets very hot, and fluff build-up is a fire risk.",
    sections: [
      {
        heading: "1. Clean the fluff filters",
        body: [
          "Empty the fluff filter in the door after every load. Many dryers have a second filter in front of the condenser at the bottom front: rinse it under the tap and let it dry before refitting.",
        ],
      },
      {
        heading: "2. Clean the condenser",
        body: [
          "Most condenser dryers have a removable condenser behind the small panel at the bottom front. Take it out and rinse it under the tap from the back until the water runs clear. Let it dry and refit it properly so it seals.",
          "Some models, including many heat-pump dryers, have a fixed condenser that the dryer rinses itself. Check your manual.",
        ],
      },
      {
        heading: "3. The tank stays empty but the clothes are dry",
        body: [
          "Check whether the dryer has been plumbed to drain straight into the sink waste. If it has, the water goes there instead of the tank. If not, the small pump that lifts water to the tank may be blocked or faulty.",
        ],
      },
      {
        heading: "4. Overloading and the room",
        body: [
          "Too many clothes, or very wet ones, take much longer. Spin them well in the washing machine first. A dryer in a small, warm cupboard with no airflow struggles too: leave the door open or give it space.",
        ],
      },
      {
        heading: "When to call an engineer",
        body: [
          "Book a repair if it still takes hours after cleaning, if the clothes come out cold, if the tank warning light stays on when the tank is empty, or if you smell burning. A faulty pump, sensor, thermostat or heater is the usual cause.",
          "Our fixed repair price is £75 for a freestanding dryer and £90 for an integrated one. Call before 9pm and we'll aim to visit the same day.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my condenser dryer not collecting water?", a: "Usually a blocked condenser or filter, so the moist air isn't condensing. Clean both. If the clothes dry but the tank stays empty, check for a drain hose to the sink or a faulty pump." },
      { q: "Why is my tumble dryer taking so long to dry?", a: "Fluff in the filters or condenser is the most common cause. Overloading, poorly spun clothes, or a faulty heater or sensor can also make it slow." },
    ],
  },
  ...MORE_GUIDES,
];

export const findBrand = (slug: string) => BRANDS.find((b) => b.slug === slug);
export const findGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
