import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { Diagram } from "@/components/Diagram";
import { Evening, eveningHeight, type EveningStep } from "@/components/DiagramParts";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, LinkList, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok Nightlife First-Timer Guide",
  "Step-by-step first night in Bangkok: rooftop sunset, Soi 11 bars or Thonglor, clubs, current prices and practical tips for 2026.",
  "/bangkok/first-timer/",
);

const evening: EveningStep[] = [
  { time: "17:30", title: "Rooftop for sunset", note: ["The sun sets between about 17:45", "and 18:50, depending on the month"], tone: "yellow" },
  { time: "19:30", title: "Dinner", note: ["Near your hotel or on Sukhumvit"] },
  { time: "21:00", title: "Walk Soi 11 once, then choose", note: ["A short walk from BTS Nana"] },
  { time: "23:55", title: "Last BTS north from Nana", note: ["Through train to Siam and Mo Chit"], tone: "green" },
  { time: "00:00", title: "Shops and restaurants stop", note: ["selling alcohol"], tone: "red" },
  { time: "00:07", title: "Last BTS south from Nana", note: ["Through train to Asok, Thong Lo, Ekkamai"], tone: "green" },
  { time: "02:00", title: "Bars on Soi 11 close by now", note: ["Still going? Licensed clubs in RCA may", "stay open until 04:00. Take a car."], tone: "red" },
];

export default function BangkokFirstTimerPage() {
  return (
    <PageShell
      path="/bangkok/first-timer/"
      title="Bangkok Nightlife First-Timer Guide"
      lead="For a first night in Bangkok, start at a rooftop for sunset, have dinner, then go to Sukhumvit Soi 11 for bars and a club. Pick Thonglor for something more polished, or RCA after midnight for a big club night. Prefer a show? Slot in Muay Thai or Calypso Cabaret early."
    >
      <Section title="Quick answer">
        <p>
          Easiest first night: a rooftop for sunset, dinner, then Sukhumvit Soi 11 for bars and a
          club if you still have energy. Want something more local and polished → Thonglor. Want a
          big club night → RCA after midnight.{" "}
          <A href="/bangkok/areas/rca-thonglor/">RCA and Thonglor</A> are those two nights.
        </p>
        <p>
          Thinking of a fight night instead of bars? What happens from the gate to the last bout:{" "}
          <A href="/bangkok/muay-thai-first-night/">your first Muay Thai night</A>.
        </p>
        <p>
          In Bangkok for 31 December 2026? Read the <A href="/bangkok/new-years-eve/">New Year’s Eve countdown</A> page first: the
          public countdowns and the last trains change the plan.
        </p>
      </Section>

      <Section title="The main areas">
        <PriceTable
          caption="The main areas"
          headers={["Area", "Best for", "What it is", "First-timer"]}
          rows={[
            ["Sukhumvit Soi 11", "First night, low stress", "Bars, rooftops, clubs near BTS Nana", "★★★★★"],
            ["Thonglor / Ekkamai", "Cocktails, live music", "Upscale strip, Thai crowd", "★★★★"],
            ["RCA", "Late club night", "Big clubs, smart casual", "★★★"],
            ["Silom / riverside", "Sky bars, markets", <>Famous views, <A href="/bangkok/areas/patpong/">Patpong</A> market</>, "★★★★"],
          ]}
        />
      </Section>

      <Section title="Recommended first night plan">
        <Diagram
          title="Your first night in Bangkok, hour by hour"
          desc="17:30: Rooftop for sunset. The sun sets between about 17:45 and 18:50, depending on the month. 19:30: Dinner. Near your hotel or on Sukhumvit. 21:00: Walk Soi 11 once, then choose. A short walk from BTS Nana. 23:55: Last BTS north from Nana. Through train to Siam and Mo Chit. 00:00: Shops and restaurants stop. selling alcohol. 00:07: Last BTS south from Nana. Through train to Asok, Thong Lo, Ekkamai. 02:00: Bars on Soi 11 close by now. Still going? Licensed clubs in RCA may stay open until 04:00. Take a car."
          height={eveningHeight(evening)}
          caption="The start times are our suggestion. Train and closing times were read on 29 December 2026."
        >
          <Evening steps={evening} />
        </Diagram>
        <ol className="list-decimal space-y-1 pl-5">
          <li>17:30–19:00 — sunset drink on a <A href="/bangkok/rooftop-bars/">rooftop</A> (dress smart casual)</li>
          <li>19:30 — dinner near your hotel or on Sukhumvit</li>
          <li>21:00 — walk <A href="/bangkok/areas/soi-11/">Soi 11</A> once before choosing a bar</li>
          <li>23:00 onward — stay on Soi 11, or Grab to RCA, where licensed clubs may open until 04:00</li>
          <li>Home by Grab or Bolt</li>
        </ol>
        <p>
          Prefer a show first? Slot in <A href="/bangkok/muay-thai/">Muay Thai</A> or Calypso
          Cabaret early and skip the rooftop.
        </p>
      </Section>

      <Section title="2026 price range">
        <PriceTable
          caption="2026 price range"
          headers={["Item", "Typical price"]}
          rows={[
            ["Beer, ordinary bar", "100–200 THB"],
            ["Cocktail, cocktail bar", "250–450 THB"],
            ["Cocktail, hotel rooftop", "400–900 THB+"],
            ["Club entry (RCA)", "300–500 THB, sometimes incl. a drink"],
            ["Grab across Sukhumvit", "Roughly 80–200 THB, more with surge"],
          ]}
        />
        <p>
          More: <A href="/bangkok/prices/">Bangkok nightlife prices</A> · <A href="/prices/">prices</A>{" "}
          · <A href="/budgets/">budget bands</A>.
        </p>
      </Section>

      <BookingBox
        items={[
          { label: "Rooftop bar deals", link: "rooftopBangkok" },
          { label: "Muay Thai tickets", link: "muayThaiBangkok" },
          { label: "Hotels in Sukhumvit", link: "hotelBangkok" },
        ]}
      />

      <Section title="Simple rules">
        <Bullets>
          <li>Check the menu price before ordering; pay round by round in smaller bars</li>
          <li>Never follow street touts upstairs for “cheap shows”</li>
          <li>Bring your passport (or a clear photo plus another ID) — clubs check</li>
          <li>Keep your phone and wallet secure in crowds</li>
          <li>Use Grab or Bolt instead of random taxis late at night</li>
        </Bullets>
      </Section>

      <Section title="Where to stay">
        <p>
          Stay near BTS Nana, Asok or Phrom Phong. Soi 11 is walkable, rooftops and Thonglor are a
          few BTS stops away. See <A href="/bangkok/where-to-stay/">where to stay in Bangkok</A> and{" "}
          <A href="/bangkok/hotels-nana-asok/">where to stay for nightlife</A>.
        </p>
      </Section>

      <FaqList
        items={[
          {
            q: "Where should I go on my first night out in Bangkok?",
            a: "Start with a rooftop at sunset and dinner, then Sukhumvit Soi 11 for bars. Choose Thonglor for a more polished night or RCA after midnight for a big club.",
          },
          {
            q: "Do Bangkok clubs check ID?",
            a: "Yes. Bring your passport, or a clear photo of it plus another ID.",
          },
          {
            q: "How much does a beer cost in a Bangkok bar?",
            a: "About 100–200 THB in an ordinary bar, and 250–450 THB for a cocktail in a cocktail bar.",
          },
          {
            q: "What should I wear to a Bangkok rooftop bar?",
            a: "Smart casual.",
          },
          {
            q: "Where should I stay for my first Bangkok nightlife trip?",
            a: "Near BTS Nana, Asok or Phrom Phong. Soi 11 is walkable, and the rooftops and Thonglor are a few BTS stops away.",
          },
        ]}
      />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.bts.co.th/eng/traintime-frequency/", label: "BTS: train times", note: "Last through trains from Nana, marked as approximate." },
          { href: "https://nationthailand.com/thailand/general/40032589", label: "The Nation, 6 November 2023", note: "The three Bangkok zones that may open until 4 am: Silom and Patpong, RCA and New Phetchaburi Road, and Ratchadaphisek. Elsewhere, 2 am." },
          { href: "https://www.tatnews.org/2026/05/alcohol-sales-and-consumption-rules-updated-in-thailand/", label: "Tourism Authority of Thailand, 29 May 2026", note: "General alcohol sales from 11:00 to 24:00; some venues have their own conditions." },
        ]}
      >
        <p>Sunset times are our own calculation for Bangkok. Prices on this page were last checked in October 2026.</p>
      </Sources>

      <Section title="Next steps">
        <LinkList
          links={[
            { href: "/bangkok/one-night-plan/", label: "One-night plans — sample routes" },
            { href: "/bangkok/rooftop-bars/", label: "Rooftop bars" },
            { href: "/bangkok/night-activities/", label: "Cabaret, river cruises, night markets" },
            { href: "/bangkok/getting-around/", label: "Getting around" },
            { href: "/bangkok/faq/", label: "FAQ" },
            { href: "/scams/", label: "Scams to avoid" },
          ]}
        />
      </Section>
    </PageShell>
  );
}
