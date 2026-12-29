import { Diagram, T } from "@/components/Diagram";
import { MapSketch, Marker } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { GuidePhoto } from "@/components/GuidePhoto";
import { btsSilomLine, btsSukhumvitLine, chaoPhraya } from "@/lib/mapLines";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

const lead = "Five zones cover almost every Bangkok night out. Pick by the kind of night you want, then stay close to it.";

export const metadata = pageMeta(
  "Bangkok Nightlife Areas – Which One to Pick",
  "Sukhumvit Soi 11, Thonglor, RCA, Silom and Khao San compared for 2026: what each area is for, what it costs, how late the BTS and MRT run, and a first night.",
  "/bangkok/areas/",
);

const areas = [
  { name: "Soi 11", station: "BTS Nana", last: "north 23:55, south 00:07" },
  { name: "Thonglor", station: "BTS Thong Lo", last: "north 23:49, south 00:13" },
  { name: "RCA", station: "MRT Phra Ram 9, then a ride", last: "to Asok 23:54, to Chatuchak 23:45" },
  { name: "Silom", station: "BTS Sala Daeng", last: "to Siam 23:54, to river 00:07" },
  { name: "Khao San", station: "no BTS or MRT", last: "take a car both ways" },
];

export default function BangkokAreasPage() {
  return (
    <PageShell path="/bangkok/areas/" title="Bangkok Nightlife Areas" lead={lead}>
      <GuidePhoto {...photos.khaoSan} />

      <Diagram
        title="Bangkok’s five nightlife areas on a map, with the last train from each"
        desc="Map of central Bangkok. 1, Soi 11, by BTS Nana: last through trains north 23:55, south 00:07. 2, Thonglor, by BTS Thong Lo: north 23:49, south 00:13. 3, RCA, a ride from MRT Phra Ram 9: last trains towards Asok 23:54, towards Chatuchak 23:45. 4, Silom, by BTS Sala Daeng: towards Siam 23:54, towards the river 00:07. 5, Khao San, in the Old Town, with no BTS or MRT: take a car both ways."
        height={450}
        caption="Map to scale; green lines are the BTS, blue is the river. Train times read 29 December 2026."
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
            { at: [13.7435, 100.5562], n: 1, label: "Soi 11", anchor: "middle", dy: -14 },
            { at: [13.7242, 100.5786], n: 2, label: "Thonglor", anchor: "middle", dy: 26 },
            { at: [13.7511, 100.5758], n: 3, label: "RCA" },
            { at: [13.7286, 100.5338], n: 4, label: "Silom", anchor: "middle", dy: 26 },
            { at: [13.7589, 100.4973], n: 5, label: "Khao San" },
          ]}
        />
        {areas.map((area, i) => (
          <g key={area.name}>
            <Marker x={19} y={250 + i * 42} n={i + 1} />
            <T x={38} y={247 + i * 42} lines={`${area.name}: ${area.station}`} size={14} bold />
            <T x={38} y={265 + i * 42} lines={`Last: ${area.last}`.replace("Last: take", "Take")} ink="muted" />
          </g>
        ))}
      </Diagram>

      <Section title="The areas at a glance">
        <PriceTable
          caption="Bangkok nightlife areas"
          headers={["Area", "Best for", "Notes"]}
          rows={[
            ["Sukhumvit Soi 11", "First night", "Bars, a rooftop and clubs near BTS Nana"],
            ["Thonglor / Ekkamai", "Cocktails, live music", "Upscale, younger Thai crowd"],
            ["RCA", "Big club nights", "A ride from MRT Phra Ram 9; ID checks"],
            ["Silom / Patpong", "Market, sky bars", "Night market; famous rooftops nearby"],
            ["Khao San Road", "Cheap and loud", "Backpacker street near the old town"],
          ]}
        />
      </Section>

      <Section title="Which one to pick">
        <Bullets>
          <li><strong>First night in Bangkok.</strong> Soi 11. Street bars, a rooftop and clubs sit in one walk, and BTS Nana is a short walk from its south end.</li>
          <li><strong>Cocktails and a Thai crowd.</strong> Thonglor or Ekkamai. Smaller rooms, higher prices, book at weekends.</li>
          <li><strong>One big club night.</strong> RCA. It is a single street of large clubs and nothing else, so go when that is the plan.</li>
          <li><strong>A market, then a view.</strong> Silom. Patpong night market early, then the Sathorn and riverside rooftops.</li>
          <li><strong>Cheap and loud.</strong> Khao San. The cheapest beer of the five, far from the BTS, and a Grab home.</li>
        </Bullets>
      </Section>

      <Section title="What a night costs by area">
        <PriceTable
          caption="Four drinks plus transport, per person"
          headers={["Area", "Four drinks", "Night total"]}
          rows={[
            ["Khao San", "about 320–600 THB", "about 600–900 THB"],
            ["Soi 11", "about 480–880 THB", "about 900–1,600 THB"],
            ["Silom with a rooftop", "about 900–1,800 THB", "about 1,800–3,000 THB"],
            ["Thonglor", "about 1,000–1,800 THB", "about 1,800–2,800 THB"],
            ["RCA with entry", "about 1,000–1,600 THB + 300–500 entry", "about 1,800–2,600 THB"],
          ]}
        />
        <p className="text-sm text-muted">
          Checked October 2026 against venue listings and recent visitor reports. Full table:{" "}
          <A href="/bangkok/prices/">Bangkok nightlife prices</A> and the{" "}
          <A href="/budgets/">nightlife budgets</A>.
        </p>
      </Section>

      <Section title="Getting between them">
        <Bullets>
          <li>The last through trains leave between about 23:45 and 00:15, depending on the station and the direction: <A href="/bangkok/last-train-getting-back/">BTS</A>, <A href="/bangkok/mrt-last-train/">MRT</A>. After that every area is a Grab or a taxi.</li>
          <li>Soi 11, Thonglor and Ekkamai are all on the Sukhumvit BTS line, a few stops apart.</li>
          <li>RCA has no station at the door; from MRT Phra Ram 9 it is about 2.7 km on foot to the middle of the street, so take a short ride.</li>
          <li>Khao San has no train at all. Budget a Grab each way, or stay in the old town.</li>
          <li>Crossing town at 22:00 can take 40 minutes. Keep one night to one or two areas.</li>
        </Bullets>
        <p>
          Fares and how the meter works: <A href="/bangkok/taxi-fare/">Bangkok taxi fares</A> ·{" "}
          <A href="/bangkok/getting-around/">getting around</A>.
        </p>
      </Section>

      <Section title="Where to stay for each">
        <p>
          Sukhumvit between Nana and Thong Lo puts you inside the biggest cluster and on the BTS.
          Silom suits a rooftop-and-market night. Khao San is cheapest but isolated after the
          trains stop. Area-by-area:{" "}
          <A href="/bangkok/where-to-stay/">where to stay in Bangkok</A>.
        </p>
      </Section>

      <Section title="Area guides">
        <Bullets>
          <li><A href="/bangkok/areas/soi-11/">Soi 11</A></li>
          <li><A href="/bangkok/areas/khao-san/">Khao San Road</A></li>
          <li><A href="/bangkok/areas/rca-thonglor/">RCA and Thonglor</A></li>
          <li><A href="/bangkok/areas/patpong/">Patpong and Silom</A></li>
          <li><A href="/bangkok/rooftop-bars/">Rooftop bars by area</A></li>
        </Bullets>
        <p>Street touts offering upstairs cheap shows around Patpong are an overcharge trap. Never follow them. Thai Night does not cover adult-entertainment venues.</p>
      </Section>

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.bts.co.th/eng/traintime-frequency/", label: "BTS: train times", note: "Last through trains from Nana, Thong Lo and Sala Daeng, marked as approximate." },
          { href: "https://metro.bemplc.co.th/Fare-Calculation?lang=en", label: "MRT operator: first and last trains", note: "Phra Ram 9 and Sukhumvit, shown for 29 December 2026." },
          { href: "https://www.openstreetmap.org/copyright", label: "OpenStreetMap contributors", note: "Positions, outlines and the walking distance to RCA." },
        ]}
      >
        <p>Drink and night costs on this page were last checked in October 2026.</p>
      </Sources>

      <FaqList
        items={[
          {
            q: "Which Bangkok area is best for a first night out?",
            a: "Sukhumvit Soi 11. Street bars, a rooftop and clubs are in one walk, a short walk from BTS Nana.",
          },
          {
            q: "Which Bangkok nightlife area is cheapest?",
            a: "Khao San Road. Beer runs about 80–150 THB, though you will pay for a Grab both ways because there is no BTS nearby.",
          },
          {
            q: "How late do the BTS and MRT run?",
            a: "The last through BTS trains leave Nana at about 23:55 northbound and 00:07 southbound; the last MRT trains leave Sukhumvit at 23:42 and 23:58. After that, use Grab, Bolt or a metered taxi.",
          },
          {
            q: "Can I do two Bangkok areas in one night?",
            a: "Yes if they are on the same BTS line, such as Soi 11 and Thonglor. Crossing town, for example Khao San to RCA, can take 40 minutes each way.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/", label: "Bangkok" },
          { href: "/bangkok/prices/", label: "Bangkok prices" },
          { href: "/bangkok/bar-types/", label: "Bar types" },
          { href: "/bangkok/one-night-plan/", label: "One night in Bangkok" },
          { href: "/bangkok/where-to-stay/", label: "Where to stay" },
        ]}
      />
    </PageShell>
  );
}
