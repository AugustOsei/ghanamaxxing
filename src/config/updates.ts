// News about a listing, such as an acquisition, shown near the top of its page. Keyed by slug.
// Only add what the company or reliable coverage has announced, and link the source.
export type LaunchUpdate = {
  date: string; // YYYY-MM-DD, the day it was announced
  text: string;
  newName?: string; // set when the app now goes by another name: shown in the page heading and on the Visit button
  newLogo?: string; // the new name's own logo, laid over the old one
  source: { label: string; url: string };
};

export const LAUNCH_UPDATES: Record<string, LaunchUpdate> = {
  seesail: {
    date: "2026-11-24",
    newName: "Shopaza",
    newLogo: "/logos/shopaza.webp", // the mark from Shopaza's own site
    text: "Seesail started in Ghana and has now been acquired by Shopaza, Payaza's commerce platform. Co-founder Victor Blavo becomes Shopaza's General Manager for Africa, and the Seesail team joins too.",
    source: {
      label: "Nairametrics",
      url: "https://nairametrics.com/2026/11/24/payaza-acquires-ghanaian-commerce-platform-seesail-appoints-founder-africa-gm/",
    },
  },
};
