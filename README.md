# Ghanamaxxing

A place to discover and back the apps and startups coming out of Ghana, with a live map of where they're made.
Live at **https://www.ghanamaxxing.com**. A project of [August Engine](https://www.augustengine.com).

**Stack:** Next.js 15 (App Router, Turbopack) · TypeScript · Tailwind v4 · Supabase (Postgres, auth, storage) ·
MapLibre + OpenFreeMap · Vercel

## What's on the site

- **Hero:** the word GHANAMAXXING in satin 3D bubble letters (GHANA gold, MAXXING Ghana green, over a faint wall of Adinkra symbols) filling the first
  screen. Five characters made in Higgsfield walk out from behind the straight-edged letters (H, N, M) as an
  overlapping chain, then rest and repeat. See [Hero characters](#hero-characters).
- **Search:** the header suggests matching apps as visitors type. `/launches` also has a search field.
- **Explore** (`/launches`): browse by **Newest** or **Shuffle** (reshuffled every visit), filter by type.
  The home page shows three stacked sections with four cards each: Recently added, a featured category, and Random picks. Each card shows a logo, a short description and a screenshot when available. Pick again refreshes Random picks.
  Nothing is ranked.
- **Launch pages** (`/launch/[slug]`): each app has its own page and SEO metadata, with a logo, one-liner,
  type, city, link, and the **Ayekoo** button. Search-focused category collections are in `src/config/collections.ts`.
- **Ayekoo** ("well done" in Twi): a one-tap cheer. No sign-in. Fills with gold, bursts into confetti, then offers
  share buttons and three more launches to cheer. Counts show only on a launch's own page and are never used to sort.
- **Spotlight of the week:** a random weekly pick (or a pinned one), on the home page. A pin lasts one week
  (`SPOTLIGHT.pinned` in `src/config/rankings.ts`); Accra Crazy Trotro is pinned for the week of 23 Nov 2026. Four Corners retains its richer page and featured home-card details for future spotlights.
- **Map** (`/map` and on the home page): dark map with neon-ringed logo pins, clustering when zoomed out,
  type filter chips, and a fly-in to Accra.
- **Add yours** (`/submit`): no-account form; submissions are saved as `pending` for review.
- **Suggest an edit** (`/launch/[slug]/suggest`) and **Remove a listing** (`/remove`): one-box forms, rate-limited.
- **Admin** (`/admin`): launches by status, CSV/JSON import, add one, suggestions queue. Needs Google sign-in
  (not set up yet; see below).
- Google Analytics (`G-745YHYCMWY`), custom favicon/app icons.

## Run it locally

```bash
npm install          # also copies the MapLibre worker into public/maplibre (postinstall)
npm run dev
```

Needs `.env.local` (see below). Without Supabase keys the site falls back to `data/seed-launches.json`.

## Environment variables

| Name | Used for |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL, just `https://<ref>.supabase.co` (no `/rest/v1`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public key; row-level security protects the data |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server only.** Ayekoo, Add yours and `npm run seed` write with it. Never expose it. |
| `AYEKOO_SALT` | Random string for hashing visitor IPs (spam limits). Falls back to the service key. |
| `NEXT_PUBLIC_SITE_URL` | Canonical links and share previews: `https://www.ghanamaxxing.com` in production |

All five are set in Vercel (production and preview). Locally they live in `.env.local` (git-ignored).

## Database (Supabase)

Everything lives in its own **`ghanamaxxing` schema**, because the Supabase project is shared with another app
(its tables are in `public`; don't touch them). Nothing runs on the shared `auth.users` table: a profile is created
on first sign-in (`ghanamaxxing.ensure_profile()`, called from `/auth/callback`).

Migrations are run **by hand in the Supabase SQL Editor**, in order:

1. `supabase/migrations/20261029000001_init.sql`: schema, tables, triggers, row-level security, storage bucket
2. `supabase/migrations/20261029000002_suggestions.sql`: Suggest an edit
3. `supabase/migrations/20261030000003_ayekoo.sql`: renames stars to ayekoos
4. `supabase/migrations/20261030000004_submissions.sql`: private `launch_submissions` for Add yours
5. `supabase/migrations/20261031000005_claim_requests.sql`: claim requests without sign-in
6. `supabase/migrations/20261031000006_newsletter.sql`: private newsletter subscribers and delivery records
7. `supabase/migrations/20261101000008_maker_emails.sql`: optional maker email preferences
8. `supabase/migrations/20261102000009_healthtech.sql`: Ayekoo email preference fields and moves existing apps
   from Other into Health tech, Agritech and Logistics
9. `supabase/migrations/20261126000010_gmax_notes.sql`: reviewed G-Max notes
10. `supabase/migrations/20261126000011_submission_media.sql`: private submitted screenshots and video links
11. `supabase/migrations/20261126000012_launch_listed_at.sql`: first approval date for Recently added
12. `supabase/migrations/20261201000013_reclassify_categories.sql`: moves reviewed apps from Other into
    Commerce, Business tools and Fintech

`ghanamaxxing` must be listed in **Project Settings → Data API → Exposed schemas**, or the site can't reach it.

| Table | What it holds |
|---|---|
| `launches` | One row per launch. `status`: pending / approved / rejected / removed. `source`: ghanamaxxing (we added it) or maker. `ayekoo_count` kept in sync by a trigger. |
| `ayekoos` | One per browser per launch (`voter_key` cookie id), plus a salted IP hash. Written only by the server. |
| `launch_submissions` | Who submitted a pending launch (optional email, "I built this"). Private. |
| `suggestions`, `removal_requests` | Visitor reports, private until reviewed. |
| `spotlights` | Spotlight of the week, keyed by Monday (not written by the app yet; the pick is computed). |
| `profiles`, `claims`, `hubs` | Sign-in profiles (`is_admin`), claim requests and a map hubs layer, for later. |
| `newsletter_subscribers`, `newsletter_deliveries` | Email signups and a table reserved for future delivery records. Private to the service role. |

## Email signup list

The footer collects addresses from visitors who want occasional notes about spotlighted apps, new apps and site updates. There is no sending schedule yet and the site does not send an email on signup. Addresses are stored with `status = 'pending'` and a consent timestamp in the private `ghanamaxxing.newsletter_subscribers` table. A repeat signup does not create another row. Visitors can request removal through the Contact page.

1. Run `supabase/migrations/20261031000006_newsletter.sql` in the SQL Editor after the earlier migrations.
2. Deploy the site when ready. No email webhook or other email service is needed to start collecting addresses.

Before sending anything later, add email ownership confirmation and an unsubscribe link. The current `pending` rows are unverified signups.

**Adding or approving any app:** Complete the review in [New app review](#new-app-review) first. This includes
owner-found apps, bulk imports and maker submissions. The submitter’s details are in `launch_submissions`.

## New app review

Review each app before publishing it, regardless of which command or admin page will save the listing:

1. Open the official site and check the app's identity, working website and action links, current availability,
   type and city against first-party sources. Distinguish a live product from a beta or waitlist. Use only
   claims the sources support.
2. Write a separate G-Max note with a concise summary, source URLs and useful official links. Verify each link's
   destination. Keep the listing itself to its logo, name, one-liner, type, city and link.
3. Inspect the app, public demo or homepage for a representative screenshot. Use submitted media for a maker
   submission when suitable; otherwise capture the public product or site. Record the screenshot source, alt
   text and dimensions. If no suitable public image exists, record that reason in the completion report.
4. Check the official site and its linked video and social channels for a **specific official product or demo
   video**. Verify the video and link it when useful. Do not substitute a generic channel link or an unverified
   third-party clip. If no suitable video is found, record that outcome in the completion report.
5. Publish the listing and reviewed note using the appropriate path below. Check every public page for the note,
   screenshot and working links before reporting the addition complete. When a code deploy is needed, follow
   the deploy rule in `AGENTS.md`.

`npm run seed -- ... --commit` and the admin import publish approved listing rows immediately; neither creates
G-Max notes. Prepare and validate the checked-in note in `src/lib/gmax-reviewed.ts` and screenshot in
`public/gmax/` **before** importing owner-found apps. Maker submissions use the reviewed database note path
when the G-Max migrations are available. The import is only one step in the review and publishing process.
The seed command refuses to publish a new row without a valid checked-in G-Max note. Media and video checks
still need the manual review above.

## Adding launches in bulk

```bash
npm run seed -- data/my-launches.csv            # preview only
npm run seed -- data/my-launches.csv --commit   # save to the database (approved, "Added by Ghanamaxxing")
```

Start from `data/launches-template.csv` (JSON works too). Existing links are skipped, so re-running is safe.
Logos go in `public/logos/<slug>.webp` and are referenced as `/logos/<slug>.webp`. Launches given only a city or
area (see `src/config/places.ts`) are spread a little around it so pins don't stack.

| Column | Required | Notes |
|---|---|---|
| `name`, `tagline`, `url`, `type` | ✔ | tagline max 100; type is a label or value from `src/config/launch-types.ts` |
| `description`, `logo_url`, `image_url`, `city`, `lat`, `lng`, `maker_name` | | |
| `maker_x`, `maker_instagram`, `maker_linkedin`, `maker_github`, `maker_tiktok`, `maker_website` | | full URLs |
| `launched_at` | | `YYYY-MM-DD`; if empty, 30 days ago so the seed list doesn't fill "Newest" |

## Things you'll want to edit

| What | File |
|---|---|
| Launch types (labels, ring colours) | `src/config/launch-types.ts` |
| Home category cards, descriptions, illustrations and counts | `src/components/home/category-grid.tsx` |
| Search suggestions and matching | `src/components/app-search.tsx`, `src/lib/search.ts` |
| Hero characters, timing, size, walk-out letters | `src/config/characters.ts` |
| MAXXING colour | `MAXXING_TINT` in `src/components/hero/hero.tsx` |
| Ayekoo word/language (rotation) | `src/config/ayekoo.ts` |
| Spotlight pin, preview sizes | `src/config/rankings.ts` |
| Rich Spotlight page details | `src/config/featured-launches.ts` |
| Nav, footer, contact email, analytics ID | `src/config/site.ts` |
| Known cities/areas and coordinates | `src/config/places.ts` |
| Colours, buttons, hero/map CSS | `src/app/globals.css` |

## Hero characters

Each character is three files in `public/hero/characters/`: `<id>.webm` (VP9 with alpha, for Chrome/Firefox),
`<id>.mov` (HEVC with alpha, for Safari) and `<id>.webp` (still, for reduced motion and blocked playback).
Clips are square, start and end on an empty frame, and the character enters and leaves through the right edge;
the page mirrors them when needed. Each character in `src/config/characters.ts` is tuned to its clip: `feet` (where
they stand), `edge` (how close to the letter), `handoffAt` (when the next one starts), `bumpAt` and `exit` (a push home
so they're behind the letter before the clip's fade at 4.67s).

To make a new one: generate the clip in Higgsfield on a plain grey background, run it through Higgsfield's
background remover, then:

```bash
python3 scripts/hero/make_character_clip.py original.mp4 nobg.mp4 public/hero/characters/<id>
```

Letter colours for MAXXING: `python3 scripts/hero/tint_letters.py <name> <r> <g> <b>`.
Both scripts need numpy and Pillow; the clip script needs ffmpeg on macOS (for HEVC alpha).

**Safari:** in Low Power Mode Safari refuses to autoplay video. The hero detects this, shows a still character,
and unlocks both video players inside the visitor's first tap/click/key press (scrolling doesn't count).

## Deploying

Deploys are done **from this folder with the Vercel CLI** (GitHub isn't connected to the Vercel project yet, so
pushes don't deploy):

```bash
npx vercel deploy --prod
```

Vercel project: `ghanamaxxing` under *august osei's projects* (Hobby plan; switch to Pro before the site makes
money). Domains: `ghanamaxxing.com` → `www.ghanamaxxing.com`. `.vercelignore` keeps `.env*` and build output out of
uploads. If a build fails fetching Google Fonts, just redeploy (it's a transient Vercel/Google error).

To run a production build locally next to `npm run dev`: `NEXT_DIST_DIR=.next-build npm run build`.

## Not built yet

- Google sign-in (needed for `/admin`), claim-a-listing, removal requests queue in admin
- Saving the Spotlight pick to `spotlights` (no-repeat rule, admin override)
- Share images per launch (Open Graph), Hubs map layer, weekly ayekoo email to makers
- Ayekoo phrases in other Ghanaian languages (add to `src/config/ayekoo.ts` once checked by fluent speakers)

## Notes from G-Max, the AI

The existing directory uses reviewed notes checked into `src/lib/gmax-reviewed.ts`.
Notes appear separately from the maker’s copy. They can link to official demos, screenshots, and
specific videos. An editor can attach a cleared screenshot to a saved note using its optional
`screenshot` field with a local WebP path under `public/gmax/`, width and height in pixels, alt text, and a source link.

Apply `20261126000010_gmax_notes.sql` and `20261126000011_submission_media.sql` in order in the Supabase SQL Editor.
The Add yours form accepts an optional screenshot and app video URL. The screenshot stays in a private
bucket while the app is pending. Preview those fields during manual review with:

```bash
npm run approve -- app-slug --review-media
```

The screenshot preview link expires after 10 minutes. After verifying the media, pass
`--use-submitted-screenshot` or `--use-submitted-video` when approving to include either item in the notes.
Include the same screenshot alt text and source metadata used for a manually captured image.
During review, prepare a JSON file with a `summary`, a `sources` array of `{ label, url }`, and a
`links` array of `{ kind, label, url }`. Use `try`, `video`, or `screenshots` for the link kind.
Open the links during review. Use the app, public demo, or homepage for a representative screenshot.

```bash
npm run approve -- app-slug /tmp/reviewed-notes.json
npm run approve -- app-slug /tmp/reviewed-notes.json --screenshot /tmp/app-preview.png
```

For an attached image, include a `screenshot` object with `alt` and `source` (`{ label, url }`).
The command converts the image to WebP and records its storage path and dimensions.
The command uploads the asset before publishing and saves the notes and approval in one transaction.
For legacy apps already listed, a file containing JSON `null` can record that review found no new details.
For a new app, complete the review above before approval.

For approved apps without reviewed notes, the research worker remains an on-demand tool. It requires
`OPENAI_API_KEY` for web research. Run it manually in batches of up to 20.

```bash
npm run gmax -- --limit 5          # research and print a preview
npm run gmax -- --limit 5 --write  # research and save notes for already-approved apps
```

The homepage uses the first approval timestamp from `20261126000012_launch_listed_at.sql` for Recently added. It uses the listing creation date while that migration is pending.
