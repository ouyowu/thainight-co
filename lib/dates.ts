/**
 * Per-route date of the last content change or recheck (YYYY-MM-DD).
 * Single source for the "Last updated" line, Article JSON-LD and the sitemap.
 * Update a page's entry in the same commit that changes or rechecks its facts.
 * Title, layout and link-only edits do not count. A route with no entry shows no date.
 */

export const PAGE_MODIFIED: Record<string, string> = {
  "/": "2026-10-10",
  "/bangkok/": "2026-10-15",
  "/bangkok/first-timer/": "2026-10-15",
  "/bangkok/faq/": "2026-10-14",
  "/bangkok/getting-around/": "2026-10-10",
  "/bangkok/airport/": "2026-10-14",
  "/bangkok/night-activities/": "2026-10-10",
  "/bangkok/rooftop-bars/": "2026-10-10",
  "/bangkok/muay-thai/": "2026-12-14",
  "/bangkok/soi-11-rooftop-bars/": "2026-10-10",
  "/bangkok/sky-bar/": "2026-12-14",
  "/bangkok/dinner-cruise/": "2026-12-14",
  "/bangkok/taxi-fare/": "2026-10-14",
  "/bangkok/calypso-cabaret/": "2026-12-14",
  "/bangkok/airport-to-sukhumvit-taxi-price/": "2026-10-14",
  "/bangkok/don-mueang-to-sukhumvit-taxi-price/": "2026-10-14",
  "/bangkok/night-markets/": "2026-10-15",
  "/bangkok/jodd-fairs-vs-asiatique/": "2026-10-15",
  "/bangkok/songkran/": "2026-10-15",
  "/bangkok/new-years-eve/": "2026-12-26",
  "/bangkok/ladies-night/": "2026-10-10",
  "/bangkok/bar-types/": "2026-10-14",
  "/bangkok/where-to-stay/": "2026-10-15",
  "/bangkok/luxury-hotels/": "2026-12-25",
  "/bangkok/design-hotels/": "2026-10-14",
  "/bangkok/couples-hotels/": "2026-12-25",
  "/bangkok/hotels-nana-asok/": "2026-10-14",
  "/bangkok/areas/": "2026-10-15",
  "/bangkok/areas/soi-11/": "2026-10-15",
  "/bangkok/areas/khao-san/": "2026-10-16",
  "/bangkok/areas/patpong/": "2026-10-15",
  "/bangkok/areas/rca-thonglor/": "2026-10-15",
  "/bangkok/one-night-plan/": "2026-10-10",
  "/bangkok/prices/": "2026-10-16",
  "/pattaya/": "2026-10-15",
  "/pattaya/first-timer/": "2026-10-10",
  "/pattaya/faq/": "2026-10-10",
  "/pattaya/getting-around/": "2026-10-14",
  "/pattaya/airport/": "2026-10-10",
  "/pattaya/bangkok-to-pattaya/": "2026-10-10",
  "/pattaya/night-activities/": "2026-10-14",
  "/pattaya/night-markets/": "2026-10-14",
  "/pattaya/max-muay-thai-stadium/": "2026-12-14",
  "/pattaya/cabaret-shows/": "2026-10-14",
  "/pattaya/tiffany-show/": "2026-12-25",
  "/pattaya/alcazar-show/": "2026-12-14",
  "/pattaya/bangkok-airport-to-pattaya-taxi-price/": "2026-12-25",
  "/pattaya/baht-bus/": "2026-10-10",
  "/pattaya/bar-types/": "2026-10-14",
  "/pattaya/where-to-stay/": "2026-10-15",
  "/pattaya/luxury-hotels/": "2026-10-14",
  "/pattaya/beachfront-resorts/": "2026-10-14",
  "/pattaya/couples-hotels/": "2026-10-14",
  "/pattaya/hotels-walking-street/": "2026-10-14",
  "/pattaya/areas/": "2026-10-15",
  "/pattaya/areas/walking-street/": "2026-10-15",
  "/pattaya/areas/jomtien-beach-road/": "2026-10-16",
  "/pattaya/areas/soi-buakhao/": "2026-10-15",
  "/pattaya/areas/tree-town/": "2026-10-15",
  "/pattaya/one-night-plan/": "2026-10-14",
  "/pattaya/prices/": "2026-10-15",
  "/chiang-mai/": "2026-10-14",
  "/chiang-mai/first-timer/": "2026-10-15",
  "/chiang-mai/where-to-stay/": "2026-10-14",
  "/chiang-mai/luxury-hotels/": "2026-12-25",
  "/chiang-mai/boutique-hotels/": "2026-10-14",
  "/chiang-mai/couples-hotels/": "2026-12-25",
  "/chiang-mai/night-markets/": "2026-10-10",
  "/chiang-mai/first-night/": "2026-12-25",
  "/chiang-mai/nimman-nightlife/": "2026-10-10",
  "/chiang-mai/old-city-nightlife/": "2026-10-10",
  "/phuket/": "2026-12-25",
  "/phuket/first-timer/": "2026-10-14",
  "/phuket/prices/": "2026-10-15",
  "/phuket/getting-around/": "2026-10-14",
  "/phuket/where-to-stay/": "2026-10-15",
  "/phuket/luxury-hotels/": "2026-10-14",
  "/phuket/pool-villas/": "2026-10-14",
  "/phuket/couples-hotels/": "2026-10-14",
  "/phuket/bangla-road/": "2026-12-25",
  "/phuket/beach-clubs/": "2026-12-25",
  "/phuket/simon-cabaret/": "2026-12-14",
  "/phuket/muay-thai/": "2026-12-14",
  "/phuket/night-markets/": "2026-10-10",
  "/phuket/airport-to-patong-taxi-price/": "2026-10-14",
  "/thailand/": "2026-10-15",
  "/thailand/alcohol-ban-days-2026/": "2026-10-15",
  "/thailand/esim-for-tourists/": "2026-12-25",
  "/koh-samui/where-to-stay/": "2026-10-15",
  "/scams/": "2026-10-15",
  "/budgets/": "2026-10-15",
  "/cash/": "2026-10-14",
  "/prices/": "2026-10-15",
  "/safety/": "2026-10-14",
  "/about/": "2026-10-10",
  "/disclaimer/": "2026-10-10",
  "/affiliate-disclosure/": "2026-10-10",
  "/bangkok/rca-clubs/": "2026-10-16",
  "/bangkok/tonight/": "2026-10-10",
  "/pattaya/tonight/": "2026-10-10",
};

export function lastModifiedIso(path: string): string | undefined {
  return PAGE_MODIFIED[path];
}

export function lastModifiedDate(path: string): Date | undefined {
  const iso = lastModifiedIso(path);
  return iso ? new Date(`${iso}T00:00:00Z`) : undefined;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-12-14" -> "14 December 2026". */
export function lastUpdatedLabel(path: string): string | undefined {
  const iso = lastModifiedIso(path);
  if (!iso) return undefined;
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
