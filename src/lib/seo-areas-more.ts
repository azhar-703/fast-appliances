import type { AreaPage } from "./seo-pages";

// Towns added in December 2026, close to the ones we already cover.
// Real jobs only: never add one that didn't happen, and leave out names and addresses.
export const MORE_AREAS: AreaPage[] = [
  {
    slug: "ealing",
    name: "Ealing",
    short: "Ealing",
    title: "Appliance Repair Ealing (W5, W13) | Same-Day | £75 Fixed",
    description:
      "Appliance repair in Ealing Broadway, South Ealing and Northfields. Washing machines, fridges, ovens and dishwashers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Ealing",
    postcodes: ["W5", "W13"],
    distance: "about 11 miles from our Stanwell base",
    intro: [
      "Washing machine locked shut, or a fridge that won't stay cold? We repair household appliances in homes across Ealing, with one fixed price agreed before the visit.",
      "We cover W5 and W13, from Ealing Broadway and Haven Green to South Ealing, Northfields and Pitshanger. Call before 9pm and we aim to be with you the same day.",
    ],
    neighbourhoods: ["Ealing Broadway", "Haven Green", "South Ealing", "North Ealing", "Ealing Common", "Northfields", "Pitshanger"],
    local: {
      heading: "Appliances built into the kitchen",
      body: "If the machine sits behind a cupboard door, it's integrated and the price is £90. We take the door off, slide the appliance out, repair it and put it back level. Clear the cupboard next to it before we arrive, because the plug and hoses are often reached from there.",
    },
    more: [
      {
        heading: "A recent job in Ealing",
        body: "On 26 December 2026 a customer in W5 booked on our website because the door on their integrated Neff washing machine wouldn't open. We visited the next afternoon and finished the job that day.",
      },
      {
        heading: "Washing machine door won't open?",
        body: [
          "Wait a few minutes after the wash ends, because most door locks release slowly. If there's still water in the drum, the machine keeps the door locked on purpose, and the draining fault has to be fixed first.",
          "If the drum is empty and the door is still stuck, the lock itself has probably failed. Don't force the handle. Our guide to [a washing machine door that won't open](/guides/washing-machine-door-wont-open) shows what is safe to try.",
        ],
      },
      {
        heading: "Oven or cooker completely dead?",
        body: "Check the cooker switch on the wall and the switch in the fuse box before anything else. If both are on and the oven still has no lights or display, the fault may be in the oven or its connection, and it needs testing with the power off.",
      },
      {
        heading: "Help us reach you on time",
        body: "Tell us the floor, the entry code and whether your street has permit parking. If you can lend us a visitor permit, say so when you book. It means the engineer starts on the repair sooner.",
      },
    ],
    guides: ["washing-machine-door-wont-open", "washing-machine-not-draining", "fridge-not-cooling", "oven-not-heating-grill-works", "dishwasher-not-draining", "tumble-dryer-not-heating"],
    faqs: [
      { q: "How much is an appliance repair in Ealing?", a: "£75 for a freestanding appliance, £90 for an integrated one and £110 for an American-style fridge freezer. That covers the visit, finding the fault and labour on most repairs. Parts are extra and agreed first." },
      { q: "Do you cover both W5 and W13?", a: "Yes. For Hanwell and the rest of West Ealing, see our Hanwell and West Ealing page. The price is the same." },
      { q: "Can you come to Ealing today?", a: "Call before 9pm and we aim to reach you the same day. You can also book online for tomorrow and choose a 3-hour window." },
      { q: "Do you repair Neff and Bosch appliances in Ealing?", a: "Yes, along with Siemens, AEG, Samsung, Hotpoint, Beko and other major makes. The make doesn't change the fixed price." },
      { q: "Do you repair gas hobs or cookers?", a: "No, electric appliances only. For gas, please use a Gas Safe registered engineer." },
    ],
  },
  {
    slug: "ruislip",
    name: "Ruislip",
    short: "Ruislip",
    title: "Appliance Repair Ruislip (HA4) | Same-Day | £75 Fixed Price",
    description:
      "Appliance repair in Ruislip, Eastcote and Ruislip Manor (HA4). Washing machines, fridges, ovens and dishwashers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Ruislip",
    postcodes: ["HA4"],
    distance: "about 11 miles from our Stanwell base",
    intro: [
      "We repair washing machines, fridge freezers, electric ovens, dishwashers and tumble dryers in Ruislip, with the price fixed before we set off.",
      "We cover all of HA4: Ruislip, Ruislip Manor, Ruislip Gardens, South Ruislip and Eastcote. If you're in Uxbridge, Hayes or Harrow, we cover those too.",
    ],
    neighbourhoods: ["Ruislip town centre", "Ruislip Manor", "Ruislip Gardens", "South Ruislip", "Eastcote"],
    local: {
      heading: "A recent booking in Ruislip",
      body: "On 26 December 2026 a customer in HA4 booked on our website because the door on their Sharp washing machine had jammed shut. It needs a new door lock and handle, and we have ordered both.",
    },
    more: [
      {
        heading: "What to send us before the visit",
        body: "Take one photo of the model label and one of the appliance where it stands. On a washing machine the label is usually inside the door. On a fridge, look on the side wall behind the salad drawer. With the model number, we can check which parts it uses.",
      },
      {
        heading: "Fridge making a new noise?",
        body: [
          "A hum and the odd click are normal. A loud buzz that comes and goes, or a click every few minutes with no cooling, is not. Pull the fridge slightly away from the wall and check nothing is touching the back.",
          "If the noise carries on, our guide to [a noisy fridge](/guides/fridge-making-noise) helps you tell which part it is.",
        ],
      },
      {
        heading: "Is it worth repairing?",
        body: "Compare the fixed price plus the part with the cost of a similar new appliance, including delivery and taking the old one away. If the repair is less than half, it's usually worth doing. If it isn't, the engineer will tell you.",
      },
    ],
    guides: ["washing-machine-door-wont-open", "washing-machine-not-spinning", "fridge-making-noise", "oven-keeps-turning-off", "dishwasher-not-cleaning", "tumble-dryer-wont-start"],
    faqs: [
      { q: "Do you cover Eastcote and South Ruislip?", a: "Yes, along with Ruislip Manor, Ruislip Gardens and the rest of HA4." },
      { q: "What does a washing machine repair cost in Ruislip?", a: "£75 for a freestanding machine or £90 for an integrated one, covering the visit, diagnosis and labour on most repairs. If it needs a part, we tell you the price before fitting it." },
      { q: "Is there a travel charge for Ruislip?", a: "No. The fixed price is the same in every town we cover." },
      { q: "Can I book for tomorrow?", a: "Yes. Book online, choose Tomorrow and pick the 3-hour window that suits you, or call 07827 045534." },
    ],
  },
  {
    slug: "greenford-northolt",
    name: "Greenford & Northolt",
    short: "Greenford & Northolt",
    title: "Appliance Repair Greenford & Northolt (UB6, UB5) | £75 Fixed",
    description:
      "Appliance repair in Greenford, Northolt and Perivale. Washing machines, fridge freezers, ovens and dryers fixed at home. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Greenford and Northolt",
    postcodes: ["UB6", "UB5"],
    distance: "about 10 miles from our Stanwell base",
    intro: [
      "Greenford and Northolt are just north of Southall and Hayes, two towns we visit regularly. We repair freestanding and built-in appliances in homes across UB5 and UB6.",
      "Call before 9pm and we aim to come the same day, or book online for tomorrow.",
    ],
    neighbourhoods: ["Greenford", "Greenford Green", "Perivale", "Northolt", "Northolt Park", "Wood End"],
    local: {
      heading: "Dryer or washer in a garage or outhouse?",
      body: "Tell us when you book, and make sure there is light and a clear path to it. Check that the extension lead isn't the problem: plug the machine straight into a wall socket and try again before you pay for a repair.",
    },
    more: [
      {
        heading: "Tumble dryer taking hours?",
        body: [
          "Clean the fluff filter, empty the water tank and, on a condenser model, rinse the condenser. On a vented dryer, check the hose isn't crushed against the wall. Any of these can double the drying time.",
          "If it's still slow, the heater or a sensor may have failed. Our guide to [a tumble dryer that isn't heating](/guides/tumble-dryer-not-heating) covers the signs.",
        ],
      },
      {
        heading: "Fridge leaking inside?",
        body: "Water under the salad drawer usually means the small drain hole at the back is blocked. You can often clear it with a cotton bud and warm water. If it returns, or there is water on the floor, see our guide to [a leaking fridge](/guides/fridge-leaking-water).",
      },
    ],
    guides: ["tumble-dryer-not-heating", "fridge-leaking-water", "washing-machine-leaking-from-bottom", "dishwasher-not-draining", "oven-smoking", "washing-machine-not-filling"],
    faqs: [
      { q: "Do you come to Perivale?", a: "Yes. Perivale is part of UB6, and we cover all of it." },
      { q: "How much will it cost?", a: "£75 for a freestanding appliance, £90 for an integrated one and £110 for an American-style fridge freezer, plus the price of any part you agree to." },
      { q: "Can you repair a tumble dryer in Northolt?", a: "Yes, vented and condenser models. If it smells of burning, unplug it and don't use it until it has been checked." },
      { q: "I'm a landlord. Can you deal with my tenant?", a: "Yes. Send us the tenant's phone number and tell us who approves the cost of parts. We arrange the visit with them and invoice you." },
    ],
  },
  {
    slug: "brentford",
    name: "Brentford",
    short: "Brentford",
    title: "Appliance Repair Brentford (TW8) | Same-Day | £75 Fixed",
    description:
      "Appliance repair in Brentford and Kew Bridge (TW8). Built-in and freestanding washing machines, ovens, dishwashers and fridges. £75 fixed price.",
    h1: "Appliance repair in Brentford",
    postcodes: ["TW8"],
    distance: "about 9 miles from our Stanwell base",
    intro: [
      "We repair washing machines, washer dryers, dishwashers, electric ovens and fridge freezers in Brentford, in flats and houses across TW8.",
      "Brentford is next to Isleworth and Ealing, which we also cover. Call before 9pm and we'll aim to visit the same day, or choose a 3-hour window tomorrow.",
    ],
    neighbourhoods: ["Brentford town centre", "Kew Bridge", "Brentford End", "Brentford Dock", "St Paul's"],
    local: {
      heading: "Visits to managed buildings",
      body: "Some buildings need the concierge to know we're coming. Give them the date and your 3-hour window, and tell us where to park, which entrance to use and whether a lift must be booked.",
    },
    more: [
      {
        heading: "Washer dryer leaves clothes wet",
        body: [
          "Most washer dryers can only dry about half of what they wash. Take half the load out and run the drying programme again. If a small load is still wet, the drying heater, fan or a blocked duct is the likely cause.",
          "Our guide to [a washer dryer that isn't drying](/guides/washer-dryer-not-drying) explains the checks.",
        ],
      },
      {
        heading: "Induction hob beeping or shutting off",
        body: "Wipe the glass dry and move pans off the controls. If the beeping carries on, turn the hob off at the wall for five minutes and try again. A code that comes back is worth writing down, because it tells the engineer where to start.",
      },
    ],
    guides: ["washer-dryer-not-drying", "induction-hob-beeping", "washing-machine-leaking-from-bottom", "dishwasher-not-filling-or-leaking", "oven-not-heating-grill-works", "fridge-freezer-beeping"],
    faqs: [
      { q: "Can you repair an integrated washer dryer in a flat?", a: "Yes. It's £90 for the visit, diagnosis and labour on most repairs. We remove the cupboard door, slide the machine out and refit it afterwards." },
      { q: "Do you cover the Kew Bridge side of TW8?", a: "Yes, all of TW8." },
      { q: "Do I need to be at home?", a: "Someone needs to let the engineer in. That can be you, a neighbour or your agent." },
      { q: "Do you charge for parking or travel?", a: "There is no travel charge. If parking has to be paid for or needs a permit, please tell us when you book." },
    ],
  },
  {
    slug: "datchet-langley-wraysbury",
    name: "Datchet, Langley & Wraysbury",
    short: "Datchet & Langley",
    title: "Appliance Repair Datchet, Langley & Wraysbury | £75 Fixed",
    description:
      "Appliance repair in Datchet, Langley, Wraysbury, Horton and Colnbrook (SL3, TW19). Local engineers based in Stanwell. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Datchet, Langley and Wraysbury",
    postcodes: ["SL3", "TW19"],
    distance: "3 to 6 miles from our Stanwell base",
    intro: [
      "These villages lie between Windsor, Slough and our base in Stanwell, so they are some of the closest places we visit. Wraysbury even shares our TW19 postcode.",
      "We repair washing machines, fridge freezers, electric ovens, dishwashers and tumble dryers in Datchet, Langley, Wraysbury, Horton and Colnbrook.",
    ],
    neighbourhoods: ["Datchet", "Langley", "Wraysbury", "Horton", "Colnbrook", "Sunnymeads"],
    local: {
      heading: "If an appliance has been in flood water",
      body: "Don't switch it on, even if it looks dry. Leave it unplugged and ask us, or a qualified electrician if the sockets were wet too. Water inside the motor or controls can make it unsafe, and it isn't always worth repairing.",
    },
    more: [
      {
        heading: "Freezer icing up?",
        body: "A little frost is normal in an older freezer. Thick ice that returns within weeks means warm air is getting in or the automatic defrost has failed. Check the door seal by closing it on a slip of paper: if the paper slides out easily, the seal is worn. Our guide to [a freezer icing up](/guides/freezer-icing-up) has more.",
      },
      {
        heading: "Which page is mine?",
        body: "For the towns next door, see [appliance repair in Windsor](/areas/windsor), [appliance repair in Slough](/areas/slough) and [appliance repair in Stanwell](/areas/stanwell). The price is the same in all of them.",
      },
    ],
    guides: ["freezer-icing-up", "washing-machine-not-draining", "dishwasher-not-cleaning", "oven-not-heating-grill-works", "appliance-keeps-tripping-electrics", "tumble-dryer-not-heating"],
    faqs: [
      { q: "How soon can you reach Datchet or Wraysbury?", a: "Both are a short drive from our base. Call before 9pm and we aim to come the same day." },
      { q: "Do you cover Langley and Colnbrook?", a: "Yes, both, along with Horton and Sunnymeads." },
      { q: "What does a repair cost?", a: "£75 for a freestanding appliance, £90 for an integrated one and £110 for an American-style fridge freezer. Parts are extra and agreed with you first." },
      { q: "Can you repair a fridge kept in a garage?", a: "Yes, but check it first. Many fridge freezers stop working properly in a cold garage, so try it indoors before you book." },
    ],
  },
];
