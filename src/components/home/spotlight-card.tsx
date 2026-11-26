import Image from "next/image";
import Link from "next/link";
import { LaunchLogo } from "@/components/launch-logo";
import { FEATURED_LAUNCHES } from "@/config/featured-launches";
import { getLaunchType } from "@/config/launch-types";
import { isOptimizable } from "@/lib/format";
import type { GmaxNote } from "@/lib/gmax-note";
import type { Launch } from "@/lib/types";

export function SpotlightBanner({ launch, note }: { launch: Launch; note?: GmaxNote }) {
  const type = getLaunchType(launch.type);
  const feature = FEATURED_LAUNCHES[launch.slug];
  const image = feature?.imageUrl ?? launch.image_url ?? note?.screenshot?.path;
  const alt = feature?.imageAlt ?? (launch.image_url ? undefined : note?.screenshot?.alt);
  const href = `/launch/${launch.slug}`;
  const videoHref = feature?.videoUrl
    ? feature.videoPoster ? `${href}#featured-video` : feature.videoUrl
    : note?.links.some(({ kind }) => kind === "video") ? `${href}#gmax-videos` : undefined;

  return (
    <article aria-labelledby="weekly-spotlight"
      className={`overflow-hidden rounded-[1.75rem] border bg-surface ${image ? "grid md:grid-cols-[5fr_6fr]" : ""}`}
      style={{ borderColor: `${type.color}55` }}>
      {image && (
        <div className="relative aspect-[16/9] overflow-hidden bg-coal md:aspect-auto md:min-h-64">
          <Image src={image} alt={alt ?? `Screenshot of ${launch.name}`} fill unoptimized={!isOptimizable(image)}
            sizes="(max-width: 767px) 100vw, (max-width: 1152px) 45vw, 510px" className="object-cover" />
        </div>
      )}
      <div className="flex flex-col justify-center px-5 py-5 sm:px-8 sm:py-7">
        <p id="weekly-spotlight" className="flex items-center gap-2 font-display text-sm font-semibold text-muted">
          <span aria-hidden className="text-base" style={{ color: type.color }}>✦</span>
          Spotlight of the week
        </p>
        <div className="mt-3 flex min-w-0 items-center gap-3">
          <LaunchLogo name={launch.name} logoUrl={launch.logo_url} type={launch.type} size={48} />
          <div className="min-w-0">
            <h2 className="break-words font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              <Link href={href} className="hover:underline">{launch.name}</Link>
            </h2>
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
  );
}
