import { Diagram, T } from "@/components/Diagram";
import { MapSketch } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { beachRoad, pattayaCoast, secondRoad, walkingStreet } from "@/lib/mapLines";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Pattaya Baht Bus Price – Routes, Riding & Overpaying",
  "Pattaya baht bus (songthaew) fares: 15 THB on fixed routes up to 10 km and 20 THB beyond since April 2026, vs private charter, and how not to pay charter prices.",
  "/pattaya/baht-bus/",
);

export default function BahtBusPage() {
  return (
    <PageShell
      path="/pattaya/baht-bus/"
      title="Pattaya Baht Bus Price & Routes"
      lead="On a fixed route a baht bus costs 15 THB per person for up to 10 km and at most 20 THB for longer runs. The fare rose from 10 THB on 10 April 2026. The moment you tell the driver where you want to go, it becomes a private charter at a much higher price."
    >
      <Diagram
        title="The baht bus loop in central Pattaya, and what it costs"
        desc="Beach Road is one way south, from the Dolphin roundabout to Walking Street. Second Road, one block inland, is one way north, past the Alcazar and Tiffany’s theatres back to the roundabout. A shared ride on the route costs 15 baht up to 10 kilometres and 20 baht at most. If you name a destination first, it becomes a charter with a negotiated price."
        height={474}
        caption="Map to scale; the red line is Walking Street, blue is the shore. Read 29 December 2026."
      >
        <MapSketch
          south={12.922}
          north={12.9535}
          west={100.861}
          east={100.901}
          height={330}
          scaleKm={0.5}
          lines={[
            { points: pattayaCoast, kind: "coast" },
            { points: beachRoad, kind: "rail" },
            { points: secondRoad, kind: "rail" },
            { points: walkingStreet, kind: "strip" },
          ]}
          spots={[
            { at: [12.951, 100.8875], label: "Dolphin roundabout", anchor: "end", dx: -10 },
            { at: [12.949, 100.8881], label: "Tiffany’s" },
            { at: [12.943, 100.8879], label: "Alcazar" },
            { at: [12.9274, 100.8747], label: "Walking Street", anchor: "end", dy: -2 },
          ]}
        />
        <T x={138} y={150} lines={["↓ Beach Road", "goes south"]} size={14} bold ink="yellow" anchor="middle" />
        <T x={246} y={212} lines={["↑ Second Road", "goes north"]} size={13} bold ink="yellow" />
        <T x={8} y={362} lines="Get on without asking: 15 baht" size={15} bold />
        <T x={8} y={381} lines="Up to 10 km. Longer runs, 20 baht at most." ink="muted" />
        <T x={8} y={412} lines="Name a place first: you are chartering it" size={15} bold />
        <T x={8} y={431} lines={["The price is whatever you agree. Settle it", "before you climb in."]} ink="muted" />
      </Diagram>

      <Section title="2026 fares">
        <PriceTable
          caption="Pattaya baht bus fares 2026"
          headers={["Ride", "Price (THB)", "How"]}
          rows={[
            ["Fixed route, up to 10 km", "15 per person", "Hop on the back, buzz to stop, pay the driver"],
            ["Fixed route, longer runs", "20 per person at most", "Check what other passengers pay"],
            ["Charter (you name the destination)", "Negotiated, much higher", "Agree the price before you get in"],
            ["Motorbike taxi", "Negotiated", "Agree the price first"],
          ]}
        />
        <p className="text-sm text-muted">
          Fares checked 29 December 2026 against the three reports linked under Sources.
          It was 10 THB for more than 30 years, so older guides still say 10. Charter and
          motorbike-taxi prices are negotiated and have no published rate.
        </p>
      </Section>

      <Section title="The main loops">
        <Bullets>
          <li><strong>Beach Road</strong> — runs south along the seafront toward <A href="/pattaya/areas/walking-street/">Walking Street</A>.</li>
          <li><strong>Second Road</strong> — runs north, one block inland; good for the cabaret theatres and Central Festival.</li>
          <li>Other routes link to Jomtien and Sukhumvit Road; they run less often, especially late at night.</li>
        </Bullets>
      </Section>

      <Section title="How to ride without overpaying">
        <ol className="list-decimal space-y-1 pl-5">
          <li>Wave one down that is already heading your way.</li>
          <li>Climb in the back — don’t talk to the driver about where you’re going.</li>
          <li>Press the buzzer on the roof when you want to get off.</li>
          <li>Pay the driver at the passenger window, ideally with exact small coins or notes.</li>
        </ol>
        <p>
          Charter pricing isn’t a scam in itself — it’s a different service in the same truck — but
          many visitors pay it without realising. Late at night or off-route, compare with Grab.
        </p>
      </Section>

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.pattayamail.com/?p=544173", label: "Pattaya Mail, 16 April 2026: Pattaya songthaew fare hike ends 30-year freeze", note: "15 THB for 1–10 km, a maximum of 20 THB for longer routes, in effect from 10 April 2026, announced by the chairman of the operators’ cooperative." },
          { href: "https://siamrath.co.th/regional/news/141646", label: "Siam Rath, 15 April 2026 (in Thai)", note: "The same fares and date: 15 THB for 1–10 km, 20 THB at most to the end of a route, from 10 April 2026." },
          { href: "https://thepattayanews.co.th/%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%81%E0%B8%B2%E0%B8%A8%E0%B9%81%E0%B8%88%E0%B9%89%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B1%E0%B8%9A%E0%B8%AD%E0%B8%B1%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%84%E0%B9%88%E0%B8%B2/", label: "The Pattaya News, 10 April 2026 (in Thai)", note: "The notice to passengers: new fare 15–20 THB from 10 April 2026." },
          { href: "https://www.openstreetmap.org/copyright", label: "OpenStreetMap contributors", note: "One-way directions of Beach Road and Second Road, and the map outlines." },
        ]}
      >
        <p>We found no official Pattaya City page with the fare. Which run counts as longer than 10 km is not listed in the report; ask what other passengers pay.</p>
      </Sources>

      <FaqList
        items={[
          { q: "How much is a baht bus in Pattaya in 2026?", a: "15 THB per person on fixed routes up to 10 km and at most 20 THB for longer runs, since 10 April 2026. Before that it was 10 THB." },
          { q: "Do baht buses run all night?", a: "Main loops run late, but less often after midnight. Grab, Bolt or a negotiated ride fill the gap." },
          { q: "Can I take a baht bus to Walking Street?", a: "Yes — ride the Beach Road loop south and get off at the north end of Walking Street." },
        ]}
      />

      <Related
        links={[
          { href: "/pattaya/songkran-wan-lai-2027/", label: "Songkran and Wan Lai 2027" },
          { href: "/pattaya/getting-around/", label: "Getting around Pattaya" },
          { href: "/pattaya/bangkok-airport-to-pattaya-taxi-price/", label: "Airport to Pattaya taxi price" },
          { href: "/scams/", label: "Scams" },
        ]}
      />
    </PageShell>
  );
}
