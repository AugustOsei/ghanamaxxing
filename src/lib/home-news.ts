import type { HomeNews } from "@/components/home/recent-info";
import { LAUNCH_UPDATES, recentNews, TECH_NEWS } from "@/config/updates";
import type { Launch } from "@/lib/types";

// News about a renamed app carries both its logos. News about an app that's no longer listed drops out.
export function homeNews(launches: Launch[]): HomeNews[] {
  return recentNews(LAUNCH_UPDATES, TECH_NEWS, new Date()).flatMap((item): HomeNews[] => {
    if (!item.slug) return [item];
    const launch = launches.find((l) => l.slug === item.slug);
    if (!launch) return [];
    const newLogo = LAUNCH_UPDATES[item.slug]?.newLogo;
    return [{ ...item, logos: newLogo && launch.logo_url ? { old: launch.logo_url, new: newLogo } : undefined }];
  });
}
