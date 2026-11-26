import type { Metadata } from "next";
import Link from "next/link";
import { CediBandHero } from "@/components/cedi/cedi-band-hero";
import { CategoryGrid } from "@/components/home/category-grid";
import { JsonLd } from "@/components/json-ld";
import { RankingsPreview, type BrowseApp } from "@/components/home/rankings-preview";
import { SpotlightBanner } from "@/components/home/spotlight-card";
import { LaunchMap } from "@/components/map/launch-map";
import { spotlightOfTheWeek, weekStart } from "@/lib/boards";
import { getApprovedLaunches } from "@/lib/launches";
import { FEATURED_LAUNCHES } from "@/config/featured-launches";
import { BOARDS } from "@/config/rankings";
import { getGmaxNotes } from "@/lib/gmax-notes";
import { SITE } from "@/config/site";

export const revalidate = 60;

export const metadata: Metadata = { alternates: { canonical: "/" } };

const link = "underline decoration-2 decoration-line underline-offset-[0.18em] transition-colors hover:decoration-chalk";

export default async function HomePage() {
  const launches = await getApprovedLaunches({ includeListedAt: true });
  const spotlight = spotlightOfTheWeek(launches);
  const notes = await getGmaxNotes(launches);
  const week = weekStart();
  const listedTime = (launch: (typeof launches)[number]) => Date.parse(launch.listed_at ?? launch.created_at);
  const addedThisWeek = launches.filter((launch) => listedTime(launch) >= Date.parse(week)).length;

  const apps = [...launches]
    .sort((a, b) => listedTime(b) - listedTime(a) || a.slug.localeCompare(b.slug))
    .map((launch): BrowseApp => {
      const { id, slug, name, tagline, type, logo_url, image_url } = launch;
      const note = notes.get(id);
      const feature = FEATURED_LAUNCHES[slug];
      const imageUrl = note?.screenshot?.path ?? image_url ?? feature?.imageUrl;
      const alt = note?.screenshot?.alt ?? (image_url ? `Screenshot of ${name}` : feature?.imageAlt);
      const summary = note?.summary.trim().split(/(?<=[.!?])\s/)[0];
      return {
        slug, name, tagline, type, logo_url,
        image: imageUrl ? { url: imageUrl, alt: alt ?? `Screenshot of ${name}` } : undefined,
        videoHref: feature?.videoUrl
          ? feature.videoPoster ? `/launch/${slug}#featured-video` : feature.videoUrl
          : note?.links.some((item) => item.kind === "video") ? `/launch/${slug}#gmax-videos` : undefined,
        summary: summary && summary.length > 150 ? `${summary.slice(0, 147).trimEnd()}…` : summary,
      };
    });

  return (
    <>
      <JsonLd
        data={{
          "@type": "WebSite",
          name: SITE.name,
          url: SITE.url,
          description: SITE.description,
          publisher: { "@type": "Organization", name: "August Engine", url: "https://www.augustengine.com" },
        }}
      />
      {/* The cedi band, for Ghana's new Heritage Series notes (Nov 2026). The letters hero it replaced is
          still in src/components/hero/hero.tsx: swap it back with <Hero /> when the moment has passed. */}
      <CediBandHero theme="dark" />

      <div className="gm-adinkra">
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:pt-24">
        <p className="max-w-4xl font-display text-[clamp(1.75rem,5vw,3.25rem)] leading-[1.12] font-semibold tracking-tight text-balance lg:mx-auto lg:text-center">
          So many wonderful apps and startups are coming out of Ghana, I thought I&apos;d build something to help people{" "}
          <Link href="/launches" className={link}>discover</Link> them and{" "}
          <Link href="/launches" className={link}>back</Link> them. Call it Ghanamaxxing.
        </p>
        <p className="mt-6 max-w-2xl text-lg text-muted text-pretty lg:mx-auto lg:text-center">
          <Link href="/launches?type=ai" className={link}>AI</Link> tools,{" "}
          <Link href="/launches?type=fintech" className={link}>fintech</Link>,{" "}
          <Link href="/launches?type=games" className={link}>games</Link> and more, from Accra, Kumasi, Tamale and
          beyond. Say ayekoo to the ones you love, find the builders on the <a href="#map" className={link}>map</a>, and if
          you know one we&apos;ve missed or you&apos;re building your own, <Link href="/submit" className={link}>add it</Link>.
        </p>
        {/* Live count: grows with every approved launch. "Added this week" only shows when it's true. */}
        <p className="mt-8 flex items-center gap-2.5 font-display text-lg lg:justify-center lg:text-center">
          <span aria-hidden className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green" />
          </span>
          <span>
            <strong className="font-semibold tabular-nums">{launches.length}</strong> apps and startups from Ghana so far, and counting
            {addedThisWeek > 0 && <span className="text-muted">. {addedThisWeek} added this week</span>}
          </span>
        </p>
        <div className="mt-6 flex flex-wrap gap-3 lg:justify-center">
          <Link href="/launches" className="btn">Explore</Link>
          <Link href="/submit" className="btn-quiet">Add yours</Link>
        </div>
      </section>
      </div>

      <section id="discover" aria-label="Spotlight of the week and browse" className="mx-auto max-w-6xl scroll-mt-28 space-y-5 px-4">
        {spotlight && <SpotlightBanner launch={spotlight} note={notes.get(spotlight.id)} />}
        <RankingsPreview apps={apps} size={BOARDS.previewSize} featuredType={BOARDS.featuredType} />
      </section>

      <CategoryGrid launches={launches} />

      <section id="map" aria-label="Map of apps and startups" className="mt-24 scroll-mt-14">
        <LaunchMap launches={launches} className="h-[80svh] min-h-[480px]" />
      </section>
    </>
  );
}
