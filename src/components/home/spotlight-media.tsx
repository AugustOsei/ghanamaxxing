"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { SpotlightArt } from "@/config/spotlight-art";

// The Spotlight's picture: the app's own art with its name set over it. The trailer loads only when tapped,
// and then takes the picture's place with the name moved out of its way.
export function SpotlightMedia({ art, children }: { art: SpotlightArt; children: ReactNode }) {
  const [playing, setPlaying] = useState(false);

  if (playing && art.trailerUrl) {
    return (
      <div>
        <div className="relative aspect-video bg-black">
          <video src={art.trailerUrl} poster={art.image} controls autoPlay playsInline preload="none"
            className="absolute inset-0 h-full w-full object-contain" />
        </div>
        <div className="px-5 pt-5 sm:px-8 sm:pt-7">{children}</div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-coal sm:aspect-[16/9] md:aspect-[21/9]">
      <Image src={art.image} alt={art.imageAlt} fill
        sizes="(max-width: 1152px) 100vw, 1120px" className="object-cover object-[center_40%]" />
      {/* Fades the art into the card so the name reads on any picture. */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 via-25% to-transparent to-55%" />
      <div className="absolute inset-x-0 bottom-0 px-5 pb-4 sm:px-8 sm:pb-6">{children}</div>
      {art.trailerUrl && (
        <button type="button" onClick={() => setPlaying(true)}
          className="absolute right-3 top-3 flex items-center gap-2 rounded-full bg-black/55 py-1.5 pl-1.5 pr-3.5 text-xs font-semibold sm:py-2 sm:pl-2 sm:pr-4 sm:text-sm text-white backdrop-blur-md transition hover:bg-black/75 sm:right-5 sm:top-5">
          <span aria-hidden className="grid size-6 place-items-center rounded-full bg-white text-[0.6rem] text-black">▶</span>
          {art.trailerLabel ?? "Watch the trailer"}
        </button>
      )}
    </div>
  );
}
