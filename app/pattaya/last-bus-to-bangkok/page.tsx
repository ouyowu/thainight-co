import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Last Bus From Pattaya to Bangkok: Times by Terminal",
  "The last bus from Pattaya leaves for Ekkamai at 22:00, for Mo Chit at 18:00 and for Suvarnabhumi Airport at 22:00 from Jomtien. Operator times and fares.",
  "/pattaya/last-bus-to-bangkok/",
);

export default function LastBusToBangkokPage() {
  return (
    <PageShell
      path="/pattaya/last-bus-to-bangkok/"
      title="Last Bus From Pattaya to Bangkok, by Terminal"
      opening="The last Roong Reuang Coach (RRC) bus from Pattaya to Bangkok leaves North Pattaya bus terminal for Ekkamai at 22:00 and costs 144 THB. There is no 21:00 bus; the one before it is 20:00. For Mo Chit the last bus is much earlier, at 18:00. For Suvarnabhumi Airport the last leaves Jomtien at 22:00."
      lead="These are the timetables on RRC’s own site. Other companies and vans may run at other times; we list only what an operator publishes."
    >
      <GuidePhoto {...photos.centralPattaya} />

      <Section title="Last departures from Pattaya">
        <PriceTable
          caption="RRC: last buses from Pattaya"
          headers={["To", "Leaves from", "Last bus", "The one before", "Fare"]}
          rows={[
            ["Ekkamai terminal, by BTS Ekkamai", "North Pattaya terminal", "22:00", "20:00", "144 THB"],
            ["Mo Chit 2 terminal", "North Pattaya terminal", "18:00", "17:00", "155 THB"],
            ["Suvarnabhumi Airport (BKK)", "Jomtien terminal", "22:00", "21:00", "158 THB"],
            ["Suvarnabhumi Airport (BKK)", "North Pattaya terminal", "21:00", "18:00", "135 THB"],
          ]}
        />
        <p>
          RRC puts each trip at about two hours, depending on traffic. North Pattaya terminal is on
          North Pattaya Road near Sukhumvit Road. Jomtien terminal is on Jomtien Second Road. They
          are different places, so check which one your ticket says.
        </p>
      </Section>

      <Section title="Will you still catch the BTS?">
        <p>
          On the 22:00, only if the road is clear. Two hours puts you at Ekkamai around midnight. The
          last through train there is at about 23:48 towards Khu Khot, which is the direction of Asok,
          Nana and Siam, and 00:14 towards Kheha. One later train, at about 00:02, goes only as far as
          Ha Yaek Lat Phrao.
        </p>
        <Bullets>
          <li>Take the 20:00 if you want the train at the other end.</li>
          <li>Take the 22:00 if you are happy to finish by taxi or a ride-hailing app.</li>
        </Bullets>
        <p>
          Times for the other stations are on the{" "}
          <A href="/bangkok/last-train-getting-back/">last BTS train page</A>.
        </p>
      </Section>

      <Section title="After a show or dinner">
        <p>
          Tiffany’s usual show times are 18:00, 19:30 and 21:00, and a show lasts about 75 minutes. By
          our arithmetic the 18:00 show ends near 19:15 and leaves time for the 20:00 bus. The 19:30
          show ends near 20:45 and leaves you the 22:00. After the 21:00 show there is no RRC bus to
          Bangkok, so stay the night or book a car.
        </p>
      </Section>

      <Section title="Coming the other way">
        <PriceTable
          caption="RRC: last buses to Pattaya"
          headers={["From", "To", "Last bus", "Fare"]}
          rows={[
            ["Ekkamai", "North Pattaya terminal", "22:00", "144 THB"],
            ["Mo Chit 2", "North Pattaya terminal", "18:00", "155 THB"],
            ["Suvarnabhumi Airport, level 1, gate 8", "Jomtien route; the 22:00 ends at North Pattaya terminal", "22:00", "158 THB"],
          ]}
        />
        <p>
          The 22:00 from the airport does not go on to Jomtien. For a Jomtien hotel, the 21:00 is the
          last one that does.
        </p>
      </Section>

      <Section title="Tickets, bags and turning up">
        <Bullets>
          <li>Book ahead for the last bus. RRC says tickets usually sell out at least an hour before departure.</li>
          <li>Be early. The timetable pages say 15 minutes before departure; the operator’s FAQ says 30.</li>
          <li>One bag of up to 20 kg and one small personal bag are included. Extra bags cost from 20 THB.</li>
          <li>The buses have a toilet and do not stop on the way. You cannot drink alcohol on board.</li>
        </Bullets>
      </Section>

      <Section title="If you have missed the last one">
        <Bullets>
          <li>A booked car or a ride-hailing app will still get you there. Agree the price, tolls included, before you set off.</li>
          <li>Do not drive back after drinking, on a scooter or in a car.</li>
          <li>One more night in Pattaya can cost less than a late car. See <A href="/pattaya/where-to-stay/">where to stay</A>.</li>
        </Bullets>
      </Section>

      <BookingBox title="Book a transfer" items={[{ label: "Bangkok and Pattaya transfer", link: "transferBangkokPattaya" }]} />

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://airportpattayabus.com/bangkok-terminal-pattaya/", label: "RRC: Bangkok terminals and Pattaya", note: "Ekkamai and Mo Chit timetables in both directions, fares, travel time." },
          { href: "https://airportpattayabus.com/airport-jomtien/", label: "RRC: Suvarnabhumi Airport and Jomtien", note: "Timetable, 158 THB fare, and the note that the 22:00 from the airport ends at Pattaya terminal." },
          { href: "https://airportpattayabus.com/airport-pattaya/", label: "RRC: Suvarnabhumi Airport and Pattaya", note: "Timetable, 135 THB fare, where the terminals are." },
          { href: "https://airportpattayabus.com/faq/", label: "RRC: frequently asked questions", note: "Check-in time, tickets selling out, baggage, toilets, alcohol." },
          { href: "https://www.bts.co.th/traintime-frequency/", label: "BTS: train times and frequency", note: "Last trains from Ekkamai, read on 26 December 2026; BTS marks them approximate." },
        ]}
      />
      <p>
        Not confirmed: whether these times change on public holidays, and any bus after 22:00. RRC also
        lists a Bangna stop, but its page gives only the buses towards Pattaya.
      </p>

      <FaqList
        items={[
          { q: "What time is the last bus from Pattaya to Bangkok?", a: "22:00 from North Pattaya terminal to Ekkamai with RRC, 144 THB. The last to Mo Chit is 18:00." },
          { q: "Is there a night bus from Pattaya to Suvarnabhumi Airport?", a: "The last RRC buses leave Jomtien at 22:00 and North Pattaya at 21:00. The next from Jomtien is at 06:00." },
          { q: "How long does the bus take?", a: "About two hours, according to RRC, depending on traffic." },
          { q: "Can I buy a ticket at the terminal?", a: "Yes, but RRC recommends booking online because buses usually sell out at least an hour before departure." },
        ]}
      />

      <Related
        links={[
          { href: "/pattaya/bangkok-to-pattaya/", label: "Bangkok to Pattaya: bus, car or Grab" },
          { href: "/pattaya/bangkok-airport-to-pattaya-taxi-price/", label: "Airport to Pattaya taxi price" },
          { href: "/bangkok/last-train-getting-back/", label: "Last BTS train in Bangkok" },
          { href: "/pattaya/tiffany-show/", label: "Tiffany’s Show" },
          { href: "/pattaya/getting-around/", label: "Getting around Pattaya at night" },
        ]}
      />
    </PageShell>
  );
}
