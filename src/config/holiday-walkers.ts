// The people crossing the holiday floor (src/components/holiday/walkers.tsx). Each is a short walk-in-place loop made
// by scripts/holiday/walker_clip.py from a Higgsfield clip, in public/holiday/walkers/<id>.{webm,mov,json}. The page
// moves them across the floor at the speed measured from the clip, on random paths with staggered starts.
import coder from "../../public/holiday/walkers/coder.json";
import drone from "../../public/holiday/walkers/drone.json";
import okada from "../../public/holiday/walkers/okada.json";
import phone from "../../public/holiday/walkers/phone.json";
import robotGirl from "../../public/holiday/walkers/robot-girl.json";
import santaSack from "../../public/holiday/walkers/santa-sack.json";
import santaWave from "../../public/holiday/walkers/santa-wave.json";
import seller from "../../public/holiday/walkers/seller.json";

export type WalkerClip = {
  id: string;
  width: number;
  height: number;
  /** Where their feet are in the clip, as fractions of its width and height. */
  feet: number[];
  /** Their height as a fraction of the clip's height. */
  figure: number;
  /** How fast they move, in clip widths and heights per second. Negative x walks to the left. */
  velocity: number[];
  seconds: number;
};

export type Walker = WalkerClip & { label: string };

export const HOLIDAY_WALKERS: Walker[] = [
  { ...coder, label: "A young man in a Santa hat typing on a laptop as he walks" },
  { ...phone, label: "A young woman filming on her phone" },
  { ...drone, label: "A young man flying a small drone ahead of him" },
  { ...okada, label: "An okada rider checking the tracker on his handlebars" },
  { ...seller, label: "A market woman with goods on her head, holding out her phone for Mobile Money" },
  { ...santaSack, label: "Father Christmas carrying his sack" },
  { ...santaWave, label: "Father Christmas waving" },
  { ...robotGirl, label: "A girl in a Santa hat carrying the cardboard robot she built" },
];
