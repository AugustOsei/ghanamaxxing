import Link from "next/link";
import type { NewsItem } from "@/config/updates";

export type HomeNews = NewsItem & { logos?: { old: string; new: string } };

const dateLabel = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });

// Recent news as a row of equal stories, newest first: date and source, headline, a short summary, one link.
// No pictures here: one story with a picture beside others without looked lopsided, and we don't make stand-in art.
// A story's picture still shows on its app's page. Columns on desktop with hairlines between; a list on phones.
export function RecentInfo({ items }: { items: HomeNews[] }) {
  if (!items.length) return null;
  const columns = items.length === 1 ? "" : items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3";

  return (
    <div className="gm-news">
      <section aria-labelledby="recent-info" className="mx-auto max-w-6xl px-4">
        <h2 id="recent-info" className="flex items-center gap-4 font-display text-xl font-semibold text-chalk">
          Recent news
          <span aria-hidden className="h-px flex-1 bg-green/20" />
        </h2>

        <ul className={`mt-2 grid divide-y divide-green/15 md:mt-8 md:divide-x md:divide-y-0 ${columns}`}>
          {items.map((item) => (
            <li key={item.headline} className="py-6 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0">
              <article className="flex h-full flex-col">
                <p className="text-sm text-muted">
                  <time dateTime={item.date}>{dateLabel(item.date)}</time> · {item.source.label}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-balance text-chalk sm:text-2xl">
                  {item.headline}
                </h3>
                <p className="mt-2 leading-relaxed text-chalk/70 text-pretty max-md:line-clamp-2">{item.summary}</p>
                <p className="mt-auto pt-3 md:pt-4">
                  {item.slug ? (
                    <Link href={`/launch/${item.slug}`}
                      className="font-semibold text-chalk underline decoration-green/40 underline-offset-4 hover:decoration-chalk">
                      Say ayekoo on their page
                    </Link>
                  ) : (
                    <a href={item.source.url} target="_blank" rel="noopener noreferrer"
                      className="font-semibold text-chalk underline decoration-green/40 underline-offset-4 hover:decoration-chalk">
                      Read on {item.source.label}<span aria-hidden className="ml-1 text-muted">↗</span>
                    </a>
                  )}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
