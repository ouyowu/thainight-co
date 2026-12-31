import { BookingBox } from "@/components/BookingBox";
import { Diagram } from "@/components/Diagram";
import { Evening, eveningHeight, type EveningStep } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok to Phuket Overnight: Is the Train Worth It?",
  "No train reaches Phuket. Sleep to Surat Thani, then ride a van for 4 hours 30 minutes: about 1,304 THB, arriving after lunch. Times, tickets and the way back.",
  "/phuket/bangkok-to-phuket-overnight/",
);

const trip: EveningStep[] = [
  { time: "19:50", title: "Train 85 leaves Bangkok", note: ["Krung Thep Aphiwat station"], tone: "yellow" },
  { time: "06:23", title: "Surat Thani station", note: ["In Phun Phin, 14 km from the town"] },
  { time: "09:00", title: "First van to Phuket", note: ["From Phantip’s office in town,", "then every hour until 17:00"] },
  { time: "13:30", title: "Phuket Town bus terminal", note: ["If the road is clear"], tone: "green" },
];

export default function BangkokToPhuketPage() {
  return (
    <PageShell
      path="/phuket/bangkok-to-phuket-overnight/"
      title="Bangkok to Phuket Overnight: Train, Van and What You Really Save"
      opening="No railway reaches Phuket. The overnight way is a sleeper train to Surat Thani, 19:50 to 06:23, then a van of about 4 hours 30 minutes to Phuket Town, arriving at about 13:30. It costs about 1,304 THB with a lower berth. Do it for the train, or to avoid flying. If you only want to save time, fly."
      lead="It saves a hotel night and costs you a morning. Here is the whole trip, so you can decide before you book."
    >
      <Diagram
        title="Overnight from Bangkok to Phuket by train and van"
        desc="19:50, train 85 leaves Krung Thep Aphiwat station in Bangkok. 06:23, it arrives at Surat Thani station in Phun Phin, 14 kilometres from the town. 09:00, the first Phantip van leaves the company’s office in town, then one every hour until 17:00. About 13:30, arrival at the bus terminal in Phuket Town."
        height={eveningHeight(trip)}
        caption="Train times until 14 March 2027, from Seat61. The 13:30 is our sum from a 4 hour 30 minute ride."
      >
        <Evening steps={trip} />
      </Diagram>

      <Section title="Step by step">
        <Bullets>
          <li><strong>Train:</strong> book number 85 to Surat Thani. It has first and second class air-conditioned berths. From 15 March 2027 it leaves at 19:30 and arrives at 06:00.</li>
          <li><strong>At the station:</strong> Seat61 says to walk out, turn left and look for the Phantip Travel office across the road. Phantip lists a branch at the station too. They arrange the ride to their main office in town.</li>
          <li><strong>Van:</strong> every hour from 09:00 to 17:00, about 4 hours 30 minutes, around 300 THB. A large suitcase may cost extra.</li>
          <li><strong>In Phuket:</strong> you arrive in Phuket Town, not at the beach. Ask which terminal before you get on. Seat61 says Bus Terminal 1, in the town centre, while Phantip’s own contact page gives an office at Bus Terminal 2, further out.</li>
        </Bullets>
        <p>
          Do not pre-book an early van. Seat61 advises leaving three or four hours between the train and a booked van in case the train is late. On the
          way south you can simply buy a seat when you arrive.
        </p>
      </Section>

      <Section title="Getting from Phuket Town to your hotel">
        <p>
          From Bus Terminal 1, the Phuket Smart Bus runs to Patong for 50 THB. The last one leaves at 20:00, so a van that arrives in the afternoon is fine and the
          17:00 van from Surat Thani is not. Times are on <A href="/phuket/smart-bus-last-bus/">the last Smart Bus</A>. For Kata, Karon or Bang Tao,
          plan on a car: see <A href="/phuket/getting-around/">getting around Phuket at night</A>.
        </p>
      </Section>

      <Section title="What it costs, and what it saves">
        <PriceTable
          caption="Bangkok to Phuket overnight, one adult"
          headers={["Part", "Price"]}
          rows={[
            ["Second class sleeper, upper / lower berth", "904 / 1,004 THB"],
            ["First class sleeper, upper / lower berth", "1,372 / 1,572 THB"],
            ["Van, Surat Thani town to Phuket", "About 300 THB"],
            ["Total with a second class lower berth", "About 1,304 THB"],
          ]}
        />
        <p>
          All of these are from Seat61, which also shows lower train fares elsewhere on the same page. Use the price on the booking screen. Compare the total with a flight on your date,
          including the bag fee and the ride to the airport. Often the real saving is one night’s hotel.
        </p>
      </Section>

      <Section title="Who should take which">
        <Bullets>
          <li><strong>Fly</strong> if you have less than a week, or a hotel you have already paid for that evening.</li>
          <li><strong>Take the train and van</strong> if you like trains, travel light and have nothing booked before dinner on the first day.</li>
          <li><strong>Stop on the way</strong> if you have time. Surat Thani is also the station for <A href="/koh-samui/bangkok-to-samui-overnight-train/">Koh Samui and Koh Phangan</A>, so you can see the islands first and Phuket after.</li>
          <li><strong>The direct bus</strong> needs one ticket, but Seat61 puts it at 14 to 16 hours in a seat. We did not check a timetable for it.</li>
        </Bullets>
      </Section>

      <Section title="Phuket to Bangkok overnight">
        <PriceTable
          caption="Going back: van, then sleeper"
          headers={["Van from Phuket", "Train from Surat Thani", "Arrives in Bangkok"]}
          rows={[
            ["11:00 or 12:00", "86 at 19:31", "06:10"],
            ["13:00 or 14:00", "84 at 20:23", "07:05"],
          ]}
        />
        <p>
          Those pairs are Seat61’s advice. From 15 March 2027 train 86 leaves at 19:29 and arrives at 06:05, and train 84 leaves at 21:10 and arrives
          at 07:45. Book this van in advance. It stops at Phantip’s office in town, so you still need a ride of about 14 km to the station.
        </p>
      </Section>

      <BookingBox items={[{ label: "Phuket hotels", link: "hotelPhuket" }]} />

      <Sources
        checked="31 December 2026"
        items={[
          { href: "https://www.seat61.com/Thailand.htm", label: "Seat61: trains in Thailand, with the Phuket section", note: "Train times and fares, van hours, price and journey time, which van meets which train, and the direct bus time." },
          { href: "https://www.phantiptravel.com/contact", label: "Phantip Travel: contact page", note: "Its offices at Surat Thani town, Phun Phin station and Phuket Bus Terminal 2." },
          { href: "https://www.phuketsmartbus.com/payment", label: "Phuket Smart Bus: fares", note: "50 THB between Patong and the bus terminal, read earlier in December 2026." },
        ]}
      >
        <p>
          Not confirmed: Phantip’s van times on its own site, which publishes no timetable, the terminal it uses in Phuket, and flight prices.
          Call Phantip on 077 272 230 before you rely on the first or last van.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Is there a train from Bangkok to Phuket?", a: "No. The nearest useful station is Surat Thani. From there a van takes about 4 hours 30 minutes to Phuket Town." },
          { q: "How long does it take overnight?", a: "About 17 hours 40 minutes: 19:50 from Bangkok to about 13:30 in Phuket Town, if the train is on time and you catch the first van." },
          { q: "Should I book the van to Phuket in advance?", a: "Going south, no. The train can be late, and you can buy a seat on arrival. Going north, yes." },
          { q: "Does the van go to Patong?", a: "It goes to Phuket Town. Take the Smart Bus or a car from there. Phantip may be able to drop you at a large hotel, so ask." },
        ]}
      />

      <Related
        links={[
          { href: "/phuket/first-timer/", label: "Phuket for first-timers" },
          { href: "/phuket/smart-bus-last-bus/", label: "Smart Bus: last bus" },
          { href: "/phuket/where-to-stay/", label: "Where to stay in Phuket" },
          { href: "/koh-samui/bangkok-to-samui-overnight-train/", label: "Bangkok to Koh Samui overnight" },
        ]}
      />
    </PageShell>
  );
}
