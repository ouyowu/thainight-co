import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, T } from "@/components/Diagram";
import { HourBars, hourBarsHeight, type HourRow } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Siam Niramit Bangkok Is Closed: What to See Instead",
  "Siam Niramit Bangkok shut for good in 2021. Where to see Thai dance now: khon by the Grand Palace, a riverside dinner show and the National Theatre.",
  "/bangkok/siam-niramit-alternatives/",
);

const times: HourRow[] = [
  { name: "Khon, Sala Chalermkrung", from: 13, to: 16.5, label: "Mon–Fri", tone: "green" },
  { name: "Khon, National Theatre", from: 14, to: 17, label: "Some weekends", tone: "red" },
  { name: "Sala Rim Naam dinner and dance", from: 19, to: 23, label: "Wed–Sun", tone: "yellow" },
];

const picks = [
  { want: "Masked dance, short and cheap", go: "Khon at Sala Chalermkrung", tone: "green" },
  { want: "Thai dance with dinner, at night", go: "Sala Rim Naam, by the river", tone: "yellow" },
  { want: "A full classical production", go: "National Theatre, if one is on", tone: "plain" },
  { want: "Big costumes and lights", go: "A cabaret: Calypso or Golden Dome", tone: "plain" },
] as const;

export default function SiamNiramitAlternativesPage() {
  return (
    <PageShell
      path="/bangkok/siam-niramit-alternatives/"
      title="Siam Niramit Bangkok Is Closed: Where to See Thai Dance Now"
      opening="Siam Niramit in Bangkok has closed permanently. The theatre stopped performing on 17 March 2021, and its closure for good was reported on 11 September that year. We found no report of it reopening. For Thai dance today, the simplest choices are the 25-minute khon show at Sala Chalermkrung on weekday afternoons, and the dinner performance at Sala Rim Naam on the river from Wednesday to Sunday."
      lead="No single show replaces it. Siam Niramit was a stage spectacle with a buffet; what is left is either real classical dance or a cabaret. Choose by which half you wanted."
    >
      <Diagram
        title="Which show replaces Siam Niramit for you"
        desc="If you want masked dance that is short and cheap: khon at Sala Chalermkrung. Thai dance with dinner at night: Sala Rim Naam, by the river. A full classical production: the National Theatre, if one is on. Big costumes and lights: a cabaret, Calypso or Golden Dome."
        height={266}
        caption="Start from what you wanted out of the evening."
      >
        <T x={12} y={22} lines="You want" bold ink="yellow" />
        {picks.map((row, i) => (
          <g key={row.want}>
            <Box x={12} y={32 + i * 57} w={336} h={50} tone={row.tone} />
            <T x={24} y={52 + i * 57} lines={row.want} ink={row.tone === "yellow" ? "dark" : "cream"} />
            <T x={24} y={72 + i * 57} lines={row.go} size={15} bold ink={row.tone === "yellow" ? "dark" : "cream"} />
          </g>
        ))}
      </Diagram>

      <Section title="What happened to Siam Niramit">
        <Bullets>
          <li>It opened on 27 October 2005, near the Thailand Cultural Centre in Ratchada.</li>
          <li>It closed temporarily during the pandemic, last on 17 March 2021, and then for good.</li>
          <li><strong>Old listings are still online.</strong> If a page offers a Bangkok date, treat it as out of date and do not pay.</li>
          <li><strong>The Phuket theatre was a separate venue.</strong> Ticket sellers still list it. We could not open an official page, so we cannot say whether it is running.</li>
        </Bullets>
      </Section>

      <Section title="Thai dance you can book now">
        <Diagram
          title="When the Thai dance shows run"
          desc="On a clock from 13:00 to 23:00. Khon at Sala Chalermkrung: Monday to Friday, three shows starting at 13:00, 14:30 and 16:00. Khon season at the National Theatre: selected weekend days from 14:00 in October and November 2026, end time assumed. Sala Rim Naam dinner and dance: Wednesday to Sunday, 19:00 to 23:00, with dance between 19:30 and 21:30."
          height={hourBarsHeight(times)}
          caption="Only one of the three is an evening out. The National Theatre’s end time is our guess."
        >
          <HourBars from={13} to={23} step={2} rows={times} />
        </Diagram>
        <PriceTable
          caption="Thai classical dance in Bangkok, read on 29 December 2026"
          headers={["Show", "When", "What it costs"]}
          rows={[
            ["Khon, Sala Chalermkrung Royal Theatre", "Mon–Fri 13:00, 14:30 and 16:00; 25 minutes", "Shown to Grand Palace ticket holders; 400 THB at the theatre without one"],
            ["Sala Rim Naam, Mandarin Oriental", "Wed–Sun; dinner from 19:00, dance from 19:30 to 21:30", "Set dinner 2,800 or 3,400 THB, plus 10% service and tax"],
            ["Khon Ramavatar, National Theatre", "2026 dates were 11, 17 and 25 October and 1 November, 14:00", "100–400 THB in 2026; no 2027 dates found"],
          ]}
        />
      </Section>

      <Section title="Khon at Sala Chalermkrung">
        <p>
          Khon is the masked dance drama that tells the Ramakien, and UNESCO lists it as intangible heritage. The version at Sala Chalermkrung
          is a short story about the young Hanuman, so it works for a first look and for children who will not sit for two hours.
        </p>
        <Bullets>
          <li><strong>Getting there from the palace:</strong> a one-way shuttle leaves Phiman Deves Gate 30 minutes before each show.</li>
          <li><strong>Check the closed days.</strong> The palace page listed 25 November and 7 and 14–18 December 2026 as days without a show.</li>
          <li><strong>February 2027 may be affected.</strong> Royal cremation rites are set for 1 to 5 February at Sanam Luang, beside the palace. No closure for those days had been announced when we looked.</li>
        </Bullets>
      </Section>

      <Section title="Sala Rim Naam: the closest to an evening show">
        <Bullets>
          <li>It is a Thai pavilion across the river from the Mandarin Oriental. The hotel’s shuttle boat takes you over.</li>
          <li>The dress code is smart: long trousers and closed shoes for men, no sleeveless shirts. See <A href="/thailand/nightlife-dress-code/">dress codes</A>.</li>
          <li>The hotel lists vegetarian and children’s menus.</li>
          <li>With service and tax, a 2,800 THB dinner comes to about 3,296 THB. <A href="/thailand/corkage-minimum-spend/">How “++” adds up</A>.</li>
        </Bullets>
      </Section>

      <Section title="If you wanted the spectacle, not the dance">
        <Bullets>
          <li><strong>Cabaret.</strong> <A href="/bangkok/calypso-vs-golden-dome/">Calypso and Golden Dome compared</A>, and <A href="/bangkok/cabaret-with-kids/">which ones suit children</A>.</li>
          <li><strong>A river dinner cruise.</strong> Music, buffet and the lit temples in one ticket: <A href="/bangkok/dinner-cruise/">prices and piers</A>.</li>
          <li><strong>Going north?</strong> A <A href="/chiang-mai/khantoke-dinner/">khantoke dinner in Chiang Mai</A> pairs northern food with dance.</li>
        </Bullets>
      </Section>

      <BookingBox items={[{ label: "Bangkok cabaret tickets", link: "cabaretBangkok" }, { label: "Chao Phraya dinner cruise", link: "dinnerCruise" }]} />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.nationthailand.com/in-focus/40006005", label: "The Nation, 11 September 2021", note: "The permanent closure, the 17 March 2021 stop and the 2005 opening." },
          { href: "https://www.royalgrandpalace.th/en/attraction/khon", label: "The Grand Palace: khon performance", note: "Show times, length, the shuttle, the 400 THB price and the closed days." },
          { href: "https://www.salachalermkrung.com", label: "Sala Chalermkrung Royal Theatre (in Thai)", note: "Address on Charoen Krung Road and the Hanuman show." },
          { href: "https://www.mandarinoriental.com/en/bangkok/chao-phraya-river/dine/sala-rim-naam", label: "Mandarin Oriental: Sala Rim Naam", note: "Days, times, prices, boat and dress code." },
          { href: "https://www.nationthailand.com/life/entertainment/40065418", label: "The Nation: National Theatre reopens", note: "Reopened in May 2026 after about three years of work, with 1,001 seats." },
          { href: "https://www.timeout.com/bangkok/news/khon-ramakien-bangkoks-national-theatre-092826", label: "Time Out Bangkok, 28 September 2026", note: "Dates, time and prices of the 2026 khon season." },
          { href: "https://www.nationthailand.com/news/general/40074867", label: "The Nation: royal cremation, February 2027", note: "The dates and the place." },
        ]}
      >
        <p>Not confirmed: whether Siam Niramit Phuket is open, the National Theatre’s 2027 programme, and any palace closure in February 2027.</p>
      </Sources>

      <FaqList
        items={[
          { q: "Is Siam Niramit Bangkok still open?", a: "No. It last closed its doors on 17 March 2021 and its permanent closure was reported that September. We found no reopening." },
          { q: "What is the best alternative to Siam Niramit?", a: "For an evening with dinner, Sala Rim Naam on the river, Wednesday to Sunday. For classical dance on a small budget, the weekday khon show at Sala Chalermkrung." },
          { q: "Does the Grand Palace ticket include a khon show?", a: "The palace says foreign visitors who buy a ticket can bring it to the khon performance at Sala Chalermkrung, Monday to Friday at 13:00, 14:30 and 16:00. Check the closed days first." },
          { q: "Is Siam Niramit Phuket open?", a: "We could not confirm it. Ticket sellers list it, but we could not open an official page. Contact the theatre before you pay." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/night-activities/", label: "Bangkok night activities" },
          { href: "/bangkok/calypso-cabaret/", label: "Calypso Cabaret tickets" },
          { href: "/bangkok/riverside-hotels-boat-shuttle/", label: "Riverside hotels with a boat" },
          { href: "/bangkok/muay-thai-first-night/", label: "Your first Muay Thai night" },
        ]}
      />
    </PageShell>
  );
}
