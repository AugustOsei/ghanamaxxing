import { Libre_Baskerville } from "next/font/google";

// The holiday hero's one serif, loaded only where the hero is. The rendered plate uses the same face
// (scripts/holiday/plaza.py), so the live countdown sentence matches the word set into the floor.
// Not preloaded: the home floor (graphite) sets its sentence in Fredoka, so only the lab's older floors use this, and
// preloading it cost every home visit 20 KB at high priority.
export const serif = Libre_Baskerville({ weight: "700", subsets: ["latin"], display: "swap", preload: false });
