// The holiday hero (src/components/holiday/floor-hero.tsx) runs on the home page between these dates, in Accra time
// (GMT, so UTC); outside them the home page shows the app ring by itself. `until` is the first day it's gone.
export const HOLIDAY = {
  from: Date.UTC(2026, 11, 12), // switched on early, 12 Dec 2026 (was 15 Dec)
  until: Date.UTC(2027, 0, 7),
  /** Midnight on 1 January 2027 in Accra. */
  newYear: Date.UTC(2027, 0, 1),
  year: "2027",
} as const;

export const isHolidaySeason = (now: number) => now >= HOLIDAY.from && now < HOLIDAY.until;

export type Countdown = {
  /** The line set into the floor: always a whole sentence, in the unit that matters right now. */
  sentence: string;
  /** What the lamps under it show, e.g. "14:39:52", "39:52", "52" or the year once it arrives. */
  lamps: string;
  done: boolean;
};

const pad = (n: number) => String(n).padStart(2, "0");
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export function countdown(msLeft: number): Countdown {
  if (msLeft <= 0) return { sentence: "Happy new year", lamps: HOLIDAY.year, done: true };
  const s = Math.ceil(msLeft / 1000);
  const days = Math.floor(s / 86400);
  const hours = Math.floor(s / 3600) % 24;
  const minutes = Math.floor(s / 60) % 60;
  const seconds = s % 60;
  const to = ` to ${HOLIDAY.year}`;
  if (days > 0) return { sentence: plural(days, "day") + to, lamps: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`, done: false };
  if (hours > 0) return { sentence: plural(hours, "hour") + to, lamps: `${pad(minutes)}:${pad(seconds)}`, done: false };
  if (minutes > 0) return { sentence: plural(minutes, "minute") + to, lamps: `${pad(minutes)}:${pad(seconds)}`, done: false };
  return { sentence: plural(seconds, "second") + to, lamps: String(seconds), done: false };
}
