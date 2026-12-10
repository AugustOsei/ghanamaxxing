"use client";

// The small people crossing the holiday floor. Each clip walks on the spot (scripts/holiday/walker_clip.py); this moves
// it across the floor at the speed measured from that clip, so the feet stay planted, sized to the floor's perspective
// at that depth. Every walker enters past one edge of the screen and leaves past the other, in the direction they
// face, on their own lane. A few players are reused (Safari keeps letting a player play once it has); a player only
// shows a new walker once that clip is actually playing, so nobody flashes up in the wrong place. Nobody appears twice
// at once, the two Father Christmases never cross together, and lanes keep clear of the countdown so it can always be
// read. Loaded after first paint, and not at all with reduced motion or Data Saver.
import { useEffect, useRef } from "react";
import { HOLIDAY_WALKERS, type Walker } from "@/config/holiday-walkers";

/** Pixels per metre on screen at a given y, from two known depths (the countdown panel's far and near edges). */
export type FloorScale = { y0: number; ppm0: number; y1: number; ppm1: number };

// Drawn a little smaller than life against the lettering, so the word stays the biggest thing on the floor.
const PERSON_METRES = 1.05;
const PACE = 1.1; // the generated walks amble; the clip and its movement are both sped up by this, so feet stay put

// Safari only does alpha in HEVC, everyone else in VP9 WebM, and neither reports it; pick by engine.
const canHevcAlpha = () => /Safari/.test(navigator.userAgent) && !/Chrome|Chromium|Android|Firefox/.test(navigator.userAgent);
const clipUrl = (id: string) => `/holiday/walkers/${id}.${canHevcAlpha() ? "mov" : "webm"}`;
const group = (w: Walker) => (w.id.startsWith("santa") ? "santa" : w.id);

type Trip = {
  walker: Walker;
  x: number; // feet, in stage pixels
  y: number;
  dir: 1 | -1;
  span: [number, number]; // the band of floor their feet cover on the way across
  startAt: number; // ms: when they set off from the edge
  ready: boolean; // their clip is playing
};

export function Walkers({ width, height, scale, avoid, slots }: {
  width: number;
  height: number;
  scale: FloorScale;
  /** A band of the floor to keep feet out of (the countdown), in stage pixels. */
  avoid: [number, number];
  slots: number;
}) {
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const live = useRef({ width, height, scale, avoid });
  live.current = { width, height, scale, avoid };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;

    let alive = true;
    const players = videos.current;
    const ppmAt = (y: number) => {
      const { y0, ppm0, y1, ppm1 } = live.current.scale;
      return Math.max(ppm0 * 0.4, ppm0 + ((ppm1 - ppm0) * (y - y0)) / (y1 - y0));
    };
    const sizeAt = (w: Walker, y: number) => {
      const h = (PERSON_METRES * ppmAt(y)) / w.figure;
      return { h, w: (h * w.width) / w.height };
    };
    const trips: (Trip | null)[] = new Array(slots).fill(null);
    const lastIn: (string | null)[] = new Array(slots).fill(null);

    /** Where a walker's feet would run from and to (they drift toward or away from the camera as they cross). */
    const span = (walker: Walker, y: number): [number, number] => {
      const { w, h } = sizeAt(walker, y);
      const seconds = (live.current.width + w) / Math.abs(walker.velocity[0] * w * PACE);
      const y2 = y + walker.velocity[1] * h * PACE * seconds;
      return [Math.min(y, y2), Math.max(y, y2)];
    };

    /** A free lane: the whole crossing stays on the floor, out of the countdown, and clear of everyone else's. */
    const pickLane = (walker: Walker): number | null => {
      const { height: H, avoid: [p0, p1] } = live.current;
      // The panel has room round the words; keep clear of the sentence and lamps themselves.
      const a0 = p0 + (p1 - p0) * 0.12, a1 = p1 - (p1 - p0) * 0.08;
      for (let attempt = 0; attempt < 40; attempt++) {
        const y = H * (0.16 + 0.7 * Math.random());
        const [lo, hi] = span(walker, y);
        if (lo < H * 0.16 || hi > H * 0.86) continue; // clear of the fades into the page
        const tall = sizeAt(walker, hi).h * walker.figure;
        // They may cut across the countdown, as people would, but never walk along it: their body may cover the
        // sentence or lamps for a few seconds at most.
        const b0 = a0 - tall * 0.1, b1 = a1 + tall * 0.9;
        const overlap = Math.max(0, Math.min(hi, b1) - Math.max(lo, b0));
        if (overlap > 0) {
          const { h } = sizeAt(walker, y);
          const drift = Math.abs(walker.velocity[1] * h * PACE);
          if (drift < 1e-3 || overlap / drift > 4) continue;
        }
        const dir = walker.velocity[0] > 0 ? 1 : -1;
        const speed = Math.abs(walker.velocity[0] * sizeAt(walker, y).w);
        const clash = trips.some((t) => {
          if (!t) return false;
          // Following someone the same way, no faster than them, they never meet.
          if (t.dir === dir && t.ready && performance.now() > t.startAt + 2500 && speed <= Math.abs(t.walker.velocity[0] * sizeAt(t.walker, t.y).w)) return false;
          const [tlo, thi] = t.span;
          // People may pass in front of each other at different depths, but never walk through one another.
          const gap = Math.max(tall, sizeAt(t.walker, thi).h * t.walker.figure) * 0.35;
          return lo < thi + gap && hi > tlo - gap;
        });
        if (!clash) return y;
      }
      return null;
    };

    const send = (slot: number, now: number, delay: number) => {
      trips[slot] = null;
      const v = players[slot];
      const busy = new Set(trips.filter((t): t is Trip => !!t).map((t) => group(t.walker)));
      const options = HOLIDAY_WALKERS.filter((w) => !busy.has(group(w)) && w.id !== lastIn[slot]);
      if (!v || !options.length) return;
      const walker = options[Math.floor(Math.random() * options.length)];
      const y = pickLane(walker);
      if (y === null) {
        window.setTimeout(() => alive && send(slot, performance.now(), 0), 1500);
        return;
      }
      const dir = walker.velocity[0] > 0 ? 1 : -1;
      const { w } = sizeAt(walker, y);
      const W = live.current.width;
      // Start with the whole clip (figure and shadow) just past the edge they walk in from.
      const x = dir > 0 ? -(1 - walker.feet[0]) * w - 4 : W + walker.feet[0] * w + 4;
      const trip: Trip = { walker, x, y, dir, span: span(walker, y), startAt: now + delay, ready: false };
      trips[slot] = trip;
      lastIn[slot] = walker.id;
      v.style.opacity = "0";
      v.onplaying = () => {
        if (trips[slot] === trip) trip.ready = true;
      };
      v.src = clipUrl(walker.id);
      v.defaultPlaybackRate = PACE;
      v.playbackRate = PACE;
      v.currentTime = Math.random() * walker.seconds;
      v.play()?.catch(() => {});
    };

    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      if (!alive) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const W = live.current.width;
      trips.forEach((trip, s) => {
        const v = players[s];
        if (!trip || !v) return;
        if (!trip.ready || now < trip.startAt) {
          v.style.opacity = "0";
          return;
        }
        const { w, h } = sizeAt(trip.walker, trip.y);
        // The clip's velocity is in clip widths and heights per second.
        trip.x += trip.walker.velocity[0] * w * PACE * dt;
        trip.y += trip.walker.velocity[1] * h * PACE * dt;
        v.style.opacity = "1";
        v.style.width = `${w}px`;
        v.style.transform = `translate3d(${trip.x - trip.walker.feet[0] * w}px, ${trip.y - trip.walker.feet[1] * h}px, 0)`;
        v.style.zIndex = String(Math.round(trip.y));
        // Gone once the whole clip is past the far edge.
        const gone = trip.dir > 0 ? trip.x - trip.walker.feet[0] * w > W + 4 : trip.x + (1 - trip.walker.feet[0]) * w < -4;
        if (gone) {
          v.style.opacity = "0";
          send(s, now, 600 + Math.random() * 3500);
        }
      });
      raf = requestAnimationFrame(tick);
    };

    const begin = () => {
      if (!alive) return;
      last = performance.now();
      // They walk in one after another, not all at once.
      for (let s = 0; s < slots; s++) send(s, last, s * 1400 + Math.random() * 900);
      raf = requestAnimationFrame(tick);
    };
    // After the page has painted and loaded, so the clips never hold up the first view.
    let timer = 0;
    const later = () => {
      timer = window.setTimeout(begin, 400);
    };
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });

    const onVis = () => players.forEach((v) => (document.hidden ? v?.pause() : v?.getAttribute("src") && v.play()?.catch(() => {})));
    document.addEventListener("visibilitychange", onVis);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("load", later);
      document.removeEventListener("visibilitychange", onVis);
      players.forEach((v) => {
        if (!v) return;
        v.onplaying = null;
        v.pause();
        v.removeAttribute("src");
        v.load();
        v.style.opacity = "0";
      });
    };
  }, [slots]);

  return (
    <div className="hh-walkers" aria-hidden>
      {Array.from({ length: slots }, (_, i) => (
        <video
          key={i}
          ref={(el) => {
            videos.current[i] = el;
          }}
          className="hh-walker"
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
        />
      ))}
    </div>
  );
}
