import Image from "next/image";
import type { GmaxNote } from "@/lib/gmax-note";

const textLink = "underline decoration-line underline-offset-4 hover:text-chalk hover:decoration-chalk";

function videoEmbed(url: URL) {
  const segments = url.pathname.split("/").filter(Boolean);
  const [route, id] = segments;
  const host = url.hostname;

  if (["youtube.com", "www.youtube.com", "m.youtube.com", "www.youtube-nocookie.com", "youtu.be"].includes(host)) {
    const videoId = host === "youtu.be"
      ? route
      : route === "watch"
        ? url.searchParams.get("v")
        : ["shorts", "embed", "live"].includes(route) ? id : null;
    if (videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return `https://www.youtube-nocookie.com/embed/${videoId}`;
    }
  }

  if (["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(host)) {
    const videoId = route === "video" ? id : route;
    if (/^\d+$/.test(videoId)) return `https://player.vimeo.com/video/${videoId}`;
  }
}

function GmaxVideo({ label, url }: { label: string; url: string }) {
  const videoUrl = new URL(url);
  const embed = videoEmbed(videoUrl);
  const direct = /\.(mp4|m4v|webm|ogv)$/i.test(videoUrl.pathname);

  if (!embed && !direct) {
    return <a href={url} target="_blank" rel="noopener noreferrer" className="btn-quiet">Watch · {label} ↗</a>;
  }

  return (
    <figure className="w-full max-w-[640px]">
      <figcaption className="mb-2 font-display font-semibold">{label}</figcaption>
      {embed ? (
        <iframe
          title={label}
          src={embed}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
          className="aspect-video w-full rounded-xl bg-coal"
        />
      ) : (
        <video
          src={url}
          controls
          playsInline
          preload="metadata"
          aria-label={label}
          className="aspect-video w-full rounded-xl bg-coal"
        />
      )}
      <a href={url} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-block text-sm text-muted ${textLink}`}>
        Open original video ↗
      </a>
    </figure>
  );
}

export function GmaxNotes({ note }: { note: GmaxNote }) {
  const videos = note.links.filter(({ kind }) => kind === "video");
  const links = note.links.filter(({ kind }) => kind !== "video");
  return (
    <section aria-labelledby="gmax-notes" className="mt-10 rounded-[2rem] border border-line bg-surface p-5 sm:p-7">
      <h2 id="gmax-notes" className="font-display text-2xl font-semibold">Notes from G-Max, the AI</h2>
      <p className="mt-1 text-sm text-muted">A quick look at what the app does and where to try it, researched with AI.</p>
      <p className="mt-3 max-w-[65ch] leading-relaxed text-chalk/90">{note.summary}</p>
      {note.screenshot && (
        <figure className="mt-5">
          <Image src={note.screenshot.path} alt={note.screenshot.alt} width={note.screenshot.width} height={note.screenshot.height}
            sizes="(max-width: 640px) 85vw, 640px" className="h-auto w-full max-w-[640px] rounded-xl" />
          <figcaption className="mt-2 text-sm text-muted">
            <a href={note.screenshot.source.url} className={textLink}>{note.screenshot.source.label}</a>
          </figcaption>
        </figure>
      )}
      {videos.length > 0 && (
        <div id="gmax-videos" className="mt-5 grid scroll-mt-28 gap-5">
          {videos.map(({ label, url }) => <GmaxVideo key={url} label={label} url={url} />)}
        </div>
      )}
      {links.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {links.map(({ label, url }) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="btn-quiet">
                {label} ↗
              </a>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
        <span>{note.sources.length === 1 ? "Source" : "Sources"}</span>
        {note.sources.map(({ label, url }) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer" className={textLink}>{label}</a>
        ))}
      </p>
    </section>
  );
}
