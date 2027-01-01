// Extra sections and questions for the service + town pages people already find
// in Google Search. Keyed by "service-slug/area-slug". Only add a page here when
// there is something useful to say that the other town pages don't already say.
import type { Faq } from "./seo-pages";

export type LocalExtra = { sections: { heading: string; body: string[] }[]; faqs: Faq[] };

export const LOCAL_EXTRAS: Record<string, LocalExtra> = {
  "washing-machine-repair/hayes": {
    sections: [
      {
        heading: "What a washing machine repair costs in Hayes",
        body: [
          "A freestanding washing machine is £75 and an integrated one is £90. That covers the visit, finding the fault and the labour on most repairs. If a bigger job needs extra labour, we agree the price with you before we start. There is no extra charge for coming to UB3 or UB4.",
          "If the machine needs a part, you get the price of that part before anything is fitted. A blocked pump filter or a trapped coin often needs no part at all. A drain pump, door seal or set of motor brushes does.",
        ],
      },
      {
        heading: "Repair it or replace it?",
        body: [
          "Add the fixed price to the cost of the part, then compare the total with a similar new machine. If the repair comes to less than half the price of a new one and the drum runs quietly, repairing usually makes sense.",
          "Worn drum bearings are the fault to ask about first. On some machines the drum is sealed inside the tub, so the bearings can't be changed on their own and the bigger part costs more. Send us the model number and we can check before the visit.",
        ],
      },
      {
        heading: "Samsung, Bosch, Hotpoint and other makes",
        body: [
          "We repair all the major brands in Hayes, including Samsung, Bosch, Hotpoint, Beko, LG and Indesit. If the display shows a code, tell us what it says when you book. The model number is on a label inside the door or behind the filter flap.",
        ],
      },
    ],
    faqs: [
      { q: "Is it worth getting a washing machine repaired?", a: "Often, yes, if the repair costs less than about half the price of a similar new machine and the drum is in good condition. If it isn't worth fixing, the engineer will say so, and you only pay the fixed price for the visit." },
      { q: "Do you repair Samsung washing machines in Hayes?", a: "Yes. Samsung washing machines and washer dryers are the same fixed price as other makes: £75 freestanding or £90 integrated, with parts priced and agreed first." },
    ],
  },
  "washing-machine-repair/uxbridge": {
    sections: [
      {
        heading: "Booking a washing machine repair in Uxbridge",
        body: [
          "Uxbridge is about 8 miles from our Stanwell base. When you book, send four things: the make, the model number, what the machine is doing and your postcode. The engineer can then bring the parts that fault usually needs.",
          "If water is stuck in the drum, turn the machine off at the socket and leave the door closed. Our guide to [a washing machine that won't drain](/guides/washing-machine-not-draining) shows how to empty it safely through the filter.",
        ],
      },
      {
        heading: "Washer dryers",
        body: [
          "We repair washer dryers as well. If yours washes but leaves clothes wet, tell us whether it still spins fast at the end. Good spinning with no heat points to the drying side. Poor spinning points to the drain or the motor.",
        ],
      },
    ],
    faqs: [
      { q: "My washing machine is noisy. Is it the bearings?", a: "A rumble that gets louder as the drum speeds up often means worn bearings. A rattle or a scrape can be a coin or a bra wire, which is a much simpler job. Send us the model number so we can check whether the bearings can be changed separately." },
      { q: "Should I buy the parts myself before you come?", a: "It's better to wait. A fault can have more than one cause, and parts differ between models that look the same. We find the fault first, then give you the price of the right part." },
    ],
  },
  "washing-machine-repair/ashford": {
    sections: [
      {
        heading: "What a washing machine repair costs in Ashford",
        body: [
          "You pay one fixed price: £75 for a freestanding machine, or £90 for one built in behind a kitchen door. That covers the visit, the diagnosis and the labour on most repairs. We don't add a call-out fee for Ashford, Middlesex.",
          "Not every repair needs a part. A coin in the pump or a blocked filter often doesn't. When one is needed, you hear the price first and decide. Any part we fit has a 60-day warranty.",
        ],
      },
      {
        heading: "Dead, or won't start?",
        body: [
          "Try something else in the same socket. If that doesn't work either, the problem is the socket or the fuse box, not the machine. If the socket is fine, check the fuse in the plug.",
          "If the machine trips the electrics, switch it off at the wall and leave it off until it has been looked at. A heater or motor that has let water in is a common reason, and we test for that safely at the visit.",
        ],
      },
      {
        heading: "Getting it done in one visit",
        body: [
          "We're about two miles away in Stanwell, so Ashford is one of our shortest trips. Send us the make, the model number and what the machine is doing. The model number is usually on a label inside the door.",
          "Call before 9pm and we aim to come the same day. If you'd rather plan ahead, choose a 3-hour window online. Washer dryers are the same fixed price as washing machines.",
        ],
      },
    ],
    faqs: [
      { q: "How much is a washing machine repair in Ashford, Middlesex?", a: "£75 for a freestanding machine or £90 for an integrated one. That covers the visit, diagnosis and labour on most repairs. Parts are extra and you agree the price before we fit one." },
      { q: "Do you repair washer dryers in TW15?", a: "Yes, at the same fixed price as a washing machine. Tell us whether the fault is in the washing or the drying." },
      { q: "How quickly can you get to Ashford?", a: "Our engineers are based about two miles away in Stanwell. Call before 9pm and we aim to visit the same day." },
    ],
  },
  "washing-machine-repair/southall": {
    sections: [
      {
        heading: "Large and heavily used washing machines",
        body: [
          "We repair large-capacity washing machines in Southall at the same fixed price as smaller ones: £75 freestanding or £90 integrated. Machines that run every day tend to wear out the same few parts first: the door seal, drain pump, motor brushes and shock absorbers.",
          "Overloading makes that worse. If the machine bangs or walks across the floor when it spins, try a smaller mixed load first. If it still moves, read our guide to [a washing machine that shakes](/guides/washing-machine-shaking) before you book.",
        ],
      },
      {
        heading: "Stop using it if you see any of these",
        body: [
          "If there is a burning smell or the electrics trip each time it runs, switch the machine off at the socket and call us. If water is near the plug or socket, don't touch them. Turn the power off at the fuse box if you can reach it without standing in water, then call us. For anything else, tell us the make, model and fault, and choose the 3-hour window that suits you.",
        ],
      },
      {
        heading: "Won't spin and won't drain",
        body: [
          "These two faults usually arrive together. Most machines refuse to spin while there is water in the drum, so the cause is often the draining side: a blocked filter, a kinked hose or a worn pump.",
          "Clean the filter first, with a tray and towels ready. If the drum then empties, run a spin on its own. Still full? Our guide to [a washing machine that won't drain](/guides/washing-machine-not-draining) covers the next checks. If it empties but won't turn, see [a washing machine that won't spin](/guides/washing-machine-not-spinning).",
        ],
      },
      {
        heading: "What you pay in Southall",
        body: [
          "You pay one fixed price at the start of the visit: £75 for a freestanding washing machine or £90 for an integrated one. It covers coming to UB1 or UB2, finding the fault and the labour on most repairs.",
          "If a part is needed, the engineer tells you its price and waits for your yes. Say no, and the fixed price is all you pay. Any part we fit has a 60-day warranty.",
        ],
      },
    ],
    faqs: [
      { q: "Can you repair a Beko washing machine in Southall?", a: "Yes. We repair Beko, Samsung, LG, Bosch, Hotpoint, Indesit and other major makes at the same fixed price. Send us the model number from the label inside the door when you book." },
      { q: "My machine is full of water. Should I empty it before you come?", a: "Only if you can do it safely. Switch it off at the socket, let hot water cool, then drain it slowly through the filter into a shallow tray. If you'd rather not, leave the door shut and tell us when you book." },
      { q: "Do you charge more for a large-capacity machine?", a: "No. The fixed price depends on whether the machine is freestanding (£75) or integrated (£90), not on the drum size. Parts are priced separately and agreed first." },
    ],
  },
  "washing-machine-repair/staines-upon-thames": {
    sections: [
      {
        heading: "What a washing machine repair costs in Staines",
        body: [
          "The price is fixed before we set off: £75 freestanding or £90 integrated, with nothing added for travel to TW18. It includes finding the fault and the labour on most repairs. Parts are extra, and we only order one after you have agreed the price.",
          "Paying for a rented flat? Tell us who the invoice is for when you book, and we can send it straight to the landlord or agent.",
        ],
      },
      {
        heading: "Is a built-in machine worth repairing?",
        body: [
          "Count the whole cost of replacing it. A new integrated washing machine has to match the space, the door and the hinges, and someone has to fit it. That makes a pump, door lock or door seal repair better value than it first looks.",
          "A cracked drum or badly worn bearings can tip it the other way. If a new machine is the better choice, the engineer will tell you before you spend anything on parts.",
        ],
      },
      {
        heading: "An error code, or a door that won't open",
        body: [
          "Write the code down before you switch the machine off, because it may not come back straight away. Then turn it off at the socket for a minute and try a short spin. If the same code returns, send it to us with the model number.",
          "A locked door often means there is still water inside, or that the lock has failed. Don't pull on the handle: a broken handle is a second repair. Our guide to [a washing machine door that won't open](/guides/washing-machine-door-wont-open) explains what to try.",
        ],
      },
    ],
    faqs: [
      { q: "How much is a washing machine repair in Staines?", a: "£75 for a freestanding machine and £90 for an integrated one. That covers the visit, finding the fault and the labour on most repairs. Parts are extra and agreed with you first." },
      { q: "Which makes of washing machine do you repair in Staines?", a: "All the major ones, including Bosch, Samsung, Hotpoint, Beko, AEG, LG and Indesit. The make doesn't change the fixed price." },
    ],
  },
  "fridge-freezer-repair/ashford": {
    sections: [
      {
        heading: "Repair or replace a fridge freezer?",
        body: [
          "Fans, thermostats, door seals, defrost heaters and start relays are normally worth replacing. A gas leak is a repair we don't carry out, and a failed compressor is a bigger job, and on an older fridge a new one may be better value. The engineer will tell you which it is before you spend money on parts.",
          "As a rule of thumb, compare the full repair cost with half the price of a similar new fridge. Integrated and American-style models cost more to replace, so they are more often worth repairing.",
        ],
      },
      {
        heading: "Check these before you book",
        body: [
          "Make sure the door closes fully, the vents at the back aren't blocked by food and the temperature dial hasn't been knocked. If the freezer is cold but the fridge is warm, ice may be blocking the air channel. Our guide to [a fridge that isn't cooling](/guides/fridge-not-cooling) goes through each check.",
          "Is the fridge in a garage or outhouse? Many fridge freezers don't work properly in a cold room, because the thermostat stops calling for cooling. Try it indoors, or check the lowest room temperature in the manual, before you pay for a repair.",
        ],
      },
    ],
    faqs: [
      { q: "Is it cheaper to fix a fridge or replace it?", a: "Fixing is usually cheaper when the fault is a fan, thermostat, seal or defrost part. If the compressor has failed or gas has leaked on an older fridge, replacing it can be better value. We tell you before any part is ordered." },
      { q: "Do you repair Samsung fridge freezers in Ashford?", a: "Yes. A freestanding fridge freezer is £75, an integrated one is £90 and an American-style one is £110. Parts are extra and agreed with you first." },
    ],
  },
  "oven-cooker-repair/uxbridge": {
    sections: [
      {
        heading: "Do you need an electrician or an appliance engineer?",
        body: [
          "If the oven has no power and other things on the same circuit are dead too, the problem may be the wiring, the cooker switch or the consumer unit. That is a job for a registered electrician.",
          "If the oven has power but won't heat, heats unevenly, has a noisy fan or trips the electrics only when it is switched on, the fault is more likely inside the oven. That is the work we do: elements, fan motors, thermostats, selector switches and door hinges.",
        ],
      },
      {
        heading: "What an oven repair costs in Uxbridge",
        body: [
          "A freestanding electric cooker is £75 and a built-in oven is £90. The price covers the visit, finding the fault and the labour on most repairs. If a new element or fan is needed, you get the price of the part first.",
          "If the grill still works but the oven doesn't heat, the fan element is a common cause. See our guide to [an oven that won't heat when the grill works](/guides/oven-not-heating-grill-works).",
        ],
      },
    ],
    faqs: [
      { q: "Can an electrician repair an oven?", a: "An electrician can check the cooker circuit, switch and connection. Faults inside the oven, such as a failed element, fan or thermostat, are normally repaired by an appliance engineer who can get the right parts." },
      { q: "Is it worth getting an oven repaired?", a: "Usually, if it needs an element, fan motor or thermostat and the rest of the oven is in good condition. A new built-in oven also has to be fitted, so include that cost when you compare." },
    ],
  },
};

export const findLocalExtra = (serviceSlug: string, areaSlug: string): LocalExtra | undefined =>
  LOCAL_EXTRAS[`${serviceSlug}/${areaSlug}`];
