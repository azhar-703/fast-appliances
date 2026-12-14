import { useState } from "react";

const PARTS = [
  { name: "Door & door lock", fault: "Door won't open, or won't lock so the wash never starts.", x: 15.3, y: 41 },
  { name: "Control board", fault: "Dead display, flashing error codes, buttons that don't respond.", x: 36, y: 6 },
  { name: "Door seal", fault: "Water on the floor at the front, mould or a split in the rubber.", x: 45, y: 52 },
  { name: "Drum & bearings", fault: "Loud rumbling on spin, or the drum rocks and knocks.", x: 56, y: 17.5 },
  { name: "Heater", fault: "Clothes come out cold, or the machine trips the electrics.", x: 63, y: 43 },
  { name: "Motor, belt & pump", fault: "Drum won't turn, or water is left sitting in the machine.", x: 77.5, y: 40 },
];

export function ExplodedWasher({ dark = false }: { dark?: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr]">
      <figure className="relative">
        <img
          src="/images/appliances/washer-exploded.webp"
          alt="Exploded view of a front-loading washing machine showing the door, control board, door seal, drum, heater, motor and drain pump"
          width={881}
          height={565}
          loading="lazy"
          className="h-auto w-full"
        />
        {PARTS.map((p, i) => (
          <button
            key={p.name}
            type="button"
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            onClick={() => setActive(active === i ? null : i)}
            aria-label={`${p.name}: ${p.fault}`}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            className={`absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-xs font-bold shadow-lg ring-4 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              active === i ? "scale-125 bg-accent text-accent-foreground ring-accent/30" : "bg-primary text-primary-foreground ring-white/80"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </figure>
      <ol className="grid gap-1">
        {PARTS.map((p, i) => (
          <li key={p.name}>
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className={`flex w-full gap-4 rounded-lg px-3 py-3 text-left transition-colors ${
                active === i ? (dark ? "bg-white/10" : "bg-muted") : ""
              }`}
            >
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                  active === i ? "bg-accent text-accent-foreground" : dark ? "bg-white text-primary" : "bg-primary text-primary-foreground"
                }`}
              >
                {i + 1}
              </span>
              <span>
                <span className="block font-bold">{p.name}</span>
                <span className={`block text-sm ${dark ? "text-primary-foreground/75" : "text-muted-foreground"}`}>{p.fault}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
