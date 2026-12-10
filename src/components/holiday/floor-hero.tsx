"use client";

// Holiday hero (Dec 2026): a polished red-oxide floor in late harmattan sun, seen from above, with GHANAMAXXING set
// into it. The floor and the word are one rendered plate (scripts/holiday/plaza.py). The countdown is live: a sentence
// ("21 days to 2027") and a row of lamps, laid into the same floor with the camera's own perspective, so it is always
// right and always crisp. At midnight in Accra the lamps show 2027 and confetti in Ghana's colours falls.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import phonePlate from "../../../public/holiday/plaza-phone.json";
import desktopPlate from "../../../public/holiday/plaza-desktop.json";
import { HOLIDAY, countdown } from "@/config/holiday";
import { serif } from "./serif";
import { Walkers, type FloorScale } from "./walkers";

type Plate = typeof phonePlate;
const PLATES = { phone: phonePlate as Plate, desktop: desktopPlate as Plate };
const PX_PER_METRE = 100; // the panel is laid out in centimetres
const CONFETTI_COLORS = ["#CE1126", "#FCD116", "#006B3F", "#F5C542", "#111111"];

/** A CSS matrix3d that maps a w×h box onto the quad q (top-left, top-right, bottom-right, bottom-left). */
function quadMatrix(w: number, h: number, q: number[][]) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den;
  const k = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3;
  const d = y1 - y0 + g * y1, e = y3 - y0 + k * y3;
  return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${k / h},0,0,1,0,${x0},${y0},0,1)`;
}

// 5×7 lamp glyphs, one string per row.
const GLYPHS: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  ":": ["0", "0", "1", "0", "1", "0", "0"],
};

/** Lit/unlit columns for a string; a wider gap round the colons so the groups read at a distance. */
function lampColumns(text: string) {
  const cols: boolean[][] = [];
  [...text].forEach((ch, i) => {
    if (i) for (let k = ch === ":" || text[i - 1] === ":" ? 2 : 1; k > 0; k--) cols.push(new Array(7).fill(false));
    const g = GLYPHS[ch];
    for (let c = 0; c < g[0].length; c++) cols.push(g.map((row) => row[c] === "1"));
  });
  return cols;
}

function Lamps({ text }: { text: string }) {
  const cols = lampColumns(text);
  const W = cols.length + 2;
  return (
    <svg viewBox={`0 0 ${W} 9`} className="hh-lamps" style={{ width: W * 11 }} aria-hidden>
      {cols.flatMap((col, c) =>
        col.map((on, r) => <circle key={`${c}-${r}`} cx={c + 1.5} cy={r + 1} r={0.38} className={on ? "hh-lamp-on" : "hh-lamp"} />),
      )}
    </svg>
  );
}

export function FloorHero({ nowOffset = 0 }: { nowOffset?: number }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<{ layout: keyof typeof PLATES; matrix: string; w: number; h: number; scale: FloorScale } | null>(null);
  const [left, setLeft] = useState<number | null>(null);
  const fired = useRef(false);

  // Fit the plate like object-fit: cover, and carry the panel's corners along with it.
  useLayoutEffect(() => {
    const el = stageRef.current!;
    const fit = () => {
      const cw = el.clientWidth, ch = el.clientHeight;
      const layout = cw / ch < 0.8 ? "phone" : "desktop";
      const plate = PLATES[layout];
      const s = Math.max(cw / plate.width, ch / plate.height);
      const ox = (cw - plate.width * s) / 2, oy = (ch - plate.height * s) / 2;
      const quad = plate.panel.corners.map(([x, y]) => [ox + x * s, oy + y * s]);
      const [pw, ph] = plate.panel.metres;
      // How big a metre of floor is at the panel's far and near edges, for sizing the walkers by depth.
      const scale = { y0: quad[0][1], ppm0: (quad[1][0] - quad[0][0]) / pw, y1: quad[3][1], ppm1: (quad[2][0] - quad[3][0]) / pw };
      setView({ layout, matrix: quadMatrix(pw * PX_PER_METRE, ph * PX_PER_METRE, quad), w: cw, h: ch, scale });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let timer = 0;
    const tick = () => {
      const now = Date.now() + nowOffset;
      const ms = HOLIDAY.newYear - now;
      setLeft(ms);
      // Only the moment itself gets confetti, not every visit afterwards.
      if (ms <= 0 && ms > -5000 && !fired.current) {
        fired.current = true;
        void burst();
      }
      timer = window.setTimeout(tick, 1000 - (now % 1000) + 10);
    };
    tick();
    return () => clearTimeout(timer);
  }, [nowOffset]);

  const plate = view ? PLATES[view.layout] : null;
  const c = left === null ? null : countdown(left);
  const [pw, ph] = plate?.panel.metres ?? [0, 0];

  return (
    <section aria-label="Ghanamaxxing" className="hh-hero">
      <h1 className="sr-only">Ghanamaxxing</h1>
      <div ref={stageRef} className="hh-stage">
        <picture>
          <source media="(min-aspect-ratio: 4/5)" srcSet="/holiday/plaza-desktop.webp" />
          <img src="/holiday/plaza-phone.webp" alt="" className="hh-plate" fetchPriority="high" draggable={false} />
        </picture>

        {view && c && (
          <div
            className={`hh-panel ${serif.className}`}
            style={{ width: pw * PX_PER_METRE, height: ph * PX_PER_METRE, transform: view.matrix, fontSize: Math.min(pw * PX_PER_METRE * 0.1, 92) }}
            role="timer"
            aria-label={c.done ? `${c.sentence}. It's ${HOLIDAY.year}.` : `${c.sentence}, ${c.lamps} left`}
          >
            <p className="hh-sentence">{c.sentence}</p>
            <Lamps text={c.lamps} />
          </div>
        )}
        {view && <Walkers width={view.w} height={view.h} scale={view.scale} avoid={[view.scale.y0, view.scale.y1]} slots={view.layout === "phone" ? 4 : 5} />}
        <div className="hh-fade" aria-hidden />
      </div>
    </section>
  );
}

async function burst() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const confetti = (await import("canvas-confetti")).default;
  const shared = { colors: CONFETTI_COLORS, disableForReducedMotion: true, zIndex: 60, gravity: 0.7, ticks: 320 };
  confetti({ ...shared, origin: { x: 0.5, y: 0.35 }, particleCount: 150, spread: 110, startVelocity: 40 });
  setTimeout(() => confetti({ ...shared, origin: { x: 0.15, y: 0.6 }, particleCount: 70, angle: 60, spread: 70, startVelocity: 50 }), 250);
  setTimeout(() => confetti({ ...shared, origin: { x: 0.85, y: 0.6 }, particleCount: 70, angle: 120, spread: 70, startVelocity: 50 }), 400);
}
