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

export const TECH_NEWS: TechNews[] = [
  {
    date: "2026-12-01",
    headline: "Ghana’s pension-backed Ci Gaba joins a $60m startup fund",
    summary: "Ci Gaba, a fund of funds backed largely by Ghanaian pension savings, is among the investors in LoftyInc Capital’s Alpha Fund. The fund closed at over $60m to help African startups get from seed to Series A.",
    source: {
      label: "Launchbase Africa",
      url: "https://launchbaseafrica.com/2026/12/01/backed-by-european-dfis-and-ghanaian-pensions-loftyinc-closes-60m-fund-for-africas-late-seed-crunch/",
    },
  },
  {
    date: "2026-11-24",
    headline: "A new startup hub opens in Accra",
    summary: "The Westerwelle Foundation, a German non-profit, has opened its first West African hub, with workspace for up to 180 members, support programmes and links to investors in Africa and Europe. It takes no equity.",
    source: {
      label: "Graphic Online",
      url: "https://www.graphic.com.gh/business/business-news/westerwelle-foundation-opens-startup-hub-in-accra-to-connect-ghanaian-entrepreneurs-globally.html",
    },
  },
];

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
