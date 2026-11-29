// News, shown as "News from G-Max" on the home page. LAUNCH_UPDATES is news about a listing (keyed by slug), which
// also shows near the top of its page. TECH_NEWS is anything else useful to people building in Ghana.
// Only add what the company or reliable coverage has announced, and link the source.
export type NewsImage = { url: string; alt: string; credit: string };

export type LaunchUpdate = {
  date: string; // YYYY-MM-DD, the day it was announced
  headline: string; // one short line for the home page
  summary: string; // a sentence or two under it there
  text: string;
  newName?: string; // set when the app now goes by another name: shown in the page heading and on the Visit button
  newLogo?: string; // the new name's own logo, laid over the old one
  image?: NewsImage; // the picture beside it on the home page
  source: { label: string; url: string };
};

export const LAUNCH_UPDATES: Record<string, LaunchUpdate> = {
  seesail: {
    date: "2026-11-24",
    headline: "Seesail is now part of Shopaza",
    summary: "Payaza's commerce platform has bought the company, which started in Ghana. Co-founder Victor Blavo becomes Shopaza's General Manager for Africa, and the team joins too.",
    newName: "Shopaza",
    newLogo: "/logos/shopaza.webp", // the mark from Shopaza's own site
    image: {
      url: "/news/seesail-shopaza-team.webp",
      alt: "Collage of two portraits from the acquisition announcement, with the Seesail and Shopaza logos.",
      credit: "Portraits from the acquisition announcement",
    },
    text: "Seesail started in Ghana and has now been acquired by Shopaza, Payaza's commerce platform. Co-founder Victor Blavo becomes Shopaza's General Manager for Africa, and the Seesail team joins too.",
    source: {
      label: "Nairametrics",
      url: "https://nairametrics.com/2026/11/24/payaza-acquires-ghanaian-commerce-platform-seesail-appoints-founder-africa-gm/",
    },
  },
};

export type TechNews = {
  date: string; // YYYY-MM-DD
  headline: string;
  summary: string;
  source: { label: string; url: string };
};

export const TECH_NEWS: TechNews[] = [];

const KEEP_DAYS = 60;

export type NewsItem = {
  slug?: string; // set for news about a listing
  date: string;
  headline: string;
  summary: string;
  image?: NewsImage;
  source: { label: string; url: string };
};

// The latest three from the past two months, newest first.
export function recentNews(updates: Record<string, LaunchUpdate>, tech: TechNews[], now: Date): NewsItem[] {
  const items: NewsItem[] = [...Object.entries(updates).map(([slug, update]) => ({ ...update, slug })), ...tech];
  return items
    .filter((item) => now.getTime() - Date.parse(item.date) <= KEEP_DAYS * 86_400_000)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
}
