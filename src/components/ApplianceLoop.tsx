// Hero illustration: labelled cutaway diagrams of the parts we repair inside
// a washing machine, a fridge freezer and an oven. Drawn inline (no image
// files to load), visible from the first frame, and cycling every 6 seconds.

const INK = "var(--primary)";
const LINE = "var(--muted-foreground)";
const SURFACE = "var(--card)";
const PANEL = "var(--muted)";
const HOT = "var(--accent)";

type Label = { x: number; y: number; tx: number; ty: number; text: string; side: "l" | "r" };

function Labels({ items }: { items: Label[] }) {
  return (
    <g className="appl-labels" fontSize="13" fontWeight="600" fill="var(--foreground)">
      {items.map((l) => (
        <g key={l.text}>
          <polyline
            points={`${l.x},${l.y} ${l.tx + (l.side === "r" ? -6 : 6)},${l.ty} ${l.tx},${l.ty}`}
            fill="none"
            stroke={LINE}
            strokeWidth="1.2"
          />
          <circle cx={l.x} cy={l.y} r="3.5" fill={HOT} stroke={SURFACE} strokeWidth="1.5" />
          <text
            x={l.side === "r" ? l.tx + 4 : l.tx - 4}
            y={l.ty + 4}
            textAnchor={l.side === "r" ? "start" : "end"}
          >
            {l.text}
          </text>
        </g>
      ))}
    </g>
  );
}

function Washer() {
  const holes = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return [220 + Math.cos(a) * 42, 200 + Math.sin(a) * 42];
  });
  return (
    <>
      {/* cabinet */}
      <rect x="135" y="40" width="170" height="320" rx="14" fill={SURFACE} stroke={INK} strokeWidth="3" />
      <rect x="135" y="40" width="170" height="42" rx="14" fill={PANEL} stroke={INK} strokeWidth="3" />
      <rect x="150" y="53" width="62" height="16" rx="3" fill={INK} />
      <circle cx="275" cy="61" r="11" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      {/* shock absorbers */}
      <line x1="168" y1="250" x2="150" y2="345" stroke={LINE} strokeWidth="5" strokeLinecap="round" />
      <line x1="272" y1="250" x2="290" y2="345" stroke={LINE} strokeWidth="5" strokeLinecap="round" />
      {/* outer tub with door seal, inner drum */}
      <circle cx="220" cy="200" r="74" fill={PANEL} stroke={INK} strokeWidth="3" />
      <circle cx="220" cy="200" r="74" fill="none" stroke={HOT} strokeWidth="4" strokeDasharray="6 5" />
      <circle cx="220" cy="200" r="60" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      {holes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.2" fill={LINE} />
      ))}
      <circle cx="220" cy="200" r="11" fill={INK} />
      {/* drive belt from drum pulley to motor */}
      <line x1="226" y1="209" x2="252" y2="312" stroke={INK} strokeWidth="3" />
      <line x1="214" y1="209" x2="240" y2="314" stroke={INK} strokeWidth="3" />
      {/* heating element */}
      <path
        d="M170 287 h12 l6 -7 l10 14 l10 -14 l10 14 l10 -14 l10 14 l10 -14 l6 7 h12"
        fill="none"
        stroke={HOT}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* motor */}
      <rect x="222" y="305" width="62" height="36" rx="7" fill={INK} />
      <line x1="232" y1="315" x2="274" y2="315" stroke={SURFACE} strokeWidth="2" opacity="0.5" />
      <line x1="232" y1="323" x2="274" y2="323" stroke={SURFACE} strokeWidth="2" opacity="0.5" />
      <line x1="232" y1="331" x2="274" y2="331" stroke={SURFACE} strokeWidth="2" opacity="0.5" />
      {/* drain pump & filter */}
      <circle cx="172" cy="326" r="15" fill={SURFACE} stroke={INK} strokeWidth="3" />
      <circle cx="172" cy="326" r="5" fill={INK} />
      <rect x="186" y="321" width="20" height="10" rx="3" fill={INK} />
      {/* feet */}
      <rect x="148" y="360" width="22" height="8" rx="2" fill={INK} />
      <rect x="270" y="360" width="22" height="8" rx="2" fill={INK} />
      <Labels
        items={[
          { x: 152, y: 61, tx: 118, ty: 61, text: "Control board", side: "l" },
          { x: 148, y: 205, tx: 118, ty: 170, text: "Door seal", side: "l" },
          { x: 160, y: 300, tx: 118, ty: 262, text: "Shock absorbers", side: "l" },
          { x: 160, y: 330, tx: 118, ty: 336, text: "Drain pump", side: "l" },
          { x: 262, y: 175, tx: 318, ty: 140, text: "Drum & bearings", side: "r" },
          { x: 245, y: 262, tx: 318, ty: 232, text: "Drive belt", side: "r" },
          { x: 262, y: 287, tx: 318, ty: 280, text: "Heater", side: "r" },
          { x: 284, y: 323, tx: 318, ty: 328, text: "Motor", side: "r" },
        ]}
      />
    </>
  );
}

function Fridge() {
  return (
    <>
      {/* cabinet */}
      <rect x="160" y="22" width="120" height="370" rx="12" fill={SURFACE} stroke={INK} strokeWidth="3" />
      {/* door seals */}
      <rect x="166" y="28" width="108" height="196" rx="8" fill="none" stroke={HOT} strokeWidth="2.5" strokeDasharray="5 4" />
      <rect x="166" y="232" width="108" height="118" rx="8" fill="none" stroke={HOT} strokeWidth="2.5" strokeDasharray="5 4" />
      {/* fridge compartment */}
      <rect x="172" y="34" width="96" height="184" rx="5" fill={PANEL} />
      <line x1="172" y1="96" x2="268" y2="96" stroke={LINE} strokeWidth="2.5" />
      <line x1="172" y1="150" x2="268" y2="150" stroke={LINE} strokeWidth="2.5" />
      <rect x="178" y="190" width="84" height="24" rx="4" fill={SURFACE} stroke={LINE} strokeWidth="2" />
      {/* thermostat / control board */}
      <rect x="195" y="40" width="50" height="14" rx="3" fill={INK} />
      <circle cx="235" cy="47" r="3" fill={HOT} />
      {/* divider */}
      <line x1="160" y1="228" x2="280" y2="228" stroke={INK} strokeWidth="3" />
      {/* freezer compartment */}
      <rect x="172" y="238" width="96" height="106" rx="5" fill={PANEL} />
      <rect x="180" y="262" width="80" height="34" rx="4" fill={SURFACE} stroke={LINE} strokeWidth="2" />
      <rect x="180" y="302" width="80" height="34" rx="4" fill={SURFACE} stroke={LINE} strokeWidth="2" />
      {/* evaporator coils */}
      <path
        d="M178 244 h22 v6 h-22 v6 h22 v6"
        fill="none"
        stroke={LINE}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* evaporator fan */}
      <circle cx="248" cy="250" r="10" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      <path d="M248 250 l0 -8 M248 250 l7 4 M248 250 l-7 4" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      {/* machine compartment: compressor + condenser */}
      <rect x="160" y="350" width="120" height="42" rx="0" fill={PANEL} stroke={INK} strokeWidth="3" />
      <path
        d="M168 364 h10 v14 h8 v-14 h8 v14 h8 v-14 h8 v14 h8"
        fill="none"
        stroke={LINE}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <ellipse cx="248" cy="372" rx="20" ry="13" fill={INK} />
      <rect x="240" y="356" width="16" height="6" rx="2" fill={INK} />
      <Labels
        items={[
          { x: 196, y: 47, tx: 140, ty: 47, text: "Thermostat", side: "l" },
          { x: 166, y: 120, tx: 140, ty: 120, text: "Door seals", side: "l" },
          { x: 180, y: 250, tx: 140, ty: 255, text: "Evaporator", side: "l" },
          { x: 175, y: 372, tx: 140, ty: 372, text: "Condenser", side: "l" },
          { x: 262, y: 205, tx: 300, ty: 180, text: "Defrost drain", side: "r" },
          { x: 258, y: 250, tx: 300, ty: 250, text: "Fan motor", side: "r" },
          { x: 268, y: 372, tx: 300, ty: 345, text: "Compressor", side: "r" },
        ]}
      />
    </>
  );
}

function Oven() {
  return (
    <>
      {/* body */}
      <rect x="130" y="70" width="180" height="290" rx="12" fill={SURFACE} stroke={INK} strokeWidth="3" />
      {/* control panel: selector, display, thermostat knob */}
      <rect x="130" y="70" width="180" height="44" rx="12" fill={PANEL} stroke={INK} strokeWidth="3" />
      <circle cx="160" cy="92" r="11" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      <line x1="160" y1="92" x2="160" y2="84" stroke={INK} strokeWidth="2.5" />
      <rect x="196" y="84" width="48" height="16" rx="3" fill={INK} />
      <circle cx="280" cy="92" r="11" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      <line x1="280" y1="92" x2="286" y2="86" stroke={INK} strokeWidth="2.5" />
      {/* cavity with door seal */}
      <rect x="146" y="128" width="148" height="190" rx="8" fill={PANEL} stroke={INK} strokeWidth="2.5" />
      <rect x="140" y="122" width="160" height="202" rx="10" fill="none" stroke={HOT} strokeWidth="2.5" strokeDasharray="5 4" />
      {/* grill element */}
      <path
        d="M158 142 h10 l6 8 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l6 8 h8"
        fill="none"
        stroke={HOT}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* thermostat sensor */}
      <line x1="282" y1="135" x2="282" y2="172" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      {/* fan element (ring) and fan with motor hub */}
      <circle cx="220" cy="230" r="48" fill="none" stroke={HOT} strokeWidth="5" />
      <circle cx="220" cy="230" r="34" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <path
          key={deg}
          d="M220 230 q10 -10 4 -28"
          fill="none"
          stroke={INK}
          strokeWidth="3"
          strokeLinecap="round"
          transform={`rotate(${deg} 220 230)`}
        />
      ))}
      <circle cx="220" cy="230" r="7" fill={INK} />
      {/* shelf runners */}
      <line x1="146" y1="292" x2="294" y2="292" stroke={LINE} strokeWidth="2.5" />
      {/* bottom element (under the floor) */}
      <path
        d="M162 336 h14 l6 -6 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l6 6 h14"
        fill="none"
        stroke={HOT}
        strokeWidth="3.5"
        strokeDasharray="3 3"
        strokeLinejoin="round"
      />
      <Labels
        items={[
          { x: 152, y: 92, tx: 112, ty: 70, text: "Selector switch", side: "l" },
          { x: 160, y: 142, tx: 112, ty: 130, text: "Grill element", side: "l" },
          { x: 140, y: 200, tx: 112, ty: 200, text: "Door seal", side: "l" },
          { x: 172, y: 336, tx: 112, ty: 336, text: "Base element", side: "l" },
          { x: 288, y: 92, tx: 326, ty: 80, text: "Timer", side: "r" },
          { x: 282, y: 160, tx: 326, ty: 150, text: "Thermostat", side: "r" },
          { x: 266, y: 220, tx: 326, ty: 215, text: "Fan element", side: "r" },
          { x: 226, y: 233, tx: 326, ty: 270, text: "Fan motor", side: "r" },
        ]}
      />
    </>
  );
}

const SLIDES = [
  { name: "Washing machine", Draw: Washer },
  { name: "Fridge freezer", Draw: Fridge },
  { name: "Oven", Draw: Oven },
];
const PER = 6; // seconds each slide is shown
const CYCLE = SLIDES.length * PER;

export function ApplianceLoop() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-br from-muted/50 via-background to-muted/30">
      <style>{`
        @keyframes appl-slide {
          0%, 31%   { opacity: 1; transform: none; }
          34%, 97%  { opacity: 0; transform: scale(0.98); }
          100%      { opacity: 1; transform: none; }
        }
        @keyframes appl-labels {
          0%        { opacity: 0.2; }
          6%, 31%   { opacity: 1; }
          34%, 100% { opacity: 0; }
        }
        .appl-slide { animation: appl-slide ${CYCLE}s ease-in-out infinite; }
        .appl-slide .appl-labels { animation: appl-labels ${CYCLE}s ease-in-out infinite; animation-delay: inherit; }
        @media (prefers-reduced-motion: reduce) {
          .appl-slide { animation: none; opacity: 0; }
          .appl-slide:first-child { opacity: 1; }
          .appl-slide .appl-labels { animation: none; opacity: 1; }
        }
      `}</style>
      {SLIDES.map(({ name, Draw }, i) => {
        // Negative delays put slide 0 on screen at t=0, then 1, then 2.
        const delay = i === 0 ? "0s" : `-${CYCLE - i * PER}s`;
        return (
          <figure
            key={name}
            className="appl-slide absolute inset-0 m-0 flex flex-col items-center pt-4"
            style={{ animationDelay: delay }}
          >
            <svg
              viewBox="0 0 440 400"
              role="img"
              aria-label={`${name}: labelled diagram of the internal parts we repair`}
              className="h-[78%] w-full"
            >
              <Draw />
            </svg>
            <figcaption className="mt-1 rounded-full bg-background/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-foreground shadow-sm">
              {name} · parts we repair
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
