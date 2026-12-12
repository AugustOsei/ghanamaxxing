import type { Metadata } from "next";
import { HolidayLab } from "./holiday-lab";

// The holiday floor hero on its own, for the look test. ?now=2026-12-31T23:59:50Z previews the countdown's end;
// ?floor=oxide or ?floor=deep-oxide shows the earlier floor finishes.
export const metadata: Metadata = { title: "Holiday hero (lab)", robots: { index: false, follow: false } };

export default function HolidayLabPage() {
  return <HolidayLab />;
}
