import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Getting Around Bangkok at Night",
  "Getting around Bangkok at night: which station serves each nightlife area, last BTS, MRT and boats, how to pay from January 2027, and when to take a car.",
  "/bangkok/getting-around/",
);

export default function BangkokGettingAroundPage() {
  return (
    <PageShell path="/bangkok/getting-around/" title="Getting Around Bangkok at Night">
      <p>
        Use the BTS and MRT while they run, walk short hops, and switch to Grab or Bolt late at
        night. Trains stop around midnight — last departures by station are on the{" "}
        <A href="/bangkok/last-train-getting-back/">last-train page</A>.
      </p>
      <p>
        31 December 2026 is the exception: the BTS and four MRT lines run until about 2am. Last
        departures by line are on the <A href="/bangkok/new-years-eve/">New Year’s Eve countdown</A> page.
      </p>

      <Section title="Which station for which area">
        <Bullets>
          <li><A href="/bangkok/areas/soi-11/">Soi 11</A> — BTS Nana, a few minutes’ walk.</li>
          <li>Asok / Terminal 21 — BTS Asok and MRT Sukhumvit at the same junction.</li>
          <li>Thonglor — BTS Thong Lo, then a long soi: Grab or a motorbike taxi for the far end.</li>
          <li>RCA — MRT Phra Ram 9 plus a short Grab; no station on the strip itself.</li>
          <li>Silom / Patpong — BTS Sala Daeng or MRT Silom.</li>
          <li>Sky Bar (lebua) — BTS Saphan Taksin, short walk.</li>
          <li>Asiatique — BTS Saphan Taksin, then the free shuttle boat from Sathorn Pier.</li>
        </Bullets>
      </Section>

      <Section title="What still runs, by the hour">
        <PriceTable
          caption="Night transport in Bangkok by time"
          headers={["Time", "Use", "Watch out for"]}
          rows={[
            ["Before 19:00", "BTS, MRT, river boats", "The last weekday express boat leaves Sathorn at 19:05, and weekend boats stop earlier"],
            ["19:00–23:30", "BTS and MRT", "MRT towards Phra Ram 9 and Tao Poon ends first: 23:34 from Si Lom, 23:42 from Sukhumvit"],
            ["23:30–00:10", "The last trains", "BTS from Nana: 23:55 north, 00:07 south. MRT from Sukhumvit: 23:58 towards Si Lom"],
            ["00:10–05:30", "Grab, Bolt or a metered taxi", "Order from a hotel or shop front, not from the bar door"],
            ["From about 05:30", "BTS, MRT, Airport Rail Link", "Too late for many early flights"],
          ]}
        />
        <p>
          Station by station: <A href="/bangkok/last-train-getting-back/">BTS</A>, <A href="/bangkok/mrt-last-train/">MRT</A>,{" "}
          <A href="/bangkok/river-boats-last-boat/">river boats</A>. For the morning, see{" "}
          <A href="/bangkok/early-flight-first-train/">first trains and early flights</A>.
        </p>
      </Section>

      <Section title="How to pay on the trains">
        <p>
          This changes on 1 January 2027. The simplest thing to carry is a contactless Visa, Mastercard or UnionPay card, plus some cash for
          the days when a reader does not like it.
        </p>
        <PriceTable
          caption="Paying for the BTS and MRT around January 2027"
          headers={["Line", "Until 31 December 2026", "From 1 January 2027, as announced"]}
          rows={[
            ["MRT Blue and Purple", "Contactless card, or a token", "Contactless card, or a single-trip QR ticket instead of the token"],
            ["BTS and Gold Line", "Rabbit card or a single ticket", "Contactless bank cards as well. Not every gate will have a reader at first"],
          ]}
        />
        <Bullets>
          <li><strong>One card per person.</strong> Tap in and out with the same card.</li>
          <li><strong>Old MRT cards are dead.</strong> MRT and MRT Plus cards stopped working on 1 June 2026.</li>
          <li><strong>The 17–45 THB fare cap is for Thai citizens</strong> who register, so ignore it when you read about cheap fares.</li>
        </Bullets>
      </Section>

      <Section title="Walk vs Grab / Bolt">
        <p>
          Short Sukhumvit hops are easy on foot while the street is busy. After the last train, use
          Grab or Bolt for a fixed, visible fare.
        </p>
        <p>
          A “broken” meter or a fixed high price from a curbside taxi is a known pattern. Use the
          app, or insist on the meter. Rates:{" "}
          <A href="/bangkok/taxi-fare/">Bangkok taxi fares 2026</A>. See <A href="/scams/">scams</A>.
        </p>
      </Section>

      <Section title="Avoid">
        <Bullets>
          <li>Tuk-tuks offering cheap tours or “closed today” detours</li>
          <li>Touts at soi mouths offering rides to “better” bars</li>
          <li>Unlicensed cars at hotel doors with no visible price</li>
        </Bullets>
      </Section>

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.timeout.com/bangkok/news/bangkok-mrt-112326", label: "Time Out Bangkok, 23 November 2026", note: "QR tickets replacing MRT tokens, and which cards work." },
          { href: "https://www.nationthailand.com/news/general/40066666", label: "The Nation, 2026: old MRT cards", note: "The 1 June 2026 cut-off." },
          { href: "https://aseannow.com/thailand-news/bts-skytrain-and-gold-line-fares-to-take-bank-cards-from-january-1-r5271/", label: "ASEAN NOW, 1 December 2026", note: "Bank cards on the BTS from 1 January 2027, and readers still arriving until late January. A news site, not the operator." },
          { href: "https://www.nationthailand.com/thailand/bangkok/40074575", label: "The Nation, December 2026: 45-baht cap", note: "Registration is for Thai citizens." },
        ]}
      >
        <p>
          Not confirmed: that the BTS and QR changes started on the day, and whether every foreign card is accepted. Last-train times come from
          the operators’ sheets linked on each page above.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What time does public transport stop in Bangkok?", a: "BTS and MRT trains finish around midnight, and the exact minute depends on the station and direction. River boats stop much earlier, at about 19:00 on weekdays." },
          { q: "Can I use a credit card on the Bangkok MRT and BTS?", a: "On the MRT Blue and Purple lines, yes: contactless Visa, Mastercard or UnionPay. The BTS was due to start on 1 January 2027, with readers added station by station." },
          { q: "How do I get home in Bangkok after midnight?", a: "Use Grab or Bolt, or a taxi with the meter on. Walk to a hotel or shop front first so the driver can find you." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/first-timer/", label: "First-timer" },
          { href: "/bangkok/faq/", label: "FAQ" },
          { href: "/cash/", label: "Cash" },
          { href: "/bangkok/motorbike-taxi-at-night/", label: "Motorbike taxis at night" },
        ]}
      />
    </PageShell>
  );
}
