import Image from "next/image";
import Link from "next/link";
import { AyekooButton } from "@/components/ayekoo-button";
import { LaunchLogo } from "@/components/launch-logo";
import { SpotlightMedia } from "@/components/home/spotlight-media";
import { FEATURED_LAUNCHES } from "@/config/featured-launches";
import { SPOTLIGHT_ART } from "@/config/spotlight-art";
import { getLaunchType } from "@/config/launch-types";
import { isOptimizable } from "@/lib/format";
import type { GmaxNote } from "@/lib/gmax-note";
import type { Launch } from "@/lib/types";
import type { CSSProperties, ReactNode } from "react";

/** "Week of 7 December", from the week's Monday (YYYY-MM-DD). */
function weekLabel(week: string) {
  const date = new Date(`${week}T00:00:00Z`);
  return `Week of ${date.getUTCDate()} ${date.toLocaleString("en-GB", { month: "long", timeZone: "UTC" })}`;
}

// Every Spotlight sits in this frame: a thick border in the app type's colour with a slow sheen, and a solid
// tab on its top edge that says plainly what it is, so a first-time visitor sees an honour, not another card.
function SpotlightFrame({ color, week, children }: { color: string; week: string; children: ReactNode }) {
  return (
    <section aria-labelledby="weekly-spotlight"
      style={{ "--spot": color } as CSSProperties}>
      <div className="flex items-end">
        <h2 id="weekly-spotlight" className="spotlight-tab">
          <span aria-hidden className="spotlight-tab-star">✦</span>
          Spotlight of the week
        </h2>
        <p className="mb-2 ml-3 hidden text-sm font-medium text-muted sm:block">{weekLabel(week)}</p>
      </div>
      <div className="spotlight-frame">
        <div className="overflow-hidden rounded-[calc(2rem-4px)] rounded-tl-none bg-surface">{children}</div>
      </div>
    </section>
  );
}

export function SpotlightBanner({ launch, note, week }: { launch: Launch; note?: GmaxNote; week: string }) {
  const art = SPOTLIGHT_ART[launch.slug];
  if (art) return <SpotlightStage launch={launch} week={week} />;
  const type = getLaunchType(launch.type);
  const feature = FEATURED_LAUNCHES[launch.slug];
  const image = feature?.imageUrl ?? launch.image_url ?? note?.screenshot?.path;
  const alt = feature?.imageAlt ?? (launch.image_url ? undefined : note?.screenshot?.alt);
  const href = `/launch/${launch.slug}`;
  const videoHref = feature?.videoUrl
    ? feature.videoPoster ? `${href}#featured-video` : feature.videoUrl
    : note?.links.some(({ kind }) => kind === "video") ? `${href}#gmax-videos` : undefined;

  return (
    <SpotlightFrame color={type.color} week={week}>
    <article className={image ? "grid md:grid-cols-[5fr_6fr]" : undefined}>
      {image && (
        <div className="relative aspect-[16/9] overflow-hidden bg-coal md:aspect-auto md:min-h-64">
          <Image src={image} alt={alt ?? `Screenshot of ${launch.name}`} fill unoptimized={!isOptimizable(image)}
            sizes="(max-width: 767px) 100vw, (max-width: 1152px) 45vw, 510px" className="object-cover" />
        </div>
      )}
      <div className="flex flex-col justify-center px-5 py-5 sm:px-8 sm:py-7">
        <p className="text-sm font-medium text-muted sm:hidden">{weekLabel(week)}</p>
        <div className="mt-2 flex min-w-0 items-center gap-3 sm:mt-0">
          <LaunchLogo name={launch.name} logoUrl={launch.logo_url} type={launch.type} size={48} />
          <div className="min-w-0">
            <h3 className="break-words font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              <Link href={href} className="hover:underline">{launch.name}</Link>
            </h3>
            <p className="mt-0.5 text-sm font-medium" style={{ color: type.color }}>{type.label}</p>
          </div>
        </div>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-chalk/85 sm:text-base">
          {feature?.spotlightCopy ?? launch.description ?? note?.summary ?? launch.tagline}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <Link href={href} className="btn">See the app</Link>
          {videoHref && (
            <Link href={videoHref} className="btn-quiet">
              <span aria-hidden>▶</span> {feature?.videoLabel ?? "Watch video"}
            </Link>
          )}
        </div>
      </div>
    </article>
    </SpotlightFrame>
  );
}

// The Spotlight with the app's own art: a wide picture with the name set over it, then a line about the app,
// who made it, and ways to back it. Ayekoo shows no count here; counts stay on the app's own page.
function SpotlightStage({ launch, week }: { launch: Launch; week: string }) {
  const art = SPOTLIGHT_ART[launch.slug];
  const type = getLaunchType(launch.type);
  const feature = FEATURED_LAUNCHES[launch.slug];
  const href = `/launch/${launch.slug}`;
  const maker = feature?.makerName ?? launch.maker_name;

  return (
    <SpotlightFrame color={type.color} week={week}>
      <SpotlightMedia art={art}>
        <p className="font-display text-sm font-semibold text-chalk/85 drop-shadow sm:hidden">{weekLabel(week)}</p>
        <div className="mt-1 flex min-w-0 items-center gap-3 sm:mt-0 sm:gap-4">
          <LaunchLogo name={launch.name} logoUrl={launch.logo_url} type={launch.type} size={56} />
          <h3 className="min-w-0 break-words font-display text-4xl font-bold leading-none tracking-tight drop-shadow-lg sm:text-6xl">
            <Link href={href} className="hover:underline">{launch.name}</Link>
          </h3>
        </div>
      </SpotlightMedia>

      <div className="grid gap-5 px-5 pb-6 pt-4 sm:px-8 sm:pb-8 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
        <div className="min-w-0">
          <p className="max-w-2xl text-base leading-relaxed text-chalk/90 sm:text-lg">
            {feature?.spotlightCopy ?? launch.description ?? launch.tagline}
          </p>
          <p className="mt-2 text-sm text-muted">
            <span style={{ color: type.color }}>{type.label}</span>
            {maker && <> · Made by <span className="text-chalk/80">{maker}</span></>}
            <span className="hidden sm:inline"> · {art.credit}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-start gap-2.5">
          <Link href={href} className="btn">See the app</Link>
          <AyekooButton compact launchId={launch.id} initialCount={launch.ayekoo_count} name={launch.name}
            slug={launch.slug} others={[]} />
        </div>
      </div>
    </SpotlightFrame>
  );
}
