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

// Everyone walks at the same natural step rate, however fast their clip was generated (some came out in near slow
// motion): each clip, and their movement with it, is sped up or slowed to this, so feet stay put. The bike has no
// steps and plays a little faster than generated.
// Each walker steps at their own rate, in a natural range, chosen so everyone covers ground at about the same speed:
// the clips came out with very different strides (the coder's is half the others'), so one step rate for all left him
// crawling at half everyone's pace. Feet stay put, since the clip and the movement speed up together.
const BODY_HEIGHTS_PER_SECOND = 0.5; // how fast everyone aims to cross the floor
const STEPS_PER_SECOND = [1.7, 2.3]; // a relaxed walk to a brisk one
const BIKE_PACE = 1.3;

// Safari only does alpha in HEVC, everyone else in VP9 WebM, and neither reports it; pick by engine.
const canHevcAlpha = () => /Safari/.test(navigator.userAgent) && !/Chrome|Chromium|Android|Firefox/.test(navigator.userAgent);
const clipUrl = (id: string) => `/holiday/walkers/${id}.${canHevcAlpha() ? "mov" : "webm"}`;
/** How much faster than generated a walker's clip plays, and so how much faster they move (feet stay put). */
const paceOf = (w: Walker) => {
  if (!w.cadence) return BIKE_PACE;
  // Body heights per second as generated (the clip's speed in its own heights, over the figure's share of them).
  const travel = (Math.abs(w.velocity[0]) * w.width) / w.height / w.figure;
  const [slow, brisk] = STEPS_PER_SECOND;
  return Math.min(brisk / w.cadence, Math.max(slow / w.cadence, BODY_HEIGHTS_PER_SECOND / travel));
};
const group = (w: Walker) => (w.id.startsWith("santa") ? "santa" : w.id);
// Never more players than walkers who can be out at once (nobody appears twice).
const MAX_OUT = new Set(HOLIDAY_WALKERS.map(group)).size;

type Trip = {
  walker: Walker;
  x: number; // feet, in stage pixels
  y: number;
  dir: 1 | -1;
  span: [number, number]; // the band of floor their feet cover on the way across
  startAt: number; // ms: when they set off from the edge
  ready: boolean; // their clip is playing
  shownAt: number; // ms: when they first showed (they fade in)
  goneAt: number; // ms: when their body left the floor (their trailing shadow fades out)
};

/** The figure's own left and right edges in the clip (the rest is shadow), as fractions of its width. */
const bodyOf = (w: Walker) => w.body ?? [0, 1];
const FADE_MS = 450;

export function Walkers({ width, height, scale, avoid, metres, slots }: {
  width: number;
  height: number;
  scale: FloorScale;
  /** A band of the floor to keep feet out of (the word and the countdown), in stage pixels. */
  avoid: [number, number];
  /** How tall a person is drawn, in metres of floor at their depth. */
  metres: number;
  slots: number;
}) {
  slots = Math.min(slots, MAX_OUT);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const live = useRef({ width, height, scale, avoid, metres });
  live.current = { width, height, scale, avoid, metres };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData) return;
    // On a 2G-speed connection (where the browser says so; Safari doesn't), two at a time is plenty.
    const out = /2g/.test(connection?.effectiveType ?? "") ? Math.min(2, slots) : slots;

    let alive = true;
    const players = videos.current;
    const ppmAt = (y: number) => {
      const { y0, ppm0, y1, ppm1 } = live.current.scale;
      return Math.max(ppm0 * 0.4, ppm0 + ((ppm1 - ppm0) * (y - y0)) / (y1 - y0));
    };
    const sizeAt = (w: Walker, y: number) => {
      const h = (live.current.metres * (w.scale ?? 1) * ppmAt(y)) / w.figure;
      return { h, w: (h * w.width) / w.height };
    };
    const trips: (Trip | null)[] = new Array(slots).fill(null);
    const lastIn: (string | null)[] = new Array(slots).fill(null);

    /** Where a walker's feet would run from and to (they drift toward or away from the camera as they cross). */
    const span = (walker: Walker, y: number): [number, number] => {
      const { w, h } = sizeAt(walker, y);
      const seconds = (live.current.width + w) / Math.abs(walker.velocity[0] * w * paceOf(walker));
      const y2 = y + walker.velocity[1] * h * paceOf(walker) * seconds;
      return [Math.min(y, y2), Math.max(y, y2)];
    };

    /** A free lane: the whole crossing stays on the floor, out of the countdown, and clear of everyone else's. */
    const pickLane = (walker: Walker): number | null => {
      const { height: H, avoid: [p0, p1] } = live.current;
      // The band runs from the top of the word to the bottom of the panel, which has a little room under the lamps.
      const a0 = p0, a1 = p1 - (p1 - p0) * 0.04;
      for (let attempt = 0; attempt < 40; attempt++) {
        const y = H * (0.16 + 0.74 * Math.random());
        const [lo, hi] = span(walker, y);
        // On the floor: clear of the top edge, and above where the floor has mostly dissolved into the page (the
        // walkers fade with it there, see .hh-walkers).
        if (lo < H * 0.14 || hi > H * 0.88) continue;
        const tall = sizeAt(walker, hi).h * walker.figure;
        // They may cut across the word and countdown, as people would, but never walk along them: their body may
        // cover the lettering for a few seconds at most.
        const b0 = a0 - tall * 0.1, b1 = a1 + tall * 1.08; // below the lamps, their head (and the drone at head height) clears the labels
        const overlap = Math.min(hi, b1) - Math.max(lo, b0);
        if (hi > b0 && lo < b1) {
          // (A level walker's path has no height, so "inside the band at all" is the test, not the overlap's size.)
          const { h } = sizeAt(walker, y);
          const drift = Math.abs(walker.velocity[1] * h * paceOf(walker));
          if (drift < 1e-3 || Math.max(overlap, 0) / drift > 4) continue;
        }
        const dir = walker.velocity[0] > 0 ? 1 : -1;
        const speed = Math.abs(walker.velocity[0] * sizeAt(walker, y).w);
        const clash = trips.some((t) => {
          if (!t) return false;
          // Following someone the same way, no faster than them, they never meet, as long as they're already well
          // out onto the floor (otherwise the two travel stuck together).
          if (t.dir === dir && t.ready && performance.now() > t.startAt) {
            const W = live.current.width;
            const ahead = dir > 0 ? t.x : W - t.x;
            // (On a wide screen a lane holds two or three people spaced well apart; on a phone, one at a time.)
            const room = W > 900 ? Math.max(W * 0.28, 380) : W * 0.6;
            if (ahead > room && speed <= Math.abs(t.walker.velocity[0] * sizeAt(t.walker, t.y).w)) return false;
          }
          const [tlo, thi] = t.span;
          // Lanes a full figure apart at least, so nobody's head or shadow ever overlaps anyone else (closer lanes let
          // people walk through one another, or travel stacked together).
          const gap = Math.max(tall, sizeAt(t.walker, thi).h * t.walker.figure) * 1.3;
          return lo < thi + gap && hi > tlo - gap;
        });
        if (!clash) return y;
      }
      return null;
    };

    let queue = Promise.resolve();
    const send = (slot: number, now: number, delay: number) => {
      trips[slot] = null;
      const v = players[slot];
      const busy = new Set(trips.filter((t): t is Trip => !!t).map((t) => group(t.walker)));
      const free = HOLIDAY_WALKERS.filter((w) => !busy.has(group(w)));
      // Not the same walker twice running on this player, unless they're the only one free.
      const options = free.length > 1 ? free.filter((w) => w.id !== lastIn[slot]) : free;
      if (!v) return;
      // Everyone is already out (more players than walkers): try again shortly rather than leave this player idle for good.
      if (!options.length) {
        window.setTimeout(() => alive && send(slot, performance.now(), 0), 1500);
        return;
      }
      const walker = options[Math.floor(Math.random() * options.length)];
      const y = pickLane(walker);
      if (y === null) {
        window.setTimeout(() => alive && send(slot, performance.now(), 0), 700);
        return;
      }
      const dir = walker.velocity[0] > 0 ? 1 : -1;
      const { w } = sizeAt(walker, y);
      const W = live.current.width;
      // Start with their body just past the edge they walk in from. (Not the whole clip: their shadow is cast to the
      // right, so someone walking right spent four or five seconds as a shadow sliding in alone before they appeared.
      // The part of the shadow already on the floor fades in with them.)
      const [b0, b1] = bodyOf(walker);
      const x = (dir > 0 ? -b1 * w - 4 : W - b0 * w + 4) + walker.feet[0] * w;
      const trip: Trip = { walker, x, y, dir, span: span(walker, y), startAt: now + delay, ready: false, shownAt: 0, goneAt: 0 };
      trips[slot] = trip;
      lastIn[slot] = walker.id;
      v.style.opacity = "0";
      // One clip downloads at a time: on mobile data, four or five fetched together all arrived late, so the first
      // walker waited for everyone's. Each waits for the one before it to play (or a few seconds, if it stalls).
      queue = queue.then(
        () =>
          new Promise<void>((done) => {
            if (!alive || trips[slot] !== trip) return done();
            const timeout = window.setTimeout(done, 4000);
            v.onplaying = () => {
              clearTimeout(timeout);
              if (trips[slot] === trip) trip.ready = true;
              done();
            };
            v.src = clipUrl(walker.id);
            v.defaultPlaybackRate = paceOf(walker);
            v.playbackRate = paceOf(walker);
            v.currentTime = Math.random() * walker.seconds;
            v.play()?.catch(() => {});
          }),
      );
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
        if (!trip.shownAt) trip.shownAt = now;
        const { w, h } = sizeAt(trip.walker, trip.y);
        // The clip's velocity is in clip widths and heights per second.
        trip.x += trip.walker.velocity[0] * w * paceOf(trip.walker) * dt;
        trip.y += trip.walker.velocity[1] * h * paceOf(trip.walker) * dt;
        const fadeIn = Math.min(1, (now - trip.shownAt) / FADE_MS);
        const fadeOut = trip.goneAt ? 1 - (now - trip.goneAt) / FADE_MS : 1;
        v.style.opacity = String(Math.max(0, Math.min(fadeIn, fadeOut)));
        v.style.width = `${w}px`;
        v.style.transform = `translate3d(${trip.x - trip.walker.feet[0] * w}px, ${trip.y - trip.walker.feet[1] * h}px, 0)`;
        v.style.zIndex = String(Math.round(trip.y));
        // Gone once their body is past the far edge; a shadow trailing behind someone walking left fades out.
        const [b0, b1] = bodyOf(trip.walker);
        const left = trip.x - trip.walker.feet[0] * w;
        const gone = trip.dir > 0 ? left + b0 * w > W + 4 : left + b1 * w < -4;
        if (gone && !trip.goneAt) trip.goneAt = now;
        if (trip.goneAt && now - trip.goneAt >= FADE_MS) {
          v.style.opacity = "0";
          send(s, now, 300 + Math.random() * 1500);
        }
      });
      raf = requestAnimationFrame(tick);
    };

    const begin = () => {
      if (!alive) return;
      last = performance.now();
      // They walk in one after another, not all at once.
      // The first sets off as soon as their clip plays; the rest follow one by one.
      for (let s = 0; s < out; s++) send(s, last, s ? s * 900 + Math.random() * 600 : 0);
      raf = requestAnimationFrame(tick);
    };
    // Right after the hero has painted (this runs after hydration, long after the floor image has arrived), without
    // waiting for the rest of the page (the map and listing images below can take many seconds on mobile data). It
    // waited 0.9 s more until 14 Dec 2026; the clips load one at a time, so they don't hold up anything else.
    const timer = window.setTimeout(begin, 50);

    const onVis = () => players.forEach((v) => (document.hidden ? v?.pause() : v?.getAttribute("src") && v.play()?.catch(() => {})));
    document.addEventListener("visibilitychange", onVis);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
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
