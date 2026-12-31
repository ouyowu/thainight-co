import { BookingBox } from "@/components/BookingBox";
import { Diagram } from "@/components/Diagram";
import { Evening, eveningHeight, type EveningStep } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok to Koh Samui Overnight: Train and Ferry Times",
  "Leave Bangkok at 19:50, reach Koh Samui at 11:45. Which sleeper to book, the one Lomprayah van that meets it, prices, and what to do if the train is late.",
  "/koh-samui/bangkok-to-samui-overnight-train/",
);

const trip: EveningStep[] = [
  { time: "19:50", title: "Train 85 leaves Bangkok", note: ["Krung Thep Aphiwat station"], tone: "yellow" },
  { time: "06:23", title: "Surat Thani station", note: ["Breakfast, then check in by 08:30"] },
  { time: "09:30", title: "Lomprayah van to the pier", note: ["One ticket covers van and ferry"] },
  { time: "11:00", title: "Ferry leaves Don Sak" },
  { time: "11:45", title: "Koh Samui, Nathon pier", note: ["Koh Phangan 12:45, Koh Tao 14:15"], tone: "green" },
];

export default function BangkokToSamuiPage() {
  return (
    <PageShell
      path="/koh-samui/bangkok-to-samui-overnight-train/"
      title="Bangkok to Koh Samui Overnight by Train and Ferry"
      opening="Take sleeper train 85 from Krung Thep Aphiwat at 19:50. It reaches Surat Thani at 06:23, a Lomprayah van leaves the station at 09:30, and the ferry lands at Nathon on Koh Samui at 11:45. A lower berth and the van-and-ferry ticket come to about 1,754 THB. The same boat goes on to Koh Phangan, arriving at 12:45."
      lead="You save a hotel night and arrive before most rooms are ready. The weak point is the morning connection, so leave the slack where it is."
    >
      <Diagram
        title="Overnight from Bangkok to Koh Samui"
        desc="19:50, train 85 leaves Krung Thep Aphiwat station in Bangkok. 06:23, it arrives at Surat Thani station. 09:30, the Lomprayah van leaves the station. 11:00, the ferry leaves Don Sak. 11:45, it arrives at Nathon pier on Koh Samui, then Koh Phangan at 12:45 and Koh Tao at 14:15."
        height={eveningHeight(trip)}
        caption="Train times until 14 March 2027. Ferry times for 5 January 2027."
      >
        <Evening steps={trip} />
      </Diagram>

      <Section title="Which train to book">
        <PriceTable
          caption="Sleeper trains that meet the 09:30 van"
          headers={["Train", "Until 14 March 2027", "From 15 March 2027", "Berths"]}
          rows={[
            ["85", "19:50 – 06:23", "19:30 – 06:00", "First and second class, air-conditioned"],
            ["167", "20:30 – 07:16", "20:10 – 06:47", "Second class, air-conditioned or fan"],
            ["83", "18:50 – 04:58", "18:50 – 04:53", "First and second class; a long wait at dawn"],
          ]}
        />
        <Bullets>
          <li><strong>Train 85 is the one to aim for.</strong> It arrives 3 hours 7 minutes before the van, and train 167 arrives 2 hours 14 minutes before it. Lomprayah’s terms ask you to check in 60 minutes ahead, so the real room for a delay is about two hours, or one and a quarter.</li>
          <li><strong>These trains can run an hour or two late,</strong> says Seat61, the rail guide we took the times from. Do not book anything that leaves Surat Thani before 09:30.</li>
          <li><strong>A new timetable starts on 15 March 2027.</strong> Trains 85 and 167 then leave Bangkok 20 minutes earlier. Check the time on your ticket.</li>
          <li><strong>The station is Krung Thep Aphiwat,</strong> next to MRT Bang Sue. It is not the old Hua Lamphong station.</li>
        </Bullets>
      </Section>

      <Section title="What it costs">
        <PriceTable
          caption="Bangkok to Koh Samui, one adult, one way"
          headers={["Part", "Price", "Source"]}
          rows={[
            ["Second class sleeper, upper / lower", "904 / 1,004 THB", "Seat61"],
            ["First class sleeper, upper / lower", "1,372 / 1,572 THB", "Seat61"],
            ["Van and ferry to Nathon, Koh Samui", "750 THB", "Lomprayah"],
            ["Van and ferry to a Koh Samui hotel", "900 THB", "Lomprayah"],
            ["Van and ferry to Koh Phangan pier", "850 THB", "Lomprayah"],
          ]}
        />
        <p>
          Lower berths cost more because they are wider. Seat61 shows lower train fares further down the same page, so treat ours as a guide and go
          by the price on the booking screen. Seatran also sells a van and ferry from the station, 420 THB according to Seat61, leaving at 08:00 and
          09:30 and arriving at Nathon at 12:30 and 13:30.
        </p>
      </Section>

      <Section title="If the train is late">
        <Bullets>
          <li><strong>Call the ferry company from the train.</strong> Lomprayah answers from 08:00 on 065 350 9040. A later service may be possible, but its terms say it is not responsible for a missed train connection, so you may have to buy a new ticket.</li>
          <li><strong>You are not stuck for the day.</strong> Raja Ferry sails from Donsak to Samui every hour until 19:00. You would need your own ride to the pier. Times are on <A href="/koh-samui/last-ferry-to-samui/">the last ferry to Koh Samui</A>.</li>
          <li><strong>The station is not in Surat Thani town.</strong> It is in Phun Phin, about 14 km away. Buy a ticket that says “Train Station”, not only “Surat Thani”.</li>
        </Bullets>
      </Section>

      <Section title="Train or overnight bus?">
        <PriceTable
          caption="Two overnight ways to Koh Samui"
          headers={["", "Train 85 and Lomprayah", "Lomprayah VIP bus and ferry"]}
          rows={[
            ["Leaves", "19:50, Krung Thep Aphiwat", "21:30, Khaosan; be there an hour before"],
            ["Arrives", "11:45, Nathon pier", "12:30, your hotel"],
            ["Price", "About 1,754 THB, lower berth", "1,900 THB"],
            ["You sleep", "In a flat bed", "In a bus seat, with a dawn change to the boat"],
          ]}
        />
        <p>
          Take the bus if you are staying near Khao San Road and want one ticket to the door. Take the train if you need to sleep. A flight
          to Samui is the only choice that gets you there on the same evening.
        </p>
      </Section>

      <Section title="Going back overnight">
        <p>
          Lomprayah’s 11:45 boat from Nathon reaches Surat Thani station at 14:15, for 750 THB. From Koh Phangan, the 11:00 boat meets the same
          van and costs 850 THB. Train 168 leaves at 18:32 and arrives in Bangkok at 05:10. Train 86 leaves at 19:31 and arrives at
          06:10. From 15 March 2027 those become 18:25 to 05:25, and 19:29 to 06:05.
        </p>
        <p>
          That is a wait of over four hours for train 168, or over five for train 86, at a small station. But it protects you if the sea is rough. Train 168 may bring you in before the first MRT train, so
          expect to take a taxi, or wait.
        </p>
      </Section>

      <BookingBox items={[{ label: "Koh Samui hotels", link: "hotelKohSamui" }, { label: "Koh Phangan hotels", link: "hotelKohPhangan" }]} />

      <Sources
        checked="31 December 2026"
        items={[
          { href: "https://www.seat61.com/Thailand.htm", label: "Seat61: trains in Thailand", note: "Train times until 14 March and from 15 March 2027, fares, delays, and the Seatran connection." },
          { href: "https://www.lomprayah.com/time-table", label: "Lomprayah: timetable", note: "Times and adult fares for 5 January 2027, both ways, and the Khaosan bus." },
          { href: "https://www.lomprayah.com/terms?lang=en", label: "Lomprayah: terms", note: "Arrive 60 minutes before, and missed train connections." },
          { href: "https://www.rajaferryport.com/sailing-schedule", label: "Raja Ferry: timetable", note: "Hourly from Donsak until 19:00, read on 28 December 2026." },
        ]}
      >
        <p>
          Not confirmed: seats on your date, the exact fare for your berth, and whether Lomprayah will change the 09:30 van when the trains
          change in March. Boats can be cancelled in rough weather.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Is there a direct train to Koh Samui?", a: "No. The train goes to Surat Thani on the mainland. A van and ferry ticket takes you from the station to the island." },
          { q: "How long does Bangkok to Koh Samui take by train and ferry?", a: "About 16 hours: train 85 leaves at 19:50 and the ferry lands at Nathon at 11:45." },
          { q: "What time does the Lomprayah van leave Surat Thani train station?", a: "09:30. It was the only departure from the station that Lomprayah showed for 5 January 2027." },
          { q: "Can I go to Koh Phangan the same way?", a: "Yes. The same van and ferry reach Koh Phangan at 12:45, for 850 THB." },
        ]}
      />

      <Related
        links={[
          { href: "/koh-samui/last-ferry-to-samui/", label: "Last ferry to Koh Samui" },
          { href: "/koh-samui/where-to-stay/", label: "Where to stay on Koh Samui" },
          { href: "/koh-phangan/full-moon-party-ferries/", label: "Ferries for the Full Moon Party" },
          { href: "/thailand/bangkok-to-koh-tao-overnight/", label: "Bangkok to Koh Tao overnight" },
        ]}
      />
    </PageShell>
  );
}
