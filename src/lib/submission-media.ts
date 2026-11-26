export const SUBMISSION_SCREENSHOT_BUCKET = "ghanamaxxing-submissions";
export const SCREENSHOT_MAX_BYTES = 2_000_000;
export const SCREENSHOT_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function isPublicVideoUrl(value: string) {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}
