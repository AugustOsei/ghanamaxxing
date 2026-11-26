import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";
import { SUBMISSION_SCREENSHOT_BUCKET } from "../src/lib/submission-media";
import { gmaxNote, gmaxScreenshotDetails, type GmaxNote } from "../src/lib/gmax-note";

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    screenshot: { type: "string" },
    "review-media": { type: "boolean" },
    "use-submitted-screenshot": { type: "boolean" },
    "use-submitted-video": { type: "boolean" },
  },
});
const [slug, notesFile] = positionals;
if (positionals.length !== (values["review-media"] ? 1 : 2) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  throw new Error("Usage: npm run approve -- <slug> --review-media, or npm run approve -- <slug> <reviewed-notes.json>");
}
if (values.screenshot && values["use-submitted-screenshot"]) throw new Error("Choose one screenshot source.");

try {
  process.loadEnvFile(".env.local");
} catch (error) {
  if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
}
const { NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
if (!NEXT_PUBLIC_SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) throw new Error("Set the Supabase URL and service role key.");

const db = createClient(NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  db: { schema: "ghanamaxxing" },
  auth: { persistSession: false, autoRefreshToken: false },
});
const { data: app, error } = await db.from("launches").select("id").eq("slug", slug).eq("status", "pending").maybeSingle();
if (error) throw new Error(`Could not read pending app (${error.code}).`);
if (!app) throw new Error("Expected a pending app with this slug.");

let screenshotPath: string | null = null;
let videoUrl: string | null = null;
if (values["review-media"] || values["use-submitted-screenshot"] || values["use-submitted-video"]) {
  const { data, error: mediaError } = await db.from("launch_submissions")
    .select("screenshot_path, video_url").eq("launch_id", app.id).maybeSingle();
  if (mediaError) throw new Error(`Could not read submitted media (${mediaError.code}).`);
  screenshotPath = data?.screenshot_path ?? null;
  videoUrl = data?.video_url ?? null;
}

if (values["review-media"]) {
  let preview: string | null = null;
  if (screenshotPath) {
    const { data, error: signError } = await db.storage.from(SUBMISSION_SCREENSHOT_BUCKET)
      .createSignedUrl(screenshotPath, 600);
    if (signError) throw new Error("Could not create a screenshot preview.");
    preview = data.signedUrl;
  }
  console.log(JSON.stringify({ screenshotPreview: preview, videoUrl }, null, 2));
  process.exit(0);
}

const input = JSON.parse(await readFile(notesFile, "utf8"));
const draft = input === null ? null : gmaxNote.extend({ screenshot: gmaxScreenshotDetails.optional() }).parse(input);
let note: GmaxNote | null = null;
if (draft) {
  note = { summary: draft.summary, sources: draft.sources, links: draft.links };
}
const attachScreenshot = Boolean(values.screenshot || values["use-submitted-screenshot"]);
if (attachScreenshot !== Boolean(draft?.screenshot)) {
  throw new Error("Supply screenshot metadata and choose a screenshot source, or omit both.");
}
if (values["use-submitted-video"]) {
  if (!note || !videoUrl) throw new Error("The approval needs a note and a submitted video URL.");
  if (note.links.length === 5 && !note.links.some((link) => link.url === videoUrl)) {
    throw new Error("Leave room for the submitted video by keeping the draft to four other links.");
  }
  note.links = [{ kind: "video", label: "App video", url: videoUrl }, ...note.links.filter((link) => link.url !== videoUrl)];
}

if (note && draft?.screenshot && attachScreenshot) {
  let screenshot: Buffer | string;
  if (values["use-submitted-screenshot"]) {
    if (!screenshotPath) throw new Error("The maker did not submit a screenshot.");
    const { data: original, error: downloadError } = await db.storage.from(SUBMISSION_SCREENSHOT_BUCKET).download(screenshotPath);
    if (downloadError || !original) throw new Error("Could not download the submitted screenshot.");
    screenshot = Buffer.from(await original.arrayBuffer());
  } else {
    screenshot = values.screenshot!;
  }
  const { data, info } = await sharp(screenshot)
    .rotate()
    .resize({ width: 960, height: 960, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer({ resolveWithObject: true });
  const hash = createHash("sha256").update(data).digest("hex").slice(0, 16);
  const key = `gmax/${app.id}-${hash}.webp`;
  const upload = await db.storage.from("ghanamaxxing-media").upload(key, data, {
    contentType: "image/webp",
    upsert: true,
  });
  if (upload.error) throw new Error("Could not upload the screenshot. The app is still pending.");
  note.screenshot = { ...draft.screenshot, path: `/${key}`, width: info.width, height: info.height };
}

const result = await db.rpc("approve_launch_with_gmax", { target_slug: slug, reviewed_note: note ? gmaxNote.parse(note) : null });
if (result.error) throw new Error(`Could not approve app with notes (${result.error.code}).`);
console.log(`Approved ${result.data}${note ? " with G-Max notes" : ""}.`);
