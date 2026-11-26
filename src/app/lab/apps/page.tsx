import type { Metadata } from "next";
import { AppRingHero, type RingApp } from "@/components/apps-ring/app-ring-hero";
import { dailyShuffle } from "@/lib/boards";
import { getApprovedLaunches } from "@/lib/launches";

// The app ring on its own, for tuning. It's also the home hero (src/app/page.tsx).
export const metadata: Metadata = { title: "App ring hero (lab)", robots: { index: false, follow: false } };
export const revalidate = 300;

export default async function AppRingLabPage() {
  const launches = await getApprovedLaunches();
  const apps: RingApp[] = dailyShuffle(launches).map(({ slug, name, tagline, type, city, logo_url }) => ({ slug, name, tagline, type, city, logo_url }));
  return <AppRingHero apps={apps} total={launches.length} />;
}
