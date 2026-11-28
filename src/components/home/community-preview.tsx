import Image from "next/image";
import Link from "next/link";
import type { DirectoryEntry } from "@/config/resources";

export function CommunityPreview({ communities }: { communities: DirectoryEntry[] }) {
  if (!communities.length) return null;

  return (
    <section id="communities" aria-labelledby="home-communities-title"
      className="mt-20 scroll-mt-24 border-y border-line bg-[#242427] py-16 sm:mt-28 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <div className="contents lg:block">
          <div className="order-1">
            <p className="font-display text-sm font-semibold text-muted">Communities</p>
            <h2 id="home-communities-title" className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">Find your people</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-chalk/75 sm:text-lg">
              Meet the communities and spaces where Ghana&apos;s makers learn, share ideas and build together.
            </p>
          </div>

          <ul className="order-3 divide-y divide-line border-y border-line lg:mt-8">
            {communities.map((community) => (
              <li key={community.name}>
                <a href={community.url} target="_blank" rel="noopener noreferrer"
                  className="group flex items-center gap-3 py-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chalk">
                  {community.media?.logo && (
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white p-1">
                      <Image src={community.media.logo} alt="" width={40} height={40} unoptimized className="h-10 w-10 object-contain" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-semibold leading-tight group-hover:underline group-hover:underline-offset-4">{community.name}</span>
                    <span className="mt-0.5 block text-xs text-muted">{community.location}</span>
                  </span>
                  <span aria-hidden="true" className="text-lg text-muted transition-colors group-hover:text-chalk">↗</span>
                </a>
              </li>
            ))}
          </ul>

          <Link href="/resources/directory#communities" className="order-4 self-start font-display font-semibold underline decoration-line underline-offset-4 hover:decoration-chalk lg:mt-7 lg:inline-block">
            Explore communities <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div aria-hidden="true" className="order-2 grid grid-cols-2 gap-2 overflow-hidden rounded-[1.75rem] border border-line bg-coal p-2 lg:order-none">
          {communities.map((community) => (
            <div key={community.name} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
              {community.media?.screenshot && (
                <Image src={community.media.screenshot} alt="" fill unoptimized sizes="(max-width: 1023px) 46vw, 22vw"
                  className="object-cover object-top" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
