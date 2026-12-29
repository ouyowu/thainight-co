import { AreaPriceMethod, AreaPriceSources } from "@/components/AreaPrices";
import { Diagram } from "@/components/Diagram";
import { MapSketch, PriceBars } from "@/components/DiagramParts";
import { HotelCta } from "@/components/HotelCta";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Related, Section } from "@/components/Prose";
import { btsSilomLine, btsSukhumvitLine, chaoPhraya } from "@/lib/mapLines";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Where to Stay in Bangkok: Sukhumvit, Silom, Riverside",
  "Which Bangkok area to sleep in for nightlife: Sukhumvit, Silom and Sathorn, the riverside, or the Old Town. Nightly ranges to confirm, plus a city hotel search.",
  "/bangkok/where-to-stay/",
);

const prices: { name: string; feb: [number, number]; jun: [number, number] }[] = [
  { name: "Sukhumvit", feb: [2000, 4100], jun: [1800, 3300] },
  { name: "Silom and Sathorn", feb: [1400, 3200], jun: [1300, 2200] },
  { name: "Riverside", feb: [1600, 3900], jun: [1300, 2600] },
  { name: "Khao San and Old Town", feb: [900, 2200], jun: [900, 1700] },
];

export default function BangkokWhereToStayPage() {
  return (
    <PageShell
      path="/bangkok/where-to-stay/"
      title="Where to Stay in Bangkok"
      opening="For nightlife, stay on Sukhumvit (Nana–Asok–Thong Lo) for Soi 11, hotel rooftops and Thong Lo; in Silom or Sathorn for the sky bars; by the river for a dinner cruise; or in the Old Town for temples by day and Khao San at night. There is no ranked winner: match the area to your night."
      lead="Stay on Sukhumvit if the night is Soi 11, hotel rooftops and Thong Lo. Stay in Silom or Sathorn for the sky bars. Stay on the river for a dinner cruise. Stay in the Old Town if the day is temples and the night is Khao San. There is no ranked winner."
    >
      <Diagram
        title="Where to stay in Bangkok: the areas on a map, with prices"
        desc="Map of central Bangkok with the Chao Phraya river and the two BTS lines. Sukhumvit is in the east on the BTS, Silom and Sathorn south of Siam on the other BTS line, the riverside in the west, and Khao San and the Old Town in the north-west, with no BTS. Middle half of one-night prices for 3- and 4-star places: Sukhumvit, ฿2,000–4,100 on 9 February 2027 and ฿1,800–3,300 on 9 June 2027. Silom and Sathorn, ฿1,400–3,200 on 9 February 2027 and ฿1,300–2,200 on 9 June 2027. Riverside, ฿1,600–3,900 on 9 February 2027 and ฿1,300–2,600 on 9 June 2027. Khao San and Old Town, ฿900–2,200 on 9 February 2027 and ฿900–1,700 on 9 June 2027."
        height={488}
        caption="Map to scale; green lines are the BTS, blue is the river. Bars show the middle half of prices for 3- and 4-star places, one night, before tax: 9 February and 9 June 2027, read 29 December 2026."
      >
        <MapSketch
          south={13.699}
          north={13.765}
          west={100.484}
          east={100.594}
          height={216}
          scaleKm={2}
          scaleAt="right"
          lines={[
            { points: chaoPhraya, kind: "water" },
            { points: btsSukhumvitLine, kind: "rail" },
            { points: btsSilomLine, kind: "rail" },
          ]}
          spots={[
            { at: [13.7371, 100.5602], n: 1 },
            { at: [13.7262, 100.5318], n: 2 },
            { at: [13.7268, 100.5103], n: 3, label: "ICONSIAM", anchor: "end" },
            { at: [13.7589, 100.4973], n: 4 },
            { at: [13.7405, 100.5554], label: "Nana, Soi 11", anchor: "middle", dy: -9 },
            { at: [13.7242, 100.5786], label: "Thong Lo", anchor: "middle", dy: 19 },
            { at: [13.7042, 100.5027], label: "Asiatique" },
            { at: [13.7456, 100.5342], label: "Siam", anchor: "end", dy: -4 },
          ]}
        />
        <PriceBars y={240} max={4400} rows={prices} />
      </Diagram>

      <Section title="Which area?">
        <PriceTable
          caption="Bangkok areas for a nightlife trip"
          headers={["Area", "Suits", "Nightlife already on this site", "3- and 4-star, one night"]}
          rows={[
            [
              "Sukhumvit (Nana–Asok–Thong Lo)",
              "First trip, BTS on the doorstep",
              "Soi 11, rooftops, Thong Lo",
              "Feb ฿2,000–4,100; June ฿1,800–3,300",
            ],
            [
              "Silom / Sathorn",
              "Sky bars and a central business-district base",
              "Sky Bar, Patpong night market",
              "Feb ฿1,400–3,200; June ฿1,300–2,200",
            ],
            [
              "Riverside",
              "River boats and a dinner cruise",
              "Chao Phraya dinner cruise",
              "Feb ฿1,600–3,900; June ฿1,300–2,600",
            ],
            [
              "Old Town",
              "Temples by day, Khao San at night",
              "Khao San, Rajadamnern",
              "Feb ฿900–2,200; June ฿900–1,700",
            ],
          ]}
        />
        <p className="text-sm text-muted">
          Prices read 29 December 2026 for two dates in 2027. They move with the date and the room.
          Thai Night does not rank hotels and does not take payment for placement. Each
          button below searches Agoda for the whole of Bangkok (city 9395), not a single
          neighbourhood or a single hotel.
        </p>
        <AreaPriceMethod warning="We did not check the New Year week, Songkran or big concert dates. Expect to pay more then." />
      </Section>

      <Section title="Sukhumvit (Nana–Asok–Thong Lo)">
        <p>
          This suits a first nightlife trip: you can walk to bars or ride one or two BTS stops.
          Nana and Asok are the liveliest. Phrom Phong is calmer. Thong Lo is the cocktail and
          live-music end.
        </p>
        <p>
          Nights already covered here: <A href="/bangkok/areas/soi-11/">Soi 11</A>,{" "}
          <A href="/bangkok/rooftop-bars/">rooftop bars</A>,{" "}
          <A href="/bangkok/soi-11-rooftop-bars/">Soi 11 rooftops</A>, and{" "}
          <A href="/bangkok/areas/rca-thonglor/">RCA and Thong Lo</A>. Drink ranges for this
          strip are on <A href="/bangkok/prices/">Bangkok nightlife prices</A>. RCA itself is a
          ride toward Rama 9, not a walk from Asok.
        </p>
        <p>
          The stop-by-stop breakdown lives on the{" "}
          <A href="/bangkok/hotels-nana-asok/">Sukhumvit (Nana–Asok) hotels page</A>. This section
          does not repeat it.
        </p>
        <p>
          Half of the 3- and 4-star places we read here were ฿2,000–4,100 for a night in February and
          ฿1,800–3,300 in June. It was the dearest of the four areas on both dates.
        </p>
        <HotelCta label="Search hotels in Bangkok" link="hotelSukhumvit" />
      </Section>

      <Section title="Silom / Sathorn">
        <p>
          This suits people who want the famous sky bars and a base where the BTS and MRT meet.
          Sala Daeng, Chong Nonsi and Saphan Taksin cover most of the evening without a long ride.
        </p>
        <p>
          Pair the hotel with <A href="/bangkok/sky-bar/">Sky Bar</A> (dress code, no entrance fee
          on the usual night) and the <A href="/bangkok/areas/patpong/">Patpong night market</A>{" "}
          off Silom. Treat Patpong as a market and a casual drink.
        </p>
        <p>
          The same check gave ฿1,400–3,200 in February and ฿1,300–2,200 in June. Luxury towers on the
          Sathorn side are a different budget.
        </p>
        <HotelCta label="Search hotels in Bangkok" link="hotelBangkok" />
      </Section>

      <Section title="Riverside">
        <p>
          This suits a dinner-cruise night and anyone who wants the boat more than the BTS. You
          trade doorstep trains for pier access. Many hotels run a shuttle boat to Sathorn Pier;
          check the timetable before you book an early flight. What four of them say about their boats
          is on <A href="/bangkok/riverside-hotels-boat-shuttle/">riverside hotels and their boats</A>.
        </p>
        <p>
          The evening on this site is the <A href="/bangkok/dinner-cruise/">Chao Phraya dinner
          cruise</A>, mostly from Asiatique, ICONSIAM or River City.{" "}
          <A href="/bangkok/sky-bar/">Sky Bar</A> is a short walk from Saphan Taksin if you add a
          sunset drink.
        </p>
        <p>
          The same check gave ฿1,600–3,900 in February and ฿1,300–2,600 in June. The famous river hotels
          are 5-star and cost far more.
        </p>
        <HotelCta label="Search hotels in Bangkok" link="hotelBangkok" />
      </Section>

      <Section title="Old Town">
        <p>
          This suits temple days and a cheaper night. The Old Town goes quiet earlier than
          Sukhumvit. Khao San is the loud pocket; Rattanakosin lanes near the river are calmer.
        </p>
        <p>
          Use <A href="/bangkok/areas/khao-san/">Khao San Road</A> for low-spend bars and live
          music, and <A href="/bangkok/muay-thai/">Rajadamnern</A> when there is a fight card. A
          Sukhumvit or Silom night from here is a Grab, not a walk.
        </p>
        <p>
          This was the cheapest area we read: ฿900–2,200 in February and ฿900–1,700 in June, and
          hostels go lower.
        </p>
        <HotelCta label="Search hotels in Bangkok" link="hotelBangkok" />
      </Section>

      <Section title="Hotel types">
        <p>
          The areas above are the first choice. These pages go one step further, still without a
          ranking: <A href="/bangkok/luxury-hotels/">luxury hotels</A> on the river,{" "}
          <A href="/bangkok/design-hotels/">design suites on Sukhumvit</A>, and{" "}
          <A href="/bangkok/couples-hotels/">hotels for couples</A> (a private suite, a pool, or
          a river view). Each button on those pages is the same city-wide search.
        </p>
      </Section>

      <FaqList
        items={[
          {
            q: "Where should I stay in Bangkok for nightlife?",
            a: "Sukhumvit, between Nana and Thong Lo, if you want bars and rooftops on the BTS. Silom or Sathorn if the plan is sky bars. The river if the plan is a dinner cruise. The Old Town if the plan is temples and Khao San.",
          },
          {
            q: "How much is a hotel in Bangkok per night?",
            a: "For 3- and 4-star places on 9 February 2027, the middle half of Agoda prices was ฿2,000–4,100 on Sukhumvit, ฿1,400–3,200 in Silom and Sathorn, ฿1,600–3,900 by the river and ฿900–2,200 around Khao San. June was lower. Read 29 December 2026, before tax.",
          },
          {
            q: "Does the hotel button book one neighbourhood?",
            a: "No. It opens a Bangkok-wide Agoda search. Filter there for the area you picked. Thai Night does not link to a single hotel.",
          },
        ]}
      />

      <AreaPriceSources city="Bangkok" href="https://www.agoda.com/city/bangkok-th.html" />

      <Related
        links={[
          { href: "/bangkok/thonglor-hotels/", label: "Thonglor hotels" },
          { href: "/bangkok/silom-sathorn-hotels/", label: "Silom and Sathorn hotels" },
          { href: "/bangkok/khao-san-hotels/", label: "Khao San Road hotels" },
          { href: "/bangkok/chinatown-hotels/", label: "Chinatown hotels" },
          { href: "/bangkok/hotels-nana-asok/", label: "Sukhumvit hotels (Nana–Asok)" },
          { href: "/bangkok/luxury-hotels/", label: "Luxury hotels" },
          { href: "/bangkok/design-hotels/", label: "Sukhumvit design hotels" },
          { href: "/bangkok/couples-hotels/", label: "Hotels for couples" },
          { href: "/bangkok/first-timer/", label: "First-timer" },
          { href: "/bangkok/one-night-plan/", label: "One-night plans" },
          { href: "/bangkok/getting-around/", label: "Getting around at night" },
          { href: "/budgets/", label: "nightlife budgets" },
        ]}
      />
    </PageShell>
  );
}
