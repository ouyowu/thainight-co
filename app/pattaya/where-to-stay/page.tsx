import { AreaPriceMethod, AreaPriceSources } from "@/components/AreaPrices";
import { Diagram } from "@/components/Diagram";
import { MapSketch, PriceBars } from "@/components/DiagramParts";
import { HotelCta } from "@/components/HotelCta";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Related, Section } from "@/components/Prose";
import { beachRoad, pattayaCoast, secondRoad, walkingStreet } from "@/lib/mapLines";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Where to Stay in Pattaya: Walking Street, Jomtien, Pratumnak",
  "Which Pattaya area to sleep in: Walking Street and Central, Beach Road, Jomtien, or Pratumnak. Nightly ranges to confirm, plus a city-wide hotel search.",
  "/pattaya/where-to-stay/",
);

const prices: { name: string; feb: [number, number]; jun: [number, number] }[] = [
  { name: "Walking Street and Central", feb: [800, 1400], jun: [800, 1400] },
  { name: "Beach Road", feb: [1200, 1900], jun: [1100, 1800] },
  { name: "Pratumnak", feb: [900, 2300], jun: [900, 2300] },
  { name: "Jomtien", feb: [900, 1600], jun: [700, 2200] },
];

export default function PattayaWhereToStayPage() {
  return (
    <PageShell
      path="/pattaya/where-to-stay/"
      title="Where to Stay in Pattaya"
      opening="For nightlife, stay in Central Pattaya near Walking Street for the strip and a cabaret, on Beach Road to keep the sand on the same walk, in Jomtien for a calmer beach evening, or on Pratumnak for the hill between both beaches. There is no ranked winner. Room prices were read on 29 December 2026."
      lead="Stay in Central Pattaya, near Walking Street, if the night is the strip and a cabaret. Stay on Beach Road if you want the sand on the same walk. Stay in Jomtien for a beach evening. Stay on Pratumnak if you want the hill between those two beaches. There is no ranked winner."
    >
      <Diagram
        title="Where to stay in Pattaya: the areas on a map, with prices"
        desc="Map of the Pattaya coast from north to south: Beach Road along Pattaya Bay, Central Pattaya behind it, Walking Street at the south end of the bay, the Pratumnak headland, then Jomtien beach. Middle half of one-night prices for 3- and 4-star places: Walking Street and Central, ฿800–1,400 on 9 February 2027 and ฿800–1,400 on 9 June 2027. Beach Road, ฿1,200–1,900 on 9 February 2027 and ฿1,100–1,800 on 9 June 2027. Pratumnak, ฿900–2,300 on 9 February 2027 and ฿900–2,300 on 9 June 2027. Jomtien, ฿900–1,600 on 9 February 2027 and ฿700–2,200 on 9 June 2027."
        height={562}
        caption="Map to scale; the red line is Walking Street, blue is the shore. Bars show the middle half of prices for 3- and 4-star places, one night, before tax: 9 February and 9 June 2027, read 29 December 2026."
      >
        <MapSketch
          south={12.87}
          north={12.954}
          west={100.845}
          east={100.905}
          height={290}
          scaleKm={2}
          lines={[
            { points: pattayaCoast, kind: "coast" },
            { points: beachRoad, kind: "road" },
            { points: secondRoad, kind: "road" },
            { points: walkingStreet, kind: "strip" },
          ]}
          spots={[
            { at: [12.9335, 100.8862], n: 1, label: ["Walking Street", "and Central"] },
            { at: [12.9425, 100.8836], n: 2, label: "Beach Road", anchor: "end" },
            { at: [12.917, 100.8665], n: 3, label: "Pratumnak", anchor: "end" },
            { at: [12.8785, 100.8874], n: 4, label: "Jomtien" },
            { at: [12.9262, 100.8715], label: "Walking Street", anchor: "end", dy: -4 },
          ]}
        />
        <PriceBars y={314} max={4400} rows={prices} />
      </Diagram>

      <Section title="Which area?">
        <PriceTable
          caption="Pattaya areas for a nightlife trip"
          headers={["Area", "Suits", "Nightlife already on this site", "3- and 4-star, one night"]}
          rows={[
            [
              "Walking Street / Central",
              "First trip, walk to the strip",
              "Walking Street, cabaret shows",
              "Feb ฿800–1,400; June ฿800–1,400",
            ],
            [
              "Beach Road",
              "Beach and a walk to the south end",
              "Walking Street, baht bus",
              "Feb ฿1,200–1,900; June ฿1,100–1,800",
            ],
            [
              "Jomtien",
              "A real beach and an earlier night",
              "Jomtien beach bars",
              "Feb ฿900–1,600; June ฿700–2,200",
            ],
            [
              "Pratumnak",
              "Quieter hill between the two beaches",
              "Short ride to Walking Street or Jomtien",
              "Feb ฿900–2,300; June ฿900–2,300",
            ],
          ]}
        />
        <p className="text-sm text-muted">
          Prices read 29 December 2026 for two dates in 2027. They move with the date, the view and the season.
          Thai Night does not rank hotels and does not take payment for
          placement. Each button below searches Agoda for the whole of Pattaya (city 8584), not
          one soi and not one hotel.
        </p>
        <AreaPriceMethod warning="We did not check New Year, Songkran or festival weekends. Expect to pay more then." />
      </Section>

      <Section title="Walking Street / Central">
        <p>
          This suits a first Pattaya night. Central sits between Beach Road and Second Road, so
          food, a baht bus and a Grab are all close. The south end is the shortest walk to the
          strip and the noisiest sleep.
        </p>
        <p>
          Nights already covered: <A href="/pattaya/areas/walking-street/">Walking Street</A>,{" "}
          <A href="/pattaya/cabaret-shows/">cabaret shows</A> on Second Road, and{" "}
          <A href="/pattaya/areas/tree-town/">Tree Town</A> as another night in the same cluster,
          priced in the <A href="/budgets/">nightlife budgets</A>.
        </p>
        <p>
          Block-by-block notes (Central, Beach Road, Second Road) are on the{" "}
          <A href="/pattaya/hotels-walking-street/">Walking Street hotels page</A>. This section
          does not repeat them.
        </p>
        <p>
          Half of the 3- and 4-star places we read here were ฿800–1,400 a night, in February and in
          June alike.
        </p>
        <HotelCta label="Search hotels in Pattaya" link="hotelWalkingStreet" />
      </Section>

      <Section title="Beach Road">
        <p>
          This suits people who want the promenade outside the door. Rooms on the sand cost more
          and hear more of the road. A few sois inland is usually the quieter version of the same
          base.
        </p>
        <p>
          Walking Street is the south end of this road after it turns pedestrian. Use the{" "}
          <A href="/pattaya/baht-bus/">baht bus</A> for hops along Beach Road and Second Road, and
          the <A href="/pattaya/areas/walking-street/">Walking Street guide</A> for the night
          itself.
        </p>
        <p>
          Being on the front costs a little more: ฿1,200–1,900 in February and ฿1,100–1,800 in June on
          the same check.
        </p>
        <HotelCta label="Search hotels in Pattaya" link="hotelBeachRoad" />
      </Section>

      <Section title="Jomtien" id="jomtien">
        <p>
          This suits a beach stay when Walking Street is one night, not the whole trip. The beach
          is longer and the bars wind down earlier than Central.
        </p>
        <p>
          The evening on this site is <A href="/pattaya/areas/jomtien-beach-road/">Jomtien Beach
          Road</A>: sunset bars and live-music cafes. A Grab or baht bus reaches{" "}
          <A href="/pattaya/areas/walking-street/">Walking Street</A> if you still want the strip.
        </p>
        <p>
          The same check gave ฿900–1,600 in February and ฿700–2,200 in June. We did not
          separate sea-view rooms, so filter for one and compare.
        </p>
        <HotelCta label="Search hotels in Pattaya" link="hotelPattaya" />
      </Section>

      <Section title="Pratumnak">
        <p>
          This suits people who want a quieter sleep on the headland between Central Pattaya and
          Jomtien. Cosy Beach is the small beach on the hill. You are not walking distance to
          Walking Street in any useful sense; budget a short ride both ways.
        </p>
        <p>
          Use it as a base, then ride to <A href="/pattaya/areas/walking-street/">Walking Street</A>{" "}
          or down to <A href="/pattaya/areas/jomtien-beach-road/">Jomtien</A>. The{" "}
          <A href="/pattaya/baht-bus/">baht bus</A> runs the main roads; a Grab is simpler after
          midnight.
        </p>
        <p>
          The same check gave ฿900–2,300 on both dates.
        </p>
        <HotelCta label="Search hotels in Pattaya" link="hotelPattaya" />
      </Section>

      <Section title="Hotel types">
        <p>
          The areas above are the first choice. These pages go one step further, still without a
          ranking: <A href="/pattaya/luxury-hotels/">luxury hotels</A>,{" "}
          <A href="/pattaya/beachfront-resorts/">beachfront resorts</A>, and{" "}
          <A href="/pattaya/couples-hotels/">hotels for couples</A> (a suite, a pool, or a sea
          view). Each button on those pages is the same city-wide search.
        </p>
      </Section>

      <FaqList
        items={[
          {
            q: "Where should I stay in Pattaya for nightlife?",
            a: "Central Pattaya, near Walking Street, if you want to walk to the strip and the cabaret theatres. Jomtien or Pratumnak if the beach matters more and you will ride in for one night.",
          },
          {
            q: "How much is a hotel in Pattaya per night?",
            a: "For 3- and 4-star places on 9 February 2027, the middle half of Agoda prices was ฿800–1,400 around Walking Street and Central, ฿1,200–1,900 on Beach Road, ฿900–1,600 in Jomtien and ฿900–2,300 on Pratumnak. Read 29 December 2026, before tax.",
          },
          {
            q: "Does the hotel button book Walking Street only?",
            a: "No. It opens a Pattaya-wide Agoda search. Filter there for Central, Beach Road, Jomtien or Pratumnak. Thai Night does not link to a single hotel.",
          },
        ]}
      />

      <AreaPriceSources city="Pattaya" href="https://www.agoda.com/city/pattaya-th.html" />

      <Related
        links={[
          { href: "/pattaya/songkran-wan-lai-2027/", label: "Songkran and Wan Lai 2027" },
          { href: "/pattaya/hotels-walking-street/", label: "Walking Street hotels" },
          { href: "/pattaya/luxury-hotels/", label: "Luxury hotels" },
          { href: "/pattaya/beachfront-resorts/", label: "Beachfront resorts" },
          { href: "/pattaya/couples-hotels/", label: "Hotels for couples" },
          { href: "/pattaya/first-timer/", label: "First-timer" },
          { href: "/pattaya/one-night-plan/", label: "One-night plans" },
          { href: "/pattaya/getting-around/", label: "Getting around at night" },
        ]}
      />
    </PageShell>
  );
}
