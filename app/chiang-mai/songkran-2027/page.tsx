import { BookingBox } from "@/components/BookingBox";
import { Diagram, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Chiang Mai Songkran 2027: Dates, Map and Where to Go at Night",
  "Songkran 2027 is 13–15 April, Tuesday to Thursday. Where the water is in Chiang Mai, what moves to Nimman and Tha Phae after dark, and what is not announced yet.",
  "/chiang-mai/songkran-2027/",
);

export default function ChiangMaiSongkranPage() {
  return (
    <PageShell
      path="/chiang-mai/songkran-2027/"
      title="Songkran in Chiang Mai 2027: Dates, Map and the Evenings"
      opening="Songkran 2027 runs from Tuesday 13 to Thursday 15 April. In Chiang Mai the daytime water fight goes around the Old City moat, and in 2026 the evenings moved to Tha Phae Road and to Nimman, both until midnight. The city has not published its 2027 programme, so use the 2026 pattern to choose a hotel and check the times again in early April."
      lead="In 2026 the city’s own programme ran for 12 days, and the water started around the 10th or 11th. If you want to stay dry, arrive after the 19th, when the last listed events were over."
    >
      <Diagram
        title="Songkran map of Chiang Mai: the moat, Tha Phae Road and Nimman"
        desc="The Old City is a square with a moat around it. In 2026 the busiest water circuit ran along the north side of the moat, between the north-west and north-east corners, and down the east side to Tha Phae Gate. Tha Phae Road runs east from the gate to Nawarat Bridge and closed to traffic for the evening water tunnel. Nimman, with the Maya and Think Park stages, is north-west of the moat. The Night Bazaar is south-east of Tha Phae Gate. Wat Phra Singh is in the west of the Old City."
        height={372}
        caption="Based on where events were in 2026. A sketch, not to scale."
      >
        <g transform="translate(-24 0)">
        <rect x={104} y={112} width={150} height={150} fill="var(--background)" stroke="#5b8fa8" strokeWidth={9} />
        <path d="M104 112H254V187" fill="none" stroke="var(--accent)" strokeWidth={9} strokeLinejoin="miter" />
        <T x={179} y={98} lines="Busiest water circuit, 2026" ink="yellow" bold anchor="middle" />
        <T x={179} y={148} lines="OLD CITY" bold size={14} anchor="middle" />
        <T x={179} y={166} lines="Zoe in Yellow area" size={12} ink="muted" anchor="middle" />
        <path d="M130 187H254" stroke="var(--line)" strokeWidth={5} />
        <circle cx={130} cy={187} r={6} fill="var(--foreground)" />
        <T x={116} y={210} lines="Wat Phra Singh" size={12} />
        <T x={179} y={248} lines="Moat" size={12} ink="muted" anchor="middle" />
        <path d="M258 187H368" stroke="var(--tarp)" strokeWidth={9} />
        <circle cx={256} cy={187} r={8} fill="var(--tarp)" stroke="var(--foreground)" strokeWidth={2} />
        <T x={266} y={158} lines={["Tha Phae Road", "evening tunnel"]} size={12.5} bold />
        <T x={250} y={284} lines="Tha Phae Gate" size={12.5} anchor="end" />
        <path d="M252 279C262 270 262 220 258 198" stroke="var(--muted)" strokeWidth={1.5} fill="none" />
        </g>
        <path d="M350 112C344 160 354 220 346 300" stroke="#5b8fa8" strokeWidth={8} fill="none" />
        <T x={352} y={104} lines="Ping River" size={12} ink="muted" anchor="end" />
        <rect x={258} y={214} width={54} height={40} rx={5} fill="var(--card)" stroke="var(--muted)" strokeWidth={1.5} />
        <T x={285} y={231} lines={["Night", "Bazaar"]} size={12} anchor="middle" />
        <rect x={10} y={34} width={106} height={44} rx={6} fill="var(--tarp)" />
        <T x={63} y={52} lines={["NIMMAN", "Evening stages"]} size={13} bold anchor="middle" />
        <path d="M60 80L76 106" stroke="var(--muted)" strokeWidth={2} strokeDasharray="4 5" />
        <T x={348} y={24} lines="N ↑" size={13} bold anchor="end" />
        <rect x={14} y={312} width={14} height={14} fill="var(--accent)" />
        <T x={34} y={324} lines="Daytime water, on foot or by truck" />
        <rect x={14} y={338} width={14} height={14} fill="var(--tarp)" />
        <T x={34} y={350} lines="After dark: music and water until midnight" />
      </Diagram>

      <Section title="Dates to plan around">
        <PriceTable
          caption="Chiang Mai Songkran 2027"
          headers={["Date", "What we know"]}
          rows={[
            ["Tue 13 April", "Public holiday. In 2026 the main Buddha image procession was on the 13th, in the afternoon"],
            ["Wed 14 April", "Public holiday. Water all day"],
            ["Thu 15 April", "Public holiday, and the last of the three main days"],
            ["10–12 April", "Not holidays, but in 2026 the water began on about these days"],
            ["After 15 April", "In 2026 some events went on until the 17th and 19th"],
          ]}
        />
        <p>
          The dates are on the Bank of Thailand’s holiday list for 2027. The Bangkok version of this page is{" "}
          <A href="/bangkok/songkran/">Songkran in Bangkok</A>, and Pattaya has{" "}
          <A href="/pattaya/songkran-wan-lai-2027/">its own later day</A>.
        </p>
      </Section>

      <Section title="How a day went in 2026">
        <PriceTable
          caption="Events in Chiang Mai on 13 April 2026, a guide to the shape of the day"
          headers={["Time", "Where", "What"]}
          rows={[
            ["Around midday", "Old City moat", "The water is at its busiest"],
            ["About 14:00", "Nawarat Bridge to the Old City", "Buddha image procession along Tha Phae Road"],
            ["17:00–24:00", "Tha Phae Road", "Closed to traffic from the Wat Saen Fang junction to the gate"],
            ["18:00–24:00", "Tha Phae Road", "A 130 metre water tunnel, with DJs and local bands"],
            ["18:00–24:00", "Maya, One Nimman, Think Park", "Stages and crowds, with traffic control"],
          ]}
        />
        <p>
          These are 2026 times. The city announced them only days before, so expect the 2027 list in early April, on the municipality’s
          Facebook page and in local news.
        </p>
      </Section>

      <Section title="Choosing your evening">
        <Bullets>
          <li><strong>Tha Phae:</strong> the easiest on foot, and good for a first Songkran. You will get soaked.</li>
          <li><strong>Nimman:</strong> bigger stages and a younger crowd. Time Out’s advice was to save it for the end of the day. More on <A href="/chiang-mai/nimman-nightlife/">Nimman bars and clubs</A>.</li>
          <li><strong>Old City bars:</strong> the group around Zoe in Yellow joins in from the daytime on. See <A href="/chiang-mai/old-city-nightlife/">Old City live music</A>.</li>
          <li><strong>The temples:</strong> Wat Phra Singh and Wat Chedi Luang have the quieter, traditional side. Cover shoulders and knees, and pour water gently.</li>
        </Bullets>
        <p>Bring dry clothes in a waterproof bag. After the sun goes down, wet clothes feel cold.</p>
      </Section>

      <Section title="Where to stay">
        <Bullets>
          <li><strong>Inside the moat, east side:</strong> you walk to everything, but a car may not reach the door in the afternoon.</li>
          <li><strong>Nimman:</strong> good for the night stages. Getting to the moat and back takes patience.</li>
          <li><strong>Riverside or south of the Old City:</strong> calmer, and easier for the airport.</li>
        </Bullets>
        <p>
          Ask the hotel one question before you book: on which streets can a taxi drop us on the 13th? Areas are compared on{" "}
          <A href="/chiang-mai/where-to-stay/">where to stay in Chiang Mai</A>.
        </p>
      </Section>

      <Section title="Getting around, and staying in one piece">
        <Bullets>
          <li>Avoid cars near the moat in the day. Time Out described the traffic as stuck all day. Walk in from a few streets away.</li>
          <li>Fly in or out in the morning, and leave extra time. The road between the Old City and the airport is short, but the moat is not.</li>
          <li>Do not ride a scooter. Water in your face, wet roads and drunk drivers are a bad mix, and the law is strict: <A href="/thailand/scooter-drink-driving-law/">drink-driving limits</A>.</li>
          <li>Do not throw water at people on motorbikes, and keep clear of the pickup trucks. Treat the moat water as dirty: keep it out of your mouth and eyes.</li>
          <li>Put your phone in a pouch. Carry cash, a card and a copy of your passport, and leave the rest.</li>
          <li>The drinking age is 20. App cars may be hard to get at midnight, so read <A href="/chiang-mai/getting-around-at-night/">getting around at night</A> first.</li>
        </Bullets>
      </Section>

      <BookingBox
        title="Book the room early"
        items={[
          { label: "Hotels in Chiang Mai", link: "hotelChiangMai" },
          { label: "Thailand eSIM (for Grab and Bolt)", link: "esim" },
        ]}
      />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.bot.or.th/content/dam/bot/fipcs/documents/FPG/2569/EngPDF/25690175.pdf", label: "Bank of Thailand: holidays for 2027", note: "Songkran Festival on 13, 14 and 15 April 2027, Tuesday to Thursday." },
          { href: "https://www.chiangmaicitylife.com/citynews/general/monday-13th-songkran-schedule/", label: "Chiang Mai Citylife (12 April 2026)", note: "The schedule for 13 April 2026, including road closures and the procession." },
          { href: "https://www.chiangmaicitylife.com/citynews/general/world-songkran-tha-pae-chiang-mai-2026-returns-for-third-year-with-130-metre-water-tunnel/", label: "Chiang Mai Citylife: World Songkran Tha Pae 2026", note: "The water tunnel, 18:00 to midnight on 13–15 April, and the music." },
          { href: "https://www.timeout.com/chiang-mai/things-to-do/where-to-go-in-chiang-mai-for-songkran-2026", label: "Time Out Chiang Mai (7 April 2026)", note: "The 2026 moat circuit, Nimman stages, temples, traffic, and the city’s 12-day programme." },
          { href: "https://www.nationthailand.com/news/tourism/40063916", label: "The Nation (17 March 2026)", note: "Programme dates of 6 to 17 April 2026, and events up to 19 April." },
        ]}
      >
        <p>Not announced when we checked: the 2027 programme, road closures, the water tunnel, stages and any alcohol-free zones.</p>
      </Sources>

      <FaqList
        items={[
          { q: "When is Songkran 2027 in Chiang Mai?", a: "The public holidays are 13, 14 and 15 April 2027, Tuesday to Thursday. In 2026 the water started a few days before." },
          { q: "Where is the best place for Songkran in Chiang Mai?", a: "The Old City moat in the daytime. In the evening, Tha Phae Road or the Nimman stages, going by 2026." },
          { q: "Does Songkran in Chiang Mai go on at night?", a: "Yes. In 2026 the Tha Phae water tunnel ran from 18:00 to midnight, and Nimman had evening stages until midnight." },
          { q: "Can I avoid the water?", a: "Not near the moat. Stay indoors in the afternoon, use side streets, or visit after 19 April, going by 2026." },
        ]}
      />

      <Related
        links={[
          { href: "/chiang-mai/where-to-stay/", label: "Where to stay for nightlife" },
          { href: "/chiang-mai/nimman-nightlife/", label: "Nimman bars & clubs" },
          { href: "/chiang-mai/bangkok-to-chiang-mai-night-train/", label: "Night train from Bangkok" },
          { href: "/bangkok/songkran/", label: "Songkran in Bangkok" },
          { href: "/thailand/loy-krathong-yi-peng-2027/", label: "Loy Krathong and Yi Peng 2027" },
        ]}
      />
    </PageShell>
  );
}
