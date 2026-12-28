import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Early Flight From Bangkok: First Train or Night Taxi?",
  "The first trains to Suvarnabhumi and Don Mueang, the earliest flight each one can catch from Sukhumvit, and when you need a taxi after a night out.",
  "/bangkok/early-flight-first-train/",
);

const HOUR = 44;
const at = (hours: number) => 20 + (hours - 3) * HOUR;

export default function EarlyFlightPage() {
  return (
    <PageShell
      path="/bangkok/early-flight-first-train/"
      title="Early Flight From Bangkok: First Train or Night Taxi?"
      opening="For an international flight that leaves Suvarnabhumi before about 09:00, book a car. The Airport Rail Link starts at 05:30, and from Sukhumvit you cannot reach it any earlier than the first MRT, at 05:58. That puts you at the airport around 06:50, which suits a flight at about 10:00 or later."
      lead="From Don Mueang the sum is similar. From Sukhumvit by MRT and Red Line you arrive a little after 07:00, so a domestic flight needs to leave after about 09:15."
    >
      <Diagram
        title="Getting from Sukhumvit to the airports between 03:00 and 10:00"
        desc="Taxis and Grab run all night. The Red Line starts at 05:00, the Airport Rail Link at 05:30 and the MRT at Sukhumvit at 05:58. Leaving Sukhumvit by the first MRT, you reach Suvarnabhumi at about 06:50 and Don Mueang at about 07:05."
        height={286}
        caption="First trains on an ordinary day. Arrival times are our estimate, with time to walk and wait."
      >
        {[3, 4, 5, 6, 7, 8, 9, 10].map((h) => (
          <g key={h}>
            <path d={`M${at(h)} 30V258`} stroke="var(--line)" strokeWidth={1} />
            <T x={at(h)} y={20} lines={String(h).padStart(2, "0")} size={12} ink="muted" anchor="middle" />
          </g>
        ))}
        <Box x={at(3)} y={40} w={at(10) - at(3)} h={28} tone="yellow" />
        <T x={at(3) + 8} y={59} lines="Taxi or Grab: all night" bold ink="dark" />
        <Box x={at(5)} y={80} w={at(10) - at(5)} h={28} tone="green" />
        <T x={at(5) + 8} y={99} lines="Red Line from 05:00" bold />
        <Box x={at(5.5)} y={120} w={at(10) - at(5.5)} h={28} tone="green" />
        <T x={at(5.5) + 8} y={139} lines="Rail Link from 05:30" bold />
        <Box x={at(5.97)} y={160} w={at(10) - at(5.97)} h={28} tone="green" />
        <T x={at(5.97) + 8} y={179} lines="MRT Sukhumvit 05:58" bold />
        <circle cx={at(6.83)} cy={214} r={6} fill="var(--accent)" />
        <T x={at(6.83) + 12} y={218} lines="Suvarnabhumi, 06:50" />
        <circle cx={at(7.08)} cy={242} r={6} fill="var(--accent)" />
        <T x={at(7.08) + 12} y={246} lines="Don Mueang, 07:05" />
        <T x={20} y={218} lines="By first MRT," size={12} ink="muted" />
        <T x={20} y={234} lines="you arrive:" size={12} ink="muted" />
        <T x={180} y={278} lines="Hour of the morning" size={12} ink="muted" anchor="middle" />
      </Diagram>

      <Section title="Suvarnabhumi, by departure time">
        <PriceTable
          caption="International flights from Suvarnabhumi, planning to arrive three hours early"
          headers={["Flight leaves", "Be there by", "How"]}
          rows={[
            ["Before 09:00", "Before 06:00", "Taxi or Grab. No train is early enough"],
            ["09:00 to 10:00", "06:00 to 07:00", "Train only if you sleep beside Phaya Thai, Makkasan or another Rail Link station. Otherwise a car"],
            ["10:00 or later", "07:00", "MRT to Phetchaburi, walk to Makkasan, then Rail Link"],
          ]}
        />
        <p>
          The airport has told international passengers to come three hours ahead. That advice was given during building work, so treat it as
          the safe side. Your airline’s bag-drop closing time is the one that counts.
        </p>
        <p>
          One guide says the first Rail Link train now leaves at 05:10 or 05:15. The airport’s own page still says 05:30, so do not plan
          a flight around the earlier time.
        </p>
      </Section>

      <Section title="How we get 06:50">
        <Bullets>
          <li><strong>05:58:</strong> first MRT from Sukhumvit towards Phra Ram 9. Phetchaburi is one stop, about two minutes.</li>
          <li><strong>06:00 to 06:10:</strong> walk to Makkasan, the Rail Link station next door.</li>
          <li><strong>Up to 12 minutes:</strong> the wait. Trains are less frequent early in the morning and at weekends.</li>
          <li><strong>Under 30 minutes:</strong> the ride. The whole line from Phaya Thai takes less than that.</li>
        </Bullets>
        <p>From Si Lom the first train that way is at 05:57 and needs about eight minutes more, so add a little.</p>
      </Section>

      <Section title="Don Mueang">
        <p>
          The Red Line runs from 05:00, and the station joins the terminal by a covered walkway. The catch is getting to it. The first MRT
          from Sukhumvit takes about 23 minutes to Bang Sue, the stop under Krung Thep Aphiwat station. Then you change, wait up to 15 minutes, and ride for about 20.
        </p>
        <Bullets>
          <li>Flight before about 09:00: take a car.</li>
          <li>Flight after about 09:15, domestic, with a bag allowance of two hours: the train works.</li>
          <li>Staying beside Krung Thep Aphiwat: the 05:00 train makes a 07:30 domestic flight possible.</li>
        </Bullets>
        <p>The two hours for a domestic flight is our own allowance. Use your airline’s figure if it gives one.</p>
      </Section>

      <Section title="The car at 04:00">
        <Bullets>
          <li>The meter has no night rate. Typical totals are on <A href="/bangkok/airport-to-sukhumvit-taxi-price/">the Suvarnabhumi price page</A> and <A href="/bangkok/don-mueang-to-sukhumvit-taxi-price/">the Don Mueang page</A>. The 50 THB airport surcharge is for taxis from the airport queue, not for rides to the airport.</li>
          <li>Ask the hotel desk the evening before. They can call a taxi, and they know if the street is quiet at that hour.</li>
          <li>If you use an app, open it 20 minutes before you need to go. Fewer drivers are out between the bars closing and the morning.</li>
          <li>Keep cash for the fare and any toll.</li>
        </Bullets>
      </Section>

      <Section title="Going out the night before">
        <p>
          Pack and check in online before dinner, not after. If you plan to go straight from the bar, leave your bags somewhere that will be
          open: mall counters close at 22:00 and airport counters do not. The hours are on{" "}
          <A href="/bangkok/luggage-storage-last-night/">luggage storage for your last night</A>.
        </p>
      </Section>

      <BookingBox
        title="Arrange it the day before"
        items={[
          { label: "Airport transfers", link: "klook" },
          { label: "Bangkok hotels", link: "hotelBangkok" },
        ]}
      />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://suvarnabhumi.airportthai.co.th/service/airport-guide/detail/Transportation_BKK", label: "Suvarnabhumi Airport: ways to transport to and from the airport", note: "Rail Link 05:30–24:00; taxis and Grab 24 hours; the 50 THB surcharge on taxis from the airport." },
          { href: "https://metro.bemplc.co.th/Fare-Calculation?lang=en", label: "MRT operator: first and last trains", note: "First trains from Sukhumvit (05:58) and Si Lom (05:57), and the running times between stations." },
          { href: "https://thaiest.com/thailand/bangkok/airport-rail-link", label: "Thaiest: Airport Rail Link", note: "Under 30 minutes for the whole line, how often trains run, and the 05:10 to 05:15 claim. Updated April 2026." },
          { href: "https://thaiest.com/thailand/bangkok/srt-red-line", label: "Thaiest: SRT Red Line", note: "First trains at 05:00, every 15 minutes until 06:30, and the covered walkway at Don Mueang." },
          { href: "https://www.thaitrainguide.com/timetables/red-line-rangsit/", label: "Thai Train Guide: Red Line", note: "First train 05:00; 23 minutes for the whole line to Rangsit." },
          { href: "https://thethaiger.com/news/bangkok/suvarnabhumi-airport-passengers-advised-to-arrive-3-hours-before-departure", label: "The Thaiger", note: "The three-hour advice for international passengers." },
        ]}
      >
        <p>
          Not confirmed: the first BTS train at each station. Stations open at 05:00, but the first-train table on the BTS page did not load
          for us. If you stay by the BTS, look at the board at your station the night before.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What time is the first train to Suvarnabhumi Airport?", a: "05:30 from Phaya Thai, on the Airport Rail Link. From Sukhumvit the first MRT is at 05:58, so you reach the airport at about 06:50." },
          { q: "Can I take the train for a 7 am flight from Bangkok?", a: "No. The first trains arrive too late for check-in. Take a taxi or a Grab." },
          { q: "What time is the first Red Line train to Don Mueang?", a: "05:00 from Krung Thep Aphiwat. The MRT that takes most visitors there starts later, at about 05:58 from Sukhumvit." },
          { q: "Do taxis run to the airport at 4 am?", a: "Yes. The meter price has no night rate. Ask your hotel to call one the evening before, or leave extra time for an app." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/airport-after-midnight/", label: "Landing after midnight" },
          { href: "/bangkok/luggage-storage-last-night/", label: "Luggage storage for your last night" },
          { href: "/bangkok/airport/", label: "Bangkok airports to the city" },
          { href: "/bangkok/mrt-last-train/", label: "Last MRT train" },
          { href: "/thailand/bar-closing-times/", label: "What time bars close" },
        ]}
      />
    </PageShell>
  );
}
