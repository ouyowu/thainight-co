import { AreaPriceMethod, AreaPriceSources } from "@/components/AreaPrices";
import { Diagram } from "@/components/Diagram";
import { MapSketch, PriceBars } from "@/components/DiagramParts";
import { HotelCta } from "@/components/HotelCta";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Related, Section } from "@/components/Prose";
import { phuketCoast } from "@/lib/mapLines";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Where to Stay in Phuket – Patong, Kata, Karon, Old Town",
  "Which Phuket area to sleep in for nightlife: Patong, Kata and Karon, or Phuket Old Town. Nightly ranges to confirm on the spot, plus a city-wide hotel search.",
  "/phuket/where-to-stay/",
);

const prices: { name: string; feb: [number, number]; jun: [number, number] }[] = [
  { name: "Patong", feb: [3000, 5900], jun: [1400, 2500] },
  { name: "Kata and Karon", feb: [4400, 8000], jun: [1400, 3100] },
  { name: "Phuket Old Town", feb: [1400, 2500], jun: [1000, 1700] },
];

export default function PhuketWhereToStayPage() {
  return (
    <PageShell
      path="/phuket/where-to-stay/"
      title="Where to Stay in Phuket"
      lead="Stay in Patong if the night is Bangla Road. Stay in Kata or Karon if the beach is the trip and Bangla is one taxi away. Stay in Phuket Old Town for the Sunday market and a cheaper room, with the west-coast beaches as a ride. There is no ranked winner."
    >
      <Diagram
        title="Where to stay in Phuket: the areas on a map, with prices"
        desc="Map of Phuket island. The airport is in the north-west. Patong and Bangla Road are half way down the west coast, Karon and Kata just south of it, and Phuket Old Town on the east side. Middle half of one-night prices for 3- and 4-star places: Patong, ฿3,000–5,900 on 9 February 2027 and ฿1,400–2,500 on 9 June 2027. Kata and Karon, ฿4,400–8,000 on 9 February 2027 and ฿1,400–3,100 on 9 June 2027. Phuket Old Town, ฿1,400–2,500 on 9 February 2027 and ฿1,000–1,700 on 9 June 2027."
        height={510}
        caption="Map to scale; small islands left out. Bars show the middle half of prices for 3- and 4-star places, one night, before tax: 9 February and 9 June 2027, read 29 December 2026."
      >
        <MapSketch
          south={7.755}
          north={8.15}
          west={98.2}
          east={98.5}
          height={300}
          scaleKm={10}
          lines={[{ points: phuketCoast, kind: "coast", land: true }]}
          spots={[
            { at: [7.8936, 98.2966], n: 1, label: ["Patong,", "Bangla Road"], anchor: "end" },
            { at: [7.832, 98.2955], n: 2, label: "Kata, Karon", anchor: "end" },
            { at: [7.8846, 98.3921], n: 3, label: "Old Town", dx: 26 },
            { at: [8.1101, 98.3058], label: "Airport", anchor: "end", dx: -14 },
          ]}
        />
        <PriceBars y={324} max={8400} rows={prices} />
      </Diagram>

      <Section title="Which area?">
        <PriceTable
          caption="Phuket areas for a nightlife trip"
          headers={["Area", "Suits", "Nightlife already on this site", "3- and 4-star, one night"]}
          rows={[
            [
              "Patong",
              "Bangla Road on foot",
              "Bangla clubs, Muay Thai, Simon Cabaret",
              "Feb ฿3,000–5,900; June ฿1,400–2,500",
            ],
            [
              "Kata / Karon",
              "Beach days, an earlier night",
              "Kata and Karon markets; Bangla by taxi",
              "Feb ฿4,400–8,000; June ฿1,400–3,100",
            ],
            [
              "Phuket Old Town",
              "Food, Sunday market, a lower rate",
              "Old Town night markets",
              "Feb ฿1,400–2,500; June ฿1,000–1,700",
            ],
          ]}
        />
        <p className="text-sm text-muted">
          Prices read 29 December 2026 for two dates in 2027. In Patong, Kata and Karon the February night cost at least twice the June one.
          Thai Night does not rank hotels and does not take
          payment for placement. Each button below searches Agoda for the whole of Phuket (city
          16056), not one beach and not one hotel.
        </p>
        <AreaPriceMethod warning="We did not check Christmas and New Year. Expect to pay more than on the February date." />
      </Section>

      <Section title="Patong">
        <p>
          This suits anyone whose plan is Bangla Road. The beach is there in the morning; the
          street is loud until late. Sleep a few blocks off the main road if you want the walk
          without a speaker under the window.
        </p>
        <p>
          Nights on this site: <A href="/phuket/bangla-road/">Bangla Road</A> clubs and prices,{" "}
          <A href="/phuket/muay-thai/">Muay Thai</A> at the Patong stadiums, and{" "}
          <A href="/phuket/simon-cabaret/">Simon Cabaret</A>. Parts of Bangla include
          adult-entertainment venues, which Thai Night does not cover. For food after the clubs,{" "}
          <A href="/phuket/night-markets/">Banzaan and Malin Plaza</A> are in Patong.
        </p>
        <p>
          Half of the 3- and 4-star places we read here were ฿3,000–5,900 for a night in February and
          ฿1,400–2,500 in June.
        </p>
        <HotelCta label="Search hotels in Phuket" link="hotelPhuket" />
      </Section>

      <Section title="Kata / Karon">
        <p>
          This suits a beach base when Bangla is optional. Kata is the tighter bay. Karon is the
          longer, calmer beach just north. Both are a taxi from Patong, not a walk.
        </p>
        <p>
          Evenings here are the <A href="/phuket/night-markets/">Kata Night Market</A> (most days)
          and the Karon Temple Market (Tuesday and Friday). For clubs, ride to{" "}
          <A href="/phuket/bangla-road/">Bangla Road</A> and book the Grab before you are tired.
          West-coast <A href="/phuket/beach-clubs/">beach clubs</A> are a separate daytime plan,
          mostly further north.
        </p>
        <p>
          This had the widest swing of the season: ฿4,400–8,000 in February and ฿1,400–3,100 in June on
          the same check.
        </p>
        <HotelCta label="Search hotels in Phuket" link="hotelPhuket" />
      </Section>

      <Section title="Phuket Old Town">
        <p>
          This suits food, the Sunday walking street, and a lower rate than the beaches. There is
          no beach on the doorstep. Patong, Kata and the airport are Grab rides of roughly half an
          hour, depending on traffic.
        </p>
        <p>
          The night on this site is the <A href="/phuket/night-markets/">Old Town markets</A>:
          Sunday Walking Street on Thalang Road, Naka at the weekend, and Chillva on other
          evenings. Bangla is a planned outing, not a stroll.
        </p>
        <p>
          The same check gave ฿1,400–2,500 in February and ฿1,000–1,700 in June, the lowest of the three
          areas on both dates.
        </p>
        <HotelCta label="Search hotels in Phuket" link="hotelPhuket" />
      </Section>

      <Section title="Hotel types">
        <p>
          The areas above are the first choice. These pages go one step further, still without a
          ranking: <A href="/phuket/luxury-hotels/">luxury hotels</A>,{" "}
          <A href="/phuket/pool-villas/">pool villas</A>, and{" "}
          <A href="/phuket/couples-hotels/">hotels for couples</A> (a private pool and a view).
          Each button on those pages is the same city-wide search.
        </p>
      </Section>

      <FaqList
        items={[
          {
            q: "Where should I stay in Phuket for nightlife?",
            a: "Patong, if you want Bangla Road on foot. Kata or Karon if the beach comes first and you will taxi to Bangla. Phuket Old Town if the Sunday market and a lower rate matter more than the beach.",
          },
          {
            q: "How much is a hotel in Phuket per night?",
            a: "For 3- and 4-star places on 9 February 2027, the middle half of Agoda prices was ฿3,000–5,900 in Patong, ฿4,400–8,000 in Kata and Karon and ฿1,400–2,500 in Phuket Old Town. On 9 June 2027 it was ฿1,400–2,500, ฿1,400–3,100 and ฿1,000–1,700. Read 29 December 2026, before tax.",
          },
          {
            q: "Does the hotel button book Patong only?",
            a: "No. It opens a Phuket-wide Agoda search. Filter there for Patong, Kata, Karon or Phuket Town. Thai Night does not link to a single hotel.",
          },
        ]}
      />

      <AreaPriceSources city="Phuket" href="https://www.agoda.com/city/phuket-th.html" />

      <Related
        links={[
          { href: "/phuket/bang-tao-hotels/", label: "Bang Tao hotels" },
          { href: "/phuket/kata-karon-hotels/", label: "Kata and Karon hotels" },
          { href: "/phuket/luxury-hotels/", label: "Luxury hotels" },
          { href: "/phuket/pool-villas/", label: "Pool villas" },
          { href: "/phuket/couples-hotels/", label: "Hotels for couples" },
          { href: "/phuket/bangla-road/", label: "Bangla Road" },
          { href: "/phuket/night-markets/", label: "Night markets" },
          { href: "/phuket/airport-to-patong-taxi-price/", label: "Airport to Patong taxi" },
          { href: "/phuket/beach-clubs/", label: "Beach clubs" },
          { href: "/koh-samui/where-to-stay/", label: "Koh Samui where to stay" },
        ]}
      />
    </PageShell>
  );
}
