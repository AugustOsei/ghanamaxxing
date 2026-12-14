# Ghanamaxxing: notes for Claude

Read README.md for setup, the data model and deploy steps. This file is the "why" and the house rules.

## What it is

A site to **discover and back the apps and startups coming out of Ghana**, with a live map of where they're
made. Built by Augustine Osei (August Engine) in one night, launched on X/LinkedIn. Live at www.ghanamaxxing.com.

## Product principles (decided with the owner; don't undo without asking)

- **Supportive, never competitive.** The makers didn't ask to be listed. No rankings, leaderboards, "most popular",
  vote counts in lists, winners or "people's choice". Counts appear only on a launch's own page.
- **Ayekoo, not votes or stars.** One tap, no sign-in, "Ayekoo (Well done, Twi)". The phrase rotates through
  Ghanaian languages via `src/config/ayekoo.ts`; only add phrases checked by fluent speakers.
- **Spotlight of the week** is a celebration, picked at random (or pinned for one week:
  `SPOTLIGHT.pinned` takes a slug and that week's Monday, and lapses by itself), never by count.
- **Honest copy.** Don't overpromise ("everything Ghana is building" was rejected). The home caption speaks for the
  site ("Discover and back the apps and startups coming out of Ghana."); the owner's first-person origin line opens
  the About page, signed (moved there Nov 2026 once the site outgrew its launch-night framing). Describe what it is; don't describe what it isn't. Plain words: "apps and startups"
  (not "launches"/"entries"/"builds") in visitor-facing copy.
- **Listings we added** show one quiet line: "Is this yours? Claim it to update the details." The owner dropped the
  longer "we added this / take it down" caption because it read as unsure. Removal stays in the footer and on About.
- **Keep listings simple:** logo, name, one-liner, type, city, link. Don't nag for missing details.

## Design system

- Dark graphite base, satin bubble letters: GHANA in deep gold, MAXXING in Ghana green, over a dense wall of faint
  Adinkra symbols behind the hero and the section under it (`scripts/hero/adinkra_pattern.py`;
  public domain or CC0 only, and don't redraw or add one without checking it with someone who knows them). Satin on purpose: full gloss looked like inflatable vinyl, and matte clay lost the charm. Letters come
  from `scripts/hero/satin_letters.py`, then the icons and share card from `scripts/hero/brand_images.py`. No cream or
  yellow elsewhere in the UI (beyond the word, its G logo and icons, gold appears only in the Ayekoo button's filled
  state and the star balloon on a listing's "Recent update" box (`src/config/updates.ts`, `scripts/hero/satin_star.py`)).
- Fonts: Fredoka (display, rounded) and Figtree (body). Sentence case; no all-caps labels.
- Buttons: `.btn` (glossy black bubble) and `.btn-quiet` (outline), in `globals.css`.
- One page background (graphite). Sections are separated by space, not alternating shades; the home page has one
  sunken band (`.gm-well`, Explore by category) with the Adinkra symbols pressed into it. Keep it to one per page.
  The owner added one more band: "Recent news" (`.gm-news`, deep green), which only shows when there is news.
- Colour comes from content: each launch type has a ring colour (`src/config/launch-types.ts`).
- Mobile first: most visitors are on phones on Ghanaian mobile data. Keep pages light.

## Architecture map

- `src/components/cedi/cedi-band-hero.tsx`: **the home hero for Nov 2026, now only at `/lab/cedi`**, for Ghana's new
  Heritage Series cedi notes; the app ring below took over its machinery and the flag. The eight real notes (Bank of Ghana images, credited on the page; `src/config/cedi-notes.ts`, files in
  `public/hero/cedi`, `-sm` versions for the ring) as one ribbon bent round a cylinder in CSS 3D, tilted so the
  fronts show near and the backs inside; drag to spin, tap to open a note (GSAP: it flies out and its back turns
  over like a page). Notes bend because each is cut into strips (`paper.ts`). In the middle, Ghana's flag on a pole:
  a live cloth simulation drawn with plain WebGL (`shader-flag.tsx`), matte, never loops, about 1 ms a step. Dark
  theme on the Adinkra wall, black on black. The pole is split at the ring's middle and layered by hand because
  the browser's 3D depth sort drew it over the near notes. Rejected along the way, so don't bring back without
  asking: tribute/fake notes, kente stripe borders, a green or flag-filled map, the word inside the map, cash
  bundles, POV hands, glossy flags, any looping or crossfaded flag video, sine-wave flags. `/lab/cedi` shows the
  band (`?theme=dark`, `?v=pair` for the unfinished girl-and-boy version with stand-in characters).
- `src/components/holiday/floor-hero.tsx`: **the home hero from 12 Dec 2026 (switched on early; planned for 15 Dec) to 6 Jan 2027** (`src/config/holiday.ts`;
  the page picks it by date and goes back to the app ring by itself; also at `/lab/holiday`, where `?now=2026-12-31T23:59:50Z`
  previews midnight; `?floor=oxide` / `?floor=deep-oxide` show the earlier floors; `HOLIDAY_PREVIEW=1` in `.env.local` shows
  it on the local home page early, never set it on Vercel). A polished graphite floor in the page's own blue-grey black, lit by
  one soft neutral light that is only a lighter black, falling off to the page's colour at the edges (a warm sun read
  as sepia against the cool site, and the red-oxide floor fought it outright), seen from above, with GHANAMAXXING set
  into it in the site's own Fredoka SemiBold (`scripts/holiday/Fredoka-SemiBold.ttf`, overlaps merged so Blender
  doesn't punch holes in the A's) and one colour, a near-black matte tone, like the reference August liked (one
  font, one colour from the floor). Floor and word are one Blender render per layout (`scripts/holiday/plaza.py`, then
  `finish.py`; about 20 KB each), which also writes where the countdown's floor panel lands in the image. The countdown
  is live DOM laid into the floor with one `matrix3d` from those corners, laid out at the size it shows (`zoom` on the inner
  panel) so the matrix only adds perspective (shrunk by the matrix, the lamps and their labels were resampled and blurred): a sentence that changes unit as midnight nears
  ("21 days to 2027", "14 hours…", "39 minutes…", "5 seconds…") over a row of lamps labelled hours / minutes /
  seconds (unlabelled, "06:21:38" read as a clock), then "Happy new year" with 2027 in
  the lamps and confetti in the flag colours at the moment itself. Rejected on the way, so don't bring back without
  asking: the bubble letters on the floor, the Adinkra tile floor, white terrazzo chips (read as snow), the red-oxide floor
  and any warm-tinted light (clashed with the cool black site), a serif on the floor (a different voice from the rest of the
  site), a dark fade under the header, the Adinkra wall under this hero (two textures), two-colour type,
  a bare row of numbers with no sentence, and a light sand theme for the whole site (tried 12 Dec 2026: on a light
  floor the walkers lost their punch and every flaw in their movement showed; August kept the dark site). Six walkers cross it as of 12 Dec 2026: the coder, the drone pilot, the okada rider, the waving Father Christmas, and two women added that day, a designer in a Santa hat drawing on a tablet and a creator filming herself in a ring light (which faces her, as August asked, so from the camera it's the ring's dark back with a glow round the edge). They were made with the coder's own recipe (his still as the camera reference, his exact Seedance prompt with only who and what changed): the 11 Dec prompts added "each foot lifts clearly off the floor, swings a full step forward", and all three clips made with it came back with a held kick, so never use that wording. Out until regenerated (reasons in `holiday-walkers.ts`): Father Christmas with his sack (frozen frames), the phone woman and the robot girl (stiff high kick), and the market woman with the head pan (her near foot hangs in the air toe-up for over half a second each cycle, then her feet shuffle together: a step-together limp that's in the raw Seedance clip, so no processing fixes it).
  The phone lady, market woman, robot girl and okada were regenerated on 11 Dec 2026 side-on, with props big and bright
  enough to read at phone size (a glowing phone held high, a silver head pan of fruit, a blue robot, spoked wheels that
  visibly turn); every clip is retimed and timed by step rate (below). The background remover dropped props in and out (the
  silver head pan flickered, the blue robot was missing): `walker_clip.py` now carries the matte through time along
  optical flow, only where colour still matches and the remover had the figure nearby within a third of a second,
  then removes floor-looking pixels where the figure only passes now and then; `--fill` also keeps strongly coloured
  props the remover never had (the robot), and `--fill-tone` grey ones (the creator's ring light and phone, whose dark back the remover took for
  floor: above the waist and ahead of the figure only, so the shadow and the floor's light bands stay out). Generated walks hold and lurch (Seedance's speed ramp), so each loop is
  retimed to move at a constant rate, wrapping round its seam, with optical-flow in-betweens (`--wheels` leaves the
  bike as generated). `fit_speed.py` records each clip's steps per second from the legs' repeat, and the page plays
  each walker at their own step rate between 1.7 and 2.3 steps/s, chosen so everyone covers about half a body height a second (`BODY_HEIGHTS_PER_SECOND` in `walkers.tsx`): one rate for all left the coder, whose generated stride is half the others', crawling at half their pace. He's capped at 2.3 (a brisk walk) and is still the slowest, so near-slow-motion clips walk naturally;
  check the step count against the feet by eye, since a wrong count plays someone twice too fast. Give a side-on clip no vertical speed (VY 0): the waving Father Christmas carried a downward drift of a quarter of his forward speed, so on desktop no lane could hold his crossing and he never appeared. Every finished clip goes through `scripts/holiday/clean_edges.py` (walker_clip.py calls it): soft edge pixels lighter than the figure take the figure's colour, so there's no pale outline from the studio floor, and light specks away from the figure are dropped. `scale` in
  `holiday-walkers.ts` evens out head sizes where a prop counts in the clip's height (the market woman's head pan) (`src/components/holiday/walkers.tsx`,
  `src/config/holiday-walkers.ts`): soft clay figures from one Higgsfield character sheet (Seedream), each animated with
  Seedance 2.5 on a grey floor at this camera and sun, generated walking on the spot with the same first and
  last frame (a seamless loop; cut loops from walk-across clips, and crossfaded or morphed seams, all showed as obvious
  repeats), then cut by `scripts/holiday/walker_clip.py --in-place VX VY` (speed in figure heights per second, measured
  from the earlier walk-across clips, then checked against the clip's own planted foot by `scripts/holiday/fit_speed.py`,
  which rewrites it when it is off by more than half; it follows any small drift and closes on the best-matching frame), shadow drawn from the
  figure's own silhouette cast toward the bottom right (cutting real shadows out of these clips either brought the
  floor's light bands along or broke them off), movement evened out with optical-flow in-betweens, ~80–180 KB WebM, constant-quality HEVC .mov of similar size for Safari). The page moves them across
  the floor at the clip's own speed, sized by the floor's depth, entering past one edge and leaving past the other in the
  direction they face, never mirrored. Lanes are planned for the whole crossing: clear of the word and countdown (one band, from the
  word's top, measured as panel heights in `WORD_ABOVE` in `floor-hero.tsx`; a diagonal walker may cut across for a few
  seconds), above and below it, of the page fades, and at least 1.3 figure heights from anyone else's
  lane (closer, people stacked or walked through each other); on wide screens a lane can hold followers spaced well apart; nobody appears twice
  at once and the two Father Christmases never cross together. A player only shows a walker once its clip is playing. The hero is `isolation: isolate` so the
  walkers' depth-sorted z-indexes stay under the sticky header.
  Up to 4 at a time on phones, 5 on desktop (never more players than walkers), started just after the hero paints (not on page load, which waits for the map), none with reduced motion or Data Saver. Each
  clip's speed is fitted over its own stride (generated walks speed up and slow down), so feet stay planted. Drawn at about 1.5 m tall
  on desktop and 1.85 m on phones (`WALKER_METRES`; 15% up on 12 Dec 2026 from 1.3 and 1.6 so what they carry reads, with lanes below the lamps moved down so heads clear the labels) against the lettering on purpose (life size looked like giants; at
  1.3 m on a phone they were about 45px and what they carried was lost), each stepping at their own natural rate (see above) whatever their generated pace. Walkers face their direction of travel, so clips
  are never mirrored (that would flip the shadow against the sun).
- `src/components/apps-ring/app-ring-hero.tsx`: **the home hero since late Nov 2026** (also at `/lab/apps` for tuning). The cedi band's
  ring and flag, but the tiles are the listings (logo, type ring, name). Only 12 (phone) / 18 tiles exist; each picks
  up the next app in a per-day shuffle as it passes behind the flag, so the ring cycles through every listing and no
  spot means rank. Each visit starts at a random point in that shuffle (chosen after hydration), so no app gets the
  first tiles for every visitor that day. Tap a tile: it flies out and turns over to its one-liner and a link to its page. No counts.
- `src/components/hero/hero.tsx`: the original hero, not on the home page. Letter grid (3 per row on phones, GHANA/MAXXING wide) and the walk-out
  sequencer: two reusable `<video>` players, overlapping chain, rest after a cycle, a cut inside the letter so
  nothing shows through its gaps, Safari Low Power Mode unlock. A frame-by-frame loop fires the bump and handoff and
  pushes characters home. Per-character tuning (`feet`, `edge`, `handoffAt`, `bumpAt`, `exit`) is in
  `src/config/characters.ts`; values are measured from the clips.
- `src/components/map/launch-map.tsx`: MapLibre (lazy-loaded) + OpenFreeMap dark style + Supercluster. The worker
  is served from `public/maplibre/` (copied by `postinstall`) because bundling breaks MapLibre's worker URL.
- `src/app/api/ayekoo/route.ts`: GET state / POST toggle, service role, cookie `gm_vk`, IP-hash limits.
- `src/app/submit/actions.ts`: Add yours, inserts a `pending` launch plus a private `launch_submissions` row.
- `src/components/home/spotlight-card.tsx`: Spotlight of the week. An app with official art in `src/config/spotlight-art.ts`
  (a trailer frame or key art with none of its own buttons or headline, saved in `public/spotlight`) gets the wide card: name over the
  art, "Spotlight · week of …", maker, trailer that loads only on tap, and a count-free Ayekoo (`compact`). Others keep the plain card.
- `src/lib/boards.ts`: Newest, Shuffle, Spotlight of the week. `src/lib/launches.ts`: public reads.
- `src/lib/supabase/*`: clients, all pinned to the `ghanamaxxing` schema (`DB_SCHEMA`); `service.ts` is server-only.
- `src/components/footer-arch.tsx`: the footer's picture, the Independence Arch in dense ASCII on black (`scripts/hero/arch_ascii.py`, cut out of a CC BY photo credited in the footer) with clouds drifting above it. One colour, crisp silhouette, nothing stray, and the star is negative space. Earlier versions were rejected: photo grain and line art looked messy, and a white footer was too jarring on a dark site. Only runs near the screen.
- `src/lib/maker-email.ts` + `src/app/api/maker-emails/route.ts`: emails to whoever submits a listing: a receipt on submitting, and "it's live" once approved. n8n (`n8n/build_maker_emails_workflow.py`) calls the route every 10 minutes and sends through Gmail, currently from augustministry@gmail.com with the sender name Ghanamaxxing; a domain address (Zoho) is planned.
- `src/lib/notify.ts`: form alerts. Posts to the n8n workflow (`n8n/build_alerts_workflow.py`), which emails August through Gmail.
- New listing logos can go in the Supabase bucket `ghanamaxxing-media` (`logos/<slug>.webp`), which needs no deploy; files in `public/logos` do.
- `src/lib/logo-finder.ts` + `src/app/api/find-logos/route.ts`: n8n calls this every 10 minutes to find logos for new approved listings from their own site icons. Addresses come from a public form, so private hosts are refused. It only fills empty logos, so logos set by hand stay.
- `src/lib/import/launch-input.ts`: shared validation for seed import, admin import and Add yours.
- `src/config/collections.ts` + `src/app/[collection]/page.tsx`: pages for searches like "games made in Ghana". Add a
  page by adding an entry; it reaches the sitemap, footer and Explore by itself. Plain lists, no "top" or "best". No city gets linked from the site, because it's all of Ghana: the Accra page is search-only.
  Structured data goes through `src/components/json-ld.tsx`.

## House rules

- **Adding any app means a full review first:** follow `README.md#new-app-review` and the review rules in `AGENTS.md`
  (verified links and status, a sourced G-Max note, a homepage screenshot, an official video checked on the site and the
  maker's channels, the most specific known place for the map pin, and a completion report saying what wasn't found).
- **Batch commits.** Don't commit/push after every change; wait for a meaningful batch or the owner's go-ahead.
- **Deploy only when asked** ("push it live"): commit, push, then `npx vercel deploy --prod` (GitHub isn't
  connected to Vercel, so a push alone doesn't deploy). Check the live site afterwards.
- **Never print or paste secrets.** Read `.env.local` with `process.loadEnvFile` and pipe values; Vercel env vars are
  set with `npx vercel env add ... < stdin`.
- **Database changes** go in a new numbered migration in `supabase/migrations/`; the owner runs it in the SQL
  Editor. Test it first in PGlite with a stubbed `auth`/`storage`/`extensions` schema. Never touch `public.*`.
- Verify UI changes in the browser at phone (375px) and desktop widths before reporting done.
- Clean up any test data written to the real database.

## Known gaps / things worth auditing

- **Google sign-in isn't configured in Supabase**, so the header's Sign in button is removed until it is. `/signin`
  and `/admin` still exist and depend on it. Put the button back in `site-header.tsx` once it works.
- **Every clip has a fade baked in from 4.67s** (`HERO_TIMING.fadeStartsAt`). A character must be behind their letter
  by then or they ghost out in plain view. Check this for any new clip, and use `edge`/`exit` to get there.
- The five shipped clips also have a sliver wrapped round to the far edges (fixed in the script for new clips, hidden
  by `clip-path` on `.gm-walker` for these). Re-rendering them from the originals would remove both this and the fade.
- Admin pages (`src/app/admin/*`) were built early and only lightly restyled.
- `src/components/home/rankings-preview.tsx` and `src/config/rankings.ts` keep old names; they now hold the
  Newest/Shuffle preview and Spotlight settings.
- Spotlight of the week is computed, not yet saved to `spotlights` (no-repeat rule not enforced).
- No per-launch share images (Open Graph) yet; previews use the screenshot, logo or the site card
  (`src/app/opengraph-image.png`, made from the hero letters).
- The About page says "no rankings or leaderboards", which describes what the site isn't. Left for the owner's voice.
- `hero.tsx` was reformatted mid-session; formatting is inconsistent with the rest (no Prettier config in repo).
- The walkers' `.mov` clips must be premultiplied before encoding (`mov_from_webm` in `scripts/holiday/clean_edges.py`):
  ffmpeg's hevc_videotoolbox labels alpha as premultiplied but passes straight colour through, which drew a pale fringe
  and white specks round every walker on iPhones (fixed 14 Dec 2026). Walkers now enter and leave by their body
  (`body` in each clip's JSON), not the whole clip with its shadow, and their clips download one at a time.
- Safari HEVC playback was only tested via a Chrome simulation of Safari's autoplay rules, not in real Safari. That includes the
  holiday walkers' `.mov` clips (12 Dec 2026: the Claude app had no Screen Recording permission, so Safari couldn't be looked at).
- Listings with no city have no map pin, so the map legend leaves them out.
- The app ring (and the cedi band before it) was only checked in Chrome (desktop and phone sizes). Safari and real budget Android phones (the
  flag's cloth sim) still need a look. The Bank of Ghana asks for prior approval to use cedi images; the owner
  chose to use them with credit. The cedi band is now only on
  `/lab/cedi`.
