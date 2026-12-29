import { Diagram, T } from "@/components/Diagram";
import { MapSketch, Marker } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { GuidePhoto } from "@/components/GuidePhoto";
import { beachRoad, pattayaCoast, secondRoad, walkingStreet } from "@/lib/mapLines";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

const lead = "A few areas cover almost every Pattaya night out. Pick by energy and budget, not by brochure photos.";

export const metadata = pageMeta(
  "Pattaya Nightlife Areas – Which One to Pick",
  "Walking Street, Tree Town, Soi Buakhao and the beach roads in 2026: what each is for, what a night costs, how far apart they are, and which to pick.",
  "/pattaya/areas/",
);

const distances = [
  { name: "Walking Street", walk: "you are here; no cars at night" },
  { name: "Soi Buakhao, south end", walk: "9 minutes on foot, 0.7 km" },
  { name: "Tree Town", walk: "22 minutes on foot, 1.7 km" },
  { name: "Beach Road at Central Pattaya Road", walk: "20 minutes on foot, 1.5 km" },
];

export default function PattayaAreasPage() {
  return (
    <PageShell path="/pattaya/areas/" title="Pattaya Nightlife Areas" lead={lead}>
      <GuidePhoto {...photos.walkingStreet} />

      <Diagram
        title="Pattaya’s nightlife areas, and how far each is from Walking Street"
        desc="Map of central Pattaya. Beach Road runs along the bay, one way south, and Second Road one block inland, one way north. Walking Street is at the south end of Beach Road. On foot from the entrance of Walking Street: the south end of Soi Buakhao is 0.7 kilometres, 9 minutes; Tree Town 1.7 kilometres, 22 minutes; Beach Road at Central Pattaya Road 1.5 kilometres, 20 minutes. Jomtien beach is off the map to the south and needs a ride."
        height={478}
        caption="Map to scale; the red line is Walking Street, blue is the shore. Walking times are from OpenStreetMap routing, read 29 December 2026."
      >
        <MapSketch
          south={12.919}
          north={12.941}
          west={100.862}
          east={100.8955}
          height={232}
          scaleKm={0.5}
          lines={[
            { points: pattayaCoast, kind: "coast" },
            { points: beachRoad, kind: "road" },
            { points: secondRoad, kind: "road" },
            { points: walkingStreet, kind: "strip" },
          ]}
          spots={[
            { at: [12.9274, 100.8747], n: 1, label: "Walking Street", anchor: "end", dy: -3 },
            { at: [12.924, 100.8793], n: 2, label: "Soi Buakhao" },
            { at: [12.9315, 100.8856], n: 3, label: "Tree Town" },
            { at: [12.9376, 100.8833], n: 4, label: "Beach Road", anchor: "end" },
          ]}
        />
        <T x={8} y={262} lines="From the Walking Street entrance:" size={14} bold ink="yellow" />
        {distances.map((place, i) => (
          <g key={place.name}>
            <Marker x={19} y={284 + i * 42} n={i + 1} />
            <T x={38} y={281 + i * 42} lines={place.name} size={14} bold />
            <T x={38} y={299 + i * 42} lines={place.walk} ink="muted" />
          </g>
        ))}
        <T x={8} y={456} lines="Jomtien is off this map, to the south. Take a ride." />
      </Diagram>

      <Section title="The areas at a glance">
        <PriceTable
          caption="Pattaya nightlife areas"
          headers={["Area", "Peak hours", "Style", "Cost"]}
          rows={[
            ["Walking Street", "21:30-02:00", "Clubs, live music, spectacle", "Higher"],
            ["Tree Town", "18:00-late", "Open-air bars, bands, food", "Lower"],
            ["Soi Buakhao", "19:00-late", "Beer bars, street food", "Lower"],
            ["Beach Road / Jomtien", "Sunset-late", "Beach bars", "Mid"],
          ]}
        />
      </Section>

      <Section title="Which one to pick">
        <Bullets>
          <li><strong>First night in Pattaya.</strong> Soi Buakhao early, Walking Street late. That is the normal shape of an evening here, and the south end of the soi is about ten minutes from the strip on foot.</li>
          <li><strong>Bands and food without a bar bill.</strong> Tree Town. An open courtyard of small bars with live music and no entry fee.</li>
          <li><strong>Cheap beer, low pressure.</strong> Soi Buakhao and its side sois. Open-front bars, pool tables, easy to walk away from.</li>
          <li><strong>Sunset, then a quiet evening.</strong> Jomtien or Beach Road. The sea side is calmer than anything in the centre.</li>
          <li><strong>The spectacle.</strong> Walking Street after 22:00. Loud, bright and the most expensive of the four.</li>
        </Bullets>
      </Section>

      <Section title="What a night costs by area">
        <PriceTable
          caption="Four beers plus transport, per person"
          headers={["Area", "Four beers", "Night total"]}
          rows={[
            ["Soi Buakhao", "about 240–520 THB", "about 500–800 THB"],
            ["Tree Town", "about 320–600 THB", "about 600–900 THB"],
            ["Jomtien / Beach Road", "about 400–720 THB", "about 700–1,100 THB"],
            ["Walking Street", "about 600–1,000 THB", "about 1,200–2,000 THB"],
          ]}
        />
        <p className="text-sm text-muted">
          Checked October 2026 against venue listings and recent visitor reports. Full table:{" "}
          <A href="/pattaya/prices/">Pattaya nightlife prices</A> and the{" "}
          <A href="/budgets/">nightlife budgets</A>.
        </p>
      </Section>

      <Section title="Getting between them">
        <Bullets>
          <li>Baht buses run south along Beach Road and north along Second Road for 15 THB. Press the buzzer, pay at the window when you get off.</li>
          <li>Soi Buakhao, Tree Town and Walking Street are all walkable from a central hotel. From the Walking Street entrance count about 10 minutes to the south end of Soi Buakhao and about 20 to Tree Town.</li>
          <li>Jomtien is a separate beach. Budget a baht bus or Grab each way.</li>
          <li>Walking Street is closed to cars in the evening, so a taxi drops you at the entrance.</li>
          <li>A driver who offers to take you somewhere direct is quoting a charter, not the fixed fare. Agree the price first: <A href="/pattaya/baht-bus/">baht bus prices</A>.</li>
        </Bullets>
      </Section>

      <Section title="Where to stay for each">
        <p>
          Central Pattaya puts Walking Street, Soi Buakhao and Tree Town within a walk. Beach
          Road is a step quieter and still central. Jomtien is the calmest and adds a ride to
          every night out. Area by area:{" "}
          <A href="/pattaya/where-to-stay/">where to stay in Pattaya</A>.
        </p>
      </Section>

      <Section title="Area guides">
        <Bullets>
          <li><A href="/pattaya/areas/walking-street/">Walking Street</A> — the famous strip.</li>
          <li><A href="/pattaya/areas/jomtien-beach-road/">Jomtien Beach Road</A> — sunset and beach bars.</li>
          <li><A href="/pattaya/areas/tree-town/">Tree Town</A> — open-air courtyard with bands and food.</li>
          <li><A href="/pattaya/areas/soi-buakhao/">Soi Buakhao</A> — budget beer bars, lower pressure.</li>
        </Bullets>
        <p className="text-sm text-muted">Thai Night does not cover adult-entertainment venues.</p>
      </Section>

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.openstreetmap.org/copyright", label: "OpenStreetMap contributors", note: "Positions, one-way directions and walking distances. The walking times are its routing estimate, not timed by us." },
          { href: "https://www.pattayamail.com/?p=544173", label: "Pattaya Mail, 16 April 2026", note: "Baht bus fare: 15 THB for 1 to 10 km, 20 THB at most." },
          { href: "https://pattaya.holidayinn.com/blog/walking-street-pattaya", label: "Holiday Inn Pattaya: Walking Street at night", note: "Traffic restrictions from around 18:00. Some guides say 19:00." },
        ]}
      >
        <p>Drink and night costs on this page were last checked in October 2026.</p>
      </Sources>

      <FaqList
        items={[
          {
            q: "Which Pattaya area is best for a first night?",
            a: "Beer bars on Soi Buakhao early, then Walking Street after 22:00. The south end of the soi is about ten minutes from Walking Street on foot; the north end is closer to half an hour.",
          },
          {
            q: "Which Pattaya nightlife area is cheapest?",
            a: "Soi Buakhao and Tree Town. Beer runs about 60–130 THB, roughly half a Walking Street price.",
          },
          {
            q: "What time does Walking Street get busy?",
            a: "After about 22:00, with clubs peaking past midnight. Earlier, the beer bars and Tree Town are livelier.",
          },
          {
            q: "How do I get around Pattaya at night?",
            a: "Baht buses run fixed loops for 15 THB up to 10 km, paid when you get off. Central areas are walkable; Jomtien needs a ride.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/pattaya/", label: "Pattaya" },
          { href: "/pattaya/prices/", label: "Pattaya prices" },
          { href: "/pattaya/bar-types/", label: "Bar types" },
          { href: "/pattaya/one-night-plan/", label: "One night in Pattaya" },
          { href: "/pattaya/where-to-stay/", label: "Where to stay" },
        ]}
      />
    </PageShell>
  );
}
