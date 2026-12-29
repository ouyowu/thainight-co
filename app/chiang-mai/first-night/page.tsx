import Link from "next/link";
import { Diagram, T } from "@/components/Diagram";
import { MapSketch } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { Related, Section, Sources } from "@/components/Prose";
import { RouteSigns, type RouteStop } from "@/components/RouteSigns";
import { StickyBookBar } from "@/components/StickyBookBar";
import { affiliates } from "@/lib/affiliates";
import { chiangMaiMoat, pingRiver, type Point } from "@/lib/mapLines";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

const PATH = "/chiang-mai/first-night/";
const CHECKED = "Prices checked 14 December 2026";

export const metadata = pageMeta(
  "Chiang Mai First Night: Tha Phae Gate, Night Market, River",
  "Your first night in Chiang Mai: 17:30 at Tha Phae Gate, then the night market, then dinner by the Ping River. About ฿400–800 on foot; guided from about US$21.",
  PATH,
);

const GATE: Point = [18.7878, 98.9935];
const BAZAAR: Point = [18.7867, 99.0007];
const BRIDGE: Point = [18.7876, 99.0044];

const gate: RouteStop = {
  time: "17:30",
  name: "Tha Phae Gate",
  thai: "ประตูท่าแพ",
  body: "Meet at the old city gate while it is still light.",
  colour: "red",
};

const anthem: RouteStop = {
  time: "18:00",
  name: "Anthem: stand still",
  body: "The national anthem plays and the whole street stops. Stand still with everyone until it ends.",
  colour: "cream",
};

const river: RouteStop = {
  name: "Dinner by the Ping River",
  thai: "แม่น้ำปิง",
  body: "Finish at a riverside table.",
  colour: "green",
  photo: photos.cmNawaratBridge,
};

const versions = [
  {
    label: "Sunday",
    stops: [
      gate,
      anthem,
      {
        name: "Sunday Walking Street",
        thai: "ถนนคนเดินวันอาทิตย์",
        body: "The Sunday market starts at the gate and runs along Ratchadamnoen Road into the old city. Eat as you walk.",
        colour: "yellow",
        photo: photos.cmSundayMarket,
      } satisfies RouteStop,
      river,
    ],
  },
  {
    label: "Mon–Sat",
    stops: [
      gate,
      anthem,
      {
        name: "Night Bazaar",
        thai: "ไนท์บาซาร์",
        body: "Walk east to the Night Bazaar on Chang Klan Road, the market that runs every night.",
        colour: "yellow",
        photo: photos.cmNightBazaar,
      } satisfies RouteStop,
      river,
    ],
  },
];

export default function ChiangMaiFirstNightPage() {
  return (
    <PageShell
      path={PATH}
      title="Chiang Mai: your first night"
      showUpdated={false}
      opening="Be at Tha Phae Gate at 17:30, walk into the night market, and end with dinner by the Ping River. On foot it costs about ฿400–800 per person; a guided version starts from about US$21."
    >
      <p className="text-sm text-muted">{CHECKED}. They change — confirm before you pay.</p>

      <div>
        <a
          href={affiliates.gygChiangMaiNightTour}
          className="sign sign-red font-sign flex min-h-14 items-center justify-between gap-3 px-4 text-lg sm:text-xl"
          target="_blank"
          rel="sponsored nofollow noopener"
        >
          <span>Book the guided night</span>
          <span className="whitespace-nowrap tabular-nums">from about US$21</span>
        </a>
        <p className="mt-2 text-sm text-muted">
          GetYourGuide: Chiang Mai night tuk-tuk tour with street food and markets.{" "}
          <Link href="/affiliate-disclosure/" className="hover:text-accent">
            (affiliate link)
          </Link>
        </p>
      </div>

      <PriceTable
        caption="Chiang Mai first night at a glance"
        headers={["Tonight", "At a glance"]}
        rows={[
          ["Start", "Tha Phae Gate, 17:30"],
          ["Route", "Gate → night market → Ping River dinner"],
          ["On foot", "About ฿400–800 per person"],
          ["Guided", "From about US$21"],
          ["Sunday", "Sunday Walking Street"],
          ["Other nights", "Night Bazaar"],
        ]}
      />

      <Section title="The evening">
        <Diagram
          title="The two routes from Tha Phae Gate, on a map"
          desc="Tha Phae Gate is on the east side of the Old City moat. On Sunday walk west from the gate along Ratchadamnoen Road, where the Sunday Walking Street runs from about 16:00 to 22:00. On other nights walk east about 1.1 kilometres, 15 minutes, to the Night Bazaar, open from about 17:00 to 23:00. From the Night Bazaar it is about 500 metres, 7 minutes, to Nawarat Bridge on the Ping River. Straight from the gate to the bridge is about 1.3 kilometres, 18 minutes."
          height={330}
          caption="Map to scale; the blue square is the Old City moat. Walking times are from OpenStreetMap routing, read 29 December 2026."
        >
          <MapSketch
            south={18.778}
            north={18.798}
            west={98.974}
            east={99.0095}
            height={204}
            scaleKm={0.5}
            lines={[
              { points: pingRiver, kind: "water" },
              { points: chiangMaiMoat, kind: "coast" },
              { points: [GATE, [18.7881, 98.982]], kind: "strip" },
              { points: [GATE, BAZAAR, BRIDGE], kind: "rail" },
            ]}
            spots={[
              { at: GATE, n: 1, label: "Tha Phae Gate", anchor: "middle", dy: -16 },
              { at: BAZAAR, n: 2, label: "Night Bazaar", anchor: "middle", dy: 26 },
              { at: BRIDGE, n: 3, label: "Ping River", anchor: "middle", dy: -16 },
              { at: [18.7857, 98.9865], label: "Sunday market", anchor: "middle", dy: 18 },
            ]}
          />
          <T x={10} y={236} lines="Sunday" size={15} bold ink="yellow" />
          <T x={10} y={255} lines={["From the gate, walk west through the", "market. Stalls about 16:00 to 22:00."]} />
          <T x={10} y={296} lines="Monday to Saturday" size={15} bold ink="yellow" />
          <T x={10} y={315} lines="1 to 2: 15 minutes on foot. 2 to 3: 7 minutes." />
        </Diagram>
        <RouteSigns versions={versions} />
      </Section>

      <Section title="Two things that catch people out">
        <div className="space-y-4">
          <p className="sign sign-red px-4 py-3">
            <span className="font-sign block text-xl">Monday: no Sunday Walking Street</span>
            It only runs on Sunday. Any other night, follow the Night Bazaar version.
          </p>
          <p className="sign sign-cream px-4 py-3">
            <span className="font-sign block text-xl tabular-nums">18:00: everything stops</span>
            When the national anthem plays, stand still until it ends.
          </p>
        </div>
      </Section>

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.timeout.com/chiang-mai/travel/the-best-weekend-markets-in-chiang-mai", label: "Time Out Chiang Mai: weekend markets", note: "Sunday market on Ratchadamnoen Road, 16:00 to 22:00, starting at the gate." },
          { href: "https://www.visitthailandtoday.com/markets-shopping/chiang-mai/chiang-mai-night-bazaar", label: "Visit Thailand Today: Night Bazaar", note: "Open every night on Chang Klan Road, about 17:00 to 23:00." },
          { href: "https://en.wikipedia.org/wiki/Thai_National_Anthem", label: "Wikipedia: Thai National Anthem", note: "Played every day at 08:00 and 18:00, when people stand." },
          { href: "https://www.openstreetmap.org/copyright", label: "OpenStreetMap contributors", note: "The map and the walking distances." },
        ]}
      />

      <FaqList
        items={[
          {
            q: "What time should I start my first night in Chiang Mai?",
            a: "Be at Tha Phae Gate at 17:30. At 18:00 the national anthem plays and everyone stands still; after that, walk into the night market.",
          },
          {
            q: "How much does a first night in Chiang Mai cost?",
            a: "About ฿400–800 per person if you walk it yourself. A guided night tour starts from about US$21 (prices checked 14 December 2026).",
          },
          {
            q: "Is the Sunday Walking Street open every night?",
            a: "No. It only runs on Sunday, so there is no Sunday Walking Street on a Monday. Other nights, go to the Night Bazaar instead.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/chiang-mai/flower-festival-2027/", label: "Chiang Mai Flower Festival 2027" },
          { href: "/chiang-mai/getting-around-at-night/", label: "Getting around Chiang Mai at night" },
          { href: "/thailand/loy-krathong-yi-peng-2027/", label: "Loy Krathong and Yi Peng 2027" },
          { href: "/chiang-mai/airport-late-arrival/", label: "Landing at Chiang Mai airport late" },
          { href: "/chiang-mai/night-markets/", label: "All Chiang Mai night markets" },
          { href: "/chiang-mai/first-timer/", label: "Chiang Mai first-timer guide" },
          { href: "/chiang-mai/where-to-stay/", label: "Where to stay" },
        ]}
      />

      <StickyBookBar link="gygChiangMaiNightTour" price="Guided from about US$21" label="Book" />
    </PageShell>
  );
}
