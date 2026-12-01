import type { CSSProperties } from "react";
import Link from "next/link";
import { CategoryDrawing } from "./category-drawing";
import { collectionForType } from "@/config/collections";
import { LAUNCH_TYPES, type LaunchType } from "@/config/launch-types";
import type { Launch } from "@/lib/types";

const DESCRIPTIONS: Record<LaunchType, string> = {
  ai: "Language and intelligence",
  fintech: "Money and payments",
  commerce: "Shopping and selling",
  games: "Games to play",
  edtech: "Tools for learning",
  healthtech: "Care and research",
  agritech: "Farming and food",
  logistics: "Delivery and fulfilment",
  business: "Tools for running a business",
  creative: "Tools for making",
  other: "More to discover",
};

export function CategoryGrid({ launches }: { launches: Pick<Launch, "type">[] }) {
  const counts = Object.fromEntries(LAUNCH_TYPES.map((type) => [type.value, 0])) as Record<LaunchType, number>;
  for (const launch of launches) counts[launch.type] += 1;
  return (
    <section aria-labelledby="home-categories-title" className="mx-auto max-w-6xl px-4">
      <div className="mb-7 sm:mb-8">
        <h2 id="home-categories-title" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Explore by category</h2>
        <p className="mt-2 text-muted">Find apps and startups by what they do.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {LAUNCH_TYPES.map((type, i) => {
          const collection = collectionForType(type.value);
          const href = collection ? `/${collection.slug}` : `/launches?type=${type.value}`;
          return (
            // Compact tiles: they're a menu, so the name leads and the count sits quietly with the description.
            <Link
              key={type.value}
              href={href}
              className={`category-card group grid grid-cols-[auto_1fr] content-start items-center gap-x-3 gap-y-1.5 rounded-2xl border border-line bg-surface p-3 focus-visible:border-chalk sm:content-center sm:gap-x-4 sm:gap-y-0.5 sm:p-4${
                // On phones an odd last tile spans both columns instead of sitting alone.
                i === LAUNCH_TYPES.length - 1 && LAUNCH_TYPES.length % 2 ? " col-span-2 sm:col-span-1" : ""}`}
              style={{ color: type.color, "--category-color": type.color } as CSSProperties}
            >
              <span className="relative h-10 w-10 sm:row-span-2 sm:h-14 sm:w-14">
                <CategoryDrawing type={type.value} className="pointer-events-none h-full w-full" />
              </span>
              <span className="font-display text-base font-semibold leading-tight text-chalk sm:self-end sm:text-xl">{type.label}</span>
              <span className="col-span-2 text-xs leading-snug text-muted sm:col-span-1 sm:col-start-2 sm:self-start sm:text-sm">
                <span className="tabular-nums">{counts[type.value]}</span> {counts[type.value] === 1 ? "app" : "apps"} · {DESCRIPTIONS[type.value]}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
