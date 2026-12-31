import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok to Chiang Mai Night Train: Times, Beds and Fares",
  "Four trains with beds run from Bangkok to Chiang Mai. Departure times, lower and upper berth fares from the State Railway’s timetable, and which to book.",
  "/chiang-mai/bangkok-to-chiang-mai-night-train/",
);

export default function BangkokChiangMaiNightTrainPage() {
  return (
    <PageShell
      path="/chiang-mai/bangkok-to-chiang-mai-night-train/"
      title="Bangkok to Chiang Mai Night Train: Times, Beds and Fares"
      opening="Book train 9 if you can: it leaves Bangkok at 18:40, reaches Chiang Mai at 07:15 and has the newest sleeper carriages, from 938 THB for an upper berth. Train 13, at 20:05, is the cheaper classic sleeper from 768 THB. Both leave from Krung Thep Aphiwat station, not the old Hua Lamphong."
      lead="Times and fares are from the State Railway of Thailand’s online timetable. It calls its fares estimates, so the price you pay is the one D-Ticket shows at checkout."
    >
      <Section title="The four trains with beds">
        <PriceTable
          caption="Trains with sleeper berths, Krung Thep Aphiwat to Chiang Mai"
          headers={["Train", "Leaves", "Arrives", "Second class: upper / lower", "First class: upper / lower"]}
          rows={[
            ["109 Rapid", "14:15", "04:00", "688 / 758 THB", "None"],
            ["9 Special Express", "18:40", "07:15", "938 / 1,038 THB", "1,446 / 1,646 THB"],
            ["13 Special Express", "20:05", "08:45", "768 / 838 THB", "1,246 / 1,446 THB"],
            ["51 Express", "22:30", "11:40", "748 / 818 THB", "None"],
          ]}
        />
        <p>
          A fifth train, number 7, leaves at 07:30 and arrives at 17:50 for 558 THB. It has seats only and uses up your
          day. The distance is 744 km by any of them.
        </p>
      </Section>
      <Section title="Which one to pick">
        <Bullets>
          <li><strong>Train 9</strong> for comfort. It is made up entirely of sleeper carriages, with sockets, touch screens and room for big suitcases. You arrive in time for breakfast.</li>
          <li><strong>Train 13</strong> for value. The berths are older but do the same job, the lower one is 200 THB cheaper than on train 9, and you get dinner in Bangkok first.</li>
          <li><strong>Train 51</strong> after a last evening out. It leaves at 22:30 and gives you daylight through the hills, but you lose the next morning.</li>
          <li><strong>Train 109</strong> only if the rest are full. It arrives at 04:00, long before any hotel lets you in.</li>
        </Bullets>
        <p>
          Trains 13, 51 and 109 also carry fan-cooled seats, and the cheapest tickets on them are for those. If a price
          looks too good, read the class line before paying: 310 THB on train 13 is a third-class seat for more than
          twelve hours.
        </p>
      </Section>
      <Section title="Upper or lower, first or second">
        <p>
          In second class the beds run along an open carriage, one above the other. The lower berth costs 70 to 100 THB
          more and is worth it if you are tall, travel with a child or get up at night.
        </p>
        <p>
          First class is a cabin with two beds. Alone, you either share it with a stranger or pay for the whole cabin:
          2,446 THB on train 9 and 1,946 THB on train 13. For two people the two berths on train 9 come to 3,092 THB, or
          2,076 THB for two lower berths in second class. The 1,016 THB between them buys you a door that shuts.
        </p>
        <p>
          Set that against a plane ticket plus a hotel night. The train does the job of both, and it ends in town
          instead of at an airport.
        </p>
      </Section>
      <Section title="How to book">
        <Bullets>
          <li>Go to dticket.railway.co.th, the State Railway’s own ticket site, and switch it to English.</li>
          <li>Enter Krung Thep Aphiwat and Chiang Mai. “Bangkok” on its own can bring up the old station.</li>
          <li>Pick the train by number, then the carriage, then the berth on the plan.</li>
          <li>Type the name and passport number of every traveller as they appear in the passport. The site asks for both.</li>
          <li>Save the ticket as a file on your phone, in case the station has no signal.</li>
        </Bullets>
        <p>
          Book early. D-Ticket’s terms still say up to 180 days ahead, while The Thaiger has reported that the railway cut
          this to 90. Work with 90: for a train on 10 April, start looking on 10 January. The site stops selling three
          hours before departure.
        </p>
        <p>
          Changing a ticket costs a share of the fare, and the share grows as the date gets closer: 20% three days
          before, 30% two days before and 50% the day before.
        </p>
      </Section>
      <Section title="On the night">
        <p>
          The station is on the MRT Blue Line at Bang Sue and on the Red Line. It is large, so be inside 45 minutes early
          and look for your gate on the board. If you come from dinner in town, allow for the evening rush: an 18:40
          train means leaving Sukhumvit by about 17:00.
        </p>
        <p>
          Bring a jumper, because the air-conditioning runs all night, along with water and earplugs. Buy food before
          boarding. Do not book a morning tour on the day you arrive; the times above are the timetable, and trains can
          be late. Once you are in, our <A href="/chiang-mai/first-night/">first night in Chiang Mai</A> page picks up
          from there.
        </p>
      </Section>
      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://www.railway.co.th/SRTTimetable/StationList", label: "State Railway of Thailand: timetable", note: "Searched Krung Thep Aphiwat to Chiang Mai; times, carriages and berth fares for trains 7, 9, 13, 51 and 109." },
          { href: "https://dticket.railway.co.th/DTicketPublicWeb/home/Home", label: "State Railway of Thailand: D-Ticket", note: "Booking terms: advance period, passenger details and change fees." },
          { href: "https://thethaiger.com/news/national/srt-shortens-train-ticket-booking-period-from-180-days-to-90-days", label: "The Thaiger: booking period", note: "News report that the booking period went from 180 to 90 days." },
        ]}
      >
        <p>Not checked: free berths on any date, punctuality, and what is sold to eat on board.</p>
      </Sources>
      <FaqList
        items={[
          { q: "What time does the night train to Chiang Mai leave Bangkok?", a: "18:40 for train 9, 20:05 for train 13 and 22:30 for train 51. Train 109 leaves at 14:15 and also has beds." },
          { q: "How much is a sleeper to Chiang Mai?", a: "From 688 THB for an upper berth on train 109 to 1,646 THB for a lower first-class berth on train 9. Second class on train 9 is 938 THB upper and 1,038 THB lower." },
          { q: "Which station does it leave from?", a: "Krung Thep Aphiwat, at Bang Sue on the MRT Blue Line. It does not leave from Hua Lamphong." },
        ]}
      />
      <Related
        links={[
          { href: "/koh-samui/bangkok-to-samui-overnight-train/", label: "Bangkok to Koh Samui overnight" },
          { href: "/chiang-mai/first-night/", label: "Your first night in Chiang Mai" },
          { href: "/chiang-mai/first-timer/", label: "Chiang Mai for first-timers" },
          { href: "/chiang-mai/where-to-stay/", label: "Where to stay in Chiang Mai" },
        ]}
      />
    </PageShell>
  );
}
