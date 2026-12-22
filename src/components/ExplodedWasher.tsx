import { useEffect, useRef, useState } from "react";

// Interactive washing machine: the assembled, running machine is a clean 3D render; taking it
// apart switches to the owner's parts diagram, with each part as a cut-out sprite.
// Every part is a cut-out sprite; "assembled" moves each one into (or behind) the cabinet.
const W = 796;
const H = 790;
const IMG = "/images/washer-parts/";

// name, file, x, y, w, h (exploded box, px in the 796×790 plate),
// assembled centre tx, ty, assembled scale, assembled opacity
type Sprite = [string, string, number, number, number, number, number, number, number, number];
const SPRITES: Sprite[] = [
  ["Control board", "control-board", 109, 39, 121, 126, 450, 120, 0.45, 0],
  ["Display board", "small-control-board", 22, 24, 66, 116, 480, 120, 0.45, 0],
  ["Heater relay", "heating-element-relay", 264, 64, 40, 40, 470, 135, 0.5, 0],
  ["Detergent drawer", "detergent-drawer", 44, 148, 199, 101, 350, 160, 0.5, 0],
  ["Door & front panel", "door", 20, 261, 197, 359, 445, 360, 1, 1],
  ["Drum", "drum", 196, 233, 236, 270, 450, 315, 0.8, 0],
  ["Top panel", "top-panel", 319, 11, 374, 98, 506, 102, 1, 1],
  ["Motor", "motor", 313, 522, 132, 109, 480, 505, 0.5, 0],
  ["Drive pulley", "drive-pulley", 236, 566, 75, 98, 600, 325, 0.5, 0],
  ["Motor bracket", "motor-bracket", 324, 626, 98, 75, 480, 515, 0.5, 0],
  ["Pressure switch", "pressure-switch", 427, 704, 71, 83, 620, 145, 0.45, 0],
  ["Drain hose", "drain-hose", 518, 533, 195, 198, 640, 465, 0.5, 0],
  ["Filter basket", "drain-filter", 517, 582, 38, 50, 380, 505, 0.5, 0],
  ["Filter cap", "filter-cap", 588, 666, 51, 43, 380, 515, 0.5, 0],
  ["Drain pump", "drain-pump", 642, 674, 90, 93, 400, 515, 0.5, 0],
  ["Suspension spring", "suspension-spring", 644, 506, 30, 136, 600, 155, 0.5, 0],
  ["Suspension fittings", "suspension-fittings", 697, 563, 40, 45, 600, 165, 0.5, 0],
  ["Electronic control module", "electronic-control-module", 75, 630, 131, 135, 440, 145, 0.45, 0],
  ["Water inlet valves", "water-inlet-valves", 668, 217, 120, 141, 610, 135, 0.4, 0],
  ["Drive belt", "drive-belt", 417, 530, 91, 31, 500, 465, 0.7, 0],
];

// Parts that stay fixed in the cabinet: shown as tap points once the machine is apart.
const HOTSPOTS: [string, number, number][] = [
  ["Heating element", 478, 425],
  ["Shock absorbers", 582, 440],
  ["Wiring loom", 606, 300],
];

// The order an engineer would refit them. Taking apart runs in reverse.
const REFIT = [
  "Drive belt", "Drive pulley", "Motor", "Motor bracket", "Suspension spring", "Suspension fittings",
  "Filter basket", "Filter cap", "Drain pump", "Drain hose", "Pressure switch", "Water inlet valves", "Heater relay",
  "Electronic control module", "Display board", "Control board", "Detergent drawer", "Top panel", "Drum", "Door & front panel",
];

const INFO: Record<string, { does: string; signs: string }> = {
  "Door & front panel": { does: "Closes the drum and holds the glass bowl, hinge and handle.", signs: "Door won't shut or latch, broken handle or hinge, cracked glass." },
  Drum: { does: "Holds the washing. It turns on a shaft and two bearings at the back of the tub.", signs: "Rumbling or roaring on spin, the drum rocks or knocks, rust marks on clothes." },
  "Top panel": { does: "Covers the top of the machine. It comes off first for most repairs.", signs: "Rarely fails. Loose or rattling if the fixings at the back are missing." },
  "Detergent drawer": { does: "Holds powder, liquid and softener. Water from the inlet valves flushes it into the drum.", signs: "Powder left behind, water pooling in the drawer, leaks under the front." },
  "Control board": { does: "The machine's brain. It runs the programme and switches the motor, heater, pump and valves.", signs: "Dead display, error codes, programme stops halfway, buttons do nothing." },
  "Display board": { does: "Runs the display, buttons and programme dial on the front.", signs: "Blank or flickering display, buttons or dial that don't respond." },
  "Heater relay": { does: "Switches power to the heating element on and off.", signs: "Water never heats, or the electrics trip when the machine starts to heat." },
  "Electronic control module": { does: "A second board on many machines. It drives the motor and the pump.", signs: "Drum won't turn or won't spin fast, motor or pump error codes." },
  "Water inlet valves": { does: "Open to let water in from your taps, then shut tight when the drum is full.", signs: "Won't fill, fills slowly, or keeps filling when switched off." },
  Motor: { does: "Turns the drum through the drive belt: slowly to wash, fast to spin.", signs: "Drum won't turn, humming, a burning smell, or a spin that never speeds up." },
  "Drive pulley": { does: "The large wheel on the back of the drum that the belt turns.", signs: "Wobbling, a loose centre bolt or a crack, often with a knocking noise." },
  "Motor bracket": { does: "Holds the motor in place under the tub.", signs: "Knocking from underneath, or the belt keeps coming off." },
  "Drive belt": { does: "Links the motor to the drum pulley.", signs: "Motor runs but the drum doesn't turn, squealing, belt found loose inside." },
  "Pressure switch": { does: "Senses the water level so the machine knows when to stop filling.", signs: "Overfilling, not filling, or water level error codes." },
  "Drain hose": { does: "Carries waste water from the pump to your sink or standpipe.", signs: "Water left in the drum, leaks at the back, a kinked or blocked hose." },
  "Filter basket": { does: "Catches coins, hair grips and fluff before they reach the pump.", signs: "Slow draining, a musty smell, rattling from the pump." },
  "Filter cap": { does: "The cap behind the small hatch at the front, where you clean the filter.", signs: "Leaks at the bottom front, or a cap that is stuck or cross-threaded." },
  "Drain pump": { does: "Pumps the water out at the end of each wash and before the spin.", signs: "Water left in the drum, humming without draining, won't spin." },
  "Suspension spring": { does: "Hangs the tub from the top of the cabinet so it can move on spin.", signs: "Banging on spin, or the tub sagging to one side." },
  "Suspension fittings": { does: "The hooks and bolts that hold the springs and shock absorbers.", signs: "Clunking noises, or a spring that has come loose." },
  "Heating element": { does: "Heats the water in the bottom of the tub.", signs: "Cold washes, or the electrics trip during a wash." },
  "Shock absorbers": { does: "Damp the drum's movement so the machine stays still on spin.", signs: "Loud banging, or the machine walking across the floor." },
  "Wiring loom": { does: "Connects the control board to every part of the machine.", signs: "Faults that come and go, burnt or chewed wires." },
};

// Parts shown one by one during the automatic demo
const TOUR = ["Drum", "Motor", "Drain pump", "Heating element", "Control board", "Door & front panel"];
const RUN_MS = 6000;
const TOUR_MS = 1800;

// Assembled machine spans roughly x 318–694, y 53–545 in the plate. Move its centre to the
// middle of the frame and enlarge it a little.
const CENTRE = (() => {
  const s = 1.18, mx = 506, my = 299, ty = H * 0.44; // sit a little above centre, clear of the tap label
  return { s, x: (-(mx - W / 2) * s / W) * 100, y: ((ty - H / 2 - (my - H / 2) * s) / H) * 100 };
})();

const DOOR_EXT = 29.5; // width of the cabinet strip the fitted door image adds on its left

// Parts that go in through the front openings (they stay in front of the cabinet)
const SLOT_IN = new Set(["Drum", "Detergent drawer"]);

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
          className="relative w-full select-none overflow-hidden rounded-xl border border-border bg-[#f1f2f2]"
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
          <img src={`${IMG}plate.webp`} alt="" width={W} height={H} loading="lazy" className="absolute inset-0 h-full w-full" draggable={false} />
          {/* The cabinet on its own, above the parts that slide inside it */}
          <img src={`${IMG}plate-cab.webp`} alt="" width={W} height={H} loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full" style={{ zIndex: 20 }} draggable={false} />

          {SPRITES.map(([name, file, x, y, w, h, tx, ty, s, o]) => {
            const cx = x + w / 2;
            const cy = y + h / 2;
            const i = REFIT.indexOf(name);
            const delay = apart ? (REFIT.length - 1 - i) * STEP : i * STEP;
            const isSel = selected === name;
            // when fitted, the door carries the cabinet strip to its left so the front reads as one panel
            const fitted = false; // the 3D machine covers the assembled view, so the door never needs the cabinet strip
            const bx = fitted ? x - DOOR_EXT : x;
            const bw = fitted ? w + DOOR_EXT : w;
            return (
              <div
                key={name}
                className="pointer-events-none absolute inset-0"
                style={{
                  // Door and top panel stay in view. The drum and drawer slot in through the front.
                  // Everything else slides behind the cabinet, so it disappears inside it, not fades.
                  zIndex: isSel ? 49 : o === 1 ? (name === "Door & front panel" ? 48 : 47) : apart || SLOT_IN.has(name) ? 22 + i : 10,
                  transformOrigin: `${pctX(cx)} ${pctY(cy)}`,
                  transform: apart ? "none" : `translate(${pctX(tx - cx)}, ${pctY(ty - cy)}) scale(${s})`,
                  opacity: apart ? 1 : o,
                  transition: `transform ${MOVE}ms cubic-bezier(.65,0,.35,1) ${delay}ms, z-index 0s linear ${apart ? delay + MOVE : 0}ms, opacity ${apart ? 120 : 160}ms linear ${apart ? delay : delay + MOVE - 160}ms`,
                }}
              >
                <button
                  type="button"
                  tabIndex={apart ? 0 : -1}
                  aria-label={name}
                  onClick={() => { if (apart) { setAuto(false); setSelected(name); } }}
                  className="pointer-events-auto absolute cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  style={{ left: pctX(bx), top: pctY(y), width: pctX(bw), height: pctY(h), filter: isSel ? "drop-shadow(0 0 2px #f07a1a) drop-shadow(0 0 8px rgba(240,122,26,.8))" : undefined }}
                >
                  <img src={`${IMG}${fitted ? "door-fitted" : file}.webp`} alt="" width={w} height={h} loading="lazy" className="h-full w-full" draggable={false} />
                </button>
              </div>
            );
          })}

          {/* The assembled machine as one seamless picture, shown once every part is in place */}
          <img
            src={`${IMG}assembled.webp`}
            loading="lazy"
            alt=""
            width={W}
            height={H}
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full"
            style={{ zIndex: 50, opacity: apart ? 0 : 1, transition: apart ? "opacity 220ms ease 180ms" : `opacity 240ms ease ${(REFIT.length - 1) * STEP + MOVE * 0.72}ms` }}
          />

          {/* Fixed parts: tap points once the machine is apart */}
          {HOTSPOTS.map(([name, x, y]) => (
            <button
              key={name}
              type="button"
              tabIndex={apart ? 0 : -1}
              aria-label={name}
              onClick={() => { setAuto(false); setSelected(name); }}
              className="absolute z-[40] h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-accent transition-opacity duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              style={{ left: pctX(x), top: pctY(y), opacity: apart ? 1 : 0, pointerEvents: apart ? "auto" : "none", animation: apart ? "part-pulse 1.6s ease-out infinite" : undefined }}
            />
          ))}

          {/* Drum turning behind the door glass while running */}
          <div
            aria-hidden
            className="pointer-events-none absolute overflow-hidden rounded-[50%] transition-opacity duration-700"
            style={{ zIndex: 51, left: pctX(353.4), top: pctY(238.3), width: pctX(126), height: pctY(148.5), opacity: running ? 1 : 0 }}
          >
            {/* clothes and lifters, turning */}
            <div
              className="absolute left-1/2 top-1/2 aspect-square w-[175%] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                mixBlendMode: "multiply",
                opacity: 0.45,
                filter: "blur(3px) saturate(.75)",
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
            style={{ zIndex: 52, left: pctX(428.1), top: pctY(170.9), width: pctX(53), height: pctY(20.4), fontSize: "clamp(7px, 1.7cqw, 15px)", opacity: running ? 1 : 0, transform: "skewY(12.3deg)", textShadow: "0 0 4px rgba(95,208,255,.8)" }}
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
          <a href="/images/appliances/washer-parts-diagram.webp" target="_blank" rel="noopener" className="px-2 py-2.5 text-sm font-medium underline decoration-border underline-offset-4 hover:decoration-accent">
            Labelled diagram
          </a>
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
              Every part is laid out. Tap one to see what it does and the signs it has failed. The orange dots mark parts that stay inside the cabinet.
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
