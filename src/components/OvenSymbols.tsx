import type { ReactNode } from "react";

// Drawings of the usual oven dial symbols, for the oven symbols article.
const Fan = ({ y = 24, r = 8 }: { y?: number; r?: number }) => (
  <g transform={`translate(24 ${y}) scale(${r / 8})`}>
    {[0, 120, 240].map((a) => (
      <path key={a} transform={`rotate(${a})`} d="M0 0C-5 -3 -4 -9 1 -9C4 -8 3 -3 0 0Z" fill="currentColor" stroke="none" />
    ))}
  </g>
);
const Top = () => <path d="M13 14H35" />;
const Bottom = () => <path d="M13 34H35" />;
const Grill = () => <path d="M12 12l4 5 4-5 4 5 4-5 4 5 4-5" />;

const SYMBOLS: { name: string; looks: string; does: string; box?: boolean; art: ReactNode }[] = [
  { name: "Fan oven", looks: "Fan inside a circle", does: "Even heat for roasting, baking and more than one shelf.", box: true, art: <><circle cx="24" cy="24" r="12" /><Fan /></> },
  { name: "Conventional heat", looks: "Lines at the top and bottom", does: "Heat with no fan. Good for cakes and bread on one shelf.", box: true, art: <><Top /><Bottom /></> },
  { name: "Fan-assisted", looks: "Fan with lines top and bottom", does: "Faster than conventional heat. Good for joints and pies.", box: true, art: <><Top /><Fan r={6.5} /><Bottom /></> },
  { name: "Base heat", looks: "One line at the bottom", does: "Crisps pastry and pizza bases. The top stays pale.", box: true, art: <Bottom /> },
  { name: "Grill", looks: "Zigzag line at the top", does: "Strong heat from above, for toast and browning.", box: true, art: <Grill /> },
  { name: "Fan grill", looks: "Zigzag with a fan below", does: "Grill and fan together, for thicker pieces of meat.", box: true, art: <><Grill /><Fan y={29} r={7} /></> },
  { name: "Defrost", looks: "Fan on its own, or a snowflake or water drop", does: "The fan runs without heat, so the oven stays cold.", box: true, art: <Fan r={10} /> },
  { name: "Oven light", looks: "Light bulb", does: "Turns on the light only, with no heat.", art: <><path d="M19 31c0-4-5-6-5-13a10 10 0 0 1 20 0c0 7-5 9-5 13Z" /><path d="M19 36H29M21 41H27" /></> },
];

export function OvenSymbols() {
  return (
    <section className="mt-10">
      <h2 className="display text-2xl sm:text-3xl">Oven symbols at a glance</h2>
      <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
        {SYMBOLS.map((s) => (
          <li key={s.name} className="flex gap-4 border-t border-border py-5">
            <svg viewBox="0 0 48 48" role="img" aria-label={`${s.name} symbol: ${s.looks.toLowerCase()}`} className="h-16 w-16 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              {s.box && <rect x="4" y="4" width="40" height="40" rx="3" />}
              {s.art}
            </svg>
            <div>
              <h3 className="text-lg font-bold">{s.name}</h3>
              <p className="text-sm text-muted-foreground">{s.looks}</p>
              <p className="mt-1.5 leading-relaxed">{s.does}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3 leading-relaxed text-muted-foreground">Makers draw these slightly differently, so check your manual if one doesn't match.</p>
    </section>
  );
}
