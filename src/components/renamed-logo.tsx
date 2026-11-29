"use client";

import { useState } from "react";
import type { ReactNode } from "react";

// For an app that changed its name: the new logo sits almost over the old one. Point at them (or tap) and they
// slide apart, the old one in dimmed black and white.
export function RenamedLogo({ oldName, newName, oldLogo, newLogo }: { oldName: string; newName: string; oldLogo: ReactNode; newLogo: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setOpen((was) => !was)}
      aria-pressed={open}
      aria-label={`${newName} logo, formerly ${oldName}. Show both logos`}
      className="gm-renamed relative block h-20 shrink-0 cursor-pointer rounded-full"
    >
      <span aria-hidden className="gm-renamed-old absolute top-0 left-0 flex rounded-full">{oldLogo}</span>
      <span aria-hidden className="gm-renamed-new absolute top-0 left-0 flex rounded-full">{newLogo}</span>
    </button>
  );
}
