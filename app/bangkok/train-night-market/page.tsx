import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, T } from "@/components/Diagram";
import { MapSketch } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { mrtYellowLine } from "@/lib/mapLines";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Train Night Market Bangkok: Ratchada or Srinakarin?",
  "Bangkok has two Train Night Markets again. Ratchada reopened in March 2026; Srinakarin is bigger and further out. Open days, stations and last trains.",
  "/bangkok/train-night-market/",
);

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
/** 1 = sources agree it is open, 0 = sources disagree, -1 = closed. */
const markets: [string, string, number[]][] = [
  ["Ratchada", "behind Esplanade", [0, 0, 0, 0, 1, 1, 1]],
  ["Srinakarin", "behind Seacon Square", [-1, -1, -1, 1, 1, 1, 1]],
  ["Jodd Fairs", "near Ratchada market", [1, 1, 1, 1, 1, 1, 1]],
];

export default function TrainNightMarketPage() {
  return (
    <PageShell
      path="/bangkok/train-night-market/"
      title="Train Night Market Bangkok: Ratchada or Srinakarin?"
      opening="There are two Train Night Markets in Bangkok, and maps mix them up. Ratchada, the one in the old rooftop photos, closed in 2021 and reopened behind the Esplanade mall on 27 March 2026. Srinakarin is the big vintage market behind Seacon Square in the east, open Thursday to Sunday from 17:00 to 01:00. Go to Ratchada for an easy evening by MRT, and to Srinakarin if you want hours of browsing."
      lead="Go on Friday, Saturday or Sunday. Those are the only nights on which every source we read has both markets open."
    >
      <Diagram
        title="Which nights each market opens"
        desc="Train Night Market Ratchada: sources agree on Friday, Saturday and Sunday, and disagree about Monday to Thursday. Train Night Market Srinakarin: closed Monday to Wednesday, open Thursday to Sunday. Jodd Fairs Ratchada, a separate market nearby: open every day."
        height={218}
        caption="Compiled from the listings at the foot of this page, read on 29 December 2026."
      >
        {DAYS.map((day, i) => (
          <T key={i} x={166 + i * 29} y={24} lines={day} bold ink="muted" anchor="middle" />
        ))}
        {markets.map(([name, where, open], row) => (
          <g key={name}>
            <T x={10} y={52 + row * 48} lines={name} size={15} bold />
            <T x={10} y={69 + row * 48} lines={where} ink="muted" />
            {open.map((state, i) =>
              state === 0 ? (
                <T key={i} x={166 + i * 29} y={61 + row * 48} lines="?" size={18} bold ink="yellow" anchor="middle" />
              ) : (
                <circle
                  key={i}
                  cx={166 + i * 29}
                  cy={55 + row * 48}
                  r={8}
                  fill={state === 1 ? "var(--accent)" : "none"}
                  stroke={state === 1 ? "var(--accent)" : "var(--muted)"}
                  strokeWidth={1.5}
                />
              ),
            )}
            <path d={`M10 ${80 + row * 48}H350`} stroke="var(--line)" strokeWidth={1} />
          </g>
        ))}
        <circle cx={18} cy={195} r={7} fill="var(--accent)" />
        <T x={31} y={200} lines="open" />
        <circle cx={92} cy={195} r={7} fill="none" stroke="var(--muted)" strokeWidth={1.5} />
        <T x={105} y={200} lines="closed" />
        <T x={170} y={201} lines="?" size={17} bold ink="yellow" />
        <T x={185} y={200} lines="sources disagree" />
      </Diagram>

      <Section title="The two markets side by side">
        <PriceTable
          caption="Train Night Market Ratchada and Srinakarin compared"
          headers={["", "Ratchada", "Srinakarin"]}
          rows={[
            ["Where", "Behind Esplanade, Ratchadaphisek Road", "Behind Seacon Square, Srinakarin Soi 51"],
            ["Station", "MRT Blue Line, Thailand Cultural Centre", "MRT Yellow Line, Suan Luang Rama IX"],
            ["Walk", "About 5 minutes", "About 10 minutes"],
            ["Hours", "17:00–01:00", "17:00–01:00"],
            ["Days", "Fri–Sun for certain; see below", "Thu–Sun"],
            ["Entry", "Free", "Free"],
            ["Go for", "Food, clothes, a short night", "Vintage goods, a long browse"],
          ]}
        />
        <p>
          <strong>About Ratchada’s weekdays.</strong> Time Out reported it as open daily when it reopened. Listings since then say
          Thursday to Sunday, Tuesday to Sunday, or weekends only. We found no page run by the market itself, so we cannot tell you which is
          right. If you want to go on a Monday to Thursday, have a second plan. It is a short walk away.
        </p>
      </Section>

      <Section title="Ratchada: two markets, one station">
        <Diagram
          title="Map of the two Ratchada markets"
          desc="Sketch map, north up. Thailand Cultural Centre MRT station is on Ratchadaphisek Road. The Esplanade mall is beside it to the west, with Train Night Market Ratchada behind it. Jodd Fairs Ratchada is further north on the same road, about 250 metres from Esplanade in a straight line."
          height={238}
          caption="To scale, from OpenStreetMap data. The market is behind the mall, on the side away from the road."
        >
          <MapSketch
            south={13.7638}
            north={13.7698}
            west={100.5655}
            east={100.5755}
            height={220}
            scaleKm={0.2}
            lines={[{ points: [[13.7618, 100.5687], [13.765, 100.5696], [13.7662, 100.5701], [13.7691, 100.5715], [13.7709, 100.5723]], kind: "road" }]}
            spots={[
              { at: [13.7662, 100.5701], label: ["MRT Thailand", "Cultural Centre"], dx: 12, dy: 8 },
              { at: [13.7665, 100.5693], n: 1, label: ["Esplanade mall,", "market behind"], anchor: "end", dy: -2 },
              { at: [13.7682, 100.5709], n: 2, label: "Jodd Fairs Ratchada", anchor: "end" },
            ]}
          />
        </Diagram>
        <Bullets>
          <li><strong>They are different businesses.</strong> Jodd Fairs is listed as open every day, so it is your backup if the Train Night Market is dark. Our <A href="/bangkok/jodd-fairs-vs-asiatique/">Jodd Fairs guide</A> has its details.</li>
          <li><strong>Old articles call the site The One Ratchada.</strong> That was another market, on the same land from 2022 until May 2025.</li>
          <li><strong>Prices:</strong> one listing gives 40 to 200 THB for a dish. Time Out mentioned T-shirts at around 100 THB soon after opening. Treat both as a guide.</li>
        </Bullets>
      </Section>

      <Section title="Srinakarin: worth it if you stay">
        <Diagram
          title="Map of Train Night Market Srinakarin"
          desc="Sketch map, north up. Suan Luang Rama IX station is on the MRT Yellow Line along Srinakarin Road. Seacon Square is north of it. Train Night Market Srinakarin is behind the mall to the east, about 600 metres from the station in a straight line."
          height={238}
          caption="To scale, from OpenStreetMap data. Listings give about ten minutes on foot from the station."
        >
          <MapSketch
            south={13.6885}
            north={13.6975}
            west={100.641}
            east={100.656}
            height={220}
            scaleKm={0.3}
            lines={[{ points: mrtYellowLine, kind: "rail" }]}
            spots={[
              { at: [13.6909, 100.6471], label: ["MRT Suan Luang", "Rama IX"], anchor: "end", dy: 0 },
              { at: [13.6943, 100.6484], label: "Seacon Square", dy: 40, dx: 14, anchor: "middle" },
              { at: [13.6947, 100.6511], n: 1, label: ["Train Night", "Market"] },
            ]}
          />
        </Diagram>
        <Bullets>
          <li><strong>Arrive around 19:00.</strong> A nearby hotel says the market is at its best after that.</li>
          <li><strong>From Sukhumvit,</strong> take the BTS to Samrong and change to the Yellow Line. A local guide puts a Grab from Asok at roughly 160 to 200 THB. It is one source, and rain or rush hour will push it up.</li>
          <li><strong>Head for the back.</strong> The same guide puts new clothes and food at the front, with antiques, retro signs and old cars in the warehouse rows behind.</li>
        </Bullets>
      </Section>

      <Section title="Last trains back">
        <Diagram
          title="Last useful trains from each market"
          desc="From Thailand Cultural Centre, for Ratchada: 23:52 towards Sukhumvit and Si Lom, 23:48 towards Chatuchak. From Suan Luang Rama IX, for Srinakarin: leave before 22:55 to catch the BTS at Samrong, before 22:44 to catch the MRT Blue Line at Lat Phrao, and before 23:25 for the Airport Rail Link at Hua Mak."
          height={246}
          caption="Operators’ times for normal service. Both markets are listed as open until 01:00."
        >
          <T x={12} y={24} lines="From Ratchada" size={15} bold ink="yellow" />
          <Box x={12} y={34} w={74} h={32} tone="yellow" />
          <T x={49} y={56} lines="23:52" size={17} bold ink="dark" anchor="middle" />
          <T x={98} y={55} lines="to Sukhumvit and Si Lom" size={14} />
          <Box x={12} y={72} w={74} h={32} />
          <T x={49} y={94} lines="23:48" size={17} bold anchor="middle" />
          <T x={98} y={93} lines="to Chatuchak Park" size={14} />
          <T x={12} y={134} lines="From Srinakarin, leave before" size={15} bold ink="yellow" />
          {[
            ["22:44", "MRT Blue Line, via Lat Phrao"],
            ["22:55", "BTS to Asok and Siam, via Samrong"],
            ["23:25", "Airport Rail Link, via Hua Mak"],
          ].map(([time, where], i) => (
            <g key={time}>
              <Box x={12} y={143 + i * 33} w={74} h={28} tone={i === 1 ? "yellow" : "plain"} />
              <T x={49} y={163 + i * 33} lines={time} size={17} bold anchor="middle" ink={i === 1 ? "dark" : "cream"} />
              <T x={98} y={162 + i * 33} lines={where} size={14} />
            </g>
          ))}
        </Diagram>
        <p>
          The Yellow Line itself runs later than this: the last train from Suan Luang Rama IX to Samrong is 00:29. It just has no BTS train to
          meet. If you stay to the end, plan on a car. <A href="/bangkok/getting-around/">Getting around Bangkok at night</A>.
        </p>
      </Section>

      <BookingBox items={[{ label: "Hotels near Sukhumvit", link: "hotelSukhumvit" }]} />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.timeout.com/bangkok/news/ratchada-train-night-market-040326", label: "Time Out Bangkok, 3 April 2026", note: "Ratchada’s return on 27 March 2026, daily 17:00–01:00, T-shirt prices." },
          { href: "https://whereisthemarket.com/market/rod-fai-market-ratchada-bangkok/", label: "Where Is The Market", note: "Lists Ratchada as Thursday to Sunday, and in one place Friday to Sunday. Free entry, dish prices and the 5-minute walk." },
          { href: "https://www.dusit.com/dusitprincess-srinakarinbangkok/experience/train-night-market-srinakarin", label: "Dusit Princess Srinakarin", note: "Srinakarin’s address, Thursday to Sunday 17:00–01:00, best after 19:00." },
          { href: "https://www.visitthailandtoday.com/markets-shopping/bangkok/train-night-market-srinagarindra", label: "Visit Thailand Today (updated October 2026)", note: "Market layout, closed Monday to Wednesday, 10-minute walk, the Grab estimate." },
          { href: "https://thaiest.com/blog/talad-rot-fai-ratchada-train-night-market", label: "Thaiest (updated October 2025)", note: "The One Ratchada, 2022 to May 2025. Written before the market came back." },
          { href: "https://locotabi.jp/specials/bangkok/ratchada-train-night-market/", label: "Locotabi (in Japanese)", note: "Collects the conflicting opening days." },
          { href: "https://www.ebm.co.th/cms-routemap/WareHouse/TimeTable/YL_First-Last_Train.pdf", label: "MRT Yellow Line: first and last trains (PDF)", note: "Every Srinakarin train time above." },
          { href: "https://metro.bemplc.co.th/Fare-Calculation?lang=en", label: "MRT Blue Line operator: first and last trains", note: "Thailand Cultural Centre, shown for 29 December 2026." },
        ]}
      >
        <p>
          Not confirmed: Ratchada’s opening days from Monday to Thursday, and New Year or Songkran hours at either market. Map outlines:
          OpenStreetMap contributors.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Is the Train Night Market Ratchada open again?", a: "Yes. It reopened behind the Esplanade mall on 27 March 2026, after closing in 2021. Friday to Sunday is the safe choice; sources disagree about the other days." },
          { q: "Which Train Night Market is better, Ratchada or Srinakarin?", a: "Ratchada is easier to reach and has a second market nearby. Srinakarin is known for vintage goods and suits a longer visit, but is much further from the centre." },
          { q: "How do I get to Train Night Market Srinakarin?", a: "Take the MRT Yellow Line to Suan Luang Rama IX and walk about ten minutes to behind Seacon Square. From Sukhumvit, change at Samrong." },
          { q: "Is Jodd Fairs the same as the Train Night Market?", a: "No. Jodd Fairs Ratchada is a separate market near the same MRT station, and is listed as open every day." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/night-markets/", label: "All Bangkok night markets" },
          { href: "/bangkok/jodd-fairs-vs-asiatique/", label: "Jodd Fairs vs Asiatique" },
          { href: "/bangkok/mrt-last-train/", label: "Last MRT by station" },
          { href: "/bangkok/last-train-getting-back/", label: "Last BTS by station" },
          { href: "/bangkok/muay-thai-first-night/", label: "A first Muay Thai night" },
        ]}
      />
    </PageShell>
  );
}
