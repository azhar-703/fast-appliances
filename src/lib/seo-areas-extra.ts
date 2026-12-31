import type { AreaPage } from "./seo-pages";

// Towns further out, within 50 miles of our Stanwell base.

const PRICE_FAQ = (town: string) => ({
  q: `How much does an appliance repair cost in ${town}?`,
  a: "The same fixed price as everywhere we cover: £75 freestanding, £90 integrated and £110 American-style fridge freezers. No extra travel charge.",
});

export const EXTRA_AREAS: AreaPage[] = [
  {
    slug: "walton-weybridge",
    name: "Walton-on-Thames & Weybridge",
    short: "Walton & Weybridge",
    title: "Appliance Repair Walton & Weybridge (KT12, KT13) | £75 Fixed",
    description:
      "Same-day appliance repair in Walton-on-Thames, Weybridge, Hersham and Addlestone. Washers, fridges, ovens and dishwashers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Walton-on-Thames and Weybridge",
    postcodes: ["KT12", "KT13", "KT15"],
    distance: "about 8 miles from our Stanwell base",
    intro: [
      "Walton-on-Thames, Weybridge and Addlestone are just across the river from Shepperton, so they're among the quickest towns in Surrey for us to reach. Same-day visits are available when you call before 9pm.",
      "We repair washing machines, fridge freezers, built-in ovens, dishwashers and tumble dryers across KT12, KT13 and KT15, with a fixed repair price and a 60-day parts warranty.",
    ],
    neighbourhoods: ["Walton-on-Thames", "Hersham", "Weybridge", "St George's Hill", "Addlestone", "New Haw", "Oatlands"],
    local: {
      heading: "Premium kitchens, careful repairs",
      body: "We repair built-in Miele, Neff, Siemens and Bosch appliances in place, using genuine or manufacturer-approved parts wherever possible.",
    },
    faqs: [
      { q: "Do you cover Hersham and Addlestone?", a: "Yes, along with Walton-on-Thames, Weybridge, New Haw and Oatlands." },
      PRICE_FAQ("Walton-on-Thames"),
      { q: "Can you come today?", a: "Call before 9pm and we aim to reach you the same day." },
    ],
  },
  {
    slug: "woking",
    name: "Woking",
    short: "Woking",
    title: "Appliance Repair Woking (GU21, GU22) | Same-Day | £75",
    description:
      "Appliance repair in Woking, Byfleet, West Byfleet, Knaphill and Horsell. Washers, fridges, ovens, dishwashers and dryers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Woking",
    postcodes: ["GU21", "GU22", "KT14"],
    distance: "about 12 miles from our Stanwell base",
    intro: [
      "Woking is a short run down the M25 and A320 from our Stanwell base. We cover the town and its villages for same-day and next-day appliance repairs.",
      "Our engineers repair washing machines, fridge freezers, ovens, dishwashers and tumble dryers in family homes and new town-centre flats across GU21, GU22 and KT14.",
    ],
    neighbourhoods: ["Woking town centre", "Horsell", "Knaphill", "St John's", "Goldsworth Park", "Old Woking", "Byfleet", "West Byfleet", "Sheerwater"],
    local: {
      heading: "Town-centre flats and family homes",
      body: "We repair integrated appliances in the newer flats around the station, and washing machines and dryers in family homes across Woking.",
    },
    faqs: [
      { q: "Do you cover Byfleet and Knaphill?", a: "Yes, along with Horsell, St John's, Goldsworth Park, Old Woking and Sheerwater." },
      PRICE_FAQ("Woking"),
      { q: "How quickly can you come to Woking?", a: "Call before 9pm and we aim to visit the same day. Online, you can book a 3-hour window for today or tomorrow." },
    ],
  },
  {
    slug: "guildford",
    name: "Guildford",
    short: "Guildford",
    title: "Appliance Repair Guildford (GU1, GU2, GU4) | Same-Day | £75",
    description:
      "Appliance repair in Guildford, Merrow, Burpham and Stoughton. Washing machine, fridge freezer, oven and dishwasher repairs. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Guildford",
    postcodes: ["GU1", "GU2", "GU4", "GU23"],
    distance: "about 20 miles from our Stanwell base, down the A3",
    intro: [
      "Guildford is a straight run down the A3 from the M25. We cover the town, the university area and the villages around it for appliance repairs, with same-day visits when you call early.",
      "We repair washing machines, fridge freezers, ovens and cookers, dishwashers and tumble dryers across GU1, GU2 and GU4, at the same fixed price we charge everywhere.",
    ],
    neighbourhoods: ["Guildford town centre", "Merrow", "Burpham", "Stoughton", "Onslow Village", "Park Barn", "Shalford", "Send"],
    local: {
      heading: "Student lets and family homes",
      body: "If you're a landlord near the University of Surrey, we can get repairs done quickly between and during tenancies and invoice you or your letting agent directly. We also repair everything from washing machines to built-in ovens in family homes.",
    },
    faqs: [
      { q: "Do you cover Merrow and Burpham?", a: "Yes, along with Stoughton, Onslow Village, Park Barn, Shalford and Send." },
      PRICE_FAQ("Guildford"),
      { q: "Can you come the same day to Guildford?", a: "Often, if you call in the morning. If today is too short notice, book a 3-hour window for tomorrow." },
    ],
  },
  {
    slug: "epsom-leatherhead",
    name: "Epsom & Leatherhead",
    short: "Epsom & Leatherhead",
    title: "Appliance Repair Epsom & Leatherhead (KT17–KT19, KT22) | £75",
    description:
      "Appliance repair in Epsom, Ewell, Leatherhead, Ashtead and Cobham. Washing machines, fridges, ovens, dishwashers and dryers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Epsom and Leatherhead",
    postcodes: ["KT17", "KT18", "KT19", "KT21", "KT22", "KT23", "KT11"],
    distance: "about 13 to 16 miles from our Stanwell base",
    intro: [
      "Epsom, Ewell, Ashtead and Leatherhead are reached via the M25 or through Kingston. We cover them for same-day and next-day repairs of all major household appliances.",
      "Our engineers repair washing machines, fridge freezers, ovens, dishwashers and tumble dryers across the KT17 to KT22 postcodes and Cobham, with the price agreed before any work.",
    ],
    neighbourhoods: ["Epsom", "Ewell", "Stoneleigh", "Ashtead", "Leatherhead", "Fetcham", "Bookham", "Cobham"],
    local: {
      heading: "More than one appliance?",
      body: "If a second fridge freezer, a tumble dryer or a double oven needs looking at too, we can usually check more than one appliance on the same visit.",
    },
    faqs: [
      { q: "Do you cover Ashtead, Bookham and Cobham?", a: "Yes, along with Epsom, Ewell, Stoneleigh, Leatherhead and Fetcham." },
      PRICE_FAQ("Epsom"),
      { q: "Can you repair two appliances in one visit?", a: "Yes. Tell us about both when you book and the engineer will look at them together." },
    ],
  },
  {
    slug: "wimbledon",
    name: "Wimbledon",
    short: "Wimbledon",
    title: "Appliance Repair Wimbledon (SW19, SW20) | Same-Day | £75",
    description:
      "Same-day appliance repair in Wimbledon, Raynes Park and Morden. Washing machine, fridge, oven and dishwasher repairs. £75 fixed price, 60-day parts warranty.",
    h1: "Appliance repair in Wimbledon",
    postcodes: ["SW19", "SW20", "SM4"],
    distance: "about 12 miles from our Stanwell base",
    intro: [
      "Wimbledon, Raynes Park and Morden are reached via Kingston and the A3. We cover SW19, SW20 and SM4 for same-day and next-day appliance repairs.",
      "We repair washing machines, fridge freezers, built-in ovens, dishwashers and tumble dryers in Victorian terraces, flat conversions and family homes, with a fixed repair price and a 60-day parts warranty.",
    ],
    neighbourhoods: ["Wimbledon Village", "Wimbledon town centre", "South Wimbledon", "Raynes Park", "Colliers Wood", "Morden", "Merton Park"],
    local: {
      heading: "Terraces and flat conversions",
      body: "If your integrated appliances are fitted tightly between units, we remove and refit them carefully, and plan visits around local parking so we arrive on time.",
    },
    faqs: [
      { q: "Do you cover Raynes Park and Colliers Wood?", a: "Yes, along with Wimbledon, South Wimbledon, Morden and Merton Park." },
      PRICE_FAQ("Wimbledon"),
      { q: "Can you come today?", a: "Call before 9pm and we aim to reach you the same day." },
    ],
  },
  {
    slug: "croydon-sutton",
    name: "Croydon & Sutton",
    short: "Croydon & Sutton",
    title: "Appliance Repair Croydon & Sutton | Same-Day | £75 Fixed",
    description:
      "Appliance repair in Croydon, Sutton, Cheam, Carshalton and Purley. Washing machines, fridge freezers, ovens and dishwashers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Croydon and Sutton",
    postcodes: ["CR0", "CR2", "CR8", "SM1", "SM2", "SM3", "SM5", "SM6"],
    distance: "about 14 to 18 miles from our Stanwell base",
    intro: [
      "We cover Sutton, Cheam, Carshalton, Croydon and Purley for appliance repairs, reached via Kingston and the A232. Call early for the best chance of a same-day visit.",
      "Our engineers repair washing machines, fridge freezers (including American-style), ovens, dishwashers and tumble dryers across the Croydon and Sutton postcodes.",
    ],
    neighbourhoods: ["Sutton", "Cheam", "Carshalton", "Wallington", "Croydon", "South Croydon", "Purley", "Addiscombe"],
    local: {
      heading: "Homes and rented flats",
      body: "Washing machines that won't drain and fridge freezers that won't cool are common call-outs, and we can invoice landlords and letting agents directly.",
    },
    faqs: [
      { q: "Do you cover Carshalton and Purley?", a: "Yes, along with Sutton, Cheam, Wallington, Croydon, South Croydon and Addiscombe." },
      PRICE_FAQ("Croydon"),
      { q: "How soon can you come?", a: "A morning call gives you the best chance of a visit today. For tomorrow, book online and choose the 3 hours that suit you." },
    ],
  },
  {
    slug: "wembley",
    name: "Wembley & Brent",
    short: "Wembley",
    title: "Appliance Repair Wembley (HA0, HA9) & Brent | Same-Day | £75",
    description:
      "Appliance repair in Wembley, Sudbury, Alperton, Kingsbury and Neasden. Washing machine, fridge, oven and dishwasher repairs. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Wembley",
    postcodes: ["HA0", "HA9", "NW9", "NW10"],
    distance: "about 13 miles from our Stanwell base",
    intro: [
      "Wembley, Sudbury and Alperton sit just north of Ealing and are reached quickly up the A406 and A40. We cover Wembley and the surrounding Brent neighbourhoods for same-day and next-day repairs.",
      "We repair washing machines, fridge freezers (including American-style), ovens, dishwashers and tumble dryers across HA0, HA9, NW9 and NW10.",
    ],
    neighbourhoods: ["Wembley Central", "Wembley Park", "Sudbury", "Alperton", "Preston", "Kingsbury", "Neasden", "Stonebridge"],
    local: {
      heading: "New flats and family homes",
      body: "We repair integrated appliances in the new blocks around Wembley Park, and big-capacity washing machines and American fridge freezers in homes across Sudbury and Kingsbury.",
    },
    faqs: [
      { q: "Do you cover Kingsbury and Neasden?", a: "Yes, along with Wembley Central, Wembley Park, Sudbury, Alperton, Preston and Stonebridge." },
      PRICE_FAQ("Wembley"),
      { q: "Do you repair appliances in new-build flats?", a: "Yes. Integrated appliances are a fixed £90 repair price." },
    ],
  },
  {
    slug: "gerrards-cross-beaconsfield",
    name: "Gerrards Cross & Beaconsfield",
    short: "Gerrards Cross & Beaconsfield",
    title: "Appliance Repair Gerrards Cross & Beaconsfield | £75 Fixed",
    description:
      "Appliance repair in Gerrards Cross, Beaconsfield, Iver, Denham and Chalfont St Peter. Washing machines, fridges, ovens and dishwashers. 60-day parts warranty.",
    h1: "Appliance repair in Gerrards Cross and Beaconsfield",
    postcodes: ["SL9", "HP9", "SL0", "UB9"],
    distance: "about 10 to 17 miles from our Stanwell base",
    intro: [
      "Iver, Denham, Gerrards Cross and Beaconsfield are reached up the M25 and M40. We cover south Buckinghamshire for same-day and next-day appliance repairs.",
      "Our engineers repair washing machines, fridge freezers, built-in ovens, range cookers, dishwashers and tumble dryers across SL9, HP9, SL0 and UB9.",
    ],
    neighbourhoods: ["Iver", "Iver Heath", "Denham", "Gerrards Cross", "Chalfont St Peter", "Beaconsfield", "Seer Green"],
    local: {
      heading: "Premium appliances and range cookers",
      body: "We repair premium built-in appliances and electric range cookers carefully in place, using genuine or manufacturer-approved parts wherever possible.",
    },
    faqs: [
      { q: "Do you cover Iver and Denham?", a: "Yes, along with Iver Heath, Gerrards Cross, Chalfont St Peter, Beaconsfield and Seer Green." },
      PRICE_FAQ("Gerrards Cross"),
      { q: "Do you repair electric range cookers?", a: "Yes, electric range cookers and built-in double ovens. For gas cookers you need a Gas Safe engineer." },
    ],
  },
  {
    slug: "high-wycombe",
    name: "High Wycombe & Marlow",
    short: "High Wycombe & Marlow",
    title: "Appliance & Oven Repair High Wycombe, Marlow | £75 Fixed",
    description:
      "Electric oven, hob, washing machine, dishwasher and fridge freezer repairs in High Wycombe, Marlow, Hazlemere and Bourne End. From £75, no travel charge.",
    h1: "Appliance repair in High Wycombe and Marlow",
    postcodes: ["HP10", "HP11", "HP12", "HP13", "HP15", "SL7", "SL8"],
    distance: "about 20 to 22 miles from our Stanwell base, up the M40",
    intro: [
      "We repair electric ovens and hobs, washing machines, dishwashers and fridge freezers at home in High Wycombe, Marlow and the villages between them. One fixed price, from £75, and no travel charge.",
      "Whether your appliance is freestanding or built into the kitchen, you know the price of the visit before you book. If a part is needed, we give you its price before we fit it.",
    ],
    neighbourhoods: ["High Wycombe town centre", "Downley", "Hazlemere", "Totteridge", "Loudwater", "Flackwell Heath", "Marlow", "Bourne End"],
    callEarly: true,
    local: {
      heading: "One round for both towns",
      body: "We plan High Wycombe and Marlow visits together, so an early call gives you the best chance of seeing us the same day. Otherwise, choose a 3-hour window for tomorrow.",
    },
    more: [
      {
        heading: "Oven and hob repairs in High Wycombe",
        body: "An oven that won't heat, a fan that has gone noisy or a ring that stays cold is often down to one worn part. Before you call, check whether the grill, fan and light still work. We repair electric models only. See [oven and cooker repair](/oven-cooker-repair) for the faults we fix.",
      },
      {
        heading: "Washing machine repairs in High Wycombe",
        body: "Water left in the drum? Switch the machine off and check the filter behind the small flap at the front, with a towel on the floor. If it's clear and the machine still won't drain or spin, it needs a closer look. Our [washing machine repair](/washing-machine-repair) page covers leaks, noise and stuck doors too.",
      },
      {
        heading: "Dishwasher repairs in High Wycombe",
        body: "Tell us whether it fills, washes and drains, and read us any code on the display. Those answers narrow down the fault before we set off. For a quick check first, see [why a dishwasher won't drain](/guides/dishwasher-not-draining), or read about [dishwasher repair](/dishwasher-repair).",
      },
      {
        heading: "Fridge freezer repairs in High Wycombe",
        body: "If the freezer is cold but the fridge is warm, ice may be blocking the air between them. Don't chip at it with a knife, because that can pierce the cooling system. Keep the doors closed and look at our [fridge freezer repair](/fridge-freezer-repair) page for what to do next.",
      },
      {
        heading: "Marlow, Bourne End and the villages",
        body: "Marlow, Bourne End, Flackwell Heath, Loudwater and Hazlemere are part of the same round, at the same price. If your road is hard to find or parking is awkward, tell us when you book so the engineer arrives on time.",
      },
      {
        heading: "Help us fix it in one visit",
        body: "Send a photo of the sticker with the model number when you book. It lets us check the likely part before we drive up the M40. For ovens, here is [where to find the model number](/blog/find-your-oven-model-number-high-wycombe-marlow).",
      },
    ],
    guides: ["oven-not-heating-grill-works", "oven-keeps-turning-off", "induction-hob-beeping", "washing-machine-not-draining", "dishwasher-not-draining", "fridge-not-cooling"],
    faqs: [
      { q: "How much does an appliance repair cost in High Wycombe?", a: "£75 for a freestanding appliance, £90 for a built-in one and £110 for an American-style fridge freezer. The price covers the visit, diagnosis and labour on most repairs. Parts are extra and agreed with you first." },
      { q: "Do you cover Marlow and Bourne End?", a: "Yes, along with High Wycombe, Downley, Hazlemere, Totteridge, Loudwater and Flackwell Heath. The price is the same in all of them." },
      { q: "Do you repair both ovens and hobs?", a: "Yes, if they are electric: built-in single and double ovens, cookers, and ceramic and induction hobs. Gas appliances need a Gas Safe registered engineer." },
      { q: "Can you come the same day?", a: "It's possible if you ring us in the morning. If we can't make it, we can come tomorrow, in a 3-hour window you choose." },
      { q: "What if my appliance isn't worth repairing?", a: "The engineer will tell you honestly. If you decide not to go ahead with a part, you only pay the fixed price for the visit." },
    ],
  },
  {
    slug: "amersham-chesham",
    name: "Amersham, Chesham & Chalfont St Giles",
    short: "Amersham & Chesham",
    title: "Appliance Repair Amersham & Chesham | Same-Day | £75",
    description:
      "Appliance repair in Amersham, Chesham, Little Chalfont and Chalfont St Giles. Washing machine, fridge, oven and dishwasher repairs. 60-day parts warranty.",
    h1: "Appliance repair in Amersham and Chesham",
    postcodes: ["HP5", "HP6", "HP7", "HP8"],
    distance: "about 22 to 26 miles from our Stanwell base, via the M25 and A413",
    intro: [
      "We repair appliances in Amersham, Chesham, Little Chalfont and Chalfont St Giles, covering the HP5, HP6, HP7 and HP8 postcodes, with same-day visits when you call early.",
      "Our engineers fix electric washing machines, fridge freezers, ovens and cookers, dishwashers, tumble dryers and microwaves, and any part we fit has a 60-day warranty.",
    ],
    neighbourhoods: ["Amersham Old Town", "Amersham-on-the-Hill", "Chesham", "Chesham Bois", "Little Chalfont", "Chalfont St Giles", "Hyde Heath", "Chartridge"],
    local: {
      heading: "Planned visits up the A413",
      body: "We group Amersham and Chesham visits together. Call in the morning for the best chance of a same-day slot, and send us the make, model and fault so we can bring the likely parts.",
    },
    faqs: [
      { q: "Do you cover Chalfont St Giles and Little Chalfont?", a: "Yes, along with Amersham, Chesham, Chesham Bois and the villages around them." },
      PRICE_FAQ("Amersham"),
      { q: "Do you repair gas cookers?", a: "No. We repair electric appliances only. For gas, please use a Gas Safe registered engineer." },
    ],
  },
  {
    slug: "berkhamsted-tring",
    name: "Berkhamsted & Tring",
    short: "Berkhamsted & Tring",
    title: "Appliance Repair Berkhamsted & Tring (HP4, HP23) | £75 Fixed",
    description:
      "Appliance repair in Berkhamsted, Tring, Northchurch and Wigginton. Washing machine, fridge, oven and dishwasher repairs. 60-day parts warranty.",
    h1: "Appliance repair in Berkhamsted and Tring",
    postcodes: ["HP4", "HP23"],
    distance: "about 30 to 35 miles from our Stanwell base, via the M25 and A41",
    intro: [
      "We cover Berkhamsted, Tring and the villages between them for appliance repairs across the HP4 and HP23 postcodes.",
      "We repair electric washing machines, fridge freezers, ovens and cookers, dishwashers, tumble dryers and microwaves, with a 60-day warranty on parts.",
    ],
    neighbourhoods: ["Berkhamsted town centre", "Northchurch", "Potten End", "Bourne End (Herts)", "Tring", "Wigginton", "Aldbury", "Wilstone"],
    local: {
      heading: "Book early for the best slot",
      body: "Berkhamsted and Tring are up the A41, so we plan visits in advance. The next day is usually the easiest to arrange. We come the same day when an engineer is nearby.",
    },
    faqs: [
      { q: "Do you cover Tring and Northchurch?", a: "Yes, along with Berkhamsted, Potten End, Wigginton and Aldbury." },
      PRICE_FAQ("Berkhamsted"),
      { q: "Can you come the same day?", a: "Sometimes, if an engineer is already nearby. Call in the morning to ask, or book for tomorrow." },
    ],
  },
  {
    slug: "princes-risborough-stokenchurch",
    name: "Princes Risborough, Stokenchurch & Haddenham",
    short: "Princes Risborough",
    title: "Appliance Repair Princes Risborough & Stokenchurch | £75",
    description:
      "Appliance repair in Princes Risborough, Stokenchurch, Lane End, Naphill and Haddenham. Washer, fridge, oven and dishwasher repairs. 60-day parts warranty.",
    h1: "Appliance repair in Princes Risborough and Stokenchurch",
    postcodes: ["HP14", "HP27"],
    distance: "about 25 to 30 miles from our Stanwell base, up the M40",
    intro: [
      "We repair appliances in Princes Risborough, Stokenchurch, Lane End, Naphill and the villages of the HP14 and HP27 postcodes.",
      "Our engineers fix electric washing machines, fridge freezers, ovens and cookers, dishwashers, tumble dryers and microwaves, with a 60-day warranty on the parts we fit.",
    ],
    neighbourhoods: ["Princes Risborough", "Monks Risborough", "Longwick", "Stokenchurch", "Lane End", "Naphill", "Walter's Ash", "Hughenden Valley"],
    local: {
      heading: "Covered with our High Wycombe visits",
      body: "We plan these villages together with our High Wycombe rounds, so call early in the day for the best chance of a same-day visit.",
    },
    faqs: [
      { q: "Do you cover Lane End and Naphill?", a: "Yes, along with Stokenchurch, Princes Risborough, Walter's Ash and Hughenden Valley." },
      PRICE_FAQ("Princes Risborough"),
      { q: "Do you repair gas ovens?", a: "No. We repair electric appliances only. For gas, please use a Gas Safe registered engineer." },
    ],
  },
  {
    slug: "watford",
    name: "Watford & Rickmansworth",
    short: "Watford",
    title: "Appliance Repair Watford & Rickmansworth | Same-Day | £75",
    description:
      "Appliance repair in Watford, Bushey, Rickmansworth and Croxley Green. Washers, fridges, ovens, dishwashers and dryers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Watford and Rickmansworth",
    postcodes: ["WD17", "WD18", "WD19", "WD23", "WD24", "WD25", "WD3"],
    distance: "about 18 miles from our Stanwell base, up the M25",
    intro: [
      "Watford, Bushey and Rickmansworth are a straight run up the M25. We cover south-west Hertfordshire for same-day and next-day appliance repairs.",
      "Our engineers repair washing machines, fridge freezers (including American-style), ovens, dishwashers and tumble dryers across the Watford and Rickmansworth postcodes.",
    ],
    neighbourhoods: ["Watford town centre", "Cassiobury", "Oxhey", "Bushey", "Garston", "Croxley Green", "Rickmansworth", "Chorleywood"],
    local: {
      heading: "Straight up the M25",
      body: "The M25 gives us a direct route to Watford and Rickmansworth, so same-day visits are often possible if you call before midday. Washing machines, dishwashers and fridge freezers are the repairs we're asked for most here.",
    },
    faqs: [
      { q: "Do you cover Bushey and Chorleywood?", a: "Yes, along with Watford, Cassiobury, Oxhey, Garston, Croxley Green and Rickmansworth." },
      PRICE_FAQ("Watford"),
      { q: "How quickly can you get to Watford?", a: "Call before midday for the best chance of a same-day visit." },
    ],
  },
  {
    slug: "st-albans-hemel-hempstead",
    name: "St Albans & Hemel Hempstead",
    short: "St Albans & Hemel",
    title: "Appliance Repair St Albans & Hemel Hempstead | Same-Day",
    description:
      "Appliance repair in St Albans, Hemel Hempstead, Kings Langley and Harpenden. Washing machines, fridges, ovens and dishwashers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in St Albans and Hemel Hempstead",
    postcodes: ["AL1", "AL2", "AL3", "AL4", "AL5", "HP1", "HP2", "HP3", "WD4"],
    distance: "about 25 miles from our Stanwell base, up the M25",
    intro: [
      "St Albans, Hemel Hempstead, Kings Langley and Harpenden are reached up the M25 and M1. We cover them for appliance repairs and plan visits by area so we can get to you quickly.",
      "We repair washing machines, fridge freezers, built-in ovens, dishwashers and tumble dryers across the AL and HP postcodes, at the same fixed price as everywhere we cover.",
    ],
    neighbourhoods: ["St Albans city centre", "Marshalswick", "London Colney", "Harpenden", "Hemel Hempstead", "Apsley", "Leverstock Green", "Kings Langley"],
    local: {
      heading: "Book early for Hertfordshire",
      body: "We group Hertfordshire visits together, so calling early gives you the best chance of a same-day slot. Most St Albans and Hemel repairs are finished in one visit when you send us the make, model and fault in advance.",
    },
    faqs: [
      { q: "Do you cover Harpenden and Kings Langley?", a: "Yes, along with St Albans, Marshalswick, London Colney, Hemel Hempstead, Apsley and Leverstock Green." },
      PRICE_FAQ("St Albans"),
      { q: "Can you come the same day?", a: "Sometimes. It depends where our engineers are that day, so call as early as you can. Otherwise, choose a 3-hour window tomorrow." },
    ],
  },
  {
    slug: "camberley-farnborough",
    name: "Camberley, Farnborough & Bagshot",
    short: "Camberley & Farnborough",
    title: "Appliance Repair Camberley & Farnborough | Same-Day | £75",
    description:
      "Appliance repair in Camberley, Farnborough, Bagshot, Frimley, Lightwater and Aldershot. Washing machines, fridges, ovens and dishwashers. 60-day parts warranty.",
    h1: "Appliance repair in Camberley and Farnborough",
    postcodes: ["GU14", "GU15", "GU16", "GU17", "GU18", "GU19", "GU20", "GU46", "GU11"],
    distance: "about 15 to 22 miles from our Stanwell base, down the M3",
    intro: [
      "Bagshot, Lightwater, Camberley, Frimley and Farnborough are a straight run down the M3. We cover them, along with Aldershot, for same-day and next-day appliance repairs.",
      "Our engineers repair washing machines, fridge freezers, ovens, dishwashers and tumble dryers in family homes and military and new-build housing across the GU11 to GU19 postcodes.",
    ],
    neighbourhoods: ["Bagshot", "Lightwater", "Windlesham", "Camberley", "Frimley", "Farnborough", "Aldershot", "Yateley"],
    local: {
      heading: "Straight down the M3",
      body: "The M3 gives us a quick route from Stanwell to Camberley and Farnborough. We repair integrated appliances in place for a fixed £90.",
    },
    faqs: [
      { q: "Do you cover Aldershot and Yateley?", a: "Yes, along with Bagshot, Lightwater, Windlesham, Camberley, Frimley and Farnborough." },
      PRICE_FAQ("Camberley"),
      { q: "Can you come today?", a: "Call before midday for the best chance of a same-day visit." },
    ],
  },
  {
    slug: "ascot-sunningdale",
    name: "Ascot, Sunningdale & Virginia Water",
    short: "Ascot & Sunningdale",
    title: "Appliance Repair Ascot & Sunningdale | Same-Day | £75",
    description:
      "Same-day appliance repair in Ascot, Sunningdale, Sunninghill, Virginia Water and Chertsey. Washers, fridges, ovens and dishwashers. 60-day parts warranty.",
    h1: "Appliance repair in Ascot and Sunningdale",
    postcodes: ["SL5", "GU25", "KT16"],
    distance: "about 6 to 10 miles from our Stanwell base",
    intro: [
      "Chertsey, Virginia Water, Sunningdale and Ascot are just south-west of Staines, so our engineers can usually reach them the same day when you call before 9pm.",
      "We repair washing machines, fridge freezers (including American-style), built-in ovens, range cookers, dishwashers and tumble dryers across SL5, GU25 and KT16.",
    ],
    neighbourhoods: ["Ascot", "Sunninghill", "Sunningdale", "Virginia Water", "Chertsey", "Ottershaw", "Englefield Green borders"],
    local: {
      heading: "High-end appliances, handled with care",
      body: "We repair premium built-in appliances and American-style fridge freezers in place with genuine or manufacturer-approved parts wherever possible, and protect floors and units while we work.",
    },
    more: [
      {
        heading: "American-style fridge freezer faults",
        body: "If the freezer side is cold but the fridge side is warm, ice is often blocking the air between them. If there's no ice or water from the door, check the water tap and the filter date first. Our guide to [an American fridge that isn't making ice](/guides/american-fridge-not-making-ice) has the next checks.",
      },
      {
        heading: "Before we move a built-in appliance",
        body: "Clear the cupboards on each side and tell us about stone, wood or newly laid floors. Photos of the appliance with its door open and closed help the engineer plan the work before arriving.",
      },
      {
        heading: "Race days and gated roads",
        body: "Traffic around Ascot is slow on race days, so an early or evening window works better. If your road or drive has a gate, give us the code or tell us who will let the engineer in.",
      },
      {
        heading: "Towns nearby",
        body: "We also have pages for [Windsor](/areas/windsor), [Egham and Virginia Water](/areas/egham-windsor-slough) and [Wokingham and Bracknell](/areas/wokingham-bracknell).",
      },
    ],
    guides: ["american-fridge-not-making-ice", "fridge-not-cooling", "oven-not-heating-grill-works", "dishwasher-leaving-white-residue", "washing-machine-not-draining", "tumble-dryer-not-heating"],
    faqs: [
      { q: "How much is an American-style fridge freezer repair in Ascot?", a: "£110 for the visit, finding the fault and labour on most repairs. Parts are extra and agreed with you first." },
      { q: "Do you repair range cookers in Ascot?", a: "Yes, electric ones. We don't work on gas, so for a gas or dual-fuel cooker please use a Gas Safe registered engineer." },
      { q: "Do you cover Chertsey and Ottershaw?", a: "Yes, along with Ascot, Sunninghill, Sunningdale and Virginia Water." },
      PRICE_FAQ("Ascot"),
      { q: "Can you come the same day?", a: "Yes, usually. Call before 9pm and we aim to reach you the same day." },
    ],
  },
  {
    slug: "henley-on-thames",
    name: "Henley-on-Thames",
    short: "Henley",
    title: "Appliance Repair Henley-on-Thames (RG9) | Same-Day | £75",
    description:
      "Appliance repair in Henley-on-Thames, Wargrave and Shiplake. Washing machines, fridge freezers, ovens, dishwashers and dryers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Henley-on-Thames",
    postcodes: ["RG9", "RG10"],
    distance: "about 25 miles from our Stanwell base",
    intro: [
      "Henley-on-Thames, Wargrave and Shiplake are reached via Maidenhead and the A4130. We cover them on our Maidenhead and Reading rounds, so calling early gives you the best chance of a same-day visit.",
      "We repair washing machines, fridge freezers, built-in ovens, range cookers, dishwashers and tumble dryers in town houses and riverside homes across RG9 and RG10.",
    ],
    neighbourhoods: ["Henley town centre", "Wargrave", "Shiplake", "Lower Shiplake", "Remenham", "Harpsden"],
    local: {
      heading: "Covered on our Reading and Maidenhead rounds",
      body: "Because Henley sits between Maidenhead and Reading, we fit Henley visits into those rounds. Send us the make, model and fault when you book so the engineer can bring the right parts and finish in one visit.",
    },
    faqs: [
      { q: "Do you cover Wargrave and Shiplake?", a: "Yes, along with Henley town centre, Remenham and Harpsden." },
      PRICE_FAQ("Henley"),
      { q: "Can you come the same day?", a: "Ask us early in the day and we'll tell you honestly. You can also book tomorrow online, morning, afternoon or evening." },
    ],
  },
  {
    slug: "basingstoke",
    name: "Basingstoke",
    short: "Basingstoke",
    title: "Appliance Repair Basingstoke (RG21-RG24) | Same-Day | £75",
    description:
      "Appliance repair in Basingstoke, Chineham, Hatch Warren, Brighton Hill and Hook. Washers, fridges, ovens and dishwashers. £75 fixed, 60-day parts warranty.",
    h1: "Appliance repair in Basingstoke",
    postcodes: ["RG21", "RG22", "RG23", "RG24", "RG27"],
    distance: "about 32 miles from our Stanwell base, down the M3",
    intro: [
      "Basingstoke is a straight run down the M3. It's towards the outer part of our area, so we plan Basingstoke visits in advance and group them together.",
      "We repair washing machines, fridge freezers, ovens, dishwashers and tumble dryers across RG21 to RG24 and Hook, at the same fixed price as everywhere we cover.",
    ],
    neighbourhoods: ["Basingstoke town centre", "Chineham", "Hatch Warren", "Brighton Hill", "Kempshott", "Popley", "Lychpit", "Hook"],
    local: {
      heading: "Booking a repair in Basingstoke",
      body: "Most Basingstoke repairs are booked for the next day or a set day in the week. Send us the make, model and fault when you book, and the engineer can bring the likely parts so the repair can often be finished in one visit.",
    },
    faqs: [
      { q: "Do you cover Chineham and Hook?", a: "Yes, along with Hatch Warren, Brighton Hill, Kempshott, Popley and Lychpit." },
      PRICE_FAQ("Basingstoke"),
      { q: "Can you come the same day?", a: "Sometimes, if you call early. Most Basingstoke visits are booked for the next day." },
    ],
  },
  {
    slug: "newbury-thatcham",
    name: "Newbury & Thatcham",
    short: "Newbury & Thatcham",
    title: "Appliance Repair Newbury & Thatcham (RG14, RG18, RG19) | £75",
    description:
      "Appliance repair in Newbury, Thatcham, Theale and Speen. Washing machines, fridge freezers, ovens and dishwashers. £75 fixed price, 60-day parts warranty.",
    h1: "Appliance repair in Newbury and Thatcham",
    postcodes: ["RG14", "RG18", "RG19", "RG7"],
    distance: "about 40 to 45 miles from our Stanwell base, down the M4",
    intro: [
      "Theale, Thatcham and Newbury are along the M4 beyond Reading, near the outer edge of our 50-mile area. We plan visits here in advance and group them on set days.",
      "We repair washing machines, fridge freezers, ovens, dishwashers and tumble dryers across RG14, RG18, RG19 and RG7, at the same fixed price as everywhere we cover.",
    ],
    neighbourhoods: ["Newbury town centre", "Speen", "Wash Common", "Greenham", "Thatcham", "Theale", "Burghfield"],
    local: {
      heading: "Planned visits along the M4",
      body: "Because Newbury is further out, we book visits ahead rather than promising same-day. Tell us the make, model and fault when you book and the engineer will bring the likely parts so it can often be fixed in one trip.",
    },
    faqs: [
      { q: "Do you really cover Newbury?", a: "Yes. It's near the edge of our 50-mile area, so we schedule visits in advance. Call 07827 045534 to book." },
      PRICE_FAQ("Newbury"),
      { q: "Do you cover Thatcham and Theale?", a: "Yes, along with Speen, Wash Common, Greenham and Burghfield." },
    ],
  },
  {
    slug: "crawley-reigate",
    name: "Crawley, Reigate & Redhill",
    short: "Crawley & Reigate",
    title: "Appliance Repair Crawley, Reigate & Redhill | Same-Day | £75",
    description:
      "Appliance repair in Crawley, Reigate, Redhill, Horley and Dorking. Washing machines, fridges, ovens and dishwashers. £75 fixed price, 60-day parts warranty.",
    h1: "Appliance repair in Crawley, Reigate and Redhill",
    postcodes: ["RH1", "RH2", "RH4", "RH6", "RH10", "RH11"],
    distance: "about 22 to 28 miles from our Stanwell base, round the M25 and M23",
    intro: [
      "Reigate, Redhill, Horley, Dorking and Crawley are reached round the M25 and down the M23. We cover them for appliance repairs and plan visits by area so we can reach you quickly.",
      "Our engineers repair washing machines, fridge freezers, ovens, dishwashers and tumble dryers across the RH postcodes, at the same fixed price as everywhere we cover.",
    ],
    neighbourhoods: ["Reigate", "Redhill", "Merstham", "Horley", "Dorking", "Crawley", "Three Bridges", "Pound Hill"],
    local: {
      heading: "Near Gatwick, planned around the M23",
      body: "We group visits around Reigate, Horley and Crawley, so calling early gives the best chance of a same-day slot. We repair integrated appliances in place for a fixed £90.",
    },
    faqs: [
      { q: "Do you cover Horley and Dorking?", a: "Yes, along with Reigate, Redhill, Merstham, Crawley, Three Bridges and Pound Hill." },
      PRICE_FAQ("Crawley"),
      { q: "Can you come the same day?", a: "If you call first thing, we'll try. For a definite plan, book tomorrow and pick your 3-hour window." },
    ],
  },
  {
    slug: "aylesbury",
    name: "Aylesbury & Amersham",
    short: "Aylesbury & Amersham",
    title: "Appliance Repair Aylesbury & Amersham | Same-Day | £75",
    description:
      "Appliance repair in Aylesbury, Amersham, Chesham and Great Missenden. Washing machines, fridges, ovens and dishwashers. £75 fixed price, 60-day parts warranty.",
    h1: "Appliance repair in Aylesbury and Amersham",
    postcodes: ["HP16", "HP17", "HP18", "HP19", "HP20", "HP21", "HP22"],
    distance: "about 22 to 38 miles from our Stanwell base",
    intro: [
      "Amersham, Chesham and Great Missenden are reached via the M25 and A413, with Aylesbury further up the same road. We cover the Chilterns and Aylesbury Vale for appliance repairs on planned rounds.",
      "Our engineers repair washing machines, fridge freezers, ovens and range cookers, dishwashers and tumble dryers across the HP postcodes, at the same fixed price as everywhere we cover.",
    ],
    neighbourhoods: ["Great Missenden", "Wendover", "Aylesbury", "Stoke Mandeville", "Bedgrove", "Haddenham", "Waddesdon"],
    local: {
      heading: "Planned rounds through the Chilterns",
      body: "We plan visits up the A413 corridor together. Amersham and Chesham can often be reached the same day if you call early; Aylesbury visits are usually booked for the next day.",
    },
    faqs: [
      { q: "Do you cover Wendover and Great Missenden?", a: "Yes, along with Amersham, Little Chalfont, Chesham, Aylesbury and Stoke Mandeville." },
      PRICE_FAQ("Aylesbury"),
      { q: "How soon can you come to Aylesbury?", a: "Usually the next day. Call early and we'll give you the first available slot." },
    ],
  },
  {
    slug: "luton-dunstable",
    name: "Luton & Dunstable",
    short: "Luton & Dunstable",
    title: "Appliance Repair Luton & Dunstable (LU1-LU6) | £75 Fixed",
    description:
      "Appliance repair in Luton, Dunstable and Houghton Regis. Washing machines, fridge freezers, ovens and dishwashers. £75 fixed price, 60-day parts warranty.",
    h1: "Appliance repair in Luton and Dunstable",
    postcodes: ["LU1", "LU2", "LU3", "LU4", "LU5", "LU6"],
    distance: "about 33 miles from our Stanwell base, up the M25 and M1",
    intro: [
      "Luton, Dunstable and Houghton Regis are reached up the M25 and M1. They're in the outer part of our area, so we plan visits in advance and group them together.",
      "We repair washing machines, fridge freezers (including American-style), ovens, dishwashers and tumble dryers across LU1 to LU6, at the same fixed price as everywhere we cover.",
    ],
    neighbourhoods: ["Luton town centre", "Bury Park", "Stopsley", "Wigmore", "Leagrave", "Dunstable", "Houghton Regis"],
    local: {
      heading: "Large washing machines and American fridges",
      body: "We repair big-capacity washing machines and American-style fridge freezers. Send us the make, model and fault when you book so we can finish in one visit.",
    },
    faqs: [
      { q: "Do you cover Dunstable and Houghton Regis?", a: "Yes, along with Luton town centre, Bury Park, Stopsley, Wigmore and Leagrave." },
      PRICE_FAQ("Luton"),
      { q: "Can you come the same day?", a: "Sometimes, if you call early. Most Luton visits are booked for the next day." },
    ],
  },
];
