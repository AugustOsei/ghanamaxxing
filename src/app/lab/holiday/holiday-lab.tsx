"use client";

import { useEffect, useState } from "react";
import { FloorHero } from "@/components/holiday/floor-hero";

export function HolidayLab() {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const now = Date.parse(new URLSearchParams(location.search).get("now") ?? "");
    if (!Number.isNaN(now)) setOffset(now - Date.now());
  }, []);
  return <FloorHero key={offset} nowOffset={offset} />;
}
