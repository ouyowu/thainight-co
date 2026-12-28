import { AreaPriceMethod, AreaPriceSources } from "@/components/AreaPrices";
import { Diagram } from "@/components/Diagram";
import { MapSketch, PriceBars } from "@/components/DiagramParts";
import { HotelCta } from "@/components/HotelCta";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Related, Section } from "@/components/Prose";
import { chiangMaiMoat, pingRiver } from "@/lib/mapLines";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Where to Stay in Chiang Mai – Nimman, Old City, Night Bazaar",
  "Which Chiang Mai area to sleep in: Nimman, the Old City, or the Night Bazaar. Nightly ranges to confirm on the spot, plus a city-wide hotel search.",
  "/chiang-mai/where-to-stay/",
);

const prices: { name: string; feb: [number, number]; jun: [number, number] }[] = [
  { name: "Nimman", feb: [1300, 3300], jun: [1000, 2200] },
  { name: "Old City", feb: [2100, 4400], jun: [1700, 3100] },
  { name: "Night Bazaar", feb: [800, 1600], jun: [600, 1300] },
];

export default function ChiangMaiWhereToStayPage() {
  return (
    <PageShell
      path="/chiang-mai/where-to-stay/"
      title="Where to Stay in Chiang Mai"
      lead="Stay in Nimman if the night is cocktails and clubs. Stay inside the Old City if you want to walk to live music and the Sunday market. Stay by the Night Bazaar if you want the market every evening and a short ride to the river. There is no ranked winner."
    >
      <Diagram
        title="Where to stay in Chiang Mai: the areas on a map, with prices"
        desc="Map of central Chiang Mai. The square moat of the Old City is in the middle, Nimman to its north-west, and the Night Bazaar to its east, between Tha Phae Gate and the Ping River. Middle half of one-night prices for 3- and 4-star places: Nimman, ฿1,300–3,300 on 9 February 2027 and ฿1,000–2,200 on 9 June 2027. Old City, ฿2,100–4,400 on 9 February 2027 and ฿1,700–3,100 on 9 June 2027. Night Bazaar, ฿800–1,600 on 9 February 2027 and ฿600–1,300 on 9 June 2027."
        height={418}
        caption="Map to scale; the blue square is the Old City moat. Bars show the middle half of prices for 3- and 4-star places, one night, before tax: 9 February and 9 June 2027, read 29 December 2026."
      >
        <MapSketch
          south={18.773}
          north={18.804}
          west={98.958}
          east={99.018}
          height={208}
          scaleKm={1}
          lines={[
            { points: pingRiver, kind: "water" },
            { points: chiangMaiMoat, kind: "coast" },
          ]}
          spots={[
            { at: [18.7985, 98.9681], n: 1, label: "Nimman", anchor: "middle", dy: 25 },
            { at: [18.7885, 98.9835], n: 2, label: "Old City", anchor: "middle", dy: 25 },
            { at: [18.7867, 99.0007], n: 3, label: "Night Bazaar", anchor: "middle", dy: 25 },
            { at: [18.7878, 98.9935], label: "Tha Phae Gate", anchor: "middle", dy: -9 },
            { at: [18.8, 99.0032], label: "Ping River" },
          ]}
        />
        <PriceBars y={232} max={4600} rows={prices} />
      </Diagram>

      <Section title="Which area?">
        <PriceTable
          caption="Chiang Mai areas for a nightlife trip"
          headers={["Area", "Suits", "Nightlife already on this site", "3- and 4-star, one night"]}
          rows={[
            [
              "Nimman",
              "Cocktails, clubs, cafes",
              "Nimman bars and clubs",
              "Feb ฿1,300–3,300; June ฿1,000–2,200",
            ],
            [
              "Old City",
              "Walkable live music and temples",
              "Old City bars, Sunday market",
              "Feb ฿2,100–4,400; June ฿1,700–3,100",
            ],
            [
              "Night Bazaar",
              "A market every night",
              "Night Bazaar and Chang Klan",
              "Feb ฿800–1,600; June ฿600–1,300",
            ],
          ]}
        />
        <p className="text-sm text-muted">
          Prices read 29 December 2026 for two dates in 2027. February sat above June in all three areas.
          Thai Night does not rank hotels and does not take payment
          for placement. Each button below searches Agoda for the whole of Chiang Mai (city 7401),
          not one neighbourhood and not one hotel.
        </p>
        <AreaPriceMethod warning="We did not check Loy Krathong, Songkran or New Year. Expect to pay more then." />
      </Section>

      <Section title="Nimman">
        <p>
          This suits cocktails, a club, and the cafe strip. Nimmanhaemin Road is west of the moat,
          about a ten-minute Grab from the Old City. It is the latest scene in town, and it still
          closes earlier than Bangkok.
        </p>
        <p>
          The night on this site is <A href="/chiang-mai/nimman-nightlife/">Nimman bars and
          clubs</A>. Sunday Walking Street is inside the Old City, so plan a ride if that market
          is the reason you came. See <A href="/chiang-mai/night-markets/">night markets</A> for
          the days. Four hotels by road and soi: <A href="/chiang-mai/nimman-hotels/">Nimman hotels</A>.
        </p>
        <p>
          Half of the 3- and 4-star places we read here were ฿1,300–3,300 for a night in February and
          ฿1,000–2,200 in June.
        </p>
        <HotelCta label="Search hotels in Chiang Mai" link="hotelChiangMai" />
      </Section>

      <Section title="Old City">
        <p>
          This suits a first visit. The moat square is walkable: temples, massage shops, and the
          Sunday market on Ratchadamnoen Road. It is quiet late. People who want clubs sleep in
          Nimman and visit the Old City by day, or the other way around.
        </p>
        <p>
          Nights on this site: <A href="/chiang-mai/old-city-nightlife/">Old City and riverside
          live music</A>, including the North Gate, and the{" "}
          <A href="/chiang-mai/night-markets/">Sunday Walking Street</A> when your dates land on a
          Sunday.
        </p>
        <p>
          This was the dearest of the three on the same check: ฿2,100–4,400 in February and ฿1,700–3,100
          in June. Simple guesthouses without three stars are cheaper and not in those figures.
        </p>
        <HotelCta label="Search hotels in Chiang Mai" link="hotelChiangMai" />
      </Section>

      <Section title="Night Bazaar">
        <p>
          This suits people who want a market outside every evening. Chang Klan Road sits between
          the Old City and the Ping River. It is practical, busy, and an easy Grab to Nimman or
          the moat.
        </p>
        <p>
          Use the <A href="/chiang-mai/night-markets/">Night Bazaar and Anusarn</A> pages for what
          is open nightly, and <A href="/chiang-mai/old-city-nightlife/">riverside live music</A>{" "}
          if you walk east toward the Ping. Nimman is a separate ride:{" "}
          <A href="/chiang-mai/nimman-nightlife/">Nimman nightlife</A>.
        </p>
        <p>
          The same check gave ฿800–1,600 in February and ฿600–1,300 in June, the lowest of the three.
        </p>
        <HotelCta label="Search hotels in Chiang Mai" link="hotelChiangMai" />
      </Section>

      <Section title="Hotel types">
        <p>
          The areas above are the first choice. These pages go one step further, still without a
          ranking: <A href="/chiang-mai/luxury-hotels/">luxury hotels</A>,{" "}
          <A href="/chiang-mai/boutique-hotels/">boutique hotels</A>, and{" "}
          <A href="/chiang-mai/couples-hotels/">hotels for couples</A> (a pavilion, a suite, a
          pool, or the river). Each button on those pages is the same city-wide search.
        </p>
      </Section>

      <FaqList
        items={[
          {
            q: "Where should I stay in Chiang Mai for nightlife?",
            a: "Nimman for cocktails and clubs. The Old City for live music you can walk to. The Night Bazaar if the nightly market is the point and you will ride to the other two.",
          },
          {
            q: "How much is a hotel in Chiang Mai per night?",
            a: "For 3- and 4-star places on 9 February 2027, the middle half of Agoda prices was ฿1,300–3,300 in Nimman, ฿2,100–4,400 in the Old City and ฿800–1,600 by the Night Bazaar. June was lower in all three. Read 29 December 2026, before tax.",
          },
          {
            q: "Does the hotel button book Nimman only?",
            a: "No. It opens a Chiang Mai-wide Agoda search. Filter there for Nimman, the Old City or Chang Klan. Thai Night does not link to a single hotel.",
          },
        ]}
      />

      <AreaPriceSources city="Chiang Mai" href="https://www.agoda.com/city/chiang-mai-th.html" />

      <Related
        links={[
          { href: "/thailand/loy-krathong-yi-peng-2027/", label: "Loy Krathong and Yi Peng 2027" },
          { href: "/chiang-mai/luxury-hotels/", label: "Luxury hotels" },
          { href: "/chiang-mai/boutique-hotels/", label: "Boutique hotels" },
          { href: "/chiang-mai/couples-hotels/", label: "Hotels for couples" },
          { href: "/chiang-mai/nimman-nightlife/", label: "Nimman nightlife" },
          { href: "/chiang-mai/old-city-nightlife/", label: "Old City nightlife" },
          { href: "/chiang-mai/night-markets/", label: "Night markets" },
          { href: "/chiang-mai/", label: "Chiang Mai nightlife" },
          { href: "/chiang-mai/songkran-2027/", label: "Songkran in Chiang Mai 2027" },
        ]}
      />
    </PageShell>
  );
}
