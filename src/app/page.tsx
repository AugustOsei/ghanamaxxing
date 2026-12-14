import type { Metadata } from "next";
import Link from "next/link";
import type { RingApp } from "@/components/apps-ring/app-ring-hero";
import { HomeHero } from "@/components/home/home-hero";
import { isHolidaySeason } from "@/config/holiday";
import { CategoryGrid } from "@/components/home/category-grid";
import { CommunityPreview } from "@/components/home/community-preview";
import { JsonLd } from "@/components/json-ld";
import { RankingsPreview, type BrowseApp } from "@/components/home/rankings-preview";
import { SpotlightBanner } from "@/components/home/spotlight-card";
import { LaunchMap } from "@/components/map/launch-map";
import { dailyShuffle, spotlightOfTheWeek, weekStart } from "@/lib/boards";
import { getApprovedLaunches } from "@/lib/launches";
import { FEATURED_LAUNCHES } from "@/config/featured-launches";
import { BOARDS } from "@/config/rankings";
import { DIRECTORY } from "@/config/resources";
import { getGmaxNotes } from "@/lib/gmax-notes";
import { homeNews } from "@/lib/home-news";
import { RecentInfo } from "@/components/home/recent-info";
import { SITE } from "@/config/site";

export const revalidate = 60;

export const metadata: Metadata = { alternates: { canonical: "/" } };

const link = "underline decoration-2 decoration-line underline-offset-[0.18em] transition-colors hover:decoration-chalk";

export default async function HomePage() {
  const launches = await getApprovedLaunches({ includeListedAt: true });
  const spotlight = spotlightOfTheWeek(launches);
  const notes = await getGmaxNotes(launches);
  const week = weekStart();
  const news = homeNews(launches);
  const listedTime = (launch: (typeof launches)[number]) => Date.parse(launch.listed_at ?? launch.created_at);
  const addedThisWeek = launches.filter((launch) => listedTime(launch) >= Date.parse(week)).length;

  // From 15 Dec to 6 Jan the holiday floor; HOLIDAY_PREVIEW=1 in .env.local shows it early, locally only.
  const holiday = isHolidaySeason(Date.now()) || process.env.HOLIDAY_PREVIEW === "1";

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
      {/* From 15 Dec to 6 Jan the holiday floor with its countdown to 2027 (src/config/holiday.ts); otherwise the app
          ring: the listings themselves round Ghana's flag. It replaced the cedi band (Nov 2026), which is still at
          /lab/cedi; the original letters hero is in src/components/hero/hero.tsx. The page revalidates every minute,
          so the switch happens by itself. HOLIDAY_PREVIEW=1 in .env.local shows it early, locally only. */}
      <HomeHero
        holiday={holiday}
        // (Not sent to the page while the holiday floor shows.)
        apps={holiday ? [] : dailyShuffle(launches).map(({ slug, name, tagline, type, city, logo_url }): RingApp => ({ slug, name, tagline, type, city, logo_url }))}
        total={launches.length}
      />

      {/* The Adinkra wall carries on from the app ring; under the holiday floor it would be a second texture. */}
      <div className={holiday ? undefined : "gm-adinkra"}>
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:pt-24">
        <h2 className="max-w-4xl font-display text-[clamp(1.75rem,5vw,3.25rem)] leading-[1.12] font-semibold tracking-tight text-balance md:mx-auto md:text-center">
          Discover and back the apps and startups coming out of Ghana.
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-muted text-pretty md:mx-auto md:text-center">
          <Link href="/launches?type=ai" className={link}>AI</Link> tools,{" "}
          <Link href="/launches?type=fintech" className={link}>fintech</Link>,{" "}
          <Link href="/launches?type=games" className={link}>games</Link> and more, from Accra, Kumasi, Tamale and
          beyond. Say ayekoo to the ones you love, see where they&apos;re made on the{" "}
          <a href="#map" className={link}>map</a>, and if you&apos;re building one,{" "}
          <Link href="/submit" className={link}>add it</Link>.
        </p>
        {/* Live count: grows with every approved launch. "Added this week" only shows when it's true. */}
        <p className="mt-8 flex items-center gap-2.5 font-display text-lg md:justify-center md:text-center">
          <span aria-hidden className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green" />
          </span>
          <span>
            <strong className="font-semibold tabular-nums">{launches.length}</strong> apps and startups from Ghana so far, and counting
            {addedThisWeek > 0 && <span className="text-muted">. {addedThisWeek} added this week</span>}
          </span>
        </p>
        <div className="mt-6 flex flex-wrap gap-3 md:justify-center">
          <Link href="/launches" className="btn">Explore</Link>
          <Link href="/submit" className="btn-quiet">Add yours</Link>
        </div>
      </section>
      </div>

      <RecentInfo items={news} />

      <section id="discover" aria-label="Spotlight of the week and browse" className="mx-auto max-w-6xl scroll-mt-28 space-y-16 px-4 sm:space-y-20">
        {spotlight && <SpotlightBanner launch={spotlight} note={notes.get(spotlight.id)} week={week} />}
        <RankingsPreview apps={apps} size={BOARDS.previewSize} featuredType={BOARDS.featuredType} />
      </section>

      {/* A sunken band with the Adinkra wall lets categories read as a pause after the app cards. */}
      <div className="gm-well mt-20 sm:mt-28">
        <CategoryGrid launches={launches} />
      </div>

      <CommunityPreview communities={DIRECTORY.find((section) => section.id === "communities")?.entries.slice(0, 4) ?? []} />

      <section id="map" aria-label="Map of apps and startups" className="mt-24 scroll-mt-14">
        <LaunchMap launches={launches} className="h-[80svh] min-h-[480px]" />
      </section>
    </>
  );
}
