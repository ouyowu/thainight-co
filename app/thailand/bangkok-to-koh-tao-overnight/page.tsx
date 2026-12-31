import { Diagram } from "@/components/Diagram";
import { Evening, eveningHeight, type EveningStep } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok to Koh Tao Overnight: Train or Bus, Then Ferry",
  "Two ways to leave Bangkok in the evening and be on Koh Tao at 08:45: sleeper train to Chumphon, or the Khaosan bus. Times, fares and the risky connection.",
  "/thailand/bangkok-to-koh-tao-overnight/",
);

const trip: EveningStep[] = [
  { time: "18:50", title: "Train 83 leaves Bangkok", note: ["Krung Thep Aphiwat station"], tone: "yellow" },
  { time: "02:18", title: "Chumphon station", note: ["Set an alarm. The train goes on without you."], tone: "red" },
  { time: "06:00", title: "Lomprayah van to the pier", note: ["Check in by 05:00. The next one is 12:00."] },
  { time: "07:00", title: "Ferry leaves Chumphon" },
  { time: "08:45", title: "Koh Tao", tone: "green" },
];

export default function BangkokToKohTaoPage() {
  return (
    <PageShell
      path="/thailand/bangkok-to-koh-tao-overnight/"
      title="Bangkok to Koh Tao Overnight: Sleeper Train or Khaosan Bus"
      opening="You can leave Bangkok in the evening and step off the ferry on Koh Tao at 08:45. By train, take number 83 at 18:50 to Chumphon, arriving at 02:18, then the 06:00 Lomprayah van and ferry. By bus, Lomprayah’s VIP coach leaves Khaosan at 21:30 on one ticket for 1,550 THB. The train gives you a bed, but only for half a night."
      lead="Both ways meet the same 07:00 boat. The question is where you want to be at 03:00: on a station bench, or asleep in a bus seat."
    >
      <Diagram
        title="Overnight by train from Bangkok to Koh Tao"
        desc="18:50, train 83 leaves Krung Thep Aphiwat station in Bangkok. 02:18, it arrives at Chumphon station. 06:00, the Lomprayah van leaves the station; check in by 05:00. The next van is at 12:00. 07:00, the ferry leaves Chumphon. 08:45, it arrives at Koh Tao."
        height={eveningHeight(trip)}
        caption="Train times until 14 March 2027. Van and ferry times for 5 January 2027."
      >
        <Evening steps={trip} />
      </Diagram>

      <Section title="Train or bus">
        <PriceTable
          caption="Two ways to the same morning ferry"
          headers={["", "Train 83, then van and ferry", "Lomprayah VIP bus and ferry"]}
          rows={[
            ["Leaves", "18:50, Krung Thep Aphiwat", "21:30, Khaosan; 22:00, Pinklao"],
            ["Arrives on Koh Tao", "08:45", "08:45"],
            ["Price", "About 1,629 THB with a lower berth", "1,550 THB"],
            ["Tickets", "Two, from two companies", "One"],
            ["If the first part is late", "You must sort it out", "One company runs the whole trip"],
          ]}
        />
        <p>
          The train price is our sum: 729 THB for a second class lower berth, which Seat61 lists, and 900 THB for Lomprayah’s van and ferry
          from the station. An upper berth is 659 THB. For most people going straight to Koh Tao, the bus is easier. Choose the train if you cannot sleep
          sitting up.
        </p>
        <p>
          Check the office and time on your bus ticket. Lomprayah’s booking page showed 21:30 from Khaosan and 22:00 from Pinklao for 5 January,
          but its own December guide prints those two times the other way round. Its terms ask you to be at the office 60 minutes before.
        </p>
      </Section>

      <Section title="Which train leaves enough time">
        <PriceTable
          caption="Sleepers from Krung Thep Aphiwat to Chumphon"
          headers={["Train", "Until 14 March 2027", "From 15 March 2027", "Until check-in at 05:00"]}
          rows={[
            ["83", "18:50 – 02:18", "18:50 – 02:25", "2 h 42 min; 2 h 35 min from 15 March"],
            ["85", "19:50 – 03:43", "19:30 – 03:27", "1 h 17 min; 1 h 33 min from 15 March"],
            ["167", "20:30 – 04:20", "20:10 – 04:07", "40 min; 53 min from 15 March"],
          ]}
        />
        <Bullets>
          <li><strong>Pick 83.</strong> Seat61 warns that these trains can run an hour or two late, and Lomprayah asks you to check in 60 minutes before the van. Only train 83 leaves room for both. Train 85 lets you sleep longer, but a two-hour delay would bring you in after 05:00.</li>
          <li><strong>Do not use the 22:50 train.</strong> It reaches Chumphon at 05:22, after check-in closes. From 15 March it leaves at 23:10 and arrives at 06:05, after the van has gone.</li>
          <li><strong>If you miss the 06:00,</strong> the next van leaves at 12:00 and the ferry reaches Koh Tao at 15:00, for 900 THB. You may have to buy a new ticket: Lomprayah’s terms say it is not responsible when a train makes you miss the connection. Call as soon as you know you will be late.</li>
        </Bullets>
        <p>
          Seat61 itself suggests a calmer plan: take train 171 at 15:10, reach Chumphon at 22:17, sleep in a hotel in town, and cross the next day. From
          15 March that train runs from 14:50 to 22:52. You pay for a hotel room but get a full night’s sleep.
        </p>
      </Section>

      <Section title="Waiting in Chumphon before dawn">
        <Bullets>
          <li>Set two alarms. Ask the carriage attendant to wake you, and be at the door ten minutes early.</li>
          <li>Stay inside the station with your bags. Do not go with anyone who says the ferry has moved or your ticket needs changing.</li>
          <li>Have the ferry booking saved offline, and check that it says “Chumphon (Train)”. Lomprayah also sells tickets from the pier only, which are cheaper and do not include the van.</li>
          <li>Eat something light. A fast boat on a rough sea is hard on a full stomach.</li>
        </Bullets>
      </Section>

      <Section title="A longer way, through Surat Thani">
        <p>
          If you want a full night in bed, stay on train 85 until Surat Thani at 06:23. A Lomprayah van leaves that station at 09:30 and the boat
          reaches Koh Tao at 14:15, for 1,000 THB. You lose a morning and gain three hours of sleep. That route is explained on{" "}
          <A href="/koh-samui/bangkok-to-samui-overnight-train/">Bangkok to Koh Samui overnight</A>.
        </p>
      </Section>

      <Section title="Coming back">
        <PriceTable
          caption="Koh Tao to Bangkok with Lomprayah, 5 January 2027"
          headers={["Leaves Koh Tao", "Arrives", "Price"]}
          rows={[
            ["10:15", "Khaosan at 20:30, by bus", "1,550 THB"],
            ["15:00", "Khaosan at 00:45, by bus", "1,550 THB"],
            ["15:00", "Chumphon station at 17:30, for a night train", "900 THB"],
          ]}
        />
        <p>
          From Chumphon, train 86 leaves at 22:19 and arrives in Bangkok at 06:10. Train 84 leaves at 23:18 and arrives at 07:05. From 15 March 2027
          train 86 leaves earlier, at 22:09, and arrives at 06:05; train 84 runs from 23:50 to 07:45. The 10:15 bus was
          already sold out for 5 January when we looked on 31 December, so book the way back early in high season.
        </p>
        <p>
          Do not plan a flight for the same day. If the sea is rough and the boat is cancelled, there is no bridge.
        </p>
      </Section>

      <Sources
        checked="31 December 2026"
        items={[
          { href: "https://www.lomprayah.com/time-table", label: "Lomprayah: timetable", note: "Vans, buses and ferries between Bangkok, Chumphon station, Surat Thani station and Koh Tao, with adult fares, for 5 January 2027." },
          { href: "https://www.seat61.com/Thailand.htm", label: "Seat61: trains in Thailand", note: "Train times until 14 March and from 15 March 2027, fares, usual delays, and the overnight stop in Chumphon." },
          { href: "https://www.lomprayah.com/terms?lang=en", label: "Lomprayah: terms", note: "Arrive 60 minutes before, no-shows, and missed train connections." },
          { href: "https://www.lomprayah.com/news/bangkok-to-koh-tao-travel-guide-en?lang=en", label: "Lomprayah: Bangkok to Koh Tao guide, 11 December 2026", note: "The Khaosan and Pinklao offices, with bus times that differ from the booking page." },
        ]}
      >
        <p>
          Not confirmed: seats on your date, what is open around Chumphon station before dawn, and whether the 06:00 van will move when the train
          timetable changes in March.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Is there a night ferry from Bangkok to Koh Tao?", a: "Not from Bangkok, which is not near the boats. You travel about 478 km to Chumphon overnight by train, or go by bus, and take the 07:00 fast ferry, which arrives at 08:45." },
          { q: "How much is Bangkok to Koh Tao?", a: "1,550 THB by Lomprayah’s bus and ferry from Khaosan. By sleeper train and ferry, about 1,629 THB with a lower berth." },
          { q: "What time is the first ferry from Chumphon to Koh Tao?", a: "Lomprayah lists a slower boat at 05:45, arriving at 08:15 for 450 THB, and a fast one at 07:00, arriving at 08:45. The 06:00 van from the station meets the 07:00." },
          { q: "Which train is best for the morning ferry?", a: "Train 83. It leaves Bangkok at 18:50 and arrives at 02:18, which leaves room for a delay and for Lomprayah’s 60-minute check-in before the 06:00 van. Train 85 arrives at 03:43 and is tighter." },
        ]}
      />

      <Related
        links={[
          { href: "/koh-samui/bangkok-to-samui-overnight-train/", label: "Bangkok to Koh Samui overnight" },
          { href: "/bangkok/areas/khao-san/", label: "Khao San Road" },
          { href: "/koh-phangan/full-moon-party-ferries/", label: "Ferries for the Full Moon Party" },
          { href: "/chiang-mai/bangkok-to-chiang-mai-night-train/", label: "Bangkok to Chiang Mai night train" },
        ]}
      />
    </PageShell>
  );
}
