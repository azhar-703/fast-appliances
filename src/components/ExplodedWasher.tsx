import { useEffect, useRef, useState } from "react";

// Interactive washing machine, rendered in 3D (studio lighting) from one camera.
// Every part is its own render; "assembled" moves each one into place, then the
// complete assembled render takes over so the finished machine is seamless.
const W = 1600;
const H = 1000;
const IMG = "/images/washer-3d/";

// name, file, x, y, w, h (laid-out box, px in the 1600×1000 frame),
// fitted centre tx, ty, fitted scale, fitted opacity, stacking order
type Sprite = [string, string, number, number, number, number, number, number, number, number, number];
const SPRITES: Sprite[] = [
  ["Top panel", "top-panel", 635, 46, 445, 103, 856.1, 276.0, 0.983, 1, 12],
  ["Control board (PCB)", "control-board-pcb", 582, 185, 191, 67, 756.6, 323.3, 0.948, 0, 17],
  ["Detergent drawer", "detergent-drawer", 444, 337, 189, 98, 728.7, 318.5, 0.915, 0, 20],
  ["Door & glass", "door-glass", 190, 557, 248, 314, 748.4, 513.6, 0.836, 1, 25],
  ["Door lock", "door-lock", 558, 696, 45, 78, 868.0, 533.0, 0.827, 0, 26],
  ["Door seal", "door-seal", 309, 506, 252, 295, 781.1, 494.3, 0.861, 0, 24],
  ["Drum, spider & bearings", "drum-spider-bearings", 401, 438, 371, 324, 859.2, 474.5, 0.870, 0, 21],
  ["Suspension springs", "suspension-springs", 214, 138, 111, 222, 813.1, 359.9, 0.896, 0, 18],
  ["Water inlet valves", "water-inlet-valves", 1186, 234, 136, 124, 974.4, 345.2, 0.929, 0, 14],
  ["Pressure switch", "pressure-switch", 1254, 453, 64, 81, 1005.9, 323.5, 0.975, 0, 11],
  ["Heating element", "heating-element", 1084, 504, 176, 152, 840.9, 562.0, 0.913, 0, 16],
  ["Shock absorbers", "shock-absorbers", 1114, 568, 103, 224, 920.2, 610.0, 0.946, 0, 13],
  ["Drive pulley & belt", "drive-pulley-belt", 1128, 334, 168, 175, 928.1, 429.1, 1.036, 0, 10],
  ["Motor", "motor", 737, 671, 229, 183, 850.7, 590.3, 0.855, 0, 19],
  ["Pump filter", "pump-filter", 974, 865, 78, 81, 693.8, 666.1, 0.827, 0, 23],
  ["Drain pump", "drain-pump", 1022, 784, 164, 127, 780.3, 629.1, 0.836, 0, 22],
  ["Drain hose", "drain-hose", 1119, 365, 267, 467, 915.6, 433.1, 0.846, 0, 15],
];

// The order an engineer would refit them. Taking apart runs in reverse.
const REFIT = ["Drain hose", "Drain pump", "Pump filter", "Motor", "Drive pulley & belt", "Shock absorbers", "Heating element", "Pressure switch", "Water inlet valves", "Suspension springs", "Drum, spider & bearings", "Door seal", "Door lock", "Door & glass", "Detergent drawer", "Control board (PCB)", "Top panel"];

const INFO: Record<string, { does: string; signs: string }> = {
  "Door & glass": { does: "Closes the drum and holds the glass bowl, hinge and handle.", signs: "Door won't shut or latch, broken handle or hinge, cracked glass." },
  "Door seal": { does: "The rubber gasket between the door and the drum that keeps the water in.", signs: "Water on the floor at the front, mould, or a split in the rubber." },
  "Door lock": { does: "Locks the door during a wash and tells the control board it is safe to start.", signs: "Door won't open after a wash, or won't lock so the wash never starts." },
  "Drum, spider & bearings": { does: "Holds the washing. It turns on a shaft and two bearings at the back of the tub.", signs: "Rumbling or roaring on spin, the drum rocks or knocks, rust marks on clothes." },
  "Top panel": { does: "Covers the top of the machine. It comes off first for most repairs.", signs: "Rarely fails. Loose or rattling if the fixings at the back are missing." },
  "Control board (PCB)": { does: "The machine's brain. It runs the programme and switches the motor, heater, pump and valves.", signs: "Dead display, error codes, programme stops halfway, buttons do nothing." },
  "Detergent drawer": { does: "Holds powder, liquid and softener. Water from the inlet valves flushes it into the drum.", signs: "Powder left behind, water pooling in the drawer, leaks under the front." },
  "Suspension springs": { does: "Hang the tub from the top of the cabinet so it can move on spin.", signs: "Banging on spin, or the tub sagging to one side." },
  "Water inlet valves": { does: "Open to let water in from your taps, then shut tight when the drum is full.", signs: "Won't fill, fills slowly, or keeps filling when switched off." },
  "Pressure switch": { does: "Senses the water level so the machine knows when to stop filling.", signs: "Overfilling, not filling, or water level error codes." },
  "Heating element": { does: "Heats the water in the bottom of the tub.", signs: "Cold washes, or the electrics trip during a wash." },
  "Shock absorbers": { does: "Damp the drum's movement so the machine stays still on spin.", signs: "Loud banging, or the machine walking across the floor." },
  "Drive pulley & belt": { does: "The wheel on the back of the drum and the belt that links it to the motor.", signs: "Motor runs but the drum doesn't turn, squealing, or a belt found loose inside." },
  Motor: { does: "Turns the drum through the drive belt: slowly to wash, fast to spin.", signs: "Drum won't turn, humming, a burning smell, or a spin that never speeds up." },
  "Pump filter": { does: "Catches coins, hair grips and fluff before they reach the pump. It sits behind the small hatch at the front.", signs: "Slow draining, a musty smell, or leaks at the bottom front." },
  "Drain pump": { does: "Pumps the water out at the end of each wash and before the spin.", signs: "Water left in the drum, humming without draining, won't spin." },
  "Drain hose": { does: "Carries waste water from the pump to your sink or standpipe.", signs: "Water left in the drum, leaks at the back, a kinked or blocked hose." },
};

// Parts shown one by one during the automatic demo
const TOUR = ["Drum, spider & bearings", "Motor", "Drain pump", "Heating element", "Control board (PCB)", "Door & glass"];
const RUN_MS = 6000;
const TOUR_MS = 1800;

// Fitted machine fills x 632–1071, y 214–781 of the frame. While assembled, move it to the
// middle and enlarge it.
const CENTRE = (() => {
  const s = 1.25, mx = 851.5, my = 497.5, ty = H * 0.43;
  return { s, x: (-(mx - W / 2) * s / W) * 100, y: ((ty - H / 2 - (my - H / 2) * s) / H) * 100 };
})();

// Door glass and display window in the fitted view
const GLASS = { x: 675.6, y: 427.6, w: 145.2, h: 171.1 };
const DISPLAY = { x: 761.7, y: 349.9, w: 61.1, h: 23.5, skew: 12.3 };

const pctX = (v: number) => `${(v / W) * 100}%`;
const pctY = (v: number) => `${(v / H) * 100}%`;
const STEP = 70; // ms between parts
const MOVE = 700; // ms per part

export function ExplodedWasher() {
  const [apart, setApart] = useState(false);
  const [wantRun, setWantRun] = useState(true); // runs by default
  const [settled, setSettled] = useState(true); // all parts back in place
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [mins, setMins] = useState(119);
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [auto, setAuto] = useState(true); // demo loop until the customer takes over
  const running = wantRun && !apart && settled && visible;

  useEffect(() => () => window.clearTimeout(timer.current), []);
  // only animate while the machine is on screen
  useEffect(() => {
    const el = box.current;
    if (!el || !("IntersectionObserver" in window)) { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // wash timer on the display
  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setMins((v) => (v <= 1 ? 119 : v - 1)), 1000);
    return () => window.clearInterval(t);
  }, [running]);

  // demo loop: run, take apart, show parts, refit, run again
  useEffect(() => {
    if (!auto || !visible) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    const ids: number[] = [];
    const at = (ms: number, fn: () => void) => ids.push(window.setTimeout(() => alive && fn(), ms));
    const cycle = () => {
      const apartMs = REFIT.length * STEP + MOVE;
      let t = RUN_MS;
      at(t, () => { setSettled(false); setApart(true); });
      t += apartMs;
      TOUR.forEach((name, i) => at(t + i * TOUR_MS, () => setSelected(name)));
      t += TOUR.length * TOUR_MS;
      at(t, () => { setSelected(null); setApart(false); });
      t += apartMs;
      at(t, () => setSettled(true));
      at(t + 50, cycle);
    };
    setWantRun(true);
    cycle();
    return () => { alive = false; ids.forEach((i) => window.clearTimeout(i)); };
  }, [auto, visible]);

  const takeApart = () => { setAuto(false); window.clearTimeout(timer.current); setSettled(false); setApart(true); };
  const putBack = () => {
    setAuto(false);
    window.clearTimeout(timer.current);
    setSelected(null);
    setApart(false);
    timer.current = window.setTimeout(() => setSettled(true), REFIT.length * STEP + MOVE);
  };
  const toggleRun = () => {
    setAuto(false);
    if (apart) { setWantRun(true); putBack(); return; }
    setWantRun((v) => !v);
  };
  const clock = `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, "0")}`;

  const info = selected ? INFO[selected] : null;
  
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
      <div className="[container-type:inline-size]">
        <div
          ref={box}
          className="relative w-full select-none overflow-hidden rounded-xl border border-border bg-[#f6f8fb]"
          style={{ aspectRatio: `${W} / ${H}`, animation: running ? "wash-shake 0.14s linear infinite" : undefined }}
        >
          {/* Everything that moves together: centred and enlarged while assembled */}
          <div
            className="absolute inset-0"
            style={{
              transform: apart ? "none" : `translate(${CENTRE.x}%, ${CENTRE.y}%) scale(${CENTRE.s})`,
              transition: `transform ${MOVE}ms cubic-bezier(.65,0,.35,1) ${apart ? 0 : REFIT.length * STEP}ms`,
            }}
          >
          <img src={`${IMG}plate.webp`} alt="" width={W} height={H} className="absolute inset-0 h-full w-full" draggable={false} />

          {SPRITES.map(([name, file, x, y, w, h, tx, ty, s, o, zi]) => {
            const cx = x + w / 2;
            const cy = y + h / 2;
            const i = REFIT.indexOf(name);
            const delay = apart ? (REFIT.length - 1 - i) * STEP : i * STEP;
            const isSel = selected === name;
            return (
              <div
                key={name}
                className="pointer-events-none absolute inset-0"
                style={{
                  zIndex: isSel ? 45 : zi,
                  transformOrigin: `${pctX(cx)} ${pctY(cy)}`,
                  transform: apart ? "none" : `translate(${pctX(tx - cx)}, ${pctY(ty - cy)}) scale(${s})`,
                  opacity: apart ? 1 : o,
                  transition: `transform ${MOVE}ms cubic-bezier(.65,0,.35,1) ${delay}ms, opacity ${MOVE}ms ease ${delay + (apart ? 0 : MOVE * 0.4)}ms`,
                }}
              >
                <button
                  type="button"
                  tabIndex={apart ? 0 : -1}
                  aria-label={name}
                  onClick={() => { if (apart) { setAuto(false); setSelected(name); } }}
                  className="pointer-events-auto absolute cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  style={{ left: pctX(x), top: pctY(y), width: pctX(w), height: pctY(h), filter: isSel ? "drop-shadow(0 0 2px #f07a1a) drop-shadow(0 0 8px rgba(240,122,26,.8))" : undefined }}
                >
                  <img src={`${IMG}${file}.webp`} alt="" className="h-full w-full" draggable={false} />
                </button>
              </div>
            );
          })}

          {/* The assembled machine as one seamless picture, shown once every part is in place */}
          <img
            src={`${IMG}assembled.webp`}
            alt=""
            width={W}
            height={H}
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full"
            style={{ zIndex: 50, opacity: !apart && settled ? 1 : 0, transition: `opacity ${!apart && settled ? 250 : 0}ms linear` }}
          />

          {/* Drum turning behind the door glass while running */}
          <div
            aria-hidden
            className="pointer-events-none absolute overflow-hidden rounded-[50%] transition-opacity duration-700"
            style={{ zIndex: 51, left: pctX(GLASS.x), top: pctY(GLASS.y), width: pctX(GLASS.w), height: pctY(GLASS.h), opacity: running ? 1 : 0 }}
          >
            {/* clothes and lifters, turning */}
            <div
              className="absolute left-1/2 top-1/2 aspect-square w-[175%] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                mixBlendMode: "multiply",
                opacity: 0.68,
                filter: "blur(1.4px) saturate(.9)",
                background:
                  "radial-gradient(circle at 50% 50%, rgba(255,255,255,.9) 0 18%, transparent 19%)," +
                  "repeating-conic-gradient(rgba(40,48,60,.85) 0 6deg, transparent 6deg 120deg)," +
                  "radial-gradient(circle at 30% 70%, #5b7fb5 0 14%, transparent 15%), radial-gradient(circle at 68% 64%, #c8705f 0 12%, transparent 13%), radial-gradient(circle at 60% 28%, #d9c27a 0 11%, transparent 12%), radial-gradient(circle at 28% 34%, #7fa58a 0 10%, transparent 11%), radial-gradient(circle at 50% 50%, #cfd5dc 0 60%, #a9b1ba 61%)",
                animation: running ? "wash-spin 0.8s linear infinite" : undefined,
              }}
            />
            {/* water in the bottom of the drum */}
            <div
              className="absolute inset-x-0 bottom-0 h-[38%]"
              style={{ background: "linear-gradient(to bottom, rgba(120,180,230,.0), rgba(80,150,215,.55))", mixBlendMode: "multiply" }}
            />
          </div>

          {/* Wash time counting down on the display */}
          <div
            aria-hidden
            className="pointer-events-none absolute flex items-center justify-center rounded-[2px] bg-[#0d1620] font-bold tabular-nums text-[#5fd0ff] transition-opacity duration-500"
            style={{ zIndex: 52, left: pctX(DISPLAY.x), top: pctY(DISPLAY.y), width: pctX(DISPLAY.w), height: pctY(DISPLAY.h), fontSize: "clamp(6px, 1.25cqw, 13px)", opacity: running ? 1 : 0, transform: `skewY(${DISPLAY.skew}deg)`, textShadow: "0 0 4px rgba(95,208,255,.8)" }}
          >
            {clock}
          </div>

          </div>

          {/* Tap anywhere on the assembled machine to take it apart */}
          {!apart && (
            <button
              type="button"
              onClick={takeApart}
              className="absolute inset-0 z-[60] flex items-end justify-center pb-2 sm:pb-5 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent"
              aria-label="Take the washing machine apart"
            >
              <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-primary-foreground shadow-lg sm:px-4 sm:py-2 sm:text-sm">
                {running ? "Running. Tap to take it apart" : settled ? "Tap to take it apart" : "Putting it back together"}
              </span>
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          {apart ? (
            <button type="button" onClick={putBack} className="rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground">
              Put it back together
            </button>
          ) : (
            <button type="button" onClick={takeApart} className="rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground">
              Take it apart
            </button>
          )}
          <button type="button" onClick={toggleRun} className="rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-bold">
            {apart ? "Refit and run it" : wantRun ? "Stop the machine" : "Run the machine"}
          </button>
          {!auto && (
            <button type="button" onClick={() => { setSelected(null); setApart(false); setSettled(true); setAuto(true); }} className="px-2 py-2.5 text-sm font-medium underline decoration-border underline-offset-4 hover:decoration-accent">
              Replay demo
            </button>
          )}
        </div>
      </div>

      <aside aria-live="polite" className="rounded-xl border border-border bg-white p-6 lg:sticky lg:top-24">
        {info && selected ? (
          <>
            <h3 className="display text-2xl">{selected}</h3>
            <h4 className="mt-5 text-sm font-bold">What it does</h4>
            <p className="mt-1 text-muted-foreground">{info.does}</p>
            <h4 className="mt-5 text-sm font-bold">Signs it's failing</h4>
            <p className="mt-1 text-muted-foreground">{info.signs}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="tel:07827045534" className="rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-accent-foreground">Call 07827 045534</a>
              <a href="#services" className="rounded-lg border border-border px-4 py-2.5 text-sm font-bold">Book a repair</a>
            </div>
          </>
        ) : apart ? (
          <>
            <h3 className="display text-2xl">Tap any part</h3>
            <p className="mt-3 text-muted-foreground">
              Every part is laid out. Tap one to see what it does and the signs it has failed.
            </p>
          </>
        ) : (
          <>
            <h3 className="display text-2xl">See inside a washing machine</h3>
            <p className="mt-3 text-muted-foreground">
              It's running now. Tap the machine to take it apart, then tap any part to see what it does and the signs it has failed.
            </p>
          </>
        )}
      </aside>
    </div>
  );
}
