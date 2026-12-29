import { BookingBox } from "@/components/BookingBox";
import { Diagram, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Live Jazz in Bangkok: Which Bars Are Open Tonight",
  "Eight Bangkok bars with live jazz, the nights each one closes, set times at Saxophone and The Bamboo Bar, and which are easy to reach by train.",
  "/bangkok/live-jazz-bars/",
);

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
/** Closed days, Monday = 0. */
const bars: [string, number[]][] = [
  ["Saxophone", []],
  ["The Bamboo Bar", []],
  ["Buddha & Pals", []],
  ["Alonetogether", []],
  ["Brown Sugar", [0]],
  ["Foojohn", [0, 1]],
  ["Blue Bird", [1]],
  ["Smalls", [1]],
];

export default function LiveJazzPage() {
  return (
    <PageShell
      path="/bangkok/live-jazz-bars/"
      title="Live Jazz in Bangkok: What Is Open on Which Night"
      opening="Bangkok has live jazz every night of the week. Saxophone, near Victory Monument, is the simple choice: it opens daily at 18:00 and its own schedule shows three acts a night, from 19:30 to 01:30. For a dressed-up evening, The Bamboo Bar at the Mandarin Oriental has a band from 20:00, and a pianist on Sundays."
      lead="Monday and Tuesday are the nights to check first. Four of the eight bars below close on one or both."
    >
      <Diagram
        title="Which jazz bars open on which nights"
        desc="Open every night: Saxophone, The Bamboo Bar, Buddha and Pals, Alonetogether. Brown Sugar is closed on Monday. Foojohn is closed on Monday and Tuesday. Blue Bird and Smalls are closed on Tuesday."
        height={324}
        caption="Filled circle: open. Empty circle: closed. Regular opening days as listed in 2026."
      >
        {DAYS.map((day, i) => (
          <T key={i} x={156 + i * 31} y={22} lines={day} bold ink="muted" anchor="middle" />
        ))}
        {bars.map(([name, closed], row) => (
          <g key={name}>
            <path d={`M10 ${66 + row * 36}H350`} stroke="var(--line)" strokeWidth={1} />
            <T x={10} y={53 + row * 36} lines={name} bold={closed.length === 0} />
            {DAYS.map((_, i) => (
              <circle
                key={i}
                cx={156 + i * 31}
                cy={48 + row * 36}
                r={8}
                fill={closed.includes(i) ? "none" : "var(--accent)"}
                stroke={closed.includes(i) ? "var(--muted)" : "var(--accent)"}
                strokeWidth={1.5}
              />
            ))}
          </g>
        ))}
      </Diagram>

      <Section title="The eight bars">
        <PriceTable
          caption="Live jazz bars in Bangkok, hours as listed in 2026"
          headers={["Bar", "Area", "Hours", "Good for"]}
          rows={[
            ["Saxophone", "Victory Monument", "Daily 18:00–02:00", "A first jazz night; blues and funk late"],
            ["The Bamboo Bar", "Mandarin Oriental, riverside", "17:00–01:00; to 02:00 Fri and Sat", "Dressing up"],
            ["Brown Sugar", "Soi Nana, Chinatown", "17:00–01:00, closed Mon", "An acoustic set, then a full band"],
            ["Foojohn", "Charoen Krung 31", "18:00–24:00, closed Mon and Tue", "Improvised sets in a small room"],
            ["Buddha & Pals", "Krung Kasem Road", "Daily 10:00–24:00", "Sitting close to the players"],
            ["Alonetogether", "Sukhumvit 31", "Daily 19:00–01:00", "A quiet, listening crowd"],
            ["Blue Bird", "Thong Lo 17", "17:00–24:00, closed Tue", "A small, friendly room"],
            ["Smalls", "Suan Phlu", "18:00–02:00, closed Tue", "A late finish"],
          ]}
        />
        <p>
          Soi Nana in Chinatown is not the Nana on Sukhumvit. They are on opposite sides of the city, so check the map before the taxi
          leaves.
        </p>
      </Section>

      <Section title="Set times we could read">
        <Bullets>
          <li><strong>Saxophone:</strong> its website lists 19:30–20:30, 21:00–23:30 and 00:00–01:30, with the band names for the coming week. The first set is usually acoustic.</li>
          <li><strong>The Bamboo Bar:</strong> band with a singer 20:00–23:45 Monday to Thursday, 20:00–00:45 Friday and Saturday. Piano 21:00–23:45 on Sunday.</li>
          <li><strong>Brown Sugar:</strong> Time Out describes two sets, easy listening first and the full band later. We found no clock times.</li>
        </Bullets>
        <p>Arrive before the first set for a table near the stage. At the others, look at the bar’s own social page on the day.</p>
      </Section>

      <Section title="Dress, age and booking">
        <Bullets>
          <li>The Bamboo Bar asks for elegant clothes and proper shoes after 18:30. Men need long trousers and closed shoes, and sleeveless shirts are out all day.</li>
          <li>It does not take reservations. Under-20s may be inside only before 19:30.</li>
          <li>Buddha & Pals fills up on Friday and Saturday. Time Out says to book.</li>
          <li>Elsewhere, neat and casual is a safe choice. See <A href="/thailand/nightlife-dress-code/">dress codes and ID</A>.</li>
        </Bullets>
        <p>
          We do not list a cover charge, because the two bar websites we read did not state one. Ask at the door if there is a music charge or a
          minimum spend. <A href="/thailand/corkage-minimum-spend/">What “++” and minimum spend mean</A>.
        </p>
      </Section>

      <Section title="Getting home after the last set">
        <Bullets>
          <li><strong>Chinatown bars:</strong> the last MRT from Wat Mangkon towards Si Lom and Sukhumvit is at 23:28. That means the early set only.</li>
          <li><strong>Saxophone:</strong> BTS Victory Monument is close by, but the last trains are around midnight. For the final set, plan a car.</li>
          <li><strong>Sukhumvit 31 and Thong Lo:</strong> a short ride from most Sukhumvit hotels.</li>
        </Bullets>
        <p>Times by station: <A href="/bangkok/last-train-getting-back/">last BTS</A> and <A href="/bangkok/mrt-last-train/">last MRT</A>.</p>
      </Section>

      <BookingBox
        title="More for the evening"
        items={[
          { label: "Chao Phraya dinner cruises", link: "dinnerCruise" },
          { label: "Bangkok hotels", link: "hotelBangkok" },
        ]}
      />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "http://www.saxophonepub.com/", label: "Saxophone Pub", note: "The nightly schedule from 29 December 2026 to 4 January 2027, with three set times each night." },
          { href: "https://www.mandarinoriental.com/en/bangkok/chao-phraya-river/dine/the-bamboo-bar", label: "Mandarin Oriental: The Bamboo Bar", note: "Opening hours, music times, dress code, no reservations, and the under-20 rule." },
          { href: "https://www.timeout.com/bangkok/music/the-best-jazz-venues-in-the-city", label: "Time Out Bangkok: 15 best jazz venues (24 March 2026)", note: "Hours, closing days and descriptions for the other six bars." },
        ]}
      >
        <p>
          For six bars the hours come from Time Out only. Small bars change days, and some close for private events or holidays. Check their
          own page before you cross the city.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Where can I hear live jazz in Bangkok tonight?", a: "Saxophone, The Bamboo Bar, Buddha & Pals and Alonetogether are listed as open every night. Brown Sugar, Foojohn, Blue Bird and Smalls close on Monday or Tuesday or both." },
          { q: "What time does live music start at Saxophone Bangkok?", a: "Its schedule shows the first set at 19:30, the main band at 21:00 and a late band at midnight, finishing at 01:30." },
          { q: "Is there a dress code at The Bamboo Bar?", a: "Yes. After 18:30 the hotel asks for elegant clothes and proper shoes. Men need long trousers and closed shoes." },
          { q: "Which Bangkok jazz bars are closed on Monday?", a: "Of the eight here, Brown Sugar and Foojohn. Foojohn is closed on Tuesday as well." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/late-night-food/", label: "Food open after midnight in Bangkok" },
          { href: "/bangkok/design-week-2027/", label: "Bangkok Design Week 2027" },
          { href: "/bangkok/bar-types/", label: "Types of bars" },
          { href: "/bangkok/rooftop-bars/", label: "Rooftop bars" },
          { href: "/bangkok/chinatown-hotels/", label: "Chinatown hotels" },
          { href: "/bangkok/areas/rca-thonglor/", label: "RCA and Thong Lo" },
          { href: "/chiang-mai/old-city-nightlife/", label: "Live music in Chiang Mai" },
        ]}
      />
    </PageShell>
  );
}
