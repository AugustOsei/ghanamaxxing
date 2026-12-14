"use client";

// The home page's hero: the holiday floor in season (src/config/holiday.ts), otherwise the app ring. Only one shows,
// so each is its own chunk and loads only when it's the one on the page; imported side by side, both went into the
// page's scripts and the holiday floor's visitors downloaded the app ring and GSAP (about 30 KB) they never saw.
// Both still render on the server.
import dynamic from "next/dynamic";
import type { RingApp } from "@/components/apps-ring/app-ring-hero";

const AppRingHero = dynamic(() => import("@/components/apps-ring/app-ring-hero").then((m) => m.AppRingHero));
const FloorHero = dynamic(() => import("@/components/holiday/floor-hero").then((m) => m.FloorHero));

export function HomeHero({ holiday, apps, total }: { holiday: boolean; apps: RingApp[]; total: number }) {
  return holiday ? <FloorHero /> : <AppRingHero apps={apps} total={total} />;
}
