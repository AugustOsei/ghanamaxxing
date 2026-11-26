"use client";

// App ring hero (lab): the listed apps and startups as tiles on a ring round Ghana's flag, built on the cedi
// band's machinery (tilted cylinder, drag to spin, tap to open). Only a handful of tiles exist; each time one
// passes behind the flag it picks up the next app in the day's shuffle, so the ring works through every
// listing without ever loading them all at once. The list is shuffled per day and every visit starts at a random
// point in it, so no app gets the front of the ring for everyone and no place on the ring means rank.
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { LaunchLogo } from "@/components/launch-logo";
import { TypeChip } from "@/components/type-chip";
import { FLAG_PAD, ShaderFlag } from "@/components/cedi/shader-flag";

export type RingApp = {
  slug: string;
  name: string;
  tagline: string;
  type: string;
  city: string | null;
  logo_url: string | null;
};

const WORD = "GHANAMAXXING";
const RATIO = 1.22; // tile height / width

function layout(W: number, H: number, total: number) {
  const phone = W < 640;
  const slots = Math.min(total, phone ? 12 : 18);
  const step = 360 / slots;
  const tileW = Math.round(phone ? Math.min(W * 0.2, 80) : Math.min(W * 0.075, 116));
  const tileH = tileW * RATIO;
  const R = (tileW / ((step * Math.PI) / 180)) * 1.12; // a small gap between tiles
  const cx = W / 2;
  const cy = H * (phone ? 0.56 : 0.55);
  const tiltDeg = phone ? 22 : 15;
  const flagW = Math.round(Math.min(tileW * (phone ? 2.1 : 1.9), (W / 2 - 12) / (1 + FLAG_PAD.r / 1.5)));
  const flagH = flagW / 1.5;
  const ringTop = cy - R * Math.sin((tiltDeg * Math.PI) / 180) - tileH * 0.5;
  const flagTop = Math.max(phone ? 70 : 96, ringTop - flagH * 0.75);
  const openW = phone ? Math.min(W - 48, 320) : 360;
  return { phone, slots, step, tileW, tileH, R, cx, cy, tiltDeg, flagW, flagTop, openW, openH: openW * RATIO, openY: H * (phone ? 0.47 : 0.48) };
}

type Pose = { x: number; y: number; s: number; ry: number };

export function AppRingHero({ apps, total }: { apps: RingApp[]; total: number }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const openRef = useRef<HTMLDivElement>(null);
  const focusRef = useRef<number | null>(null);
  const hoverRef = useRef<number | null>(null);
  const busy = useRef(false);
  const spinRef = useRef(-160);
  const velRef = useRef(220);
  const dragRef = useRef<{ x: number; last: number; t: number; moved: boolean } | null>(null);
  const draggedRef = useRef(false);
  const [size, setSize] = useState<{ W: number; H: number } | null>(null);
  // Which app each tile is showing, as an index into `apps`.
  const [slots, setSlots] = useState<number[]>([]);
  const slotsRef = useRef<number[]>([]);
  const nextRef = useRef(0);
  const [focus, setFocus] = useState<number | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = stageRef.current!;
    const ro = new ResizeObserver(() => setSize({ W: el.clientWidth, H: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const L = size ? layout(size.W, size.H, apps.length) : null;
  const slotCount = L?.slots ?? 0;

  useEffect(() => {
    if (!slotCount) return;
    // Every visit starts at its own random point in the list, so each listing is equally likely to be among
    // the first tiles anyone sees. Picked here, after hydration, so the server and browser agree.
    const start = Math.floor(Math.random() * apps.length);
    const first = Array.from({ length: slotCount }, (_, i) => (start + i) % apps.length);
    slotsRef.current = first;
    nextRef.current = (start + slotCount) % apps.length;
    setSlots(first);
  }, [slotCount, apps.length]);

  useEffect(() => {
    if (!size) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const live = reduced ? 0 : 1;
    if (reduced) velRef.current = 0;
    const lay = layout(size.W, size.H, apps.length);
    const passed = new Array(lay.slots).fill(false);
    let raf = 0;
    let last = performance.now();
    let drift = 8;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      const goal = focusRef.current !== null ? 1.5 : hoverRef.current !== null ? 2.5 : reduced ? 2 : 8;
      drift += (goal - drift) * Math.min(1, dt * 2);
      if (!dragRef.current) {
        velRef.current *= Math.exp(-dt * 1.3);
        spinRef.current += (drift + velRef.current) * dt;
      }
      const tilt = -lay.tiltDeg + Math.sin(t * 0.4) * 3 * live;
      const roll = -7 + Math.sin(t * 0.3 + 1) * 2.5 * live;
      const ring = ringRef.current;
      if (ring) ring.style.transform = `translate3d(${lay.cx}px, ${lay.cy}px, 0) rotateX(${tilt}deg) rotateZ(${roll}deg) rotateY(${spinRef.current}deg)`;
      let swapped = false;
      tileRefs.current.forEach((el, i) => {
        if (!el || i >= lay.slots) return;
        const deg = i * lay.step;
        const world = ((deg + spinRef.current) * Math.PI) / 180; // 0 = nearest you
        const c = Math.cos(world);
        const bob = Math.sin(world * 2 + t * 0.8) * 6 * live;
        const lift = hoverRef.current === i ? 22 : 0;
        el.style.transform = `rotateY(${deg}deg) translateZ(${lay.R + lift}px) translateY(${bob}px)`;
        el.style.setProperty("--shf", (0.55 * (1 - Math.max(0, c))).toFixed(3));
        el.style.setProperty("--shb", (0.35 + 0.3 * (1 - Math.max(0, -c))).toFixed(3));
        el.style.visibility = focusRef.current === i ? "hidden" : "visible";
        el.style.setProperty("--o", focusRef.current !== null && focusRef.current !== i ? "0.15" : "1");
        // Behind the flag, a tile picks up the next app in the shuffle.
        if (c < -0.94 && !passed[i] && apps.length > lay.slots && focusRef.current !== i) {
          passed[i] = true;
          slotsRef.current = slotsRef.current.map((a, k) => (k === i ? nextRef.current : a));
          nextRef.current = (nextRef.current + 1) % apps.length;
          swapped = true;
        } else if (c > 0) passed[i] = false;
      });
      if (swapped) setSlots(slotsRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [size, apps.length]);

  const poseOf = useCallback(
    (i: number): Pose => {
      const r = tileRefs.current[i]!.getBoundingClientRect();
      const s = stageRef.current!.getBoundingClientRect();
      const lay = layout(s.width, s.height, apps.length);
      return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2, s: r.height / lay.tileH, ry: i * lay.step + spinRef.current };
    },
    [apps.length],
  );

  const onDragStart = (e: React.PointerEvent) => {
    if (focusRef.current !== null) return;
    dragRef.current = { x: e.clientX, last: e.clientX, t: performance.now(), moved: false };
    draggedRef.current = false;
  };
  const onDragMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d || !size) return;
    if (!d.moved && Math.abs(e.clientX - d.x) > 6) d.moved = draggedRef.current = true;
    if (!d.moved) return;
    const now = performance.now();
    const step = ((e.clientX - d.last) / size.W) * 220;
    spinRef.current += step;
    velRef.current = Math.max(-300, Math.min(300, step / Math.max(0.008, (now - d.t) / 1000)));
    d.last = e.clientX;
    d.t = now;
  };
  const onDragEnd = () => {
    dragRef.current = null;
  };

  const startPose = useRef<Pose | null>(null);
  const tlRef = useRef<{ tl: gsap.core.Timeline; pose: Record<string, number>; draw: () => void; lay: ReturnType<typeof layout> } | null>(null);

  const open = useCallback(
    (i: number) => {
      if (busy.current || focusRef.current !== null || !size || draggedRef.current) return;
      busy.current = true;
      startPose.current = poseOf(i);
      focusRef.current = i;
      setFocus(i);
      setShown(true);
    },
    [size, poseOf],
  );

  useEffect(() => {
    if (focus === null || !size || !openRef.current || !startPose.current) return;
    const lay = layout(size.W, size.H, apps.length);
    const box = openRef.current;
    const card = box.querySelector<HTMLDivElement>(".gm-ring-open-card")!;
    const start = startPose.current;
    const ry0 = ((start.ry % 360) + 360) % 360;
    const pose = { x: start.x, y: start.y, s: (lay.tileW * start.s) / lay.openW, ry: ry0 > 180 ? ry0 - 360 : ry0, rz: 0, turn: 0 };
    const draw = () => {
      box.style.transform = `translate3d(${pose.x}px, ${pose.y}px, 0) translate(-50%, -50%) rotateY(${pose.ry}deg) rotateZ(${pose.rz}deg) scale(${pose.s})`;
      card.style.transform = `translateZ(${Math.sin((pose.turn / 180) * Math.PI) * 50}px) rotateY(${pose.turn}deg)`;
    };
    draw();
    const tl = gsap.timeline({ onUpdate: draw, onComplete: () => void (busy.current = false) });
    tl.to(".gm-band-word", { opacity: 0, y: -12, duration: 0.5 }, 0)
      .to(pose, { x: lay.cx, y: lay.openY, s: 1, ry: 0, duration: 0.95, ease: "expo.out" }, 0)
      .to(pose, { rz: -5, duration: 0.45, ease: "sine.out" }, 0)
      .to(pose, { rz: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" }, 0.45)
      .to(pose, { turn: 180, duration: 0.9, ease: "power3.inOut" }, 0.8)
      .to(".gm-band-close", { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, 1.4);
    tlRef.current = { tl, pose, draw, lay };
    return () => void tl.kill();
  }, [focus, size, apps.length]);

  const close = useCallback(() => {
    const cur = tlRef.current;
    const i = focusRef.current;
    if (!cur || i === null || busy.current) return;
    busy.current = true;
    cur.tl.kill();
    const { pose, draw } = cur;
    let target: Pose | null = null;
    const tgt = () => (target ??= poseOf(i));
    gsap
      .timeline({
        onUpdate: draw,
        onComplete: () => {
          focusRef.current = null;
          busy.current = false;
          tlRef.current = null;
          setFocus(null);
          setShown(false);
        },
      })
      .to(".gm-band-close", { opacity: 0, duration: 0.25 }, 0)
      .to(pose, { turn: 0, duration: 0.7, ease: "power3.inOut" }, 0)
      .addLabel("fly", 0.6)
      .to(
        pose,
        {
          x: () => tgt().x,
          y: () => tgt().y,
          s: () => (cur.lay.tileW * tgt().s) / cur.lay.openW,
          ry: () => {
            const r = ((tgt().ry % 360) + 360) % 360;
            return r > 180 ? r - 360 : r;
          },
          duration: 0.8,
          ease: "power3.inOut",
        },
        "fly",
      )
      .to(".gm-band-word", { opacity: 1, y: 0, duration: 0.6 }, "fly+=0.3");
  }, [poseOf]);

  useEffect(() => {
    if (focus === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focus, close]);

  const app = focus === null ? null : apps[slots[focus]];

  return (
    <section aria-label="Apps and startups made in Ghana" className={`gm-band gm-band-dark gm-ring${shown ? " is-open" : ""}`}>
      <h1 className="sr-only">Ghanamaxxing</h1>
      <div className="gm-band-word" aria-hidden>
        {[...WORD].map((ch, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={`/hero/letters/${ch}-satin-${i < 5 ? "gold" : "green"}.webp`} alt="" draggable={false} />
        ))}
      </div>

      {/* Pole split at the ring's middle, as in the cedi band: the lower half behind the tiles, the upper half
          and the flag in front. */}
      {L && <div className="gm-flag-pole gm-flag-pole-low" style={{ left: L.cx - 3, top: L.cy }} aria-hidden />}
      <div className="gm-flag-layer" aria-hidden>
        {L && <div className="gm-flag-pole gm-flag-pole-high" style={{ left: L.cx - 3, top: L.flagTop - 16, height: L.cy - L.flagTop + 16 }} />}
        {L && (
          <ShaderFlag
            width={L.flagW}
            className="gm-flag-cloth"
            style={{ left: L.cx + 2 - FLAG_PAD.l * (L.flagW / 1.5), top: L.flagTop - FLAG_PAD.t * (L.flagW / 1.5) }}
          />
        )}
      </div>

      <div
        ref={stageRef}
        className="gm-band-stage"
        onPointerDown={onDragStart}
        onPointerMove={onDragMove}
        onPointerUp={onDragEnd}
        onPointerCancel={onDragEnd}
        onPointerLeave={onDragEnd}
      >
        <div className="gm-band-shadow" style={L ? { top: L.cy + L.R * 0.36, width: L.R * 2.1, marginLeft: -L.R * 1.05 } : undefined} />
        <div ref={ringRef} className="gm-band-ring">
          {L &&
            slots.map((a, i) => {
              const s = apps[a];
              return (
                <button
                  key={i}
                  ref={(el) => {
                    tileRefs.current[i] = el;
                  }}
                  type="button"
                  className="gm-ring-tile"
                  style={{ width: L.tileW, height: L.tileH, marginLeft: -L.tileW / 2, marginTop: -L.tileH / 2 }}
                  aria-label={`${s.name}: ${s.tagline}`}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => open(i)}
                  onPointerEnter={() => (hoverRef.current = i)}
                  onPointerLeave={() => (hoverRef.current = null)}
                  tabIndex={focus === null ? 0 : -1}
                >
                  <Face app={s} size={L.tileW} />
                  <span className="gm-ring-face gm-ring-back" aria-hidden>
                    <LaunchLogo name={s.name} logoUrl={s.logo_url} type={s.type} size={Math.round(L.tileW * 0.42)} />
                  </span>
                </button>
              );
            })}
        </div>
      </div>

      <div className="gm-band-front">
        {app && L && (
          <div ref={openRef} className="gm-open" style={{ width: L.openW, height: L.openH }}>
            <div className="gm-ring-open-card">
              <Face app={app} size={L.openW} />
              <div className="gm-ring-face gm-ring-detail">
                <LaunchLogo name={app.name} logoUrl={app.logo_url} type={app.type} size={64} />
                <p className="mt-4 font-display text-2xl leading-tight font-semibold text-balance">{app.name}</p>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-sm text-muted">
                  <TypeChip type={app.type} />
                  {app.city && <span>{app.city}</span>}
                </div>
                <p className="mt-4 text-pretty text-chalk/85">{app.tagline}</p>
                <Link href={`/launch/${app.slug}`} className="btn mt-6">
                  Meet {app.name.length > 16 ? "them" : app.name}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="gm-band-caption" aria-live="polite">
        {!app && (
          <p className="gm-band-hint text-sm text-[var(--band-soft)]">
            {total} apps and startups from Ghana. Drag to spin, tap one to meet it.
          </p>
        )}
      </div>

      {app && (
        <button type="button" className="gm-band-close" aria-label="Put it back" onClick={close}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </section>
  );
}

// The tile's face: logo with its type ring, and the name underneath.
function Face({ app, size }: { app: RingApp; size: number }) {
  return (
    <span className="gm-ring-face gm-ring-front" style={{ fontSize: Math.max(9, size * 0.115) }}>
      <LaunchLogo name={app.name} logoUrl={app.logo_url} type={app.type} size={Math.round(size * 0.52)} />
      <span className="gm-ring-name">{app.name}</span>
    </span>
  );
}
