// The people crossing the holiday floor (src/components/holiday/walkers.tsx). Each is a short walk-in-place loop made
// by scripts/holiday/walker_clip.py from a Higgsfield clip, in public/holiday/walkers/<id>.{webm,mov,json}. The page
// moves them across the floor at the speed measured from the clip, on random paths with staggered starts.
import coder from "../../public/holiday/walkers/coder.json";
import creator from "../../public/holiday/walkers/creator.json";
import designer from "../../public/holiday/walkers/designer.json";
import drone from "../../public/holiday/walkers/drone.json";
import okada from "../../public/holiday/walkers/okada.json";
import santaWave from "../../public/holiday/walkers/santa-wave.json";

export type WalkerClip = {
  id: string;
  width: number;
  height: number;
  /** Where their feet are in the clip, as fractions of its width and height. */
  feet: number[];
  /** Steps per second as generated (scripts/holiday/fit_speed.py); absent for the bike. */
  cadence?: number;
  /** Their height as a fraction of the clip's height. */
  figure: number;
  /** How fast they move, in clip widths and heights per second. Negative x walks to the left. */
  velocity: number[];
  seconds: number;
  /** Where the figure itself is across the clip, as fractions of its width; the rest is its shadow. */
  body?: number[];
};

export type Walker = WalkerClip & {
  label: string;
  /** Drawn this much larger than their clip's height says, so heads come out the same size: the market woman's head
   *  pan counts in her height, which drew her body a quarter too small. */
  scale?: number;
};

// Out of rotation until regenerated:
// - The market woman with the head pan (seller.*): checked frame by frame on 12 Dec 2026, in the cut and in the raw
//   Seedance clip alike. Her near foot lifts toe-up and hangs in the air in front of her for over half a second each
//   cycle, then her feet shuffle together with no clear step (a step-together limp, not a walk). It's in the generated
//   motion, so no retiming fixes it. Back with `scale: 1.28` (her head pan counts in her height) once regenerated.
// - Father Christmas with his sack (santa-sack.*): about two-thirds of his generated loop is frozen frames.
// - The young woman filming on her phone (phone.*) and the child with the robot (robot-girl.*): the generated gait kicks the front leg out stiff and rocks back, generated
//   in near slow motion, so at a natural step rate it reads as an awkward high-kicking scurry. No retiming fixes a gait.
// The designer and the creator (12 Dec 2026) were made with the coder's own recipe: a Seedream still from the character
// sheet with his still as the camera reference, then his exact Seedance prompt ("long, definite natural strides, each
// foot plants and pushes back along the floor"), with only who and what changed. The 11 Dec prompts added "each foot
// lifts clearly off the floor, swings a full step forward", and all three clips made with it came back with a held kick.
// The phone, seller, robot-girl and okada clips were regenerated on 11 Dec 2026 side-on, with props that read at
// phone size. Every clip's speed comes from its own feet and its step rate is recorded (scripts/holiday/fit_speed.py),
// so the page plays everyone at the same steps per second (walkers.tsx).
export const HOLIDAY_WALKERS: Walker[] = [
  { ...coder, label: "A young man in a Santa hat typing on a laptop as he walks" },
  { ...drone, label: "A young man flying a small drone ahead of him" },
  { ...okada, label: "An okada rider checking the tracker on his handlebars" },
  { ...santaWave, label: "Father Christmas waving" },
  { ...designer, label: "A young woman in a Santa hat drawing on a tablet as she walks" },
  { ...creator, label: "A young woman filming herself with her phone in a ring light" },
];
