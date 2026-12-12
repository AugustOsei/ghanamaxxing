"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { LaunchLogo } from "@/components/launch-logo";
import { getLaunchType } from "@/config/launch-types";
import { isOptimizable } from "@/lib/format";
import type { Launch } from "@/lib/types";

export type BrowseApp = Pick<Launch, "slug" | "name" | "tagline" | "type" | "logo_url"> & {
  image?: { url: string; alt: string };
  summary?: string;
  videoHref?: string;
};

export function RankingsPreview({ apps, size, featuredType }: {
  apps: BrowseApp[];
  size: number;
  featuredType: Launch["type"];
}) {
  const category = getLaunchType(featuredType);
  const { recentlyAdded, featured, randomPool } = useMemo(() => {
    const recentlyAdded = apps.slice(0, size);
    const featured = apps.filter((app) => app.type === featuredType).slice(0, size);
    const seen = new Set([...recentlyAdded, ...featured].map(({ slug }) => slug));
    const remaining = apps.filter(({ slug }) => !seen.has(slug));
    return { recentlyAdded, featured, randomPool: remaining.length >= size ? remaining : apps };
  }, [apps, featuredType, size]);
  const [randomPicks, setRandomPicks] = useState<BrowseApp[] | null>(null);
  const visiblePicks = randomPicks ?? randomPool.slice(0, size);

  useEffect(() => {
    setRandomPicks(shuffleApps(randomPool, size));
  }, [randomPool, size]);

  return (
    <div className="min-w-0 space-y-8 sm:space-y-10">
      <BrowseSection title="Recently added" apps={recentlyAdded} href="/launches" linkText="Explore all apps" />
      {featured.length > 0 && (
        <BrowseSection title={`Featured category: ${category.label}`} apps={featured}
          href={`/launches?type=${featuredType}`} linkText={`Explore ${category.label.toLowerCase()}`} />
      )}
      <BrowseSection title="Random picks" apps={visiblePicks} href="/launches?board=shuffle" linkText="Explore more apps"
        onRefresh={randomPool.length > 1 ? () => setRandomPicks(shuffleApps(randomPool, size, visiblePicks[0]?.slug)) : undefined} />
    </div>
  );
}

function BrowseSection({ title, apps, href, linkText, onRefresh }: {
  title: string;
  apps: BrowseApp[];
  href: string;
  linkText: string;
  onRefresh?: () => void;
}) {
  // From the title rather than useId(): useId's ids depend on the tree's shape, which differed between server and
  // client with the holiday hero above (a hydration warning); the titles are unique on the page.
  const titleId = `browse-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <section aria-labelledby={titleId}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id={titleId} className="font-display text-xl font-semibold sm:text-2xl">{title}</h2>
        {onRefresh && (
          <button type="button" onClick={onRefresh} className="btn-quiet px-3 py-2 text-sm">
            <span aria-hidden>⟳</span> Pick again
          </button>
        )}
      </div>

      {apps.length ? (
        <ul aria-label={title}
          className="mt-3 grid auto-cols-[min(76vw,17rem)] grid-flow-col gap-3 overflow-x-auto rounded-2xl pb-3 [scrollbar-width:thin] snap-x snap-proximity lg:grid-flow-row lg:grid-cols-4 lg:overflow-visible lg:pb-0">
          {apps.map((app) => {
            const category = getLaunchType(app.type);
            return (
              <li key={app.slug} className="flex min-w-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-surface">
                {!app.image && app.videoHref && (
                  <Link href={app.videoHref} aria-label={`Watch ${app.name} video`}
                    className="grid aspect-[16/10] place-items-center border-b border-line bg-coal font-display font-semibold text-muted hover:text-chalk">
                    <span><span aria-hidden>▶</span> Watch</span>
                  </Link>
                )}
                <Link href={`/launch/${app.slug}`} className="group block focus-visible:outline-offset-[-2px]">
                  {app.image && (
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-coal">
                      <Image src={app.image.url} alt={app.image.alt} fill unoptimized={!isOptimizable(app.image.url)}
                        sizes="(max-width: 1023px) 272px, 270px" className="object-cover object-top" />
                    </div>
                  )}
                  <div className="flex min-w-0 items-center gap-2.5 px-3.5 pt-3.5">
                    <LaunchLogo name={app.name} logoUrl={app.logo_url} type={app.type} size={36} />
                    <div className="min-w-0">
                      <h3 className="break-words font-display text-lg leading-tight font-semibold group-hover:underline">{app.name}</h3>
                      <p className="mt-0.5 text-xs font-medium" style={{ color: category.color }}>{category.label}</p>
                    </div>
                  </div>
                  <p className="px-3.5 pb-3.5 pt-2 text-sm leading-relaxed text-muted">{app.summary ?? app.tagline}</p>
                </Link>
                {app.image && app.videoHref && (
                  <Link href={app.videoHref} aria-label={`Watch ${app.name} video`}
                    className="mx-3.5 mb-3.5 mt-auto self-start rounded-full border border-line px-2.5 py-1 text-xs font-semibold hover:border-muted">
                    <span aria-hidden>▶</span> Watch
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      ) : <p className="mt-4 text-sm text-muted">No apps to show yet.</p>}

      <Link href={href} className="mt-3 inline-block px-1 font-display font-semibold underline decoration-line underline-offset-4 hover:decoration-chalk">
        {linkText}
      </Link>
    </section>
  );
}

function shuffleApps(apps: BrowseApp[], size: number, previous?: string) {
  const shuffled = [...apps];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  if (shuffled.length > 1 && shuffled[0].slug === previous) {
    [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
  }
  return shuffled.slice(0, size);
}
