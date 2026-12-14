import { useEffect, useRef } from "react";

const FAULTS = [
  { name: "Door lock", fault: "Door won't open, or won't lock so the wash never starts." },
  { name: "Control board", fault: "Dead display, flashing error codes, buttons that don't respond." },
  { name: "Door seal", fault: "Water on the floor at the front, mould or a split in the rubber." },
  { name: "Drum bearings", fault: "Loud rumbling on spin, or the drum rocks and knocks." },
  { name: "Heating element", fault: "Clothes come out cold, or the machine trips the electrics." },
  { name: "Pump & filter", fault: "Water left sitting in the drum, or the machine won't spin." },
  { name: "Motor & drive belt", fault: "Drum won't turn, or you hear a hum or a burning smell." },
  { name: "Shock absorbers & springs", fault: "Machine bangs or walks across the floor on spin." },
];

export function ExplodedWasher() {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = video.current;
    if (v && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      v.controls = true;
    }
  }, []);

  return (
    <div className="grid gap-12">
      <figure className="overflow-hidden rounded-xl border border-border bg-[#f6f8fb]">
        <video
          ref={video}
          className="block h-auto w-full"
          src="/videos/washer-assembly.mp4"
          poster="/videos/washer-assembly.jpg"
          width={1280}
          height={720}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Animation of a washing machine being taken apart and put back together, part by part"
        />
        <figcaption className="border-t border-border bg-white px-5 py-3 text-sm text-muted-foreground sm:px-6">
          Every part, taken out and refitted one at a time. Then it runs again.
        </figcaption>
      </figure>

      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <figure className="overflow-hidden rounded-xl border border-border bg-white">
          <a href="/images/appliances/washer-parts-diagram.webp" target="_blank" rel="noopener" className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <img
              src="/images/appliances/washer-parts-diagram.webp"
              alt="Labelled diagram of the parts inside a front-loading washing machine: control board, detergent dispenser, door, drum, heating element, motor, drive belt and pulley, pressure switch, water inlet valves, suspension, drain hose, filter and pump"
              width={796}
              height={1006}
              loading="lazy"
              className="h-auto w-full"
            />
          </a>
          <figcaption className="border-t border-border px-5 py-3 text-sm text-muted-foreground">Tap the diagram to open it full size.</figcaption>
        </figure>

        <div>
          <h3 className="text-xl font-bold tracking-tight">Signs a part needs replacing</h3>
          <dl className="mt-6 grid gap-6">
            {FAULTS.map((f) => (
              <div key={f.name} className="border-l-2 border-accent pl-4">
                <dt className="font-bold">{f.name}</dt>
                <dd className="mt-1 text-muted-foreground">{f.fault}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
