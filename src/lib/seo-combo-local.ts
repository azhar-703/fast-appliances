// Hand-written content for every service + town page.
// Each page covers a different problem, so no two pages are the same text with the
// town name swapped. The lead is also the search description, so keep it under 155
// characters. Towns without an entry here use the standard page layout.
//
// Adding a real job: put it in `job`, only from a real visit or a genuine Google
// review, and never invent one. Photos must be from our own jobs.
import { JOB_PHOTOS as J, type JobPhoto } from "./job-photos";
import type { Faq } from "./seo-pages";

export type LocalCombo = {
  lead: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
  job?: { heading: string; body: string };
  photos: JobPhoto[];
  guides: string[]; // fault guide slugs
  faqs: Faq[];
};

export const LOCAL_COMBOS: Record<string, LocalCombo> = {
  // ---------- Staines: flats and built-in kitchens ----------
  "washing-machine-repair/staines-upon-thames": {
    lead: "Built-in or freestanding, in a flat or a house, we repair washing machines across TW18. Our base in Stanwell is about 2 miles away.",
    intro:
      "In a flat, a faulty washing machine is a worry for the neighbours below as well as for you. This page covers what to do about leaks and trapped water, and how we work on a machine that sits behind a kitchen door.",
    sections: [
      {
        heading: "If it's leaking in an upstairs flat",
        body: [
          "Turn the machine off at the wall and close the small tap on its water hose, usually under the sink. Then look at when the water appears. A leak as it fills points to the hose, the inlet valve or the detergent drawer. A leak during the wash is more often the rubber door seal, and one that comes at the end is usually the pump or drain hose.",
          "Tell us which it is when you call. It helps the engineer bring the right part to Staines first time.",
        ],
      },
      {
        heading: "Machines behind a kitchen door",
        body: [
          "An integrated washing machine is screwed to the units and has a cupboard door fixed to its front. We take the door off, slide the machine out, repair it and put it all back level. That extra work is why an integrated repair is £90 and a freestanding one is £75.",
          "It helps if you clear the cupboard next to the machine before we arrive, because the hoses and plug are often reached from there.",
        ],
      },
    ],
    photos: [J.boschIntegratedWasher, J.aegIntegratedWasher],
    guides: ["washing-machine-leaking-from-bottom", "washing-machine-door-wont-open"],
    faqs: [
      { q: "Will you need to take my kitchen apart?", a: "No. We remove the cupboard door from the front of the machine, slide it out, and refit everything afterwards. The units either side stay in place." },
      { q: "Can you repair a machine between tenants in Staines?", a: "Yes. An agent or landlord can book for an empty flat, as long as someone can let the engineer in, and we can send them the invoice." },
    ],
  },
  "fridge-freezer-repair/staines-upon-thames": {
    lead: "Integrated and freestanding fridge freezer repairs in Staines and Laleham, including American-style models. Food at risk? Call before 9pm.",
    intro:
      "A built-in fridge freezer needs air moving behind and above it. When the air can't move, the motor works harder, the fridge runs warm and ice builds up. That's worth checking before you assume the worst.",
    sections: [
      {
        heading: "Is it the fridge or the cupboard?",
        body: [
          "Find the grille in the plinth at floor level and the gap at the top of the tall unit. If either is blocked by a rug, a box or stored trays, clear it and give the fridge a day to recover.",
          "If it's still warm, listen at the back. A steady hum with no cooling suggests a gas or compressor problem. A click every few minutes often means the compressor is trying to start and failing.",
        ],
      },
      {
        heading: "Ice on the back wall",
        body: [
          "A thin film of frost that comes and goes is normal in many fridges. A thick sheet of ice is not. It usually means the door isn't closing fully, the seal has split, or the automatic defrost has stopped working.",
          "On a built-in model the kitchen door can also drop on its hinges and hold the fridge door open by a few millimetres. That is an adjustment, not a new fridge.",
        ],
      },
    ],
    photos: [J.americanFridgeFreezer],
    guides: ["fridge-freezing-everything", "fridge-not-cooling"],
    faqs: [
      { q: "How much is an integrated fridge freezer repair in Staines?", a: "£90, covering the visit, finding the fault and the labour on most repairs. A freestanding model is £75 and an American-style one is £110. Any part is priced and agreed with you first." },
      { q: "Should I empty the fridge before you come?", a: "Move anything that spoils quickly to a cool box or a neighbour's fridge. You don't need to empty the freezer unless we ask you to." },
    ],
  },
  "oven-cooker-repair/staines-upon-thames": {
    lead: "Electric built-in ovens, cookers and hobs repaired across Staines, Laleham and Egham Hythe by engineers based about 2 miles away.",
    intro:
      "Most flats and newer kitchens in Staines have an oven built into a tall unit or under the worktop. These rarely need replacing when they stop heating. The part that fails is usually small, and we can reach it without disturbing the kitchen.",
    sections: [
      {
        heading: "Lights and fan working, but no heat",
        body: [
          "First check the clock. Many ovens won't heat after a power cut until you set the time and choose manual mode.",
          "If the clock is right, the ring-shaped element around the fan has probably burnt out. It sits behind the metal panel at the back of the oven. We test it with a meter before replacing it, so you don't pay for a part you didn't need.",
        ],
      },
      {
        heading: "How we remove a built-in oven",
        body: [
          "The oven is held by two or four screws in the side of the frame, which you can see with the door open. We switch it off at the wall or the fuse box, test that it's dead, then slide it forward onto a stand. Many element and fan repairs are done from inside the oven, so it may not need to come out at all.",
        ],
      },
    ],
    photos: [J.builtInDoubleOven, J.ceramicHob],
    guides: ["oven-not-heating-grill-works", "oven-keeps-turning-off"],
    faqs: [
      { q: "My flat has no cooker switch on the wall. Can you still do the repair?", a: "Yes. The engineer can isolate the oven at the fuse box instead. Please make sure we can get to it if it's in a shared or locked cupboard." },
      { q: "Do you repair gas ovens in Staines?", a: "No, only electric ovens, cookers and hobs. For gas you need a Gas Safe registered engineer." },
    ],
  },
  "dishwasher-repair/staines-upon-thames": {
    lead: "Integrated, slimline and freestanding dishwasher repairs in TW18, from water in the base to a door that won't stay shut.",
    intro:
      "A built-in dishwasher can leak for weeks before anyone notices, because the plinth hides it. If the kitchen floor feels soft or the plinth has swollen, stop using the machine and have it checked.",
    sections: [
      {
        heading: "The pump runs and won't stop",
        body: [
          "Many dishwashers have a float in the base tray. If water gets into the tray, the float lifts, the filling stops and the pump runs constantly. On Bosch, Neff and Siemens models this shows as E15.",
          "The machine is protecting your floor. Tipping it forward to empty the tray clears the code for a while, but the leak is still there. We trace where the water came from, repair that, then dry the tray.",
        ],
      },
      {
        heading: "Slimline and built-in models",
        body: [
          "Slimline machines are common in smaller kitchens. They use many of the same pumps and valves as full-size ones, so they're just as repairable.",
          "On a fully integrated dishwasher, the wooden door needs the right spring tension. If yours drops open or springs shut, a door cable or spring may have broken.",
        ],
      },
    ],
    photos: [J.integratedDishwasher],
    guides: ["dishwasher-not-filling-or-leaking", "bosch-dishwasher-e24-e25"],
    faqs: [
      { q: "Is it safe to keep using a dishwasher showing E15?", a: "No. Turn off its water tap and switch it off, because the code means water has been found in the base. Then call us." },
      { q: "What does a slimline dishwasher repair cost?", a: "The same as a full-size one: £75 if it's freestanding and £90 if it's built in, plus any part you agree to." },
    ],
  },
  "tumble-dryer-repair/staines-upon-thames": {
    lead: "Condenser, heat-pump and vented dryers repaired in Staines homes and flats. £75 freestanding, £90 built in.",
    intro:
      "Without an outside wall for a vent hose, a flat usually has a condenser or heat-pump dryer. Both turn damp air into water, so many of their faults are really about where the water goes.",
    sections: [
      {
        heading: "The tank light is on, but the tank is empty",
        body: [
          "The dryer collects water in its base, then a small pump lifts it up to the tank. If fluff blocks the pump or its float sticks, the machine thinks it's full and stops. Cleaning or replacing the pump fixes it.",
        ],
      },
      {
        heading: "Heat-pump dryers that take all day",
        body: [
          "Heat-pump dryers run cooler than other types, so two to three hours for a full load can be normal. If yours has become slower than it used to be, clean the door filter and the second filter in the base, then try again.",
          "If that makes no difference, the sensor that measures dampness may be coated or faulty, or the fan may not be moving enough air. We check both on the visit.",
        ],
      },
    ],
    photos: [J.boschTumbleDryer],
    guides: ["condenser-dryer-not-collecting-water"],
    faqs: [
      { q: "Can a condenser dryer cause damp in a flat?", a: "It can if the condenser is blocked or a seal has failed, because moist air then escapes into the room. Condensation on the walls near the dryer is a good reason to have it checked." },
      { q: "Can you repair a dryer stacked on a washing machine?", a: "Yes. Tell us when you book, so the engineer knows it has to be lifted down." },
    ],
  },

  // ---------- Ashford: houses, freestanding machines, repair or replace ----------
  "washing-machine-repair/ashford": {
    lead: "Noisy, shaking or stuck washing machine in TW15? We're next door in Stanwell and cover all of Ashford, Middlesex.",
    intro:
      "Whether yours is noisy, full of water or completely dead, this page explains the likely causes, what a repair costs in TW15 and when a new machine would be the better choice.",
    sections: [
      {
        heading: "Full of water, or clothes still soaking?",
        body: [
          "These are usually the same fault. If the machine can't empty, it skips the spin, so everything comes out dripping. Look at the filter behind the small flap at the bottom front. Put towels and a shallow tray down first, and open it slowly.",
          "If the filter is clear, check that the hose behind the machine isn't squashed against the wall. After that, the likely cause is the pump. Our guide to [a washing machine that won't drain](/guides/washing-machine-not-draining) goes through it step by step.",
        ],
      },
      {
        heading: "What the noise is telling you",
        body: [
          "A rattle while it drains is often a coin or a hair grip in the pump. A loud bang on the spin points to worn shock absorbers or a broken spring. A roar like a jet, getting louder with speed, is usually the drum bearings.",
          "Try this with the machine empty and off: open the door and push the top of the drum upwards. If the drum moves but the outer tub stays still, the bearings have probably worn.",
        ],
      },
      {
        heading: "When we'd tell you not to repair it",
        body: [
          "Pumps, belts, door locks, brushes and heaters are usually worth replacing. Bearings depend on the machine, because some makers seal the drum so the whole tub has to be changed. On an older machine that can cost more than it's worth.",
          "We'll tell you before ordering anything. If you decide against the part, you pay only the fixed price for the visit.",
        ],
      },
    ],
    photos: [J.amicaWasher, J.boschIntegratedWasher],
    guides: ["washing-machine-noisy-when-spinning", "washing-machine-shaking"],
    faqs: [
      { q: "Which Ashford do you cover?", a: "Ashford, Middlesex, postcode TW15, near Staines and Heathrow." },
      { q: "Can I keep using a machine with worn bearings?", a: "It's better not to. The drum can start rubbing on other parts, and a repair that was possible may stop being worthwhile." },
    ],
  },
  "fridge-freezer-repair/ashford": {
    lead: "Fridge, freezer and American-style repairs across Ashford, Ashford Common and Chattern Hill, from £75.",
    intro:
      "Many houses have a second fridge or freezer in the garage or utility room. Those fail for different reasons from the one in the kitchen, especially in winter, so tell us where yours is when you book.",
    sections: [
      {
        heading: "Freezers in a cold garage",
        body: [
          "Some fridge freezers have one thermostat, and it's in the fridge half. When the garage is cold, the fridge is already cool enough, so the motor hardly runs and the freezer slowly thaws. Nothing is broken.",
          "Check the manual for the lowest room temperature it's made for. If yours is within that range and still thawing, or it does the same in warm weather, there's a fault we can look for. Our guide to a [freezer that stops working in the garage](/guides/freezer-not-working-in-garage) has the checks to try first.",
        ],
      },
      {
        heading: "Water under the salad drawers",
        body: [
          "Melted frost should run down the back wall into a small hole and evaporate underneath. If food blocks the hole, the water collects in the bottom of the fridge. You can often clear it gently with a cotton bud and warm water.",
          "If water keeps coming back, the drain may be frozen further down. We defrost it and check why it froze.",
        ],
      },
    ],
    photos: [J.americanFridgeFreezer],
    guides: ["fridge-leaking-water", "fridge-making-noise"],
    faqs: [
      { q: "My freezer has started to thaw. What can I save?", a: "Keep the door shut and check each item before refreezing. The Food Standards Agency website explains what is safe to keep." },
      { q: "Will you come out to Ashford for a chest freezer?", a: "Yes. A freestanding freezer is £75, the same as a fridge, wherever it is in the house." },
    ],
  },
  "oven-cooker-repair/ashford": {
    lead: "Freestanding cookers, double ovens and electric hobs repaired in Ashford, Middlesex. £75 for a freestanding cooker.",
    intro:
      "A freestanding cooker or double oven gives you a useful clue when something fails: compare the two ovens. If one still works, the power supply is fine and the fault is in the other oven's own parts.",
    sections: [
      {
        heading: "One oven works and the other doesn't",
        body: [
          "The top oven usually heats from a grill and base element, and the main oven from a fan element. Each has its own switch and thermostat. That narrows the fault down before we've opened anything, so tell us which half has stopped.",
          "If both ovens and the hob are dead, check the cooker switch on the wall and the fuse box first.",
        ],
      },
      {
        heading: "Cakes burnt at the edges and raw in the middle",
        body: [
          "An oven thermometer costs a few pounds and settles the question. Heat the empty oven to 180°C for half an hour and take a few readings. A swing either side of the setting is normal. A reading that's always far too high or low points to the thermostat or sensor.",
          "Look at the door seal as well. If it's flattened or torn, heat escapes at the front and one side browns faster.",
        ],
      },
    ],
    photos: [J.stovesRangeCooker, J.ceramicHob],
    guides: ["oven-keeps-turning-off", "oven-smoking"],
    faqs: [
      { q: "Do you repair electric range cookers in Ashford?", a: "Yes, electric ones. We don't work on gas hobs or ovens, so a dual-fuel range needs a Gas Safe registered engineer for the gas side." },
      { q: "One ring on my hob has stopped. Is that worth repairing?", a: "Often, yes. It's usually the ring itself or the switch behind its knob. A cracked glass top costs more, so we'd give you the price before you decide." },
    ],
  },
  "dishwasher-repair/ashford": {
    lead: "Dirty plates, white marks or a machine that won't fill? Dishwasher repairs in TW15 from engineers about 2 miles away.",
    intro:
      "Tap water in this area is hard, and dishwashers feel it. Limescale narrows the spray holes and coats the heater, so a machine can run its full cycle and still leave plates dirty. Some of that you can put right yourself.",
    sections: [
      {
        heading: "Try this before you book",
        body: [
          "Lift out both spray arms and clear the holes with a cocktail stick. Fill the salt, even if you use all-in-one tablets, and set the water hardness in the menu to match your area. Then run the hottest programme with a dishwasher descaler and no dishes.",
          "If the next normal wash is clean, you've saved yourself a visit.",
        ],
      },
      {
        heading: "When it needs an engineer",
        body: [
          "Open the door halfway through a hot wash. If the water is cold, the heater or its sensor has probably failed. If the dishes are dry in places, the wash pump may be weak or the machine isn't taking in enough water.",
          "These faults don't clear with cleaning. We test the heater, pump and inlet valve, then price only the part that's failed.",
        ],
      },
    ],
    photos: [J.hotpointDishwasher],
    guides: ["dishwasher-not-cleaning", "dishwasher-leaving-white-residue"],
    faqs: [
      { q: "Do all-in-one tablets replace salt?", a: "Not fully where the water is hard. The softener inside the machine still needs dishwasher salt to work properly." },
      { q: "Why are my glasses cloudy?", a: "If vinegar wipes the cloudiness off, it's limescale, and salt and rinse aid will help. If it doesn't, the glass itself has been worn and that can't be reversed." },
    ],
  },
  "tumble-dryer-repair/ashford": {
    lead: "Vented and condenser dryers repaired in Ashford houses, garages and utility rooms. Call before 9pm for a possible same-day visit.",
    intro:
      "A vented dryer pushes warm, damp air outside through a hose. When that hose is crushed or full of fluff, the dryer overheats and a safety cut-out stops the heat. Fix the airflow as well as the part, or it will fail again.",
    sections: [
      {
        heading: "Turning, but cold",
        body: [
          "Pull the dryer out and look at the hose. It should be short, with no sharp bends, and the flap on the outside wall should open when the dryer runs. Clear it and try a small load.",
          "Still cold? The thermal cut-out or the heating element has probably gone. We replace what's failed and check the airflow before we leave.",
        ],
      },
      {
        heading: "Humming, but not turning",
        body: [
          "Switch it off and turn the drum by hand. If it spins very freely, the belt has snapped. If it's stiff, something may be caught between the drum and the casing, or the rollers have worn.",
          "A hum without movement can also be the motor's start capacitor, which is a small part. Don't keep trying to start it, as that can burn out the motor.",
        ],
      },
    ],
    photos: [J.boschTumbleDryer],
    guides: ["tumble-dryer-not-heating"],
    faqs: [
      { q: "Is it safe to run a dryer overnight?", a: "Fire services advise against it. Run it while you're awake and at home, and empty the fluff filter every time." },
      { q: "Can you fit a new vent hose?", a: "We can check yours and tell you if it needs changing. Tell us when you book if you already know it's damaged." },
    ],
  },

  // ---------- Hayes: washer dryers, new-build flats, American fridges ----------
  "washing-machine-repair/hayes": {
    lead: "Washing machine and washer dryer repairs in UB3 and UB4, about 20 minutes from our base by the A312.",
    intro:
      "Washer dryers save space, so they're a popular choice in flats. They also do two jobs with one drum, which gives them some faults that an ordinary washing machine doesn't have.",
    sections: [
      {
        heading: "Washer dryer washes but won't dry",
        body: [
          "Start with the load. Most washer dryers can dry only around half of what they wash. If a small load still comes out wet, the drying heater, its cut-out or the fan has usually failed. A duct packed with fluff causes the same problem.",
          "Clothes that are hot but still damp suggest that the steam isn't turning back into water. That can be a valve or a blocked condenser.",
        ],
      },
      {
        heading: "It's stopped with water inside",
        body: [
          "The door stays locked while there's water in the drum, so don't force it. Switch the machine off, put a tray and towels down, and drain it slowly through the small filter behind the flap at the front.",
          "If the filter is clear and it still won't empty, the pump or the hose is at fault, and that's a job for us.",
        ],
      },
    ],
    job: {
      heading: "A recent job in Hayes",
      body: "In November 2026 a customer in UB3 needed an emergency repair to a Samsung washing machine. We repaired it the same day, and they told us about it in a five-star Google review.",
    },
    photos: [J.aegIntegratedWasher, J.amicaWasher],
    guides: ["washing-machine-not-draining", "washing-machine-keeps-stopping"],
    faqs: [
      { q: "How much is a washer dryer repair in Hayes?", a: "The same as a washing machine: £75 freestanding or £90 integrated for the visit, diagnosis and labour on most repairs. Parts are extra and agreed first." },
      { q: "Do you cover Yeading and Harlington?", a: "Yes, along with Hayes Town, Botwell, Hayes End, Wood End, Cranford and Hayes Park." },
    ],
  },
  "fridge-freezer-repair/hayes": {
    lead: "American-style, integrated and standard fridge freezers repaired in Hayes, Yeading and Harlington.",
    intro:
      "American-style fridge freezers have more to go wrong than a standard one: fans, flaps, an ice maker and a water supply. The good news is that these are separate parts, and one failing seldom means the whole appliance is finished.",
    sections: [
      {
        heading: "Freezer cold, fridge warm",
        body: [
          "In most American-style models, all the cold is made in the freezer and a fan blows it across to the fridge. If ice blocks the fan or the flap between the two sticks, the fridge warms up while the freezer looks fine.",
          "Switching it off for a day to thaw may bring it back for a week or two. When it fails again, the defrost system needs repairing.",
        ],
      },
      {
        heading: "No water or ice from the door",
        body: [
          "Check that the supply tap is open and the filter isn't overdue, because an old filter can slow the flow to a trickle. If you get water but no ice, the freezer may not be cold enough, or the ice maker has failed.",
          "No water at all can be a frozen pipe in the door or a failed valve at the back. We can test both on the visit.",
        ],
      },
    ],
    photos: [J.americanFridgeFreezer],
    guides: ["american-fridge-not-making-ice", "fridge-not-cooling"],
    faqs: [
      { q: "What does an American-style fridge repair cost in Hayes?", a: "£110 for the visit, diagnosis and labour on most repairs. Parts are extra, and we agree the price with you before fitting anything." },
      { q: "Does the fridge need to be pulled out?", a: "Usually, yes. If it's plumbed in or fitted tightly between units, tell us when you book." },
    ],
  },
  "oven-cooker-repair/hayes": {
    lead: "Oven tripping the electrics, or an electric hob playing up? Repairs across Hayes Town, Hayes End and Yeading.",
    intro:
      "When an oven knocks out the power, people often blame the fuse box. More often the fuse box is doing its job, and a part in the oven has let electricity reach the metal casing. Leave the oven off until it has been tested.",
    sections: [
      {
        heading: "When it trips tells us why",
        body: [
          "If the power goes the moment you switch on, a wire or an element may have shorted. If it takes ten minutes, an element is probably breaking down as it heats. If it only happens on grill, or only on fan, that points to the element for that setting.",
          "An oven that hasn't been used for months can also trip because its elements have taken in moisture. We can tell the difference with an insulation test.",
        ],
      },
      {
        heading: "Hobs that switch themselves off",
        body: [
          "On a touch-control hob, a wet patch or a pan handle over the controls is enough to shut it down. Dry the glass and try again. If it's an induction hob, check that the vents underneath are clear, because it will cut out when it gets too hot.",
          "A code that returns each time is worth writing down. Send it to us with the model number.",
        ],
      },
    ],
    photos: [J.ceramicHob, J.stovesRangeCooker],
    guides: ["appliance-keeps-tripping-electrics", "oven-not-heating-grill-works"],
    faqs: [
      { q: "The oven has tripped the power. How do I get my lights back?", a: "Turn the oven off at its wall switch, then reset the switch in the fuse box. If it won't stay on with the oven off, the fault is elsewhere and you need an electrician." },
      { q: "How soon can an engineer reach Hayes?", a: "It's around 20 minutes from Stanwell. Call before 9pm and we aim to come the same day, or you can choose a 3-hour window tomorrow." },
    ],
  },
  "dishwasher-repair/hayes": {
    lead: "Dishwasher full of water? We repair integrated and freestanding dishwashers in UB3 and UB4.",
    intro:
      "Dirty water in the bottom of a dishwasher has only a few possible causes, and you can rule out half of them in ten minutes. Work from the inside out.",
    sections: [
      {
        heading: "Finding the blockage",
        body: [
          "Scoop out the water, then remove the filter and rinse it. With the power off, feel carefully in the hollow beneath for glass, fruit pips or a label from a jar. Next, look at where the drain hose joins the pipe under the sink, because grease collects there.",
          "If your sink is slow to empty as well, the blockage is probably in the kitchen waste pipe and you need a plumber rather than us.",
        ],
      },
      {
        heading: "Recently fitted dishwashers",
        body: [
          "If a new machine has never drained well, look at the hose. It should rise to just under the worktop before it drops to the waste pipe. Without that loop, sink water can run back in. Some new sink connections also still have a blanking piece that should have been cut out.",
          "If the hose is right and the pump is silent or buzzing, the pump needs replacing. If the machine is still under the maker's warranty, call them first.",
        ],
      },
    ],
    photos: [J.integratedDishwasher, J.hotpointDishwasher],
    guides: ["bosch-dishwasher-e24-e25", "dishwasher-not-filling-or-leaking"],
    faqs: [
      { q: "Is it all right to pour drain cleaner into a dishwasher?", a: "No. It can damage the seals and pump, and it's dangerous for whoever opens the machine next. Clear the filter by hand instead." },
      { q: "What will I pay for an integrated dishwasher in Hayes?", a: "£90 for the visit, diagnosis and labour on most repairs. If a new pump or valve is needed, we give you the price before fitting it." },
    ],
  },
  "tumble-dryer-repair/hayes": {
    lead: "Tumble dryer squeaking, thumping or refusing to start? Repairs in Hayes, Botwell, Cranford and Harlington.",
    intro:
      "A dryer has fewer parts than a washing machine, so it's often a good candidate for repair. The sound it makes, or doesn't make, says a lot about which part has worn out.",
    sections: [
      {
        heading: "Squeaks, thumps and scraping",
        body: [
          "A squeak in time with the drum is commonly a dry or worn roller. A regular thump may just be a flat spot where the drum has been standing, and it should fade as the dryer warms up. Scraping is different: stop the machine, because the drum may have dropped off its support.",
          "Rollers, belts and pads wear together, so once the casing is open we look at all of them.",
        ],
      },
      {
        heading: "Completely dead",
        body: [
          "Plug a lamp into the same socket to rule out the power, and change the plug fuse. Then close the door firmly and listen for a click. No click suggests the door switch.",
          "If it clicks but nothing happens, the thermal fuse may have blown. That fuse protects against overheating, so we also look for the reason it went.",
        ],
      },
    ],
    photos: [J.boschTumbleDryer],
    guides: ["tumble-dryer-not-heating"],
    faqs: [
      { q: "Should I have a separate dryer repaired or buy a washer dryer?", a: "A separate dryer handles bigger loads, and most of its faults are simple to put right. We'll tell you after diagnosis if yours isn't worth the cost." },
      { q: "Could my dryer be on a safety recall?", a: "It's worth checking. Search for your make and model on the government's product recalls page, or register it with the manufacturer." },
    ],
  },

  // ---------- Uxbridge: shared houses, tenants and landlords ----------
  "washing-machine-repair/uxbridge": {
    lead: "Washing machine not spinning, draining or starting? We repair all the main makes at home in Uxbridge, Hillingdon, Cowley and Ickenham, from £75.",
    intro:
      "Tell us what the machine does, or doesn't do, and we'll bring the parts that fault usually needs. Here is what the common signs mean, what a repair costs in UB8 and UB10, and what to do if you rent.",
    sections: [
      {
        heading: "What has your washing machine stopped doing?",
        body: [
          "It won't start: check the socket with a lamp or a kettle, then press the door until it clicks. If the lights come on but nothing happens, the door lock is a common cause.",
          "It won't drain: listen for the pump at the end of the wash. A hum with no water moving often means something is stuck in it. No sound at all can mean the pump has failed.",
          "It drains but won't spin: take out half the load and try again. If it still won't spin, the motor brushes, the belt or a sensor may need replacing. Our guide to [a washing machine that won't spin](/guides/washing-machine-not-spinning) has the checks to try first.",
        ],
      },
      {
        heading: "What a washing machine repair costs in Uxbridge",
        body: [
          "It's a fixed £75 for a freestanding machine or £90 for an integrated one, wherever you are in UB8 or UB10. The price covers the visit, finding the fault and the labour on most repairs.",
          "If it needs a part, we give you the price before we fit it, and the part has a 60-day warranty. If you'd rather not go ahead, you pay only for the visit.",
        ],
      },
      {
        heading: "For tenants: before you report it",
        body: [
          "Take out half the load and run a spin. A machine that senses an uneven or heavy load may refuse to spin even though nothing is broken. Then clean the filter behind the lower flap, with a towel underneath.",
          "If that doesn't solve it, send your landlord or agent the model number, a photo of any error code and a short note of what it does. They can pass that straight to us.",
        ],
      },
      {
        heading: "For landlords and agents",
        body: [
          "We can arrange the visit directly with your tenant and send the invoice to you. The fixed price is the same as for a homeowner: £75 for a freestanding machine or £90 for a built-in one. If a part is needed, we ask whoever is paying before we fit it.",
        ],
      },
    ],
    photos: [J.amicaWasher, J.aegIntegratedWasher],
    guides: ["washing-machine-not-spinning", "hotpoint-washing-machine-f05"],
    faqs: [
      { q: "Who pays if a tenant caused the fault?", a: "That's between the tenant and the landlord. We'll say what we found, such as a coin in the pump, so you can settle it fairly." },
      { q: "Do you come to the streets around Brunel University?", a: "Yes, and to the rest of UB8 and UB10, including Hillingdon, Cowley, Ickenham and Colham Green." },
    ],
  },
  "fridge-freezer-repair/uxbridge": {
    lead: "Fridge not cold enough? Repairs in UB8 and UB10 for family kitchens, flats and shared houses.",
    intro:
      "A fridge that's opened all day and packed to the back will struggle even when nothing is wrong. Before booking, spend a minute finding out whether it's a fault or just how it's being used.",
    sections: [
      {
        heading: "The glass of water test",
        body: [
          "Stand a fridge thermometer in a glass of water on the middle shelf and leave it overnight. It should read 5°C or less in the morning. If it doesn't, turn the dial colder, pull food away from the back wall and test again the next night.",
          "If it's still warm, it needs looking at. Tell us the reading and whether the freezer is still frozen, as that narrows down the cause.",
        ],
      },
      {
        heading: "Doors that don't seal",
        body: [
          "Close the door on a strip of paper and pull. It should grip all the way round. If it slides out easily, wash the seal with warm soapy water, because crumbs and spills stop it gripping.",
          "A split seal lets in warm air all day, which makes frost, uses more electricity and wears out the motor. On many models we can replace the seal without changing the door.",
        ],
      },
    ],
    photos: [J.americanFridgeFreezer],
    guides: ["fridge-not-cooling", "fridge-making-noise"],
    faqs: [
      { q: "My tenants have no working fridge. Can you treat it as urgent?", a: "Tell us when you call. We put cooling faults first and aim for the same day if you ring before 9pm." },
      { q: "Is a small under-counter fridge worth repairing?", a: "Sometimes. A thermostat or seal can be, but a compressor usually isn't. We'd rather tell you that than fit a part that costs more than the fridge." },
    ],
  },
  "oven-cooker-repair/uxbridge": {
    lead: "Electric oven and cooker repairs in Uxbridge, Ickenham and Hillingdon, with many finished in a single visit.",
    intro:
      "An oven repair is often quicker than people expect. Once we know which part has failed, fitting it can take less time than cooking a roast. Giving us the model number when you book makes that much more likely.",
    sections: [
      {
        heading: "Finding the model number",
        body: [
          "Open the oven door and look around the frame, along the bottom edge or down one side. You want the label with a long number, often marked E-Nr, PNC, Mod or Type. The name on the front isn't enough, because one brand can sell dozens of similar ovens.",
          "Send a photo of the label on WhatsApp. We can then look up the element, fan or thermostat before setting off.",
        ],
      },
      {
        heading: "The fan sounds rough",
        body: [
          "A fan that grinds or squeals has worn bearings, or its blade has worked loose. Don't leave it. If the fan stops, the heat stays around the element, which then burns out too, and one repair becomes two.",
          "A fan that carries on after you've finished cooking is normally fine. That's a second fan cooling the controls, and it switches itself off.",
        ],
      },
    ],
    job: {
      heading: "A recent job in Uxbridge",
      body: "In December 2026 we repaired an Electrolux oven at a customer's home in Uxbridge. According to their five-star Google review, the repair took about an hour.",
    },
    photos: [J.builtInDoubleOven, J.stovesRangeCooker],
    guides: ["oven-keeps-turning-off", "oven-smoking"],
    faqs: [
      { q: "Do you repair Electrolux, AEG and Zanussi ovens?", a: "Yes. We repair those and the other major brands, as long as the oven is electric." },
      { q: "What if you don't have the part with you?", a: "We tell you the price, order it once you agree, and come back to fit it." },
    ],
  },
  "dishwasher-repair/uxbridge": {
    lead: "Flashing lights or an error code on your dishwasher? We repair all major brands in Uxbridge and Hillingdon.",
    intro:
      "Error codes look alarming, but they narrow things down. They tell you which stage went wrong: filling, heating, washing or emptying. They don't tell you which part has failed, and that's what we test.",
    sections: [
      {
        heading: "What to write down",
        body: [
          "Note the code or count the flashes, and how far into the programme it stopped. A machine that quits in the first few minutes is usually not filling. One that stops in the middle often isn't heating. One that stops near the end usually can't empty.",
          "Then switch it off at the wall for five minutes and try once more. If the same code comes back, it's a real fault.",
        ],
      },
      {
        heading: "Not filling at all",
        body: [
          "Look under the sink first. The tap may have been knocked shut by something stored there. If the thick hose has a plastic box on the end, it contains a safety valve that shuts for good after a leak, and the hose then has to be replaced.",
          "Moved in recently? Check that the last person didn't turn the water off before they left.",
        ],
      },
    ],
    photos: [J.hotpointDishwasher, J.integratedDishwasher],
    guides: ["dishwasher-not-filling-or-leaking", "dishwasher-not-cleaning"],
    faqs: [
      { q: "Can you tell me the fault over the phone?", a: "We can often suggest the likely cause from the code and model, but we need to test the machine to be sure." },
      { q: "Who can book a repair in a rented house?", a: "Either the tenant or the landlord. Let us know who is paying, and we'll send the invoice to them." },
    ],
  },
  "tumble-dryer-repair/uxbridge": {
    lead: "Clothes still damp, or the dryer cutting out? Tumble dryer repairs across UB8 and UB10, from £75.",
    intro:
      "When several people share a dryer, the fluff filter gets forgotten. A dryer that can't breathe overheats, stops early and costs more to run. It's also a fire risk, so it's worth sorting out quickly.",
    sections: [
      {
        heading: "Stops after ten minutes",
        body: [
          "Clean the filter, then hold it under the tap. If water sits on the mesh instead of running through, there's a film from dryer sheets on it. Wash it with a soft brush and let it dry before refitting it.",
          "Next, wipe the two metal strips just inside the drum with a little white vinegar. The dryer uses them to feel whether clothes are damp, and a coating makes it think that they're dry.",
        ],
      },
      {
        heading: "Stop using it if you notice this",
        body: [
          "Switch the dryer off at the wall if you smell burning, see scorch marks on clothes, or find the casing too hot to touch. Fluff can collect around the heater where you can't see it. We open the machine, clear it and test the parts that control the temperature.",
          "Landlords may want to have the inside checked between lets.",
        ],
      },
    ],
    photos: [J.boschTumbleDryer],
    guides: ["tumble-dryer-not-heating", "condenser-dryer-not-collecting-water"],
    faqs: [
      { q: "How often should a shared dryer be cleaned?", a: "Empty the fluff filter after every load. If it's a condenser model with a removable condenser, rinse that about once a month." },
      { q: "Do you repair dryers for letting agents in Uxbridge?", a: "Yes. We can arrange access with the tenant and invoice the agent. A freestanding dryer is £75 and a built-in one is £90, plus any part you approve." },
    ],
  },

  // ---------- Stanwell: our home town ----------
  "washing-machine-repair/stanwell": {
    lead: "Washing machine drum not turning? Engineers based in Stanwell repair belts, motors and brushes across TW19. £75 freestanding, £90 integrated.",
    intro:
      "Stanwell is home for us, so a washing machine repair here, in Stanwell Moor or in Wraysbury is a short trip. One of the faults we're asked about is a machine that fills with water and then just sits there.",
    sections: [
      {
        heading: "The drum turns by hand but not in a wash",
        body: [
          "With the machine off and empty, spin the drum by hand. If it moves very freely with no resistance, the drive belt may have come off or snapped. If it feels normal, the motor or the electronics that control it are more likely.",
        ],
      },
      {
        heading: "The drum won't move at all",
        body: [
          "Something may be caught between the drum and the tub, or the bearings may have seized. Don't force it. Tell us if you heard grinding in the weeks before it stopped, as that's a useful clue.",
        ],
      },
    ],
    photos: [J.amicaWasher, J.boschIntegratedWasher],
    guides: ["washing-machine-not-spinning", "washing-machine-noisy-when-spinning"],
    faqs: [
      { q: "What are motor brushes?", a: "They are small carbon blocks that carry power to some motors and wear down with use. Many newer machines have brushless motors, which don't have them." },
      { q: "Can I get my clothes out first?", a: "Yes, if the door opens normally and there's no water inside. If it's locked, leave it for the engineer." },
    ],
  },
  "fridge-freezer-repair/stanwell": {
    lead: "Fridge door not closing properly? We replace seals and hinges across Stanwell, Stanwell Moor and Wraysbury. £75 freestanding, £90 integrated.",
    intro:
      "A fridge that runs all day may simply be leaking cold air. We're based in Stanwell and check door seals, hinges and cooling faults across the village, Stanwell Moor and Wraysbury.",
    sections: [
      {
        heading: "The paper test",
        body: [
          "Shut a sheet of paper in the door and pull gently. It should grip. Repeat every few inches around the edge, and note any spot where the paper slides out easily.",
        ],
      },
      {
        heading: "Fixing a poor seal",
        body: [
          "Clean the rubber with warm soapy water first, because crumbs and sticky spills can hold it open. Check that nothing inside is pushing on the door and that the fridge stands level. A seal that is cracked or out of shape needs replacing.",
        ],
      },
    ],
    photos: [J.americanFridgeFreezer],
    guides: ["fridge-leaking-water", "fridge-not-cooling"],
    faqs: [
      { q: "Can a bad seal raise my electricity bill?", a: "Yes. The motor has to run for longer to replace the cold air that escapes." },
      { q: "The integrated door has dropped. Can you fix that?", a: "Usually. It may be the fridge hinge or the bracket that joins it to the kitchen door." },
    ],
  },
  "oven-cooker-repair/stanwell": {
    lead: "Grill not working but the oven is fine? Stanwell-based engineers repair electric grills and cookers across TW19 from £75.",
    intro:
      "No cheese on toast tonight? A grill can fail while the oven below carries on as normal. Our engineers are based in Stanwell and repair electric grills, ovens and hobs here and in Stanwell Moor and Wraysbury.",
    sections: [
      {
        heading: "Why only the grill stops",
        body: [
          "The grill has its own heating element at the top of the oven. It can burn out, and so can the switch that controls it. A break, blister or dark spot on the element is a strong clue, but only look when everything is off and cold.",
        ],
      },
      {
        heading: "Only half the grill glows",
        body: [
          "Many ovens have a half-grill setting to save energy, so check the symbol first. If the full setting heats one side only, part of the element may have failed.",
        ],
      },
    ],
    photos: [J.stovesRangeCooker, J.builtInDoubleOven],
    guides: ["oven-smoking", "oven-keeps-turning-off"],
    faqs: [
      { q: "Should the oven door be open or shut when grilling?", a: "It depends on the model. Follow your manual, because the wrong position can overheat the controls." },
      { q: "Is the grill in a double oven repairable on its own?", a: "Yes. We can normally replace that element without touching the main oven." },
    ],
  },
  "dishwasher-repair/stanwell": {
    lead: "Dishwasher leaking on the kitchen floor? Local engineers in Stanwell trace door, hose and pump leaks across TW19. From £75 fixed.",
    intro:
      "A dishwasher leak can spoil flooring and cupboards before you notice it. Our Stanwell engineers find the source at homes in the village, Stanwell Moor and Wraysbury.",
    sections: [
      {
        heading: "Where is the water?",
        body: [
          "Water at the front edge suggests the door seal, a badly placed dish or too much foam. Water further back points to a hose, pump or the tub itself. Put a dry sheet of newspaper underneath and note which part gets wet first.",
        ],
      },
      {
        heading: "Foam everywhere",
        body: [
          "Washing-up liquid is not made for dishwashers. Even a small squirt can push suds out of the door. Scoop out the foam, add cold water and drain, repeating until it clears.",
        ],
      },
    ],
    photos: [J.hotpointDishwasher, J.integratedDishwasher],
    guides: ["dishwasher-not-filling-or-leaking"],
    faqs: [
      { q: "The machine keeps pumping and won't stop. Why?", a: "Many models have a leak sensor in the base. If water reaches it, the pump runs to prevent a flood. Turn off the water supply and the power." },
      { q: "Will leaning on the door damage it?", a: "It can. Weight on an open door may bend the hinges, and then the seal no longer sits properly." },
    ],
  },
  "tumble-dryer-repair/stanwell": {
    lead: "Heat pump dryer slow or not drying? Stanwell-based engineers check filters, sensors and fans across TW19. From £75 fixed price.",
    intro:
      "Heat pump dryers cost less to run, but they work differently from older machines. If yours has slowed down, our Stanwell engineers can check it, along with homes in Stanwell Moor and Wraysbury.",
    sections: [
      {
        heading: "Know what's normal",
        body: [
          "A heat pump dryer runs cooler and takes longer, so clothes feel less hot at the end. That's how it saves energy. What isn't normal is a cycle that used to take two hours and now needs four.",
        ],
      },
      {
        heading: "Clean every filter",
        body: [
          "Most have more than one. As well as the door filter, look for a second one behind a panel at the bottom. Wash and dry it as your manual describes. Don't press on the thin metal fins behind it, because they bend easily.",
        ],
      },
    ],
    photos: [J.boschTumbleDryer],
    guides: ["tumble-dryer-not-heating", "condenser-dryer-not-collecting-water"],
    faqs: [
      { q: "Can every heat pump dryer fault be repaired?", a: "No. Fans, pumps and sensors often can be. A leak in the sealed cooling system may cost too much to be worthwhile." },
      { q: "Does it matter if it's in a cold garage?", a: "Yes. Many heat pump models dry poorly in low temperatures, so check the range in your manual." },
    ],
  },

  // ---------- Feltham & Hounslow ----------
  "washing-machine-repair/feltham-hounslow": {
    lead: "Washing machine dead or won't start? Repairs across Feltham, Hanworth and Hounslow. Simple checks to try first, then a fixed price from £75.",
    intro:
      "Pressed start and nothing happened? A dead washing machine can be a two-minute fix or a failed part. Try the steps below first, then call us out to Feltham, Bedfont, Hanworth, Heston or Cranford if it still won't go.",
    sections: [
      {
        heading: "No lights at all",
        body: [
          "Plug a lamp or kettle into the same socket. If that doesn't work either, the problem is the socket or fuse box, not the washer. If it does work, the plug fuse, mains lead or main circuit board needs testing.",
        ],
      },
      {
        heading: "Lights on, but the wash won't begin",
        body: [
          "Check that child lock and delay start are off, since both make a healthy machine look broken. Then push the door firmly until it clicks. If the lock doesn't engage, the machine won't start for safety reasons.",
        ],
      },
    ],
    job: {
      heading: "A recent job in Hounslow",
      body: "On 28 December 2026 a freestanding Bosch washing machine in TW5 was leaking from the back. The filter was blocked. We cleared it, the leak stopped and the machine needed no new parts.",
    },
    photos: [J.aegIntegratedWasher, J.amicaWasher],
    guides: ["washing-machine-door-wont-open", "washing-machine-keeps-beeping"],
    faqs: [
      { q: "Is it safe to use an extension lead?", a: "Washing machines draw a lot of power and should be plugged straight into a wall socket." },
      { q: "Why does it work on some days and not others?", a: "An on-and-off fault often means a loose connection or a door lock that's starting to fail. Note when it happens and tell the engineer." },
    ],
  },
  "fridge-freezer-repair/feltham-hounslow": {
    lead: "Fridge clicking but not cooling? We test relays and compressors in Feltham, Hanworth and Hounslow. Honest advice on whether to repair.",
    intro:
      "Click, hum, silence, then another click a few minutes later. That pattern often means the fridge's compressor is trying to start and failing. We diagnose it in homes from Bedfont and Hanworth to Heston.",
    sections: [
      {
        heading: "What the clicking tells us",
        body: [
          "The compressor is the pump that moves the cooling gas. A small start relay gets it going. If the relay fails, replacing it can bring the fridge back. If the compressor itself has gone, the repair is bigger and may not be worth it on an older model.",
        ],
      },
      {
        heading: "Helping it cool",
        body: [
          "Fridges need to lose heat from the back. Pull yours forward a little, brush dust from any visible coils, and move boxes or bags that block the airflow.",
        ],
      },
    ],
    job: {
      heading: "A recent job in Hounslow",
      body: "In December 2026 the freezer stopped working on a Samsung American-style fridge freezer in TW5. Our engineer brought a new defrost sensor and finished the job on 28 December.",
    },
    photos: [J.americanFridgeFreezer],
    guides: ["fridge-making-noise", "fridge-not-cooling"],
    faqs: [
      { q: "Should I keep switching it off and on?", a: "No. If you turn it off, wait at least ten minutes before trying again, as quick restarts can strain the compressor." },
      { q: "Will you say if it isn't worth fixing?", a: "Yes. We would rather tell you than fit an expensive part to a worn-out fridge." },
    ],
  },
  "oven-cooker-repair/feltham-hounslow": {
    lead: "Ceramic hob zone not heating or stuck on high? Electric hob and oven repairs in Feltham, Hanworth, Heston and Hounslow, from £75.",
    intro:
      "One hob ring stuck on full can ruin a pan and is a burn risk. We repair electric hobs, cookers and ovens for homes in Feltham, Bedfont, Hanworth, Cranford and Heston.",
    sections: [
      {
        heading: "Zone won't heat",
        body: [
          "On a ceramic hob, each zone has its own element under the glass. If one stays cold while the rest work, that element or its control has probably failed. An induction hob is different: it needs a pan that a magnet sticks to.",
        ],
      },
      {
        heading: "Zone won't turn down",
        body: [
          "A ring that is always at full heat usually has a faulty control, known as an energy regulator. Turn it off at the wall switch after cooking and don't leave it unattended.",
        ],
      },
    ],
    photos: [J.ceramicHob, J.stovesRangeCooker],
    guides: ["appliance-keeps-tripping-electrics", "oven-keeps-turning-off"],
    faqs: [
      { q: "The glass is cracked. Can I still cook on it?", a: "No. Switch it off at the wall, as spills can reach live parts." },
      { q: "Can cracked hob glass be replaced?", a: "Sometimes. The glass can cost nearly as much as a new hob, so we check the price first." },
    ],
  },
  "dishwasher-repair/feltham-hounslow": {
    lead: "Dishes still wet or washing cold? Dishwasher heater repairs in Feltham, Hanworth and Hounslow. £75 freestanding or £90 integrated.",
    intro:
      "Plates should come out hot at the end of a full cycle. If yours are cold, greasy and dripping, the dishwasher may have stopped heating. We test and repair them in Feltham, Bedfont, Hanworth, Hounslow West and Cranford.",
    sections: [
      {
        heading: "Heater fault or normal dampness?",
        body: [
          "Plastic tubs hold very little heat, so they often stay wet even in a perfect machine. Judge by the china and glass. If those are cold when a hot programme has just finished, the heater, thermostat or a relay on the board could be to blame.",
        ],
      },
      {
        heading: "Better drying for free",
        body: [
          "Top up the rinse aid, empty the lower basket first and open the door a little once the cycle ends, unless your manual says otherwise.",
        ],
      },
    ],
    photos: [J.hotpointDishwasher, J.integratedDishwasher],
    guides: ["dishwasher-not-cleaning", "dishwasher-leaving-white-residue"],
    faqs: [
      { q: "Does a dishwasher use hot water from my boiler?", a: "Most UK machines take cold water and heat it themselves." },
      { q: "Will an eco programme feel cooler?", a: "Yes. It washes for longer at a lower temperature, so test using an intensive cycle." },
    ],
  },
  "tumble-dryer-repair/feltham-hounslow": {
    lead: "Tumble dryer cutting out or smelling hot? Safety advice and repairs in Feltham, Hanworth and Hounslow. Fixed price from £75.",
    intro:
      "Dryers contain a cut-out that stops them when they get too hot. If yours keeps switching off, it may be protecting your home. We repair dryers in Feltham, Hatton, Hanworth, Heston and Hounslow.",
    sections: [
      {
        heading: "Do this now if it smells of burning",
        body: [
          "Turn the dryer off, unplug it and leave the door closed. If you see smoke or flames, get out and call 999. Don't restart it to see whether it happens again.",
        ],
      },
      {
        heading: "Why dryers overheat",
        body: [
          "Fluff is the main enemy. It gathers in the filter, then in the ducts and around the motor where you can't see it. A failed fan or thermostat also lets the heat rise. Simply resetting the cut-out leaves the real cause in place.",
        ],
      },
    ],
    photos: [J.boschTumbleDryer],
    guides: ["tumble-dryer-not-heating", "appliance-keeps-tripping-electrics"],
    faqs: [
      { q: "Should I leave a dryer running overnight?", a: "No. Only use it when someone is awake and at home." },
      { q: "How do I check if my dryer has been recalled?", a: "Search the make and model on the government's product recall website, or ask the manufacturer." },
    ],
  },

  // ---------- Southall: large, busy households ----------
  // Its sections are in seo-local.ts.
  "washing-machine-repair/southall": {
    lead: "Washing machine worn out by daily use? Repairs in Southall, Norwood Green and Dormers Wells, with the same fixed price for any drum size.",
    intro:
      "In a big household the washing machine may never get a day off. We repair family-size and standard machines across UB1 and UB2, and we'll tell you honestly when one has reached the end of its life.",
    sections: [],
    job: {
      heading: "A recent job in Southall",
      body: "On 27 December 2026 a customer in UB1 booked on our website because their freestanding Beko washing machine wouldn't spin or drain. We finished the job the same day.",
    },
    photos: [J.amicaWasher, J.aegIntegratedWasher],
    guides: ["washing-machine-shaking", "washing-machine-noisy-when-spinning"],
    faqs: [],
  },
  // ---------- Single pages outside the core towns ----------
  "washing-machine-repair/ealing": {
    lead: "Washing machine and washer dryer repairs in Ealing, W5 and W13. £75 freestanding or £90 integrated, with the price of any part agreed first.",
    intro:
      "Most washing machine faults show themselves at one point in the wash: filling, washing, draining or spinning. Knowing where yours stops tells us which parts to bring to Ealing.",
    sections: [
      {
        heading: "Where in the wash does it stop?",
        body: [
          "At the start, with no water coming in: check the tap behind the machine is open and the hose isn't kinked. If both are fine, the inlet valve or the door lock may have failed.",
          "Halfway, with the drum still: listen for a hum. A motor that hums without turning may have worn brushes or a slipped belt. If it's silent, note any code on the display.",
          "At the end, with wet clothes: the machine probably couldn't empty, so it skipped the spin. Our guide to [a washing machine that won't drain](/guides/washing-machine-not-draining) starts with the filter.",
        ],
      },
      {
        heading: "What it costs in Ealing",
        body: [
          "One fixed price of £75 for a freestanding machine or £90 for an integrated one. There's no extra charge for travel to W5 or W13. If a bigger job needs more labour, we agree that with you before starting.",
          "You choose whether to go ahead with a part once you know its price. If you decide against it, you only pay the fixed price.",
        ],
      },
      {
        heading: "Old machine or new fault?",
        body: [
          "Age matters less than the drum. Turn it by hand with the door open: it should move smoothly and quietly. A pump, lock or set of brushes is worth fitting on a machine with a good drum. A rough, rumbling drum means worn bearings, and that is when a new machine may be better value.",
        ],
      },
    ],
    job: {
      heading: "A recent job in Ealing",
      body: "On 27 December 2026 we repaired an integrated Neff washing machine in W5 with a door that wouldn't open. The customer had booked on our website the day before and chose an afternoon visit.",
    },
    photos: [J.boschIntegratedWasher, J.amicaWasher],
    guides: ["washing-machine-keeps-stopping", "washing-machine-not-filling"],
    faqs: [
      { q: "Do you repair integrated washing machines in Ealing?", a: "Yes, for £90. We remove the cupboard door, slide the machine out, repair it and refit everything." },
      { q: "Which makes do you repair?", a: "All the major ones, including Bosch, Neff, Siemens, Samsung, LG, Hotpoint, Beko and AEG." },
      { q: "Can I book an evening visit?", a: "Call us and we'll tell you what is free. Online, you choose a 3-hour window yourself." },
    ],
  },
  "washing-machine-repair/isleworth": {
    lead: "Leaking, noisy or not spinning? Washing machine repairs across Isleworth, Osterley and Spring Grove (TW7), about 7 miles from our base.",
    intro:
      "A washing machine that has started to leak, bang or smell is giving you a warning. Dealing with it early often means a smaller repair, and it protects your floor as well.",
    sections: [
      {
        heading: "Noises and what they mean",
        body: [
          "A rattle or scrape is often a coin or a hair grip, and it may be sitting in the pump filter. A bang on the spin points to worn shock absorbers, a loose weight or an uneven load. A roar that grows with speed is usually the drum bearings.",
          "Record a few seconds on your phone and send it to us on WhatsApp. It helps more than a description. Our guide to [a washing machine that's noisy when spinning](/guides/washing-machine-noisy-when-spinning) goes through each sound.",
        ],
      },
      {
        heading: "Smell of burning? Stop there",
        body: [
          "Turn the machine off at the socket and don't run it again. A slipping belt, a worn motor or a failing heater can all cause it. Our guide to [a burning smell from a washing machine](/guides/washing-machine-burning-smell) covers what to do next.",
        ],
      },
      {
        heading: "Machines in a tight space",
        body: [
          "If your washing machine is wedged between units, clear the floor in front of it so it can slide out. We check the hoses and the waste pipe while it's out, then level it, because a machine that rocks wears out faster.",
        ],
      },
    ],
    photos: [J.aegIntegratedWasher, J.amicaWasher],
    guides: ["washing-machine-leaking-from-bottom", "washing-machine-shaking"],
    faqs: [
      { q: "How much is a washing machine repair in Isleworth?", a: "£75 freestanding or £90 integrated, covering the visit, diagnosis and labour on most repairs. Parts are extra, and you agree the price before we fit one." },
      { q: "Do you cover Osterley and Spring Grove?", a: "Yes, all of TW7." },
      { q: "Can you come the same day?", a: "Call before 9pm and we aim to. You can also book online for tomorrow and pick a 3-hour window." },
    ],
  },
  "fridge-freezer-repair/southall": {
    lead: "Large or second fridge freezer not coping in Southall? Repairs in UB1 and UB2: £75 freestanding, £90 integrated, £110 American-style.",
    intro:
      "A big household shop can push a fridge to its limit. We repair family-size fridge freezers, tall freezers and American-style models around Southall Broadway, Norwood Green, Dormers Wells and Havelock.",
    sections: [
      {
        heading: "Too full, or faulty?",
        body: [
          "Cold air has to move around the shelves. When large pots and bags cover the vents, one shelf freezes while another stays warm. Clear a hand's width in front of the vents and check again the next day. If it's no better, a fan or sensor may be at fault.",
        ],
      },
      {
        heading: "Hot food and big batches",
        body: [
          "Let cooked food cool a little, split it into shallow tubs and put it in the fridge within two hours. A large hot pan warms everything around it and leaves the motor running for hours.",
        ],
      },
    ],
    photos: [J.americanFridgeFreezer],
    guides: ["fridge-freezing-everything", "american-fridge-not-making-ice"],
    faqs: [
      { q: "What temperature should it be?", a: "Aim for 5°C or below in the fridge and about -18°C in the freezer. A cheap fridge thermometer is more reliable than the dial." },
      { q: "Do you repair separate upright and chest freezers?", a: "Yes. Tell us the type and size when you book." },
    ],
  },
  "oven-cooker-repair/southall": {
    lead: "Electric range cooker or double oven repairs in Southall, Norwood Green and Dormers Wells. Elements, switches and fans, from £75.",
    intro:
      "A cooker that's used for hours every day needs looking after. We repair electric ranges, double ovens and hobs in kitchens across Southall Green, Old Southall, Norwood Green and Mount Pleasant.",
    sections: [
      {
        heading: "What long cooking sessions wear out",
        body: [
          "Heating elements, fan motors and rotary switches take most of the strain. Watch for slower heating, a knob that feels loose or gritty, or a fan that takes time to get going. Getting these looked at early can prevent a complete breakdown.",
        ],
      },
      {
        heading: "Oil, steam and controls",
        body: [
          "Grease and steam can creep behind knobs and touch panels. Use the extractor, wipe spills once the cooker is cool, and spray cleaner on the cloth, never on the panel.",
        ],
      },
    ],
    photos: [J.stovesRangeCooker, J.builtInDoubleOven],
    guides: ["oven-not-heating-grill-works", "oven-smoking"],
    faqs: [
      { q: "Can you repair one oven of a range and leave the rest?", a: "Yes. Each cavity normally has its own parts, so we work only on the faulty one." },
      { q: "Do you work on dual-fuel range cookers?", a: "We don't repair any gas parts. Call us before booking, and we'll tell you if we can help with the electric side." },
    ],
  },
  "dishwasher-repair/southall": {
    lead: "Grinding or humming dishwasher in Southall? We clear pumps and replace worn motors across UB1 and UB2. Fixed £75, or £90 integrated.",
    intro:
      "Dishwashers aren't silent, but grinding, rattling or a loud hum with no splashing isn't right. We track down the noise for homes in Southall Broadway, Havelock, Norwood Green and Featherstone.",
    sections: [
      {
        heading: "Match the sound to the cause",
        body: [
          "Regular tapping: a spray arm hitting a plate or pan. Rearrange the load.",
          "Grinding while emptying: something hard, such as a fruit stone or glass, in the drain pump.",
          "Humming with no water movement: the wash pump may be jammed or worn.",
        ],
      },
      {
        heading: "Heavy pots and pans",
        body: [
          "Scrape off rice, bones and spices before loading, and face pans downward. Place them so both spray arms can still turn freely. Spin each arm by hand before you shut the door.",
        ],
      },
    ],
    photos: [J.hotpointDishwasher, J.integratedDishwasher],
    guides: ["dishwasher-not-cleaning", "dishwasher-not-filling-or-leaking"],
    faqs: [
      { q: "Can I carry on using it while it's noisy?", a: "Not if it grinds. A shard of glass can wreck a pump that would otherwise have been fine." },
      { q: "Do I need to rinse everything first?", a: "No. Scraping is enough, and it saves water." },
    ],
  },
  "tumble-dryer-repair/southall": {
    lead: "Dryer stopping while clothes are still damp? Sensor and heater repairs in Southall, Norwood Green and Havelock. From £75 fixed.",
    intro:
      "Says \"finished\", but the towels are still wet? A sensor dryer decides when to stop by measuring moisture, and it can get this wrong. We repair dryers in Southall Green, Dormers Wells, Norwood Green and Mount Pleasant.",
    sections: [
      {
        heading: "Clean the sensor strips",
        body: [
          "Look inside the drum for two metal strips, often near the door. Fabric softener and dryer sheets leave a film on them. Wipe them with a soft cloth and a little white vinegar, let them dry, and try again.",
        ],
      },
      {
        heading: "Sort the load",
        body: [
          "Heavy cotton and thin shirts dry at different speeds, so mixed loads often end up half damp. Very small loads can fool the sensor too. Dry bedding separately and shake it out halfway through.",
        ],
      },
    ],
    photos: [J.boschTumbleDryer],
    guides: ["tumble-dryer-not-heating"],
    faqs: [
      { q: "Does it dry properly on a timed programme?", a: "Try one. If it does, the heater is working and the sensor is the likely problem." },
      { q: "Clothes come out wet from the washer. Does that matter?", a: "It does. If the washing machine isn't spinning well, even a perfect dryer will struggle." },
    ],
  },

  // ---------- West Drayton ----------
  "washing-machine-repair/west-drayton": {
    lead: "Washing machine running cold in West Drayton or Yiewsley? We test heaters and sensors across UB7. Fixed £75, or £90 for integrated machines.",
    intro:
      "If the clothes come out smelling damp or looking grey, the water may not be heating. We test and repair washing machines around West Drayton, Yiewsley, Harmondsworth and Sipson.",
    sections: [
      {
        heading: "Is it washing cold?",
        body: [
          "Choose a 60°C cotton wash and carefully touch the door glass about half an hour in. It should feel clearly warm. If it's still cold, the heating element, temperature sensor or wiring needs checking.",
        ],
      },
      {
        heading: "When it isn't the heater",
        body: [
          "Quick and eco programmes use cooler water on purpose, so try a standard cycle before deciding there's a fault. Too much detergent, or a drum stuffed full, will also leave marks and residue on clothes.",
        ],
      },
    ],
    photos: [J.boschIntegratedWasher, J.amicaWasher],
    guides: ["washing-machine-keeps-stopping", "appliance-keeps-tripping-electrics"],
    faqs: [
      { q: "Does limescale damage the heater?", a: "It can. Scale coats the element, making it work harder. Follow your manual for descaling." },
      { q: "Can I keep using it on cold washes?", a: "Often, yes. Stop if it trips the electrics, because a failing element can cause that." },
    ],
  },
  "fridge-freezer-repair/west-drayton": {
    lead: "Fridge light on but not cold? Fridge freezer repairs in West Drayton, Yiewsley and Sipson. Fixed prices from £75, diagnosis included.",
    intro:
      "The light comes on, so the fridge has power, but the milk is warm. It's a confusing fault, and one we can test at your home in West Drayton, Yiewsley, Harmondsworth or Longford.",
    sections: [
      {
        heading: "Why the light doesn't prove much",
        body: [
          "The light and the cooling system are separate. A fridge can light up perfectly while the thermostat, control board or compressor does nothing. Showroom or demo mode is another possibility on some models: the display works, but the cooling is switched off.",
        ],
      },
      {
        heading: "A quick check",
        body: [
          "Turn the control to its coldest setting and listen for the motor to start. Look in the manual for a demo, holiday or vacation setting. Put the control back to normal afterwards.",
        ],
      },
    ],
    photos: [J.americanFridgeFreezer],
    guides: ["fridge-not-cooling", "fridge-making-noise"],
    faqs: [
      { q: "The light has stopped but it's still cold. Is that a fault?", a: "It's probably only the bulb, LED or door switch. You can keep using the fridge." },
      { q: "Can a fridge just need more gas?", a: "Not on its own. The system is sealed, so low gas means there's a leak to find first." },
    ],
  },
  "oven-cooker-repair/west-drayton": {
    lead: "Oven locked, flashing or stuck on a timer? Electric oven repairs in West Drayton, Yiewsley and Harmondsworth. Try this check first.",
    intro:
      "After a power cut, many ovens refuse to heat until the clock is set. That catches out plenty of people, so try it before booking a repair in West Drayton, Yiewsley, Harmondsworth or Drayton Garden Village.",
    sections: [
      {
        heading: "Set the clock first",
        body: [
          "If the display is flashing, set the time using the buttons in your manual. Then look for an \"auto\" symbol or the letter A. It means the oven is waiting for a timed programme, and switching to manual should bring it back.",
        ],
      },
      {
        heading: "A key or padlock symbol",
        body: [
          "That is normally the child lock. Hold the lock button for a few seconds, or look up the button combination for your model. If the panel ignores every press, the control board may need testing.",
        ],
      },
    ],
    photos: [J.builtInDoubleOven, J.ceramicHob],
    guides: ["oven-not-heating-grill-works", "oven-keeps-turning-off"],
    faqs: [
      { q: "The timer beeps but the oven works. Do I need a repair?", a: "Not urgently. A worn timer can fail later, though, and on some ovens that stops the heat." },
      { q: "Can you replace just the clock?", a: "On many models, yes. It depends on whether the maker still supplies the part." },
    ],
  },
  "dishwasher-repair/west-drayton": {
    lead: "Dishwasher smells bad or leaves grit on glasses? Cleaning tips and repairs in West Drayton, Yiewsley and Sipson. From £75 fixed.",
    intro:
      "Opening the dishwasher shouldn't make you step back. Bad smells often come from trapped food, but they can also reveal a drainage fault. We repair dishwashers around West Drayton, Yiewsley, Sipson and Longford.",
    sections: [
      {
        heading: "A ten-minute clean",
        body: [
          "Take out the filter and brush it under a warm tap. Wipe along the bottom edge of the door, where the spray never reaches. Then run the hottest programme with nothing inside, using a dishwasher cleaner.",
        ],
      },
      {
        heading: "If the smell comes back",
        body: [
          "Old water could be flowing back from the sink waste. The drain hose should rise up high under the worktop before it goes down to the connection. A weak drain pump can leave stale water behind as well.",
        ],
      },
    ],
    photos: [J.hotpointDishwasher, J.integratedDishwasher],
    guides: ["dishwasher-not-cleaning", "bosch-dishwasher-e24-e25"],
    faqs: [
      { q: "It smells of burning plastic. What should I do?", a: "Turn it off at the wall and check for a lid touching the heater. If you can't find one, don't use the machine until it has been tested." },
      { q: "How often should the filter be cleaned?", a: "Weekly is a good habit if you use the machine every day." },
    ],
  },
  "tumble-dryer-repair/west-drayton": {
    lead: "Dryer says the tank is full when it's empty? Condenser dryer repairs in West Drayton, Yiewsley and Harmondsworth. From £75 fixed.",
    intro:
      "You've emptied the water tank, but the warning light won't go away. That's a common complaint with condenser dryers, and one we can repair in West Drayton, Yiewsley, Harmondsworth and Thorney.",
    sections: [
      {
        heading: "Reseat the tank",
        body: [
          "Take it out, rinse it and slide it back until it stops firmly. Check that the float inside moves freely. A tank that sits slightly out of place can keep the light on.",
        ],
      },
      {
        heading: "When water isn't reaching the tank",
        body: [
          "A small pump lifts water from the bottom of the dryer. Fluff can jam the pump or block its channel, so water stays below and may leak on to the floor. That area needs cleaning out, and sometimes a new pump.",
        ],
      },
    ],
    photos: [J.boschTumbleDryer],
    guides: ["condenser-dryer-not-collecting-water"],
    faqs: [
      { q: "Can I connect the dryer to a drain instead?", a: "Many models allow it with a drain hose kit. Look in the manual for the connection." },
      { q: "How often should I clean the condenser?", a: "Around once a month with regular use, if yours is the removable type. Rinse it and let it dry fully." },
    ],
  },
};

export const localKey = (serviceSlug: string, areaSlug: string) => `${serviceSlug}/${areaSlug}`;
