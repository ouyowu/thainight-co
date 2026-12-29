import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, T } from "@/components/Diagram";
import { MapSketch } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { chiangMaiMoat, pingRiver, type Point } from "@/lib/mapLines";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Chiang Mai Flower Festival 2027: Dates and Evenings",
  "The 50th Chiang Mai Flower Festival is planned for 5–7 February 2027, not yet officially confirmed. Parade route, 2026 hours and three evenings around it.",
  "/chiang-mai/flower-festival-2027/",
);

const BRIDGE: Point = [18.7876, 99.0044];
const GATE: Point = [18.7878, 98.9935];
const PARK: Point = [18.7822, 98.9794];
/** Outside the moat: Tha Phae Gate, south-east corner, then west to the park. */
const PARADE: Point[] = [BRIDGE, [18.7873, 98.999], [18.7878, 98.9942], [18.7808, 98.9938], [18.7809, 98.9795]];

const days = [
  { day: "Fri 5", morning: ["Gardens", "open"], evening: ["Park at night,", "Night Bazaar"] },
  { day: "Sat 6", morning: ["Parade", "early"], evening: ["Wualai", "Walking Street"] },
  { day: "Sun 7", morning: ["Floats on", "show"], evening: ["Sunday", "Walking Street"] },
];

export default function FlowerFestivalPage() {
  return (
    <PageShell
      path="/chiang-mai/flower-festival-2027/"
      title="Chiang Mai Flower Festival 2027: Likely Dates, Parade and Evenings"
      opening="The 2027 Chiang Mai Flower Festival is planned for Friday 5 to Sunday 7 February, and it will be the 50th. That date comes from the province’s own review meeting in March 2026, as reported by a local writer. On 29 December 2026 we could not find an official 2027 announcement or programme. Book a room you can cancel, and treat the times below as last year’s pattern."
      lead="The flowers are a daytime event with a gentle evening. In 2026 the gardens were open until 21:00, so see them at dusk, then walk to a night market."
    >
      <Diagram
        title="The festival weekend, morning and evening"
        desc="Planned dates, 5 to 7 February 2027. Friday 5: gardens open by day, park at night and the Night Bazaar in the evening. Saturday 6: parade early in the morning, Wualai Walking Street in the evening. Sunday 7: floats on show by day, Sunday Walking Street in the evening."
        height={222}
        caption="Planned dates, not yet confirmed. Based on how the 2025 and 2026 weekends ran."
      >
        <T x={122} y={22} lines="By day" bold ink="muted" anchor="middle" />
        <T x={272} y={22} lines="Evening" bold ink="muted" anchor="middle" />
        {days.map((row, i) => (
          <g key={row.day}>
            <T x={8} y={63 + i * 62} lines={row.day} size={14} bold ink="yellow" />
            <Box x={60} y={32 + i * 62} w={124} h={52} tone={i === 1 ? "yellow" : "plain"} />
            <T x={122} y={54 + i * 62} lines={row.morning} size={14} bold={i === 1} ink={i === 1 ? "dark" : "cream"} anchor="middle" />
            <Box x={194} y={32 + i * 62} w={156} h={52} tone="green" />
            <T x={272} y={54 + i * 62} lines={row.evening} size={14} anchor="middle" />
          </g>
        ))}
      </Diagram>

      <Section title="What we know, and how well">
        <PriceTable
          caption="Chiang Mai Flower Festival 2027, checked 29 December 2026"
          headers={["", "2027", "How sure"]}
          rows={[
            ["Dates", "5–7 February, first Friday to Sunday of the month", "One report of an official meeting"],
            ["Edition", "50th", "Follows from 2026, the 49th"],
            ["Places", "Nong Buak Haad Park and Tha Phae Gate", "2026 pattern"],
            ["Parade", "Saturday morning from Nawarat Bridge", "2026 pattern"],
            ["Hours", "Not announced. 2026: 09:00–21:00", "2026 only"],
            ["Entry", "Not announced. 2026: free", "2026 only"],
          ]}
        />
        <p>
          The reason for caution: the 2026 festival did not keep to the first weekend. It ran on 13 to 15 February. If your whole trip is for
          the parade, wait for the province to publish a programme before you pay for anything fixed.
        </p>
        <p>
          <strong>Do not mix it up</strong> with the Charming Chiang Mai Flower Festival. That is a separate display at the provincial
          government centre, north of the city, reported to run from 27 November 2026 to 3 January 2027.
        </p>
      </Section>

      <Section title="The parade route">
        <Diagram
          title="Map of the parade route"
          desc="Sketch map, north up. The parade starts at Nawarat Bridge on the Ping River, goes west along Tha Phae Road to Tha Phae Gate, turns south along the outside of the moat, then west along the south side to Nong Buak Haad Park at the south-west corner of the Old City. Wualai Road, the Saturday market, leaves from the south side."
          height={270}
          caption="To scale, from OpenStreetMap data. Route as described for earlier years; 2027 is not published."
        >
          <MapSketch
            south={18.7745}
            north={18.7985}
            west={98.9765}
            east={99.0125}
            height={252}
            scaleKm={0.5}
            lines={[
              { points: pingRiver, kind: "water" },
              { points: chiangMaiMoat, kind: "coast" },
              { points: PARADE, kind: "strip" },
            ]}
            spots={[
              { at: BRIDGE, n: 1, label: ["Nawarat", "Bridge"], dy: -4 },
              { at: GATE, n: 2, label: "Tha Phae Gate", anchor: "end" },
              { at: PARK, n: 3, label: ["Nong Buak", "Haad Park"], dy: -30, dx: 6 },
              { at: [18.7806, 98.9888], label: "Wualai Road", dy: 20, anchor: "middle" },
              { at: [18.7867, 99.0007], label: "Night Bazaar", dy: 20, dx: -14, anchor: "middle" },
            ]}
          />
        </Diagram>
        <Bullets>
          <li><strong>It starts early.</strong> In 2026 the floats were set to move at 07:30 on Saturday from Nawarat Bridge. Another notice said 08:00. Be in place by 07:00.</li>
          <li><strong>Missed it?</strong> The floats park at Nong Buak Haad. In 2025 they stayed on display until the Sunday.</li>
          <li><strong>Roads.</strong> A city listing warns of heavy traffic around the south-west corner of the moat. Walk, or be dropped off north of it. <A href="/chiang-mai/getting-around-at-night/">Getting around Chiang Mai</A>.</li>
        </Bullets>
      </Section>

      <Section title="Three evenings around the flowers">
        <Bullets>
          <li><strong>Friday: the park, then the Night Bazaar.</strong> In 2026 the opening evening at the park started at 17:00. Go at dusk, then take a short ride to Chang Klan Road.</li>
          <li><strong>Saturday: Wualai.</strong> The Saturday Walking Street is a short walk from the park, along the south side of the moat, and runs from about 16:00. Guides give closing times of 22:00 to 22:30.</li>
          <li><strong>Sunday: the Old City.</strong> The Sunday Walking Street starts at Tha Phae Gate and runs from about 16:00. Guides give closing times between 22:00 and 23:00. It is the biggest of the three, and very full after 19:00.</li>
        </Bullets>
        <p>
          Days and hours for each: <A href="/chiang-mai/night-markets/">Chiang Mai night markets</A>. Saturday 6 February 2027 is also Chinese
          New Year, so expect a busier weekend than usual, and book dinner.
        </p>
      </Section>

      <Section title="Where to sleep">
        <Bullets>
          <li><strong>South or east side of the Old City:</strong> you can walk to the park, the gate and two of the markets.</li>
          <li><strong>By the Ping River:</strong> close to the start of the parade and the Night Bazaar.</li>
          <li><strong>Nimman:</strong> better for bars and cafés, but a ride from the flowers.</li>
        </Bullets>
        <p>
          <A href="/chiang-mai/where-to-stay/">Chiang Mai areas compared</A>. Choose free cancellation until the dates are official.
        </p>
      </Section>

      <BookingBox
        items={[
          { label: "Chiang Mai hotels", link: "hotelChiangMai" },
          { label: "Chiang Mai night tour", link: "gygChiangMaiNightTour" },
        ]}
      />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.blockdit.com/posts/69b54fa7e276172b9b5f9cfc", label: "Report of the province’s review meeting, 14 March 2026 (in Thai)", note: "The only source we found for 5–7 February 2027. It quotes the deputy governor." },
          { href: "https://thailand.go.th/event-detail/chiang-mai-flower-festival-2026", label: "Thailand.go.th: 2026 festival", note: "2026 dates and parade route, from the government’s site." },
          { href: "https://www.thansettakij.com/lifestyle/travel-shopping/651496", label: "Thansettakij, February 2026 (in Thai)", note: "2026 hours, 09:00–21:00, and the 07:30 parade." },
          { href: "https://www.chiangmaicitylife.com/citynews/general/the-49th-flower-festival-is-coming-soon/", label: "Chiang Mai Citylife, 4 February 2026", note: "The 2026 plan as announced to local media." },
          { href: "https://www.chiangmaicitylife.com/citynow/whats-on/festivals/chiang-mai-flower-festival/", label: "Chiang Mai Citylife: festival listing", note: "The route street by street, and the traffic warning." },
          { href: "https://www.timeout.com/chiang-mai/things-to-do/see-chiang-mai-burst-into-bloom-at-the-citys-most-iconic-flower-festival", label: "Time Out Chiang Mai, 11 February 2026", note: "Free entry, and the 08:00 parade time." },
          { href: "https://www.odynovotours.com/thailand/chiang-mai-flower-festival.html", label: "Odynovo Tours (updated 23 December 2026)", note: "The dates of the separate Charming Chiang Mai display. One source." },
        ]}
      >
        <p>Not confirmed: anything official for 2027. Map outlines: OpenStreetMap contributors.</p>
      </Sources>

      <FaqList
        items={[
          { q: "When is the Chiang Mai Flower Festival 2027?", a: "It is planned for Friday 5 to Sunday 7 February 2027, according to a report of the province’s meeting in March 2026. We found no official confirmation by 29 December 2026." },
          { q: "What time is the flower parade in Chiang Mai?", a: "In 2026 it was set for Saturday at 07:30 from Nawarat Bridge, and another notice said 08:00. The 2027 time is not published." },
          { q: "Can I visit the Flower Festival in the evening?", a: "In 2026 the gardens at Nong Buak Haad Park were listed as open from 09:00 to 21:00. Hours for 2027 are not announced." },
          { q: "Is the Chiang Mai Flower Festival free?", a: "Time Out listed the 2026 festival as free. Nothing has been said about 2027." },
        ]}
      />

      <Related
        links={[
          { href: "/chiang-mai/night-markets/", label: "Chiang Mai night markets" },
          { href: "/chiang-mai/first-night/", label: "Your first night in Chiang Mai" },
          { href: "/chiang-mai/songkran-2027/", label: "Songkran in Chiang Mai 2027" },
          { href: "/chiang-mai/bangkok-to-chiang-mai-night-train/", label: "Night train from Bangkok" },
          { href: "/chiang-mai/where-to-stay/", label: "Where to stay in Chiang Mai" },
        ]}
      />
    </PageShell>
  );
}
