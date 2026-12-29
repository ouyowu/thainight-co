import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { AffiliateKey } from "@/lib/affiliates";
import { lastUpdatedLabel, publishedIso } from "@/lib/dates";
import { demoGuides, type DemoGuide, type GuideCity } from "@/lib/demo-guides";
import {
  bangkokAreas,
  bangkokGuides,
  chiangMaiGuides,
  generalGuides,
  pattayaAreas,
  pattayaGuides,
  phuketGuides,
} from "@/lib/guides";
import { photos } from "@/lib/photos";

/**
 * The homepage's cards: every published guide once, and every photo once. Read while the site is built (server only).
 * A photo used twice, or on a page that does not exist, stops the build.
 */
type PhotoKey = keyof typeof photos;

export const HERO_PHOTO: PhotoKey = "cmSundayMarket";

export type Product = { title: string; city: GuideCity; text: string; link: AffiliateKey; seller: string; guide: string; image?: PhotoKey };

/** Only links the guides already use. No prices here: the guide has them with their source and date. */
export const products: Product[] = [
  { title: "Muay Thai at Rajadamnern", city: "Bangkok", text: "Fight-night tickets at the stadium on Ratchadamnoen Nok Road.", link: "muayThaiBangkok", seller: "Klook", guide: "/bangkok/rajadamnern-seats/", image: "rajadamnernRing" },
  { title: "Chao Phraya dinner cruise", city: "Bangkok", text: "Compare the evening boats, from buffet to set menu.", link: "dinnerCruise", seller: "Klook", guide: "/bangkok/dinner-cruise/", image: "chaoPhrayaNight" },
  { title: "Calypso Cabaret", city: "Bangkok", text: "The cabaret at Asiatique, two shows a night.", link: "cabaretBangkok", seller: "Klook", guide: "/bangkok/calypso-cabaret/", image: "calypsoShow" },
  { title: "Rooftop bars and packages", city: "Bangkok", text: "Rooftop deals side by side, before you pick a dress code.", link: "rooftopBangkok", seller: "Klook", guide: "/bangkok/rooftop-bars/", image: "mahanakhonRooftop" },
  { title: "Alcazar Cabaret", city: "Pattaya", text: "Show times, and which ticket is worth it.", link: "alcazarPattaya", seller: "Klook", guide: "/pattaya/alcazar-show/", image: "cabaret" },
  { title: "Sanctuary of Truth at night", city: "Pattaya", text: "The carved wooden hall after dark; the night session is one of the options.", link: "sanctuaryOfTruth", seller: "Klook", guide: "/pattaya/sanctuary-of-truth-night/", image: "sanctuaryOfTruth" },
  { title: "Evening tuk-tuk tour with dinner", city: "Chiang Mai", text: "Markets and dinner by tuk-tuk, with a guide.", link: "gygChiangMaiNightTour", seller: "GetYourGuide", guide: "/chiang-mai/first-night/", image: "cmNightBazaar" },
  { title: "Bangkok to Pattaya transfer", city: "Pattaya", text: "A private car from the city or either Bangkok airport.", link: "transferBangkokPattaya", seller: "Klook", guide: "/pattaya/bangkok-to-pattaya/", image: "taxiMeter" },
  { title: "Tiffany’s Show", city: "Pattaya", text: "", link: "cabaretPattaya", seller: "Klook", guide: "/pattaya/tiffany-show/" },
  { title: "Max Muay Thai", city: "Pattaya", text: "", link: "muayThaiPattaya", seller: "Klook", guide: "/pattaya/max-muay-thai-stadium/" },
  { title: "Simon Cabaret", city: "Phuket", text: "", link: "cabaretPhuket", seller: "Klook", guide: "/phuket/simon-cabaret/" },
  { title: "Bangla Boxing Stadium", city: "Phuket", text: "", link: "muayThaiPhuket", seller: "Klook", guide: "/phuket/muay-thai/" },
  { title: "Khantoke dinner show", city: "Chiang Mai", text: "", link: "khantokeChiangMai", seller: "Klook", guide: "/chiang-mai/khantoke-dinner/" },
  { title: "Thailand eSIM", city: "Thailand", text: "", link: "esim", seller: "Klook", guide: "/thailand/esim-for-tourists/" },
];

export type CityTile = { city: GuideCity; href: string; image: PhotoKey; hotel: AffiliateKey; stay: string };

export const cityTiles: CityTile[] = [
  { city: "Bangkok", href: "/bangkok/", image: "asokDusk", hotel: "hotelBangkok", stay: "/bangkok/where-to-stay/" },
  { city: "Pattaya", href: "/pattaya/", image: "centralPattaya", hotel: "hotelPattaya", stay: "/pattaya/where-to-stay/" },
  { city: "Phuket", href: "/phuket/", image: "bangTaoSunset", hotel: "hotelPhuket", stay: "/phuket/where-to-stay/" },
  { city: "Chiang Mai", href: "/chiang-mai/", image: "nimmanRoad", hotel: "hotelChiangMai", stay: "/chiang-mai/where-to-stay/" },
  { city: "Koh Samui", href: "/koh-samui/where-to-stay/", image: "chawengBeachDusk", hotel: "hotelKohSamui", stay: "/koh-samui/where-to-stay/" },
  { city: "Koh Phangan", href: "/koh-phangan/full-moon-party-dates-2027/", image: "fullMoonPartyBeach", hotel: "hotelKohPhangan", stay: "/koh-phangan/haad-rin-hotels/" },
  { city: "Hua Hin", href: "/hua-hin/night-markets-evening/", image: "cicadaMarket", hotel: "hotelHuaHin", stay: "/hua-hin/night-markets-evening/" },
  { city: "Chiang Rai", href: "/chiang-rai/night-bazaar-clock-tower/", image: "chiangRaiClockTower", hotel: "hotelChiangRai", stay: "/chiang-rai/night-bazaar-clock-tower/" },
];

/** The rest of the photos, each on the guide it shows. A guide without one gets a plain panel with its title. */
const GUIDE_PHOTO: Record<string, PhotoKey> = {
  "/bangkok/rooftop-bars/": "rooftop",
  "/pattaya/areas/walking-street/": "walkingStreet",
  "/bangkok/muay-thai/": "muayThai",
  "/bangkok/areas/soi-11/": "soi11",
  "/bangkok/night-markets/": "patpong",
  "/bangkok/areas/khao-san/": "khaoSan",
  "/bangkok/sky-bar/": "lebuaDome",
  "/pattaya/areas/jomtien-beach-road/": "jomtien",
  "/chiang-mai/old-city-nightlife/": "cmNawaratBridge",
  "/bangkok/areas/rca-thonglor/": "rca",
  "/bangkok/rajadamnern-seats/": "rajadamnernStadium",
  "/bangkok/areas/patpong/": "silomRoad",
  "/bangkok/thonglor-hotels/": "thongLoStation",
  "/bangkok/khao-san-hotels/": "khaoSanSigns",
  "/bangkok/asiatique-evening/": "asiatiqueWheel",
  "/koh-samui/last-ferry-to-samui/": "longtailSamuiPhangan",
  "/koh-samui/chaweng-nightlife/": "arkbarChawengNight",
  "/koh-phangan/haad-rin-hotels/": "haadRinAerial",
  "/bangkok/chinatown-hotels/": "yaowaratNight",
  "/koh-samui/bophut-fishermans-village-hotels/": "bophutFishermansVillage",
  "/phuket/kata-karon-hotels/": "karonBeach",
};

const CITY: [string, GuideCity, string][] = [
  ["/bangkok/", "Bangkok", "#1c2430"],
  ["/pattaya/", "Pattaya", "#243044"],
  ["/phuket/", "Phuket", "#16343a"],
  ["/chiang-mai/", "Chiang Mai", "#3a2e22"],
  ["/koh-samui/", "Koh Samui", "#16343a"],
  ["/koh-phangan/", "Koh Phangan", "#2c2438"],
  ["/hua-hin/", "Hua Hin", "#2a241c"],
  ["/chiang-rai/", "Chiang Rai", "#3a2430"],
];

/** First match wins. */
const CATEGORY: [RegExp, string][] = [
  [/songkran|krathong|new-year|full-moon-party-(dates|safety)|half-moon/, "Festivals"],
  [/rooftop-bars|sky-bar|skywalk/, "Rooftops"],
  [/hotels|resorts|villas|where-to-stay/, "Hotels"],
  [/muay-thai|rajadamnern/, "Muay Thai"],
  [/airport|taxi|bus|ferr|train|boat-back|last-boat|getting-around|to-pattaya|ayutthaya|getting-home|luggage/, "Transport"],
  [/market|jodd-fairs|night-bazaar/, "Night markets"],
  [/cabaret|calypso|show|cruise|khantoke|carnival|sanctuary|night-activities/, "Shows"],
  [/first-|one-night/, "First-timer"],
  [/beach-clubs/, "Beach clubs"],
  [/live-jazz/, "Live music"],
  [/safety|scams|carry-passport|lost-passport|emergency-numbers|vaping|drink-|beer-photo/, "Safety"],
  [/price|budgets|minimum-spend/, "Prices"],
  [/cash|esim|tdac|alcohol|closing-times|dress-code|faq/, "Practical"],
  [/./, "Areas"],
];

/** The page's own search description: the second text passed to pageMeta. */
function pageDescription(href: string): string {
  const source = readFileSync(join(process.cwd(), "app", href, "page.tsx"), "utf8");
  const found = /pageMeta\(\s*"(?:[^"\\]|\\.)*",\s*("(?:[^"\\]|\\.)*")/.exec(source);
  if (!found) throw new Error(`${href}: no description in pageMeta`);
  return JSON.parse(found[1]) as string;
}

const extra = [
  { href: "/bangkok/prices/", label: "Bangkok nightlife prices" },
  { href: "/bangkok/hotels-nana-asok/", label: "Sukhumvit hotels for nightlife" },
  { href: "/bangkok/areas/", label: "Bangkok nightlife areas compared" },
  { href: "/pattaya/prices/", label: "Pattaya nightlife prices" },
  { href: "/pattaya/hotels-walking-street/", label: "Hotels near Walking Street" },
  { href: "/pattaya/areas/", label: "Pattaya nightlife areas compared" },
];

function build(): DemoGuide[] {
  const links = [...bangkokGuides, ...bangkokAreas, ...pattayaGuides, ...pattayaAreas, ...phuketGuides, ...chiangMaiGuides, ...generalGuides, ...extra];
  const cards = new Map<string, DemoGuide>();
  for (const { href, label } of links) {
    if (cards.has(href)) continue;
    const written = demoGuides.find((guide) => guide.href === href);
    const [, city, tone] = CITY.find(([prefix]) => href.startsWith(prefix)) ?? ["", "Thailand" as const, "#242830"];
    // "FAQ" or "Luxury hotels" says nothing without its city.
    const title = written?.title ?? (city === "Thailand" || label.includes(city) ? label : `${city}: ${label}`);
    cards.set(href, {
      href,
      title,
      city,
      category: CATEGORY.find(([pattern]) => pattern.test(href))![1],
      description: written?.description ?? pageDescription(href),
      image: GUIDE_PHOTO[href],
      tone,
    });
  }
  const used = [HERO_PHOTO, ...products.flatMap((p) => p.image ?? []), ...cityTiles.map((c) => c.image), ...Object.values(GUIDE_PHOTO)];
  const twice = used.find((key, i) => used.indexOf(key) !== i);
  if (twice) throw new Error(`Homepage photo used twice: ${twice}`);
  for (const href of [...Object.keys(GUIDE_PHOTO), ...products.map((p) => p.guide), ...cityTiles.map((c) => c.stay)])
    if (!cards.has(href)) throw new Error(`Homepage: no guide at ${href}`);
  return [...cards.values()];
}

const all = build();

/** The newest guides that have a photo, newest first. */
export const latest = all
  .filter((guide) => guide.image && publishedIso(guide.href))
  .sort((a, b) => publishedIso(b.href)!.localeCompare(publishedIso(a.href)!))
  .slice(0, 6)
  .map((guide) => ({ ...guide, updated: lastUpdatedLabel(guide.href) }));

/** Every guide, those with a photo first and the ones under "Latest guides" last, so the first cards repeat nothing. */
const isLatest = (guide: DemoGuide) => latest.some((item) => item.href === guide.href);
const order = Object.keys(GUIDE_PHOTO);
const rank = (guide: DemoGuide) => (isLatest(guide) ? 2000 : guide.image ? order.indexOf(guide.href) : 1000);
export const homeGuides = all
  .map((guide) => (isLatest(guide) ? { ...guide, image: undefined } : guide))
  .sort((a, b) => rank(a) - rank(b));

export const guideCount = (city: GuideCity) => all.filter((guide) => guide.city === city).length;
