import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Phuket Smart Bus: Last Bus From Patong, Kata and the Airport",
  "Last Phuket Smart Bus by stop: Patong to Kata and Rawai 01:00, Patong to the airport 20:20, Patong to Phuket Town 21:00, airport 23:30. Fares and payment.",
  "/phuket/smart-bus-last-bus/",
);

export default function PhuketSmartBusLastBusPage() {
  return (
    <PageShell
      path="/phuket/smart-bus-last-bus/"
      title="Phuket Smart Bus: The Last Bus From Patong, Kata and the Airport"
      opening="It depends on which way you are going. From Patong, the last Smart Bus south to Karon, Kata and Rawai is timetabled for 01:00. The last one north to the airport is at 20:20, and the last one to Phuket Town is at 21:00. From the airport, the last bus leaves at 23:30 and reaches Patong at about 01:00."
      lead="So the bus can take you home to Kata after a night on Bangla Road, but it cannot take you from Kata to Patong late, and it cannot take you to a late flight."
    >
      <Section title="Last bus by stop">
        <PriceTable
          caption="Last Phuket Smart Bus departures"
          headers={["From", "Going to", "Last bus", "Gets there"]}
          rows={[
            ["Phuket Airport", "Patong", "23:30", "01:00"],
            ["Phuket Airport", "Kata Palm / Rawai Beach", "23:30", "01:27 / 01:50"],
            ["Patong (PEA stop)", "Karon, Kata, Rawai", "01:00, the one before is 00:15", "Kata Palm 01:27, Rawai 01:50"],
            ["Patong (Bangla Police Box)", "Phuket Airport", "20:20", "21:52"],
            ["Patong Beach bus stop", "Phuket Town, Bus Terminal 1", "21:00", "22:10"],
            ["Phuket Town, Bus Terminal 1", "Patong Beach", "20:00", "21:00"],
            ["Rawai Beach", "Patong / Airport", "19:30", "20:20 / 21:52"],
            ["Kata Palm", "Patong / Airport", "19:57", "20:20 / 21:52"],
            ["Karon Circle", "Patong / Airport", "20:07", "20:20 / 21:52"],
          ]}
        />
        <p className="mt-3">
          The airport line’s timetable is dated 16 January 2026 and the town line’s 15 January 2026.
          Both were still on the operator’s site on 28 December 2026. It says times are approximate
          and move with traffic, so be at the stop early for a last bus.
        </p>
      </Section>

      <Section title="What that means for a night out">
        <Bullets>
          <li>
            <strong>Staying in Karon or Kata, night in Patong:</strong> go over by 20:00, because the
            last bus towards Patong passes Kata Palm at 19:57. Coming back, you have the 00:15 and the
            01:00. Miss the 01:00 and it is a taxi or an app car.
          </li>
          <li>
            <strong>Staying in Phuket Town:</strong> the last bus back leaves Patong Beach at 21:00.
            That suits dinner and sunset, not Bangla Road.
          </li>
          <li>
            <strong>Flying out late:</strong> the 20:20 from Patong gets to the airport at about 21:52.
            For a flight around midnight that is tight. For anything later than the 20:20, book a car.
          </li>
          <li>
            <strong>Landing late:</strong> the 23:30 is the last one. If your plane lands after about
            22:30, do not count on it.
          </li>
        </Bullets>
      </Section>

      <Section title="Two different stops in Patong">
        <p>
          The timetable names different Patong stops for each direction. Buses heading south to Kata and
          Rawai use the stop called PEA Patong. Buses heading to the airport use Bangla Police Box. The
          Phuket Town bus has its own stop, Patong Beach. Look yours up on the operator’s live map
          before the last bus of the night, not at 00:55.
        </p>
      </Section>

      <Section title="Fares and how to pay">
        <Bullets>
          <li>Airport, Patong and Rawai line: 100 THB flat, however far you ride.</li>
          <li>Phuket Town and Patong line: 50 THB.</li>
          <li>Tap a contactless Visa, Mastercard or JCB. Apple Pay and Google Pay work too.</li>
          <li>Cash is accepted, and the operator asks for the exact fare. The on-board QR code needs a Thai banking app.</li>
          <li>Children under 6 ride free with a paying adult. Visitors and locals pay the same.</li>
        </Bullets>
      </Section>

      <Section title="If you miss it">
        <p>
          Check the live map first: a bus running late may still be on its way. The operator’s phone
          number is 086 306 1257. After that it is a taxi, or a car booked in an app so you see the price
          before you get in. What those cost is on <A href="/phuket/getting-around/">getting around Phuket at night</A>{" "}
          and, for the airport, on <A href="/phuket/airport-to-patong-taxi-price/">airport to Patong prices</A>.
        </p>
      </Section>

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://phuketsmartbus.com/timetable", label: "Phuket Smart Bus: timetable", note: "All departure times above, read from the operator’s timetable images." },
          { href: "https://phuketsmartbus.com/payment", label: "Phuket Smart Bus: payment", note: "Fares, cards, cash, QR and children." },
        ]}
      >
        <p>
          We read the timetables. We did not ride the last buses. The site does not say whether times change
          on public holidays.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What time is the last bus from Patong to Kata?", a: "01:00 from the PEA Patong stop, reaching Kata Palm at about 01:27. The one before it is at 00:15." },
          { q: "What time is the last Smart Bus from Patong to Phuket airport?", a: "20:20 from the Bangla Police Box stop, reaching the airport at about 21:52." },
          { q: "What time is the last bus from Phuket airport to Patong?", a: "23:30, reaching Patong at about 01:00. The one before it leaves at 22:40." },
          { q: "Is there a night bus from Patong to Phuket Town?", a: "No. The last one leaves Patong Beach at 21:00." },
        ]}
      />
      <Related
        links={[
          { href: "/phuket/bangkok-to-phuket-overnight/", label: "Bangkok to Phuket overnight" },
          { href: "/phuket/getting-around/", label: "Getting around Phuket at night" },
          { href: "/phuket/airport-to-patong-taxi-price/", label: "Airport to Patong prices" },
          { href: "/phuket/kata-karon-hotels/", label: "Kata and Karon hotels" },
        ]}
      />
    </PageShell>
  );
}
