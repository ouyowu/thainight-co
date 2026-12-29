import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok to Pattaya Transfer – BKK, Bangkok City & U-Tapao",
  "How to reach Pattaya from Suvarnabhumi, central Bangkok and U-Tapao: bus times and fares from the operator, which terminal to choose, and late landings.",
  "/pattaya/airport/",
);

export default function PattayaAirportPage() {
  return (
    <PageShell path="/pattaya/airport/" title="Bangkok to Pattaya Transfer – BKK, City & U-Tapao">
      <p>
        Most visitors reach Pattaya by road from Bangkok Suvarnabhumi (BKK) or from the city. The
        drive is usually around two hours, longer at rush hour and on Friday evenings. Exact fares:{" "}
        <A href="/pattaya/bangkok-airport-to-pattaya-taxi-price/">airport to Pattaya taxi price 2026</A>.
      </p>

      <Section title="Buses to Pattaya, with times and fares">
        <PriceTable
          caption="Roong Reuang Coach (RRC) buses to Pattaya, read on 29 December 2026"
          headers={["From", "To", "Departures", "Fare"]}
          rows={[
            ["Suvarnabhumi, level 1, gate 8", "Jomtien terminal", "Hourly, 6:00–22:00. The 22:00 ends at North Pattaya instead", "158 THB"],
            ["Suvarnabhumi, level 1, gate 8", "North Pattaya terminal", "7:30, 9:30, 11:30, 13:30, 15:30, 17:30, 18:30", "135 THB"],
            ["Ekkamai terminal, by BTS Ekkamai", "North Pattaya terminal", "Hourly, 5:00–22:00", "144 THB"],
            ["Mo Chit 2 terminal", "North Pattaya terminal", "Hourly, 5:00–18:00", "155 THB"],
            ["Bang Na stop", "North Pattaya terminal", "Hourly, 6:30–21:30. Tickets at the counter only", "144 THB"],
          ]}
        />
        <p>
          RRC puts every trip at about two hours, depending on traffic, and asks you to be there 15 minutes early. The airport’s own page gives a
          different window for the bus, so check the board when you land: <A href="/pattaya/bangkok-airport-to-pattaya-taxi-price/">both sets of figures</A>.
        </p>
      </Section>

      <Section title="Which way, by when you land">
        <PriceTable
          caption="Choosing a transfer from Suvarnabhumi by landing time"
          headers={["You land", "Best choice", "Why"]}
          rows={[
            ["Before about 20:30", "The bus, if you have light bags", "Immigration and bags can take an hour, and the last full trip to Jomtien is 21:00"],
            ["20:30–21:00", "The 22:00 bus, or a car", "One bus left, and it ends at North Pattaya"],
            ["After 21:00", "A booked car or the taxi counter", "Miss the 22:00 and there is no RRC bus until 6:00"],
            ["Any time, three or more people", "A car", "The price is per car, so it is shared"],
          ]}
        />
        <p>The one-hour allowance is ours. Holiday queues can be longer.</p>
      </Section>

      <Section title="From Suvarnabhumi (BKK)">
        <Bullets>
          <li><strong>Airport coach</strong> — scheduled buses to Pattaya leave from the arrivals building. Confirm the drop point (North, Central or Jomtien) against your hotel.</li>
          <li><strong>Private transfer</strong> — best with luggage, a group or a late landing. Pre-book or use an official desk, not the first person in arrivals.</li>
          <li><strong>Grab</strong> — works, but it’s a long intercity ride. Check the live fare in the app.</li>
        </Bullets>
      </Section>

      <Section title="From central Bangkok">
        <Bullets>
          <li>Buses to Pattaya run from Ekkamai (Eastern) bus terminal, next to BTS Ekkamai.</li>
          <li>A private car or Grab from your hotel is simplest with bags.</li>
        </Bullets>
      </Section>

      <Section title="From U-Tapao (UTP)">
        <p>
          Closer to Pattaya than BKK. Grab or a booked transfer into Central Pattaya is the usual
          choice. No opaque fixed prices from a tout at the door.
        </p>
      </Section>

      <BookingBox
        items={[
          { label: "Book a Bangkok → Pattaya transfer", link: "transferBangkokPattaya" },
          { label: "Thailand eSIM", link: "esim" },
        ]}
      />

      <Section title="Where to get dropped">
        <p>
          Central Pattaya keeps the night simple. Walking Street is pedestrian in the evening — get
          dropped at the end and walk. The bus terminals are both outside the centre: North Pattaya is on North Pattaya Road near Sukhumvit, and
          Jomtien is on Jomtien Second Road. Choose Jomtien only if you sleep in Jomtien or the far south. Once in town, see{" "}
          <A href="/pattaya/getting-around/">getting around Pattaya</A>.
        </p>
      </Section>

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://airportpattayabus.com/airport-jomtien/", label: "RRC: Suvarnabhumi to Jomtien (in Thai)", note: "Hourly times, the 158 THB fare, gate 8 and the note about the 22:00 bus." },
          { href: "https://airportpattayabus.com/airport-pattaya/", label: "RRC: Suvarnabhumi to North Pattaya (in Thai)", note: "The seven departures and the 135 THB fare." },
          { href: "https://airportpattayabus.com/bangkok-terminal-pattaya/", label: "RRC: Bangkok terminals to Pattaya (in Thai)", note: "Ekkamai, Mo Chit 2 and Bang Na times and fares." },
        ]}
      >
        <p>
          Not confirmed: scheduled buses or fixed taxi prices from U-Tapao. The airport’s site has a public transport page, but we could not read
          a timetable from it.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What time is the last bus from Suvarnabhumi to Pattaya?", a: "RRC lists 22:00 from level 1, gate 8. That one ends at North Pattaya terminal. The last bus that goes on to Jomtien is at 21:00." },
          { q: "How much is the bus from Bangkok to Pattaya?", a: "With RRC, 144 THB from Ekkamai, 155 THB from Mo Chit 2, and 135 or 158 THB from Suvarnabhumi, depending on the terminal in Pattaya." },
          { q: "How long does it take to get to Pattaya from Bangkok airport?", a: "About two hours by bus, according to the operator. Friday evenings and holidays take longer." },
        ]}
      />

      <Related
        links={[
          { href: "/pattaya/first-timer/", label: "First-timer" },
          { href: "/pattaya/last-bus-to-bangkok/", label: "Last bus from Pattaya to Bangkok" },
          { href: "/pattaya/hotels-walking-street/", label: "Where to stay" },
          { href: "/scams/", label: "Scams" },
        ]}
      />
    </PageShell>
  );
}
