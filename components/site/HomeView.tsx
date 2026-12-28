import { Suspense } from "react";
import { GuideMedia } from "@/components/demo/GuideMedia";
import { HomeCities, HomeLatest, HomeProducts } from "@/components/site/HomeSections";
import { HomeFilter, HomeInteractive } from "@/components/site/HomeInteractive";
import { demoGuides } from "@/lib/demo-guides";
import { HERO_PHOTO, homeGuides } from "@/lib/home-guides";
import {
  bangkokAreas,
  bangkokGuides,
  chiangMaiGuides,
  generalGuides,
  pattayaAreas,
  pattayaGuides,
  phuketGuides,
} from "@/lib/guides";

/**
 * Every published guide as a plain link in the page's own HTML. The cards further up are drawn in the browser, so
 * without this list the home page links to the city hubs and little else.
 */
const AWAY = /^\/(koh-|hua-hin|chiang-rai)/;
const allGuides: { city: string; href?: string; links: readonly { href: string; label: string }[] }[] = [
  {
    city: "Bangkok",
    href: "/bangkok/",
    links: [
      ...bangkokGuides,
      { href: "/bangkok/prices/", label: "Nightlife prices" },
      { href: "/bangkok/hotels-nana-asok/", label: "Sukhumvit hotels for nightlife" },
      { href: "/bangkok/areas/", label: "Nightlife areas compared" },
      ...bangkokAreas,
    ],
  },
  {
    city: "Pattaya",
    href: "/pattaya/",
    links: [
      ...pattayaGuides,
      { href: "/pattaya/prices/", label: "Nightlife prices" },
      { href: "/pattaya/hotels-walking-street/", label: "Hotels near Walking Street" },
      { href: "/pattaya/areas/", label: "Nightlife areas compared" },
      ...pattayaAreas,
    ],
  },
  { city: "Phuket", href: "/phuket/", links: phuketGuides },
  { city: "Chiang Mai", href: "/chiang-mai/", links: chiangMaiGuides },
  { city: "Islands, Hua Hin and Chiang Rai", links: generalGuides.filter((guide) => AWAY.test(guide.href)) },
  {
    city: "Thailand",
    href: "/thailand/",
    links: generalGuides.filter((guide) => !AWAY.test(guide.href) && guide.href !== "/bangkok/songkran/"),
  },
];


const cityIntros = [
  {
    href: "/bangkok/",
    name: "Bangkok",
    text: "Rooftop bars, Muay Thai and night markets.",
  },
  {
    href: "/pattaya/",
    name: "Pattaya",
    text: "Cabaret shows and Walking Street.",
  },
  {
    href: "/chiang-mai/",
    name: "Chiang Mai",
    text: "Night markets.",
  },
  {
    href: "/phuket/",
    name: "Phuket",
    text: "Nightlife guides.",
  },
] as const;

const firstNight = { ...demoGuides.find((guide) => guide.href === "/chiang-mai/first-night/")!, image: HERO_PHOTO };
const citySign = ["sign-green", "sign-cream", "sign-red", "sign-yellow"] as const;

export function HomeView() {
  const products = <HomeProducts />;
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-45">
          <GuideMedia guide={firstNight} className="h-full" sizes="100vw" priority />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background" />
        <div className="relative z-10 mx-auto grid max-w-5xl grid-cols-[3.5rem_1fr] gap-3 px-4 pb-24 pt-8 sm:grid-cols-[5rem_1fr] sm:gap-5 sm:px-6 sm:pb-32 sm:pt-14">
          <p className="sign sign-red row-span-4 flex justify-center gap-2 px-2 py-4 [writing-mode:vertical-rl]">
            <span className="font-sign text-xl sm:text-3xl">After dark</span>
            <span lang="th" className="font-thai border-r-2 border-white/50 pr-1 text-sm sm:text-base">
              เที่ยวกลางคืน
            </span>
          </p>
          <div className="sign sign-cream -rotate-1 px-4 py-4 sm:px-6">
            <h1 className="font-sign text-3xl leading-none sm:text-5xl">
              Thailand Nightlife Guides: Bangkok, Pattaya, Chiang Mai and Phuket
            </h1>
            <p className="mt-3 text-sm leading-6 sm:text-base">
              Practical nightlife guides for Bangkok, Pattaya, Chiang Mai and Phuket: rooftop bars, clubs, Muay Thai,
              cabaret shows, night markets, real 2026 prices and common scams.
            </p>
          </div>
          <a
            href={firstNight.href}
            className="sign sign-yellow ml-0 grid grid-cols-[auto_1fr] items-center gap-x-4 px-4 py-3 sm:ml-8"
          >
            <span className="font-sign row-span-2 text-4xl tabular-nums leading-none sm:text-5xl">17:30</span>
            <span className="font-sign text-lg leading-tight sm:text-2xl">{firstNight.title}</span>
            <span lang="th" className="font-thai text-sm">
              ประตูท่าแพ → ตลาด → แม่น้ำปิง
            </span>
          </a>
          {/* Seasonal: remove after 1 January 2027, when the New Year's Eve page is out of date, and set the
              strip above back to row-span-3. */}
          <a
            href="/bangkok/new-years-eve/"
            className="sign sign-red ml-0 grid grid-cols-[auto_1fr] items-center gap-x-4 px-4 py-3 sm:ml-8"
          >
            <span className="font-sign text-4xl tabular-nums leading-none sm:text-5xl">31 Dec</span>
            <span className="font-sign text-lg leading-tight sm:text-2xl">
              Bangkok New Year’s Eve: last trains and free entry
            </span>
          </a>
          <ul className="grid gap-3 sm:grid-cols-2">
            {cityIntros.map((city, index) => (
              <li key={city.href}>
                <a href={city.href} className={`sign ${citySign[index]} block px-3 py-2`}>
                  <span className="font-sign block text-xl leading-tight">{city.name}</span>
                  <span className="text-sm leading-5">{city.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {/* The search reads the address bar, so only the browser draws it; the fallback is the same page in the HTML. */}
      <Suspense fallback={<HomeFilter guides={homeGuides}>{products}</HomeFilter>}>
        <HomeInteractive guides={homeGuides}>{products}</HomeInteractive>
      </Suspense>
      <HomeLatest />
      <HomeCities />
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-sign text-center text-4xl sm:text-5xl">All guides</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {allGuides.map((group) => (
            <div key={group.city}>
              <h3 className="font-sign text-2xl">
                {group.href ? (
                  <a href={group.href} className="hover:underline">
                    {group.city}
                  </a>
                ) : (
                  group.city
                )}
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-muted hover:text-foreground hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
