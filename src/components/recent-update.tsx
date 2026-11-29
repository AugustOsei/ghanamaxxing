import { Fraunces } from "next/font/google";
import Image from "next/image";
import type { LaunchUpdate } from "@/config/updates";

// Only these headings use it, so it isn't preloaded on other pages.
const headingFace = Fraunces({ subsets: ["latin"], style: "italic", weight: "600", preload: false });

// News about a listing, marked out from the rest of the page by a floating gold star balloon.
export function RecentUpdate({ update }: { update: LaunchUpdate }) {
  const date = new Date(update.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <section aria-labelledby="recent-update" className="gm-update relative mt-14 rounded-[2rem] p-6 sm:p-8">
      <Image src="/hero/gold-star.webp" alt="" width={112} height={112} className="gm-float pointer-events-none absolute -top-10 right-3 h-24 w-24 sm:-top-14 sm:right-5 sm:h-28 sm:w-28" />
      <h2 id="recent-update" className={`${headingFace.className} pr-20 text-3xl text-chalk sm:text-4xl`}>
        Recent update
      </h2>
      <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-chalk/90">{update.text}</p>
      <p className="mt-4 text-sm text-muted">
        <time dateTime={update.date}>{date}</time>. Source:{" "}
        <a href={update.source.url} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-chalk hover:decoration-chalk">
          {update.source.label}
        </a>
      </p>
    </section>
  );
}
