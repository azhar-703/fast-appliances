// Exploded washing machine diagram. Image rendered in-house (three.js); label anchors are
// pixel positions in the 1072×700 image, exported from the same render.
const IMG_W = 1072;
const IMG_H = 700;
const PAD_X = 270; // room for the label columns either side
const PAD_Y = 24;
const VB_W = IMG_W + PAD_X * 2;
const VB_H = IMG_H + PAD_Y * 2;

const ANCHORS: [string, number, number, number?][] = [
  ["Suspension springs", 26.6, 113.8],
  ["Control board (PCB)", 283.7, 136.5],
  ["Detergent drawer", 183.3, 271.1],
  ["Drum, spider & bearings", 257.1, 327.9],
  ["Door seal", 214.5, 407.3],
  ["Door & glass", 27.5, 422.5],
  ["Door lock", 280.0, 490.7],
  ["Motor", 429.2, 490.4, 600],
  ["Top panel", 461.4, 46.8],
  ["Water inlet valves", 727.9, 212.3],
  ["Drive pulley & belt", 767.3, 259.7],
  ["Outer tub", 539.7, 311.1],
  ["Pressure switch", 780.8, 334.7],
  ["Heating element", 626.0, 440.7],
  ["Drain hose", 785.6, 442.5],
  ["Shock absorbers", 667.7, 486.6],
  ["Drain pump", 635.4, 584.3],
  ["Pump filter", 558.5, 646.1],
];

const FAULTS = [
  { name: "Door lock", fault: "Door won't open, or won't lock so the wash never starts." },
  { name: "Control board", fault: "Dead display, flashing error codes, buttons that don't respond." },
  { name: "Door seal", fault: "Water on the floor at the front, mould or a split in the rubber." },
  { name: "Drum bearings", fault: "Loud rumbling on spin, or the drum rocks and knocks." },
  { name: "Heating element", fault: "Clothes come out cold, or the machine trips the electrics." },
  { name: "Pump & filter", fault: "Water left sitting in the drum, or the machine won't spin." },
];

type Label = { name: string; ax: number; ay: number; ly: number; side: "l" | "r"; n: number };

function layout(): Label[] {
  const all = ANCHORS.map(([name, x, y, want], i) => ({ name, ax: x + PAD_X, ay: y + PAD_Y, want: (want ?? y) + PAD_Y, n: i + 1, side: (x < 450 ? "l" : "r") as "l" | "r" }));
  const out: Label[] = [];
  for (const side of ["l", "r"] as const) {
    const col = all.filter((a) => a.side === side).sort((a, b) => a.want - b.want);
    const gap = 40;
    let prev = -Infinity;
    const ys = col.map((a) => (prev = Math.max(a.want, prev + gap)));
    const overflow = ys[ys.length - 1] - (VB_H - 20);
    if (overflow > 0) for (let i = ys.length - 1, lim = VB_H - 20; i >= 0; i--, lim -= gap) ys[i] = Math.min(ys[i], lim);
    col.forEach(({ want: _w, ...a }, i) => out.push({ ...a, ly: ys[i] }));
  }
  return out;
}
const LABELS = layout();

export function ExplodedWasher() {
  return (
    <div>
      {/* Desktop: labels with leader lines */}
      <figure className="hidden md:block">
        <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="h-auto w-full" role="img" aria-labelledby="exploded-title">
          <title id="exploded-title">Exploded view of a front-loading washing machine with its main parts labelled</title>
          <image href="/images/appliances/washer-exploded-full.webp" x={PAD_X} y={PAD_Y} width={IMG_W} height={IMG_H} />
          {LABELS.map((l) => {
            const tx = l.side === "l" ? PAD_X - 18 : PAD_X + IMG_W + 18;
            const lx = l.side === "l" ? PAD_X - 8 : PAD_X + IMG_W + 8;
            return (
              <g key={l.name}>
                <polyline points={`${lx},${l.ly} ${l.side === "l" ? lx + 26 : lx - 26},${l.ly} ${l.ax},${l.ay}`} fill="none" stroke="#0f1e33" strokeOpacity="0.45" strokeWidth="1.5" />
                <circle cx={l.ax} cy={l.ay} r="6" fill="#f07a1a" stroke="#fff" strokeWidth="2.5" />
                <text x={tx} y={l.ly} dy="0.35em" textAnchor={l.side === "l" ? "end" : "start"} fontSize="21" fontWeight="700" fill="#0f1e33" fontFamily="inherit">
                  {l.name}
                </text>
              </g>
            );
          })}
        </svg>
      </figure>

      {/* Mobile: numbered pins and a key */}
      <figure className="md:hidden">
        <div className="relative">
          <img src="/images/appliances/washer-exploded-full.webp" alt="Exploded view of a front-loading washing machine with its main parts numbered" width={IMG_W} height={IMG_H} loading="lazy" className="h-auto w-full" />
          {LABELS.map((l) => (
            <span
              key={l.name}
              aria-hidden
              style={{ left: `${((l.ax - PAD_X) / IMG_W) * 100}%`, top: `${((l.ay - PAD_Y) / IMG_H) * 100}%` }}
              className="absolute grid h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground ring-2 ring-white"
            >
              {l.n}
            </span>
          ))}
        </div>
        <figcaption>
          <ol className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {LABELS.slice().sort((a, b) => a.n - b.n).map((l) => (
              <li key={l.name} className="flex gap-2">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{l.n}</span>
                <span>{l.name}</span>
              </li>
            ))}
          </ol>
        </figcaption>
      </figure>

      <h3 className="mt-14 text-xl font-bold tracking-tight">Signs a part needs replacing</h3>
      <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {FAULTS.map((f) => (
          <div key={f.name} className="border-l-2 border-accent pl-4">
            <dt className="font-bold">{f.name}</dt>
            <dd className="mt-1 text-sm text-muted-foreground">{f.fault}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
