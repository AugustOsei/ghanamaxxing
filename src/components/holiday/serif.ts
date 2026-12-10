import { Libre_Baskerville } from "next/font/google";

// The holiday hero's one serif, loaded only where the hero is. The rendered plate uses the same face
// (scripts/holiday/plaza.py), so the live countdown sentence matches the word set into the floor.
export const serif = Libre_Baskerville({ weight: "700", subsets: ["latin"], display: "swap" });
