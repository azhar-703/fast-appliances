// The last block on each page: what to do next, written for that kind of page.
type Closing = { title: string; text: string };

const SERVICE_CLOSING: Record<string, { item: string; text: string }> = {
  "washing-machine-repair": { item: "washing machine", text: "Tell us the make and what it does when it stops: water left in the drum, no spin, a noise or a code on the display." },
  "fridge-freezer-repair": { item: "fridge freezer", text: "Keep the doors shut and call us before 9pm. We'll aim to get to you the same day, before the food spoils." },
  "oven-cooker-repair": { item: "oven or cooker", text: "Tell us whether the grill, fan and light still work. It helps the engineer bring the right part." },
  "dishwasher-repair": { item: "dishwasher", text: "Tell us whether it fills, washes and drains, and read us any code. That narrows the fault down before we arrive." },
  "tumble-dryer-repair": { item: "tumble dryer", text: "Tell us whether the drum turns and whether the air gets warm. If you smell burning, switch it off at the wall first." },
  "microwave-repair": { item: "microwave", text: "Tell us the make and whether it's built in. If it sparks or smokes, unplug it and leave it for the engineer." },
};

export function serviceClosing(slug: string, town?: string): Closing {
  const s = SERVICE_CLOSING[slug];
  return { title: town ? `Book your ${s.item} repair in ${town}` : `Book your ${s.item} repair`, text: s.text };
}

// Same-day visits are less certain in the towns further from our base, so those pages say so.
export function areaClosing(town: string, distance: string): Closing {
  const miles = Number(distance.match(/(\d+)(?= miles)/)?.[1] ?? 0);
  return {
    title: `Book a repair in ${town}`,
    text: miles > 15 || distance.includes("far edge")
      ? `Need someone in ${town} today? Call as early as you can and we'll tell you if we can make it. For tomorrow, book online and choose a 3-hour window.`
      : `Call before 9pm and we'll aim to reach ${town} the same day. If tomorrow suits you better, book online and choose a 3-hour window.`,
  };
}

export function guideClosing(slug: string): Closing {
  const item = SERVICE_CLOSING[slug]?.item ?? "appliance";
  return { title: "Still not working?", text: `Tell us which checks you've tried. We'll send an engineer to look at your ${item}, and you'll know the price before we start.` };
}
