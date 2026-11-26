import "server-only";
import { gmaxNote } from "./gmax-note";
import { gmaxReviewed } from "./gmax-reviewed";
import { isSupabaseConfigured, SUPABASE_URL } from "./supabase/env";
import { createPublicClient } from "./supabase/public";

export async function getGmaxNote(id: string, slug: string) {
  if (Object.hasOwn(gmaxReviewed, slug)) return gmaxReviewed[slug];
  if (!isSupabaseConfigured) return null;
  const { data, error } = await createPublicClient().from("gmax_notes").select("note").eq("launch_id", id).maybeSingle();
  if (error) {
    if (error.code !== "PGRST205" && error.code !== "42P01") console.error("G-Max notes read failed", error.code);
    return null;
  }
  return storedNote(data?.note);
}

export async function getGmaxNotes(launches: { id: string; slug: string }[]) {
  const notes = new Map<string, NonNullable<ReturnType<typeof storedNote>>>();
  const missing = [];
  for (const { id, slug } of launches) {
    if (Object.hasOwn(gmaxReviewed, slug)) notes.set(id, gmaxReviewed[slug]);
    else if (!id.startsWith("sample-")) missing.push(id);
  }
  if (missing.length && isSupabaseConfigured) {
    const { data, error } = await createPublicClient().from("gmax_notes").select("launch_id, note").in("launch_id", missing);
    if (error && error.code !== "PGRST205" && error.code !== "42P01") console.error("G-Max notes read failed", error.code);
    for (const row of data ?? []) {
      const note = storedNote(row.note);
      if (note) notes.set(row.launch_id, note);
    }
  }
  return notes;
}

function storedNote(value: unknown) {
  const parsed = gmaxNote.safeParse(value);
  if (!parsed.success) return null;
  const note = parsed.data;
  if (note.screenshot) {
    note.screenshot.path = new URL(
      `/storage/v1/object/public/ghanamaxxing-media${note.screenshot.path}`,
      SUPABASE_URL,
    ).href;
  }
  return note;
}
