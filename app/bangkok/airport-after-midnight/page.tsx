import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Landing in Bangkok After Midnight: Taxi, Last Train, What to Do",
  "Landing late at Suvarnabhumi or Don Mueang? The trains stop at about midnight. When your plane must land to catch one, what a night taxi costs, and when to sleep by the airport.",
  "/bangkok/airport-after-midnight/",
);

export default function AirportAfterMidnightPage() {
  return (
    <PageShell
      path="/bangkok/airport-after-midnight/"
      title="Landing in Bangkok After Midnight: How to Get to Your Hotel"
      opening="After midnight, take a metered taxi or a Grab. Both run 24 hours at Suvarnabhumi. The Airport Rail Link stops at midnight, and the Red Line from Don Mueang stops at about the same time. A taxi to Sukhumvit comes to about 400–700 THB from Suvarnabhumi and about 220–400 THB plus tolls from Don Mueang."
      lead="To use the train from Suvarnabhumi, land by about 22:00. The last train is not the real limit: the BTS or MRT you change to closes too. From Phetchaburi, the MRT stop beside Makkasan, the last train towards Sukhumvit is at 23:56."
    >
      <Section title="By landing time, at Suvarnabhumi">
        <PriceTable
          caption="Our plan, with bags and immigration"
          headers={["You land", "Do this", "Why"]}
          rows={[
            ["Before 22:00", "Rail Link, then BTS or MRT", "Time to be on a train by about 23:15"],
            ["22:00 to 23:00", "Rail Link only if you are quick; otherwise a taxi", "The change at Phaya Thai or Makkasan is the weak point"],
            ["After 23:00", "Taxi or Grab", "You may walk out as the last train leaves"],
            ["After about 03:30", "Taxi, or wait for the 05:30 train", "Two hours of waiting saves a few hundred baht"],
          ]}
        />
        <p>
          This is arithmetic, not a promise. We allow an hour or so from landing to the platform, about half an hour on the train, and
          some minutes to change. The queue at immigration can break any plan. BTS last trains by station are on{" "}
          <A href="/bangkok/last-train-getting-back/">getting back at night</A>.
        </p>
      </Section>

      <Section title="What still runs, airport by airport">
        <PriceTable
          caption="Hours from the airport and operators unless noted"
          headers={["", "Suvarnabhumi (BKK)", "Don Mueang (DMK)"]}
          rows={[
            ["Train", "Rail Link 05:30–24:00", "Red Line; the last train leaves Rangsit, up the line, at 00:00 (guide). Time at Don Mueang not confirmed"],
            ["Taxi", "24 hours, Level 1, gates 4 to 7", "Public taxi queue"],
            ["Grab", "24 hours, Level 1, gate 4", "Follow the pick-up point in the app"],
            ["City bus", "S6 to Krung Thep Aphiwat until 24:00; S1 to Khao San only until 20:00", "Not checked at night"],
            ["Between the two airports", "Free shuttle 05:00–24:00, for people with a connecting flight", "Same shuttle"],
          ]}
        />
      </Section>

      <Section title="What the night taxi costs">
        <Bullets>
          <li><strong>Suvarnabhumi to Sukhumvit:</strong> about 400–700 THB with the 50 THB airport surcharge and tolls. Our <A href="/bangkok/airport-to-sukhumvit-taxi-price/">price page</A> shows how that is worked out.</li>
          <li><strong>Don Mueang to Sukhumvit:</strong> about 220–400 THB with the surcharge, before tolls. Details are on <A href="/bangkok/don-mueang-to-sukhumvit-taxi-price/">this page</A>.</li>
          <li><strong>Tolls are optional late at night.</strong> With empty roads, ask to go without the expressway. You save the toll and lose little time.</li>
          <li><strong>No night rate.</strong> The meter is the meter. If a driver quotes a flat price because it is late, take the next car.</li>
        </Bullets>
        <p>Have small notes ready. A driver at 01:00 may not have change for 1,000 THB.</p>
      </Section>

      <Section title="Before you fly">
        <Bullets>
          <li>Tell the hotel your real arrival time, in writing. Say you will arrive after midnight and on which date. A guest who has not shown up by midnight can be marked as a no-show.</li>
          <li>Book from the night before. If you land at 01:00 on the 5th, you need the room from the 4th.</li>
          <li>Save the hotel’s name in Thai and its phone number.</li>
          <li>Sort out data. An <A href="/thailand/esim-for-tourists/">eSIM</A> set up at home works when the SIM counters are busy.</li>
        </Bullets>
      </Section>

      <Section title="When to sleep near the airport">
        <p>
          It is worth it if you land after about 02:00 and fly on in the morning, or if a first night in the city would only be four
          hours long. It is not worth it if you are staying in Bangkok anyway: at 02:00 the road is as empty as it gets.
          Check that the hotel’s airport van runs at that hour before you pay for it.
        </p>
      </Section>

      <BookingBox
        title="Arrange it before you land"
        items={[
          { label: "Bangkok hotels", link: "hotelBangkok" },
          { label: "Thailand eSIM", link: "esim" },
        ]}
      />

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://suvarnabhumi.airportthai.co.th/service/airport-guide/detail/Transportation_BKK", label: "Suvarnabhumi Airport: ways to transport to and from the airport", note: "24-hour taxis and Grab with their gates, Rail Link 05:30–24:00, bus hours, and the free shuttle to Don Mueang." },
          { href: "https://en.thairath.co.th/news/society/2948045", label: "Thairath: Airport Rail Link service, July 2026", note: "Last trains leave Phaya Thai and Suvarnabhumi at 24:00." },
          { href: "https://thaiest.com/thailand/bangkok/srt-red-line", label: "Thaiest: SRT Red Line", note: "A guide’s times: last trains from Krung Thep Aphiwat and Rangsit at 00:00." },
        ]}
      >
        <p>Not confirmed: the exact minute the last Red Line train calls at Don Mueang, and how long immigration takes on your night.</p>
      </Sources>

      <FaqList
        items={[
          { q: "Is there a train from Suvarnabhumi after midnight?", a: "No. The Airport Rail Link runs 05:30 to 24:00. After that use a metered taxi or Grab, both available 24 hours." },
          { q: "How much is a taxi from Suvarnabhumi at night?", a: "About 400–700 THB to Sukhumvit, including the 50 THB airport surcharge and tolls. The meter has no night rate." },
          { q: "What is the latest I can land and still take the train?", a: "Plan on 22:00 if you need to change to the BTS or MRT. Later than that depends on how fast immigration and bags are." },
          { q: "Is there a free bus between Suvarnabhumi and Don Mueang?", a: "Yes, from 05:00 to 24:00, every 30 minutes, for passengers who can show an onward flight and a passport." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/arrival-card-tdac/", label: "Arrival card (TDAC): it is free" },
          { href: "/bangkok/airport/", label: "Bangkok airports to the city" },
          { href: "/bangkok/airport-to-sukhumvit-taxi-price/", label: "Suvarnabhumi taxi price" },
          { href: "/bangkok/don-mueang-to-sukhumvit-taxi-price/", label: "Don Mueang taxi price" },
          { href: "/bangkok/last-train-getting-back/", label: "Last BTS train" },
          { href: "/chiang-mai/airport-late-arrival/", label: "Landing late in Chiang Mai" },
          { href: "/bangkok/hotels-nana-asok/", label: "Sukhumvit hotels" },
          { href: "/bangkok/early-flight-first-train/", label: "Early flight: first train or taxi" },
        ]}
      />
    </PageShell>
  );
}
