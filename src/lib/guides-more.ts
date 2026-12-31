import type { GuidePage } from "./seo-brands";

// Fault guides added in December 2026, for faults the first set didn't cover.
// Before adding another, check GUIDES in seo-brands.ts and BLOG_POSTS for the same
// fault, so two of our pages don't compete for the same search.
const published = "2026-12-25";
const price = (appliance: string) =>
  `Our fixed repair price is £75 for a freestanding ${appliance} and £90 for an integrated one. Parts cost extra, and we tell you the price before we fit anything.`;

export const MORE_GUIDES: GuidePage[] = [
  {
    slug: "washing-machine-wont-turn-on",
    title: "Washing Machine Won't Turn On? What to Check First",
    description:
      "Washing machine dead, or lights on but it won't start? Check the socket, fuse, door and child lock first, then see which fault is most likely.",
    h1: "Washing machine won't turn on or start",
    lead: "First work out which problem you have. A machine with no lights at all has a power problem. A machine that lights up but won't start is usually waiting for something, such as the door or a delay timer.",
    service: "washing-machine-repair",
    safety: "Don't keep resetting a fuse box switch that trips when you plug the machine in. Unplug it and leave it off until it has been checked.",
    published,
    sections: [
      { heading: "1. No lights at all", body: [
        "Plug something else, such as a lamp, into the same socket. If that doesn't work either, the problem is the socket or the fuse box, not the machine. If the lamp works, try a new 13 amp fuse in the washing machine's plug.",
        "Integrated machines are often plugged in inside the next cupboard or switched from a wall switch above the worktop. Check it hasn't been knocked off.",
      ] },
      { heading: "2. Lights on, but it won't start", body: [
        "Open the door and shut it again firmly until it clicks. Look for a sock or sleeve caught in the seal. The machine will not start until it knows the door is locked.",
        "Then look at the display for a key symbol, which means the child lock is on, or a clock or hours, which means a delayed start is set. Your manual shows how to clear both. On many machines you hold the button for a few seconds.",
      ] },
      { heading: "3. Restart the machine", body: [
        "Switch it off at the wall for about five minutes, then switch it back on and choose a short programme. This clears a control that has frozen.",
      ] },
      { heading: "When to call an engineer", body: [
        "If the socket and fuse are fine and it is still dead, the usual causes are the on/off switch, the mains filter, damaged wiring or the control board. If it lights up but the door never clicks, the door lock has probably failed.",
        price("machine"),
      ] },
    ],
    faqs: [
      { q: "Why does my washing machine have power but not start?", a: "Usually the door isn't locking, the child lock is on, or a delayed start is set. If none of those apply, the door lock or the control board may be faulty." },
      { q: "Can a fuse stop a washing machine working?", a: "Yes. A blown 13 amp fuse in the plug leaves the machine completely dead. If a new fuse blows too, stop and have the machine checked." },
    ],
  },
  {
    slug: "washing-machine-not-filling",
    title: "Washing Machine Not Filling With Water? Easy Checks",
    description:
      "Washing machine not filling, or filling very slowly? How to check the tap, hose and inlet filter, and the faults that need an engineer.",
    h1: "Washing machine not filling with water",
    lead: "If the machine starts, hums or clicks but no water comes in, check the water supply before you suspect the machine. The tap, the hose and a small filter cause many of these calls.",
    service: "washing-machine-repair",
    safety: "Turn the water tap off and unplug the machine before you unscrew a hose. Keep a towel and bowl ready.",
    published,
    sections: [
      { heading: "1. Check the tap and the hose", body: [
        "Find the tap the machine's hose is screwed to, often under the sink, and make sure it is fully open. It may have been turned off for other work. Check the kitchen cold tap runs with normal pressure too.",
        "Then look along the hose for a kink, especially if the machine has just been pushed back against the wall.",
      ] },
      { heading: "2. Clean the inlet filter", body: [
        "With the tap off, unscrew the hose from the back of the machine. There is a small mesh filter inside the inlet. Ease it out gently with pliers, rinse off any grit or limescale, and put it back.",
        "Screw the hose on by hand, turn the tap on and look for drips before you push the machine back.",
      ] },
      { heading: "3. Is it filling and emptying at once?", body: [
        "If you hear water running in and straight out again, the end of the drain hose may be too low or pushed too far down the waste pipe, so the water siphons out. The hose should loop up high before it goes into the waste.",
      ] },
      { heading: "When to call an engineer", body: [
        "If water reaches the machine and the filter is clean, the inlet valve, the water level sensor or the door lock is the likely fault. A tripped anti-flood hose also stops the water and needs replacing.",
        price("machine"),
      ] },
    ],
    faqs: [
      { q: "Why is my washing machine filling so slowly?", a: "A partly closed tap, a kinked hose, low water pressure or a blocked inlet filter are the usual causes." },
      { q: "Why is no water coming through the detergent drawer?", a: "Either water isn't reaching the machine or the inlet valve isn't opening. Check the tap, hose and filter first." },
    ],
  },
  {
    slug: "washing-machine-not-heating",
    title: "Washing Machine Not Heating? How to Tell and Fix It",
    description:
      "Clothes coming out cold or not clean? How to tell if your washing machine is heating the water, and which parts usually fail when it isn't.",
    h1: "Washing machine not heating the water",
    lead: "Modern machines use so little water that the door can feel cool on a normal wash. A simple test tells you whether the machine is really failing to heat.",
    service: "washing-machine-repair",
    published,
    sections: [
      { heading: "1. Test it on a hot wash", body: [
        "Run a 60°C cotton programme, not an eco or quick one, with nothing in the drum. After about half an hour, carefully touch the door glass. It should feel clearly warm. If it is still cold, the water isn't being heated.",
        "Eco programmes wash for longer at a lower temperature to save power, so a cool door on an eco wash does not mean there is a fault.",
      ] },
      { heading: "2. Other signs", body: [
        "Greasy marks that no longer wash out, powder left on clothes and a musty smell all fit with a machine that has stopped heating. Some machines stop part way through or show an error code instead.",
      ] },
      { heading: "3. What has usually failed", body: [
        "The heating element is the most common cause. Limescale builds up on it, and many homes around West London have hard water. The temperature sensor, the wiring to the heater or the control board can also be at fault.",
        "An element can trip the electrics when it fails. If that is happening, see our guide to an [appliance that keeps tripping the electrics](/guides/appliance-keeps-tripping-electrics).",
      ] },
      { heading: "When to call an engineer", body: [
        "The heater is a mains part inside the machine, so this isn't a job to try at home. We test the element, sensor and wiring to find out which one has failed.",
        price("machine"),
      ] },
    ],
    faqs: [
      { q: "Can I keep using a washing machine that isn't heating?", a: "If it finishes its cycle, isn't tripping the electrics and shows no error, cold washes will still work. Stop using it if it trips the power or smells of burning." },
      { q: "Do washing machines heat their own water?", a: "Most machines sold in the UK take in cold water only and heat it themselves, so a failed heater means every wash is cold." },
    ],
  },
  {
    slug: "washing-machine-burning-smell",
    title: "Washing Machine Smells of Burning? What to Do Now",
    description:
      "Burning smell from your washing machine? What to do straight away, what a rubber or electrical smell means, and when it is safe to use again.",
    h1: "Washing machine smells of burning",
    lead: "Stop the machine first and work out the cause afterwards. The type of smell gives a good clue: hot rubber usually means the belt, and a sharp plastic or fishy smell points to something electrical.",
    service: "washing-machine-repair",
    safety: "Switch the machine off at the wall and unplug it if you can do so safely. If you see smoke or flames, leave the room, shut the door, get everyone out and call 999.",
    published,
    sections: [
      { heading: "1. A smell of hot rubber", body: [
        "This is often the drive belt slipping. It can happen when the drum is overloaded or something is stopping it turning. With the machine unplugged, turn the empty drum by hand. If it is stiff or jams, don't run it again.",
      ] },
      { heading: "2. A sharp, electrical or fishy smell", body: [
        "This can come from the motor, the wiring, the control board or even the plug. Look at the plug and socket. If either is brown, melted or was hot to touch, don't use that socket. A damaged socket is a job for an electrician.",
      ] },
      { heading: "3. A new machine", body: [
        "A faint warm smell in the first few washes can be normal as new parts heat up for the first time. It should fade quickly. A strong smell, or any smoke, is not normal, so contact the shop or maker while it is under guarantee.",
      ] },
      { heading: "When to call an engineer", body: [
        "Book a repair for any burning smell that isn't from a brand new machine, and leave it unplugged until we have seen it. Tell us what it smelled like and what the machine was doing at the time.",
        price("machine"),
      ] },
    ],
    faqs: [
      { q: "Is it safe to use a washing machine that smells of burning?", a: "No. Unplug it and don't use it again until the cause has been found." },
      { q: "Can overloading cause a burning smell?", a: "Yes. A heavy load can make the belt slip and the motor overheat. If the smell comes back with a normal load, there is a fault." },
    ],
  },
  {
    slug: "washer-dryer-not-drying",
    title: "Washer Dryer Not Drying? Causes and Simple Checks",
    description:
      "Washer dryer leaving clothes wet? Why the drying load is smaller than the wash load, the checks to make first, and the parts that fail.",
    h1: "Washer dryer not drying the clothes",
    lead: "A washer dryer can dry only part of what it can wash, so a full wash load will usually come out damp. Rule that out first, then check for fluff and a drain problem.",
    service: "washing-machine-repair",
    safety: "Let the drum cool before you reach inside. Drying programmes leave metal parts hot.",
    published,
    sections: [
      { heading: "1. Halve the load", body: [
        "Look in the manual for two weights: one for washing and a smaller one for drying. Take out about half the clothes after the wash and dry the rest on their own. If they dry properly, the machine is fine.",
      ] },
      { heading: "2. Check the spin and the drain", body: [
        "Clothes that are dripping wet after the wash will never dry in the normal time. Choose the fastest spin the fabric allows. If water is left in the drum, follow our guide to a [washing machine that is not draining](/guides/washing-machine-not-draining).",
      ] },
      { heading: "3. Clear the fluff and check the tap", body: [
        "Most washer dryers have no fluff filter to empty, so fluff ends up in the pump filter and door seal. Clean both. Many models also use cold water to cool the steam while drying, so the water tap has to stay on.",
      ] },
      { heading: "When to call an engineer", body: [
        "If a small load comes out wet and cold, the drying heater, its safety cut-out or the fan has probably failed. If it is hot but still wet, the air path may be blocked with fluff.",
        price("washer dryer"),
      ] },
    ],
    faqs: [
      { q: "Why are clothes damp after the dry cycle?", a: "The load is usually too big for drying. If half a load is still damp, look for a poor spin, fluff or a failed heater or fan." },
      { q: "Why does my washer dryer use water when drying?", a: "Many models run cold water through the machine to turn the steam back into water. It is normal on those models." },
    ],
  },
  {
    slug: "freezer-icing-up",
    title: "Freezer Icing Up? Where the Ice Is Tells You Why",
    description:
      "Thick ice in your freezer? See what ice around the door, on the back wall or on the floor means, how to defrost safely and when to call us.",
    h1: "Freezer icing up: what the ice is telling you",
    lead: "Ice forms when damp air gets in, or when a frost-free freezer stops clearing its own frost. Look at where the ice is before you defrost, because that tells you which it is.",
    service: "fridge-freezer-repair",
    safety: "Never chip ice off with a knife or use a heater to melt it. You can puncture the cooling pipes, and that often can't be repaired economically.",
    published,
    sections: [
      { heading: "1. Ice around the door or the top drawers", body: [
        "Warm air is getting in. Check that no drawer or packet is stopping the door closing, then wipe the rubber seal and look for splits. Shut a strip of paper in the door: if it slides out easily, the seal isn't gripping there.",
      ] },
      { heading: "2. Ice or snow on the back wall", body: [
        "On a frost-free model the back wall should stay clear. Thick frost there means the automatic defrost isn't working, and the fridge above often gets warm too. The defrost heater, sensor or fan needs testing.",
        "On an older freezer that isn't frost-free, some ice is normal. Defrost it when the ice is about half a centimetre thick.",
      ] },
      { heading: "3. A sheet of ice at the bottom", body: [
        "Water from defrosting should run away through a small drain. If the drain blocks, the water freezes on the floor of the freezer instead. A full defrost often clears it.",
      ] },
      { heading: "4. How to defrost it", body: [
        "Move the food to a cool box, unplug the freezer, prop the door open and put towels down. Give a frost-free model a full day, because ice hides behind the back panel. Dry it, switch it on and wait until it is cold before you put food back.",
      ] },
      { heading: "When to call an engineer", body: [
        "If thick ice comes back within a few weeks and the door seals well, there is a fault in the defrost system.",
        "Our fixed repair price is £75 for a freestanding fridge or freezer, £90 for an integrated one and £110 for an American-style fridge freezer. Parts cost extra, and we tell you the price first.",
      ] },
    ],
    faqs: [
      { q: "Should a frost-free freezer have ice in it?", a: "No. A light dusting after the door has been open can happen, but thick ice means the seal or the defrost system has a problem." },
      { q: "Does ice make a freezer use more electricity?", a: "Yes. Ice acts as a blanket over the cooling parts, so the freezer has to run for longer." },
    ],
  },
  {
    slug: "freezer-not-working-in-garage",
    title: "Freezer Stopped Working in the Garage? Cold Weather Causes",
    description:
      "Freezer in the garage stopped freezing in cold weather? It may not be broken. How to tell, what to do with the food and when to book a repair.",
    h1: "Why has my freezer stopped working in the garage?",
    lead: "If a fridge freezer in your garage stops freezing in cold weather, it may not be broken. When the garage is as cold as the fridge, the appliance can switch its cooling off. The fridge stays cold, but the freezer slowly warms up.",
    service: "fridge-freezer-repair",
    safety: "Don't put a heater next to the appliance or cover it with blankets to keep it warm. Both are a fire risk. Switch it off at the wall if it trips the electrics or smells of burning.",
    published: "2026-12-26",
    sections: [
      { heading: "Why the cold stops it", body: [
        "Many fridge freezers have one thermostat, usually in the fridge half. It turns the cooling on when the fridge gets warm. In a garage at 3°C the fridge never gets warm, so the cooling hardly runs, and the freezer needs that cooling to stay at -18°C.",
        "A separate freezer, such as a chest freezer, has its own thermostat set to about -18°C. It normally keeps going in the cold, so if yours has stopped, a fault is more likely.",
      ] },
      { heading: "1. Check the climate class", body: [
        "Look for the letters SN, N, ST or T on the label inside the fridge or in the manual. They show the room temperatures it was made for. SN starts at 10°C. N and the warmer classes start at about 16°C. An unheated garage can fall below both in winter.",
        "Some models can work in colder rooms than their class shows, so check the manual for yours.",
      ] },
      { heading: "2. Work out if it's the cold or a fault", body: [
        "The cold is more likely if it's a fridge freezer, the trouble started when the weather turned cold, and the fridge is cold but the freezer is warm.",
        "A fault is more likely if it's just as bad on a mild day, there is no light or sound at all, it clicks or trips the electrics, or ice has built up on the back wall inside a frost-free freezer. Our guide to a [freezer that keeps icing up](/guides/freezer-icing-up) covers the ice.",
      ] },
      { heading: "3. What to do now", body: [
        "Move the food to another freezer or a cool box. Then check the plug, the socket and the fuse box, because a garage socket can trip without you noticing. Check the door closes fully and the seal isn't split.",
        "If you can, move the appliance somewhere above 10°C. Keep it upright, and let it stand for as long as the manual says before you switch it on. Give it 24 hours, then check the freezer with a thermometer. It should be about -18°C.",
      ] },
      { heading: "4. Is the food safe?", body: [
        "Food that is still frozen solid can go straight into another freezer. Once food has fully defrosted, GOV.UK advice is to use it within 24 hours. You can freeze it again after you have cooked it, then reheat it only once.",
        "If you don't know how long the food has been warm, throw it away.",
      ] },
      { heading: "If it has to live in the garage", body: [
        "Choose a separate freezer, or a fridge freezer whose maker says it can be used in a garage or outbuilding. Ask for the lowest room temperature it can work in, and check that the guarantee covers a garage.",
      ] },
      { heading: "When to call an engineer", body: [
        "Book a repair if it still isn't freezing after 24 hours in a warmer room, or if you see any of the fault signs above. If the freezer is fine but the fridge is warm, read our guide to a [fridge that's not cooling](/guides/fridge-not-cooling).",
        "Our fixed repair price is £75 for a freestanding fridge freezer, £90 for an integrated one and £110 for an American-style model. That covers the visit, finding the fault and the labour on most repairs. Parts cost extra, and we tell you the price before we fit anything.",
        "When you call or WhatsApp 07827 045534, tell us it's in a garage and send a photo of the model label.",
      ] },
    ],
    faqs: [
      { q: "Can I keep a fridge freezer in the garage?", a: "Only if its maker says it can work at the temperatures your garage reaches. Many are made for rooms of 10°C or warmer." },
      { q: "Will my freezer work again when the weather warms up?", a: "If the cold was the only problem, usually yes. If it still doesn't freeze in a mild room, it needs checking." },
      { q: "Does a chest freezer work in a cold garage?", a: "Usually, because its thermostat measures the freezer itself. Still check the manual for the lowest room temperature." },
      { q: "Do I pay for the visit if it was only the cold?", a: "Yes. The fixed price covers the visit and finding the cause, so try the appliance in a warmer room first if you can." },
    ],
  },
  {
    slug: "fridge-freezer-beeping",
    title: "Fridge Freezer Beeping? How to Stop It and Why",
    description:
      "Fridge freezer beeping or the alarm light flashing? What the door and temperature alarms mean, how to stop the noise and when it is a fault.",
    h1: "Fridge freezer beeping: what the alarm means",
    lead: "Beeping is a warning, and nearly always means one of two things: a door is open or the freezer has become too warm. Check both before you silence it.",
    service: "fridge-freezer-repair",
    published,
    sections: [
      { heading: "1. Check the doors", body: [
        "Open and shut every door and drawer firmly. A jar, a full drawer or ice on the seal can hold a door open by a few millimetres, which is enough to set off the alarm. If the beeping stops when you press the door, the seal or the door switch needs attention.",
      ] },
      { heading: "2. Check the temperature", body: [
        "The freezer should be about -18°C and the fridge 5°C or below. An alarm is normal for a while after a big shop, a power cut or first switching it on. Keep the doors shut and give it a few hours to recover.",
        "Press the alarm button to stop the sound. The light usually stays on until the freezer is cold again.",
      ] },
      { heading: "3. Is the food safe?", body: [
        "If the freezer has warmed up, check the food before you rely on it. Don't refreeze raw food that has thawed. If you're not sure how long it was warm, throw it away.",
      ] },
      { heading: "When to call an engineer", body: [
        "If the alarm keeps coming back with the doors shut, the freezer isn't getting cold enough or a sensor is giving a wrong reading. See our guide to a [fridge that is not cooling](/guides/fridge-not-cooling).",
        "Our fixed repair price is £75 for a freestanding fridge or freezer, £90 for an integrated one and £110 for an American-style fridge freezer. Parts cost extra, and we tell you the price first.",
      ] },
    ],
    faqs: [
      { q: "How do I stop my fridge freezer beeping?", a: "Shut every door firmly, then press the alarm button. If it starts again, check that the freezer is really cold." },
      { q: "Why does it beep when the door is closed?", a: "Either the freezer is too warm, or the door switch or a temperature sensor is faulty." },
    ],
  },
  {
    slug: "induction-hob-beeping",
    title: "Induction Hob Beeping or Not Heating? What to Check",
    description:
      "Induction hob beeping, locked or not heating the pan? Quick checks for spills, pans, the child lock and power, and signs of a real fault.",
    h1: "Induction hob beeping or not heating",
    lead: "Induction hobs are fussy about pans and very sensitive to water on the controls. Most beeping stops with a dry cloth, and most cold rings turn out to be the wrong pan.",
    service: "oven-cooker-repair",
    safety: "Stop using the hob if the glass is cracked. Switch it off at the cooker switch on the wall, because liquid can reach live parts through a crack.",
    published,
    sections: [
      { heading: "1. Dry and clear the controls", body: [
        "Water, grease, a cloth or a pan handle on the touch controls looks like a finger to the hob. Move everything off, wipe the panel dry and wait a few seconds.",
      ] },
      { heading: "2. Test the pan", body: [
        "Hold a fridge magnet to the bottom of the pan. If it doesn't stick firmly, the pan won't work on induction. The pan also needs a flat base that is about the size of the ring. A flashing pan symbol or a 'U' often means the hob can't find a suitable pan.",
      ] },
      { heading: "3. Check the lock and the timer", body: [
        "A key symbol, 'L' or 'Lo' usually means the child lock is on. Most hobs unlock when you hold the key button for a few seconds. A single long beep can also be the timer finishing.",
      ] },
      { heading: "4. Restart it", body: [
        "Turn the hob off at the cooker switch on the wall or at the fuse box for about five minutes, then try again. If it shows an error code, write it down. Our article on [hob error codes](/blog/induction-hob-error-codes-christmas-chiswick) explains the common ones.",
      ] },
      { heading: "When to call an engineer", body: [
        "Book a repair if it won't heat a pan that a magnet sticks to, if one side is dead, or if the same code comes back. The cooling fan, the power board or a coil is the usual cause.",
        "Our fixed repair price is £75 for a freestanding cooker and £90 for a built-in hob or oven. Parts cost extra, and we tell you the price first.",
      ] },
    ],
    faqs: [
      { q: "Why does my induction hob beep with nothing on it?", a: "Water or grease on the touch controls is the usual reason. Wipe the panel dry. If it still beeps, restart it at the wall switch." },
      { q: "Why does my induction hob say it can't find a pan?", a: "The pan isn't magnetic, is too small for the ring or isn't in the middle. If good pans fail on one ring only, that ring may be faulty." },
    ],
  },
  {
    slug: "dishwasher-not-draining",
    title: "Dishwasher Not Draining? How to Clear It Safely",
    description:
      "Dirty water left in the bottom of your dishwasher? How to clean the filter, check the hose and sink waste, and tell if the pump has failed.",
    h1: "Dishwasher not draining: how to clear it",
    lead: "A little clean water under the filter is normal. A pool of dirty water is not, and it usually means something is blocked between the filter and the sink waste.",
    service: "dishwasher-repair",
    safety: "Unplug the dishwasher or switch it off at the wall first, and wear thick gloves. Broken glass often collects under the filter.",
    published,
    sections: [
      { heading: "1. Empty it and clean the filter", body: [
        "Scoop the water out with a cup and a sponge. Twist out the round filter in the floor of the machine, rinse it under a hot tap and brush the mesh. Pick any bones, glass or labels out of the hole underneath.",
      ] },
      { heading: "2. Check the sink waste", body: [
        "Most dishwashers drain into the pipe under the kitchen sink. If the sink is slow to empty as well, the blockage is there. If the dishwasher is new, or the sink has just been fitted, check that the blanking cap was removed from the waste connection.",
      ] },
      { heading: "3. Check the drain hose", body: [
        "Look for a kink or a squashed section behind the machine. The hose should rise up close to the worktop before it drops to the waste, so sink water can't run back in.",
      ] },
      { heading: "4. Run a rinse", body: [
        "Put the filter back properly, run the shortest rinse programme and listen near the end. A steady rush of water into the sink waste means it is clear. A hum with no water suggests a jammed pump. Silence suggests the pump isn't running.",
      ] },
      { heading: "When to call an engineer", body: [
        "Call us if it still won't empty after these checks, or if it shows a drain code. On a Bosch, see our guide to [E24 and E25](/guides/bosch-dishwasher-e24-e25).",
        price("dishwasher"),
      ] },
    ],
    faqs: [
      { q: "Is it normal to have water in the bottom of a dishwasher?", a: "A small amount of clean water in the well under the filter is normal. Water above the filter, or dirty water, means it hasn't drained." },
      { q: "Can I use drain cleaner in a dishwasher?", a: "No. It can damage the seals and hoses, and it is dangerous for anyone who opens the machine afterwards." },
    ],
  },
  {
    slug: "dishwasher-not-drying",
    title: "Dishwasher Not Drying or Heating? Causes and Fixes",
    description:
      "Dishes wet or cold at the end of the cycle? How rinse aid, eco programmes and loading affect drying, and how to spot a failed heater.",
    h1: "Dishwasher not drying or not heating",
    lead: "Wet plates don't always mean a fault. Plastic never dries well and eco programmes finish cooler. Cold, greasy plates are different, and usually mean the water isn't being heated.",
    service: "dishwasher-repair",
    published,
    sections: [
      { heading: "1. Top up the rinse aid", body: [
        "Rinse aid helps water run off the dishes instead of sitting in drops. Fill the dispenser even if you use all-in-one tablets, and turn the dose up by one if the glasses are still wet.",
      ] },
      { heading: "2. Change how you unload", body: [
        "When the programme ends, open the door a little and leave it for 15 minutes to let the steam out. Empty the bottom rack first so water in the cup bases doesn't drip on the plates. Tilt mugs and bowls when you load them.",
      ] },
      { heading: "3. Test the heating", body: [
        "Run the hottest programme and open the door carefully as soon as it finishes. Stand back, because the steam is hot. If there is no steam and everything is cold, the machine isn't heating.",
        "Cold water also leaves tablets half dissolved and grease on the plates. Our guide to a [dishwasher that is not cleaning](/guides/dishwasher-not-cleaning) covers the other causes of that.",
      ] },
      { heading: "When to call an engineer", body: [
        "If the hottest programme finishes cold, the heater, the temperature sensor or the wash pump needs testing. On many newer machines the heater is built into the pump.",
        price("dishwasher"),
      ] },
    ],
    faqs: [
      { q: "Why does plastic stay wet in the dishwasher?", a: "Plastic doesn't hold heat, so the water on it doesn't evaporate as it does from china and glass. It isn't a fault." },
      { q: "Do dishwashers have a drying element?", a: "Many don't. They heat the last rinse and let the hot dishes dry themselves, so a failed heater means wet dishes too." },
    ],
  },
  {
    slug: "tumble-dryer-wont-start",
    title: "Tumble Dryer Won't Start or Drum Not Turning?",
    description:
      "Tumble dryer dead, humming or running with a still drum? How to tell a power problem from a door switch, a snapped belt or a motor fault.",
    h1: "Tumble dryer won't start or the drum won't turn",
    lead: "Listen when you press start. Silence, a hum and a motor that runs with a still drum each point to a different fault.",
    service: "tumble-dryer-repair",
    safety: "Unplug the dryer before you turn the drum by hand or reach inside. If it hums but doesn't turn, don't keep pressing start, because the motor can overheat.",
    published,
    sections: [
      { heading: "1. Nothing happens at all", body: [
        "Test the socket with another appliance and try a new 13 amp fuse in the plug. A dryer uses a lot of power, so plug it straight into the wall and never into an extension lead.",
        "Then shut the door firmly, empty the water tank and push it fully home, and check the child lock and delayed start.",
      ] },
      { heading: "2. The motor runs but the drum is still", body: [
        "With the dryer unplugged, turn the drum by hand. If it spins very freely with no resistance, the drive belt has probably snapped. Many dryers have a switch that stops the motor as well when the belt breaks.",
      ] },
      { heading: "3. It hums but won't turn", body: [
        "The drum may be overloaded or jammed. Take the clothes out and try again once. If an empty dryer still hums, the motor or its starting capacitor is the likely fault.",
      ] },
      { heading: "When to call an engineer", body: [
        "Book a repair for a snapped belt, a humming motor or a dryer that stays dead on a socket that works. Tell us which of the three it is and we'll know what to look for.",
        price("dryer"),
      ] },
    ],
    faqs: [
      { q: "How do I know if my tumble dryer belt has snapped?", a: "Unplug it and turn the drum by hand. If it turns with almost no resistance, the belt has probably gone." },
      { q: "Is it worth replacing a tumble dryer belt?", a: "Usually, yes, if the rest of the dryer is in good order. The engineer will check the rollers and motor at the same time and tell you if it isn't." },
    ],
  },
  {
    slug: "tumble-dryer-burning-smell",
    title: "Tumble Dryer Smells of Burning? What to Do First",
    description:
      "Burning smell from your tumble dryer? Switch it off first. Then see how fluff, oily clothes, the belt and the motor can cause the smell.",
    h1: "Tumble dryer smells of burning",
    lead: "Take this one seriously. Fluff burns easily and dryers get hot, so stop the dryer at the first burning smell and don't use it again until you know the cause.",
    service: "tumble-dryer-repair",
    safety: "Switch it off at the wall and unplug it. If there is smoke or fire, don't open the dryer door. Get everyone out, close the room door and call 999.",
    published,
    sections: [
      { heading: "1. Check for a safety recall", body: [
        "Some dryers sold in the UK have been recalled because of a fire risk. Look up your make and model on the maker's website. If it is recalled, leave it unplugged, don't use it, and contact the maker. The model number is usually inside the door.",
      ] },
      { heading: "2. Clean out the fluff", body: [
        "Once it is cool and unplugged, empty the fluff filter and wipe around its slot. On a condenser dryer, clean the condenser too. On a vented dryer, check the hose isn't squashed or full of fluff and that the outside vent is clear.",
      ] },
      { heading: "3. Think about what was in the load", body: [
        "Clothes, towels or cloths with cooking oil, massage oil or cleaning fluids on them can heat up and catch fire, even after washing. Don't tumble dry them. Always let the cool-down part of the programme finish.",
      ] },
      { heading: "4. What else it can be", body: [
        "A rubber smell suggests a worn or slipping belt. A sharp electrical smell suggests the motor, wiring or plug. Fluff can also collect inside the casing, where you can't reach it.",
      ] },
      { heading: "When to call an engineer", body: [
        "If it smells of burning after cleaning, or the smell was electrical, leave it unplugged and book a repair.",
        price("dryer"),
      ] },
    ],
    faqs: [
      { q: "Can I leave a tumble dryer on overnight?", a: "Fire services advise against it. Run it only when you are at home and awake." },
      { q: "How often should I clean the fluff filter?", a: "After every load. Clean the condenser as often as your manual says, and more if the dryer is used every day." },
    ],
  },
  {
    slug: "microwave-not-heating",
    title: "Microwave Not Heating Food? Safe Checks to Make",
    description:
      "Microwave runs but the food stays cold? The settings to check, a simple water test, why you must never open the case, and what usually fails.",
    h1: "Microwave runs but doesn't heat",
    lead: "If the light is on and the plate turns but the food stays cold, check the settings and do the water test below. After that it is an engineer's job, because the parts that make the heat are dangerous to touch.",
    service: "microwave-repair",
    safety: "Never take the cover off a microwave. Parts inside can hold a dangerous electric charge even after it has been unplugged.",
    published,
    sections: [
      { heading: "1. Check the settings", body: [
        "Make sure it isn't on defrost, a low power level, the kitchen timer or demo mode. On a combination microwave, check it is on microwave and not on grill or oven only.",
      ] },
      { heading: "2. Do the water test", body: [
        "Put a mug of cold water in the microwave and heat it on full power for one minute. The water should be clearly warmer. Take it out with care. If it is still cold, the microwave isn't producing heat.",
      ] },
      { heading: "3. Check the door", body: [
        "Look for food on the door edges and catches, and wipe them clean. Stop using the microwave if the door is bent, cracked, loose or doesn't close properly.",
      ] },
      { heading: "When to call an engineer", body: [
        "The usual causes are a door switch, the high-voltage fuse or diode, or the magnetron, which is the part that makes the microwaves. Built-in and combination models are often worth repairing. If a cheap freestanding one isn't, we'll say so.",
        "Our fixed repair price is £75 for a freestanding microwave and £90 for a built-in or combination one. Parts cost extra, and we tell you the price first.",
      ] },
    ],
    faqs: [
      { q: "Why does my microwave light up but not heat?", a: "The light, fan and plate run separately from the part that makes the heat. They can all work when the magnetron, its power supply or a door switch has failed." },
      { q: "Can I repair a microwave myself?", a: "No. The high-voltage parts can give a fatal shock even when it is unplugged. Leave the cover on." },
    ],
  },
  {
    slug: "microwave-sparking-or-plate-not-turning",
    title: "Microwave Sparking or Plate Not Turning? What to Do",
    description:
      "Sparks inside your microwave, or a plate that won't turn? What to check yourself, what is safe to clean, and when to stop using it.",
    h1: "Microwave sparking or the plate not turning",
    lead: "Sparks mean you should stop it straight away. A plate that won't turn is less urgent, and is often just out of place. Here is how to deal with each.",
    service: "microwave-repair",
    safety: "If it sparks, press stop and unplug it. If something is burning inside, keep the door shut, switch it off at the wall and let it go out. Never take the cover off.",
    published,
    sections: [
      { heading: "1. Look for metal", body: [
        "Foil, a spoon, a wire tie or a plate with a gold or silver rim will all spark. Take it out, and try again with a mug of water. If there are no more sparks, that was the cause.",
      ] },
      { heading: "2. Clean the inside", body: [
        "Baked-on food can spark too. On one inside wall there is a thin, card-like panel that covers the opening where the microwaves come in. Wipe it gently. If it is burnt or has a hole, stop using the microwave until the right replacement is fitted.",
      ] },
      { heading: "3. Look for damaged paint", body: [
        "Bare metal, rust or bubbling paint inside will keep sparking. Don't cover it with ordinary paint. Ask us whether it can be repaired or is better replaced.",
      ] },
      { heading: "4. The plate won't turn", body: [
        "Lift out the glass plate and the ring with small wheels, wash off any crumbs and grease, and put them back. The plate must sit on the shaped piece in the middle. Some built-in models have no turning plate at all, and that is normal.",
        "If the middle piece doesn't turn with nothing on it, the small motor under it has probably failed.",
      ] },
      { heading: "When to call an engineer", body: [
        "Call us if it sparks when it is clean and has no metal in it, if the cover panel is burnt, or if the plate motor has stopped.",
        "Our fixed repair price is £75 for a freestanding microwave and £90 for a built-in or combination one. Parts cost extra, and we tell you the price first.",
      ] },
    ],
    faqs: [
      { q: "Is it safe to use a microwave after it sparks?", a: "Only if you find a clear cause, such as foil, remove it and there are no more sparks. If it sparks again, stop using it." },
      { q: "Can I use a microwave if the plate doesn't turn?", a: "Food will heat unevenly and can have cold spots, which is a risk with meat and leftovers. It is better to have it fixed first." },
    ],
  },
];
