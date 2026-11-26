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
  const parsed = gmaxNote.safeParse(data?.note);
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
