import { routes, SITE_URL } from "@/lib/site";

const LABELS: Record<string, string> = {
  bangkok: "Bangkok",
  pattaya: "Pattaya",
  "chiang-mai": "Chiang Mai",
  phuket: "Phuket",
  thailand: "Thailand",
  "koh-samui": "Koh Samui",
  "soi-11-rooftop-bars": "Soi 11 rooftop bars",
  "sky-bar": "Sky Bar",
  "taxi-fare": "Taxi fares",
  "tiffany-show": "Tiffany's Show",
  "alcazar-show": "Alcazar Show",
  "bangkok-airport-to-pattaya-taxi-price": "Airport to Pattaya taxi",
  "baht-bus": "Baht bus",
  "jodd-fairs-vs-asiatique": "Jodd Fairs vs Asiatique",
  songkran: "Songkran",
  "new-years-eve": "New Year’s Eve",
  "alcohol-ban-days-2026": "Alcohol ban days 2026",
  "esim-for-tourists": "Tourist eSIM",
  "bangla-road": "Bangla Road",
  "beach-clubs": "Beach clubs",
  "simon-cabaret": "Simon Cabaret",
  "airport-to-patong-taxi-price": "Airport to Patong taxi",
  "nimman-nightlife": "Nimman",
  "old-city-nightlife": "Old City & riverside",
  "calypso-cabaret": "Calypso Cabaret",
  "rajadamnern-seats": "Rajadamnern seats",
  "cabaret-with-kids": "Cabaret shows with kids",
  "sanctuary-of-truth-night": "Sanctuary of Truth at night",
  "carnival-magic": "Carnival Magic",
  "khantoke-dinner": "Khantoke dinner show",
  "dinner-cruise-princess-vs-chaophraya": "Princess vs Chaophraya Cruise",
  "muay-thai-first-night": "First Muay Thai night",
  "mahanakhon-skywalk": "Mahanakhon SkyWalk",
  "asiatique-evening": "An evening at Asiatique",
  "calypso-vs-golden-dome": "Calypso vs Golden Dome",
  "cabaret-seats": "Cabaret seats",
  "carry-passport-night-out": "Passport on a night out",
  "airport-to-sukhumvit-taxi-price": "Airport to Sukhumvit taxi",
  "don-mueang-to-sukhumvit-taxi-price": "Don Mueang to Sukhumvit taxi",
  "max-muay-thai-stadium": "Max Muay Thai",
  "first-timer": "First-timer",
  faq: "FAQ",
  "getting-around": "Getting around",
  airport: "Airport",
  "night-activities": "Night activities",
  "rooftop-bars": "Rooftop bars",
  "muay-thai": "Muay Thai",
  "dinner-cruise": "Dinner cruise",
  "night-markets": "Night markets",
  "first-night": "First night",
  "ladies-night": "Ladies night",
  "bar-types": "Bar types",
  "where-to-stay": "Where to stay",
  "luxury-hotels": "Luxury hotels",
  "design-hotels": "Design hotels",
  "couples-hotels": "Hotels for couples",
  "beachfront-resorts": "Beachfront resorts",
  "pool-villas": "Pool villas",
  "boutique-hotels": "Boutique hotels",
  "hotels-nana-asok": "Sukhumvit hotels",
  "hotels-walking-street": "Walking Street hotels",
  areas: "Areas",
  "soi-11": "Soi 11",
  "khao-san": "Khao San",
  patpong: "Patpong",
  "rca-thonglor": "RCA & Thonglor",
  "rca-clubs": "RCA clubs",
  "one-night-plan": "One-night plans",
  prices: "Prices",
  tonight: "Tonight",
  "bangkok-to-pattaya": "Bangkok to Pattaya",
  "cabaret-shows": "Cabaret shows",
  "walking-street": "Walking Street",
  "jomtien-beach-road": "Jomtien Beach Road",
  "soi-buakhao": "Soi Buakhao",
  "tree-town": "Tree Town",
  scams: "Scams",
  budgets: "Budgets",
  cash: "Cash",
  safety: "Safety",
  about: "About",
  disclaimer: "Disclaimer",
  "affiliate-disclosure": "Affiliate disclosure",
};

export type Crumb = { name: string; url: string };

export function breadcrumbsFor(path: string): Crumb[] {
  const crumbs: Crumb[] = [{ name: "Home", url: `${SITE_URL}/` }];
  if (path === "/") return crumbs;
  const parts = path.split("/").filter(Boolean);
  let acc = "";
  for (const part of parts) {
    acc += `/${part}`;
    // A parent with no page of its own (e.g. /koh-samui/) would be a dead link.
    if (`${acc}/` !== path && !(routes as readonly string[]).includes(`${acc}/`)) continue;
    crumbs.push({
      name: LABELS[part] ?? part.replace(/-/g, " "),
      url: `${SITE_URL}${acc}/`,
    });
  }
  return crumbs;
}
