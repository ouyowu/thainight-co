import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Chiang Mai Airport Late at Night: Taxi, Grab and the Last Bus",
  "Landing at Chiang Mai airport in the evening? The city bus stops around 18:00 to 18:30. What a taxi or Grab costs into the Old City and Nimman, and what to do at midnight.",
  "/chiang-mai/airport-late-arrival/",
);

export default function ChiangMaiAirportLateArrivalPage() {
  return (
    <PageShell
      path="/chiang-mai/airport-late-arrival/"
      title="Landing at Chiang Mai Airport Late: How to Get Into Town"
      opening="After about 18:30, take a taxi from the airport counter or a Grab. Both cost roughly 150 to 200 THB to the Old City, Nimman or the Night Bazaar, and the ride is short because the airport is only about 5 km from the Old City. The 50 THB city bus is not an option at night: guides that checked it this year put the last one at about 18:00 to 18:30."
      lead="The airport publishes no taxi tariff and no last-bus time, so those figures come from recent local guides, not from the airport. Treat them as a guide price and agree the fare before you get in."
    >
      <Section title="What runs at what time">
        <PriceTable
          caption="Getting from Chiang Mai airport to the centre"
          headers={["You land", "Bus", "Taxi or Grab", "Our pick"]}
          rows={[
            ["Before 17:00", "About hourly, 50 THB", "About 150–200 THB per car", "Bus if alone with a small bag"],
            ["17:00 to 18:30", "Maybe one left", "About 150–200 THB per car", "Car, unless a bus is standing there"],
            ["18:30 to midnight", "None", "About 150–200 THB per car", "Taxi counter or Grab"],
            ["After midnight", "None", "Grab can quote 250–300 THB", "Compare counter and app"],
          ]}
        />
        <p>
          The airport lists its Grab pick-up point as open 24 hours. It gives no hours for the taxi counters, so
          if your flight is badly delayed, have the Grab app set up as your second option.
        </p>
      </Section>

      <Section title="The taxi counter">
        <p>
          This is the simplest choice with no data and no app. Walk to a taxi counter in the arrivals hall, say
          the name of your hotel, and a driver takes you to the car. Two 2026 guides give the same prices: about
          150 THB for a normal car to the Old City or Nimman, and about 200 THB for a larger one or a place a
          little further out.
        </p>
        <Bullets>
          <li>The price is for the car, not per person. Two people pay about 75 THB each.</li>
          <li>Have cash. One guide says drivers do not take cards.</li>
          <li>Metered taxis have separate counters. With the 50 THB airport surcharge they come to about the same.</li>
          <li>Ignore anyone who walks up to you in the hall with an offer.</li>
        </Bullets>
      </Section>

      <Section title="Grab and Bolt">
        <p>
          The airport names Grab on its own transport page and says you must use the marked pick-up points; its
          listing puts one at the domestic car park. The app shows the fare before you confirm. A guide that
          tracked prices this year says 120 to 220 THB is usual to the Old City or Nimman, and 250 to 300 THB is
          normal late at night and during festivals.
        </p>
        <p>
          Bolt is often cheaper in town, but it has no marked pick-up point at the terminal, so the driver may
          ask you to walk. With luggage at night, that is a poor way to save 30 THB. Both apps need data: sort out
          an <A href="/thailand/esim-for-tourists/">eSIM</A> before you fly, or use the airport Wi-Fi before you
          step outside.
        </p>
      </Section>

      <Section title="Why the bus will not help at night">
        <p>
          The airport’s page for the RTC Chiang Mai City Bus lists Line 24, a loop in both directions from Door 1,
          at 50 THB for any distance. It passes Chiang Mai Gate, the Night Bazaar, Tha Phae Gate and Nimman. The
          page gives no last departure.
        </p>
        <Bullets>
          <li>A guide updated for 2026 says the line was suspended in July 2026, came back on 31 August 2026 and runs from about 07:00 to 18:30, roughly once an hour.</li>
          <li>A timetable from June 2025 shows last departures from the airport at 18:00 one way round and 18:10 the other.</li>
          <li>A large suitcase may cost 30 THB extra, two guides say.</li>
        </Bullets>
        <p>
          If you land at 17:30 with a checked bag, you could easily miss it. Look at the stop on your way out; if
          no bus is there, go back in to the taxi counter.
        </p>
      </Section>

      <Section title="Is the bus worth it before 18:00?">
        <p>
          Do the sum with your own group. The car is one price; the bus is per head.
        </p>
        <PriceTable
          caption="Bus against a 150 THB taxi, by our own arithmetic"
          headers={["Travellers", "Bus", "Taxi", "Bus saves"]}
          rows={[
            ["1", "50 THB", "150 THB", "100 THB"],
            ["2", "100 THB", "150 THB", "50 THB"],
            ["3", "150 THB", "150 THB", "Nothing"],
          ]}
        />
        <p>From three people up, the taxi costs the same or less and goes to the door.</p>
      </Section>

      <Section title="Step by step for a late flight">
        <Bullets>
          <li>Before you fly, message the hotel with your flight number and ask when the front desk closes. Small guesthouses may not have anyone up at 01:00.</li>
          <li>Save the hotel’s name and address in Thai as a screenshot.</li>
          <li>Take out cash in the arrivals hall. You need about 200 THB for the ride.</li>
          <li>Open Grab and look at the quote. If it is over about 200 THB, ask the taxi counter first.</li>
          <li>Agree the total, then get in. If you use Grab, check the plate against the app.</li>
        </Bullets>
        <p>
          Hungry when you land? See <A href="/chiang-mai/first-night/">your first night in Chiang Mai</A>. Choosing an
          area is easier with <A href="/chiang-mai/where-to-stay/">where to stay in Chiang Mai</A>.
        </p>
      </Section>

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://chiangmai.airportthai.co.th/service/transportation/detail/139?lang=en", label: "Chiang Mai International Airport: RTC Chiang Mai City Bus", note: "50 THB flat fare, Line 24 stops both ways round, Door 1. No last departure given." },
          { href: "https://chiangmai.airportthai.co.th/service/transportation/detail/138?lang=en", label: "Chiang Mai International Airport: Grab", note: "Marked pick-up and drop-off points; listed as 24 hours." },
          { href: "https://www.cityglide.co.th/blog/chiang-mai-airport-to-city", label: "CityGlide: Chiang Mai airport to city (2026)", note: "Not official. Taxi, Grab and late-night prices; the bus suspension and return; hours of about 07:00 to 18:30." },
          { href: "https://passportandstamps.com/chiang-mai-airport-to-city/", label: "Passport and Stamps: airport to city (2026)", note: "Not official. 150 THB and 200 THB counter fares, about 5 km to the Old City. It still gives an older 30 THB bus fare." },
          { href: "https://thaiest.com/blog/chiang-mai-airport-bus", label: "Thaiest: Chiang Mai airport bus", note: "Not official. June 2025 timetable with last departures at 18:00 and 18:10; luggage fee." },
        ]}
      >
        <p>
          Not confirmed: an official taxi tariff, the taxi counters’ closing time and today’s exact last bus. We
          did not find any of the three on the airport’s site.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What time is the last bus from Chiang Mai airport?", a: "About 18:00 to 18:30, according to recent guides. The airport’s own page gives the 50 THB fare but no last departure." },
          { q: "How much is a taxi from Chiang Mai airport to the Old City?", a: "About 150 THB per car from the airport counter, or about 200 THB for a larger car. The airport publishes no official tariff." },
          { q: "Can I get a Grab at Chiang Mai airport at night?", a: "Yes. The airport lists its Grab pick-up point as open 24 hours. Late quotes of 250 to 300 THB are normal, one guide says." },
        ]}
      />
      <Related
        links={[
          { href: "/thailand/arrival-card-tdac/", label: "Arrival card (TDAC): it is free" },
          { href: "/chiang-mai/first-night/", label: "Your first night in Chiang Mai" },
          { href: "/chiang-mai/where-to-stay/", label: "Where to stay in Chiang Mai" },
          { href: "/chiang-mai/bangkok-to-chiang-mai-night-train/", label: "Night train from Bangkok" },
          { href: "/chiang-mai/night-markets/", label: "Chiang Mai night markets" },
        ]}
      />
    </PageShell>
  );
}
