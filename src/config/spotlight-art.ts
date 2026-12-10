// Official art for an app's week in the Spotlight: a frame from its own trailer or key art, never our own
// drawing of it, and never a picture with the app's own buttons or headline in it. Apps without an entry keep
// the plain Spotlight card with their screenshot.
// Source: https://akofena.reluspatial.com/welcome/ (trailer and its poster frame).
export type SpotlightArt = {
  /** Saved in public/spotlight, about 1440px wide, so it loads quickly on mobile data. */
  image: string;
  imageAlt: string;
  credit: string;
  /** Played only when tapped (preload none): trailers are large. */
  trailerUrl?: string;
  trailerLabel?: string;
};

export const SPOTLIGHT_ART: Record<string, SpotlightArt> = {
  akofena: {
    image: "/spotlight/akofena-trailer-frame.webp",
    imageAlt: "Two Akofena fighters face off on a red-earth savanna as lightning strikes between them.",
    credit: "Frame from the Akofena trailer",
    trailerUrl: "https://akofena.reluspatial.com/welcome/media/trailer-16x9.mp4",
    trailerLabel: "Watch the trailer",
  },
};
