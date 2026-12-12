"use client";

import { useEffect, useState } from "react";
import { FloorHero, type FloorFinish } from "@/components/holiday/floor-hero";

export function HolidayLab() {
  const [offset, setOffset] = useState(0);
  const [finish, setFinish] = useState<FloorFinish>("graphite");
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const now = Date.parse(params.get("now") ?? "");
    if (!Number.isNaN(now)) setOffset(now - Date.now());
    // ?floor=oxide or ?floor=deep-oxide to compare the earlier finishes with the chosen graphite.
    const floor = params.get("floor");
    if (floor === "oxide" || floor === "deep-oxide") setFinish(floor);
  }, []);
  return <FloorHero key={`${offset}-${finish}`} nowOffset={offset} finish={finish} />;
}
