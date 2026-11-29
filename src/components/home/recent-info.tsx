import Image from "next/image";
import Link from "next/link";
import type { NewsItem } from "@/config/updates";

export type HomeNews = NewsItem & { logos?: { old: string; new: string } };

const action = "font-semibold text-chalk underline decoration-line underline-offset-4 hover:decoration-chalk";

// The lead story on the home page: a picture on the left, and the story centred against it. The section heading stays
// small so the headline leads. There's no article to read; news about an app sends people to say ayekoo, and the
// source sits on the app's page. Without a picture of its own, a rename shows the two real logos.
export function RecentInfo({ items }: { items: HomeNews[] }) {
  if (!items.length) return null;
  return (
    // Its own full-width band, so it doesn't run on from the background around it.
    <div className="gm-news">
      <section aria-labelledby="recent-info" className="mx-auto max-w-6xl px-4">
        <h2 id="recent-info" className="mb-5 font-display text-xl font-semibold text-muted">Recent news</h2>
        <ul className="space-y-10">
          {items.map((item) => (
            <li key={item.headline} className={`grid items-center gap-6 md:gap-12 ${item.image || item.logos ? "md:grid-cols-2" : ""}`}>
              {item.image ? (
                <figure>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                    <Image src={item.image.url} alt={item.image.alt} fill sizes="(max-width: 768px) 92vw, 540px" className="object-cover" />
                  </div>
                  <figcaption className="mt-2 text-xs text-muted">{item.image.credit}</figcaption>
                </figure>
              ) : item.logos && (
                <div aria-hidden className="flex aspect-[2/1] items-center justify-center gap-[7%] rounded-2xl bg-coal ring-1 ring-chalk/10 md:aspect-[16/10]">
                  <Image src={item.logos.old} alt="" width={128} height={128} className="h-auto w-[22%] max-w-32 rounded-full opacity-60 grayscale" />
                  <span className="font-display text-3xl text-muted">→</span>
                  <Image src={item.logos.new} alt="" width={160} height={160} className="h-auto w-[30%] max-w-40 rounded-full" />
                </div>
              )}
              <div>
                <h3 className="font-display text-3xl leading-[1.12] font-bold tracking-tight text-balance text-chalk sm:text-4xl">{item.headline}</h3>
                <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-chalk/80 text-pretty">{item.summary}</p>
                <p className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2">
                  <time dateTime={item.date} className="text-sm text-muted">
                    {new Date(item.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" })}
                  </time>
                  {item.slug ? (
                    <Link href={`/launch/${item.slug}`} className={action}>Say ayekoo on their page</Link>
                  ) : (
                    <a href={item.source.url} target="_blank" rel="noopener noreferrer" className={action}>See the announcement</a>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
