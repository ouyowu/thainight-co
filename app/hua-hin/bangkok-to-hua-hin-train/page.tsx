import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok to Hua Hin Train: Times, Fares, Last Train Back",
  "Every Bangkok to Hua Hin train with State Railway times and fares, which one reaches the night market, and why the last useful train back leaves before 15:00.",
  "/hua-hin/bangkok-to-hua-hin-train/",
);

export default function BangkokHuaHinTrainPage() {
  return (
    <PageShell
      path="/hua-hin/bangkok-to-hua-hin-train/"
      title="Bangkok to Hua Hin by Train: Times, Fares and the Last Train Back"
      opening="For a day in Hua Hin, take train 43 at 07:30 from Krung Thep Aphiwat station: it arrives at 10:31 and costs 330 THB. For an evening, train 171 at 15:10 arrives at 18:44, from 94 THB. You cannot do the night market and come back the same night by train. The last afternoon trains leave Hua Hin at 14:36 and 14:56, and the next one is at 01:26."
      lead="Times and fares are from the State Railway of Thailand’s online timetable. It calls its fares estimates, so the real price is the one shown when you buy."
    >
      <Section title="Trains from Bangkok to Hua Hin">
        <PriceTable
          caption="Daytime and evening trains that reach Hua Hin before midnight"
          headers={["Train", "Leaves, arrives", "Fare"]}
          rows={[
            ["255 Ordinary, from Thon Buri", "07:20 – 11:46", "42 THB"],
            ["43 Special Express", "07:30 – 10:31", "330 THB"],
            ["261 Ordinary, from Hua Lamphong", "09:20 – 13:50", "44 THB"],
            ["251 Ordinary, from Thon Buri", "13:10 – 17:31", "42 THB"],
            ["171 Rapid", "15:10 – 18:44", "94–480 THB"],
            ["37 Special Express", "16:10 – 19:45", "234–1,518 THB"],
            ["45 Special Express", "16:10 – 19:45", "550–620 THB"],
            ["31 Special Express", "16:50 – 20:20", "700–1,998 THB"],
            ["169 Rapid", "17:30 – 21:20", "94–520 THB"],
            ["83 Express", "18:50 – 22:29", "194–1,478 THB"],
            ["85 Express", "19:50 – 23:42", "194–1,478 THB"],
          ]}
        />
        <p>
          Trains without a station named leave from Krung Thep Aphiwat, the big station in Bang Sue on the MRT Blue
          Line. Check the station on your ticket: Hua Lamphong and Thon Buri are different places, and the cheap
          ordinary trains use those. Three later trains, at 20:10, 20:30 and 22:50, get in after midnight.
        </p>
      </Section>

      <Section title="Trains back to Bangkok">
        <PriceTable
          caption="Hua Hin to Bangkok"
          headers={["Train", "Leaves, arrives", "Fare"]}
          rows={[
            ["252 Ordinary, to Thon Buri", "06:14 – 10:30", "42 THB"],
            ["170 Rapid", "06:40 – 10:50", "94–480 THB"],
            ["254 Ordinary, to Thon Buri", "12:47 – 17:25", "42 THB"],
            ["40 Special Express", "14:36 – 18:05", "330 THB"],
            ["262 Ordinary, to Hua Lamphong", "14:56 – 19:20", "44 THB"],
            ["168 Rapid", "01:26 – 05:10", "94–480 THB"],
          ]}
        />
        <p>
          Seven more long-distance trains stop between 02:20 and 05:17. They are sleepers coming up from the south,
          so they can run late and are no fun to wait for.
        </p>
      </Section>

      <Section title="Can you do it as a day trip?">
        <p>
          Yes, for lunch and the beach. No, for the evening. Out on train 43 and back on train 40, you have 10:31 to
          14:36, which is 4 hours 5 minutes on the ground for 660 THB return. Taking the 14:56 instead gives you 20 more
          minutes and saves 286 THB, but the ride back takes 4 hours 24 minutes in third class with a fan.
        </p>
        <p>
          If you want the night market, sleep in Hua Hin. The latest way back on the same evening is a coach, not a
          train: Roong Reuang Coach lists its last one to Suvarnabhumi airport at 18:00, about 4 hours. Waiting for the
          01:26 train saves a hotel room and costs you the night.
        </p>
      </Section>

      <Section title="Which train for which evening">
        <Bullets>
          <li>
            <strong>Cicada Market, Friday to Sunday:</strong> it opens 16:00 to 23:00, with street shows at 19:45 and
            21:00. Train 171, in at 18:44, gives you an hour to drop your bag and still catch the first one. It is
            outside the centre, so you need a ride.
          </li>
          <li>
            <strong>Dinner in town on a weeknight:</strong> trains 37 or 45, in at 19:45, are fine.
          </li>
          <li>
            <strong>Leaving after work:</strong> train 83 at 18:50 arrives at 22:29. That is bed, not a night out. The
            latest closing time we found on a venue’s own site is midnight.
          </li>
        </Bullets>
        <p>
          What is open on each night is on <A href="/hua-hin/night-markets-evening/">Hua Hin in the evening</A>.
        </p>
      </Section>

      <Section title="What the fare buys">
        <PriceTable
          caption="Adult fares, Krung Thep Aphiwat to Hua Hin"
          headers={["Seat", "Train", "Fare"]}
          rows={[
            ["Third class, fan", "171", "94 THB"],
            ["Second class seat, fan", "171", "150 THB"],
            ["Second class seat, air-conditioned", "43", "330 THB"],
            ["Air-conditioned sleeper, upper / lower", "171", "410 / 480 THB"],
            ["Air-conditioned sleeper, upper / lower", "45", "550 / 620 THB"],
            ["New sleeper carriages, upper / lower", "31", "700 / 800 THB"],
          ]}
        />
        <p>
          Our pick is the 330 THB seat on train 43 by day. In the afternoon, take train 171 and choose between the
          150 THB fan seat and a berth with air-conditioning. Paying 700 THB for train 31 buys a newer carriage, not a
          faster trip: it takes 3 hours 30 minutes against 3 hours 34 on the 171.
        </p>
      </Section>

      <Section title="How to book">
        <Bullets>
          <li>Look up your date on the State Railway’s D-Ticket site, dticket.railway.co.th. The timetable page links to it for seats and payment.</li>
          <li>Pick the train number, not just the time. Trains 37 and 45 leave together as one train and split later, at Hat Yai.</li>
          <li>Read the station name on the ticket before you order a taxi.</li>
          <li>Buy the return at the same time. There are only two useful afternoon trains.</li>
          <li>If the train is full, a coach runs from Suvarnabhumi airport. Its times are on <A href="/hua-hin/night-markets-evening/">the Hua Hin evening page</A>.</li>
        </Bullets>
      </Section>

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://www.railway.co.th/SRTTimetable/StationList", label: "State Railway of Thailand: timetable search (in Thai)", note: "Times, train numbers and estimated fares between Hua Hin and Krung Thep Aphiwat, Hua Lamphong and Thon Buri." },
          { href: "https://www.dticket.railway.co.th/", label: "State Railway of Thailand: D-Ticket", note: "The official booking site the timetable points to." },
          { href: "https://www.cicadamarket.com/", label: "Cicada Market", note: "Days, hours and show times. The site still promotes a 2020 event. Read on 27 December 2026." },
          { href: "https://airportpattayabus.com/airport-hua-hin/", label: "Roong Reuang Coach: Suvarnabhumi Airport and Hua Hin (in Thai)", note: "Last coach and journey time. Read on 27 December 2026." },
          { href: "https://www.centarahotelsresorts.com/centaragrand/chbr/restaurants-and-bars", label: "Centara Grand Hua Hin: restaurants and bars", note: "Elephant Bar closes at midnight. Read on 27 December 2026." },
        ]}
      >
        <p>
          The timetable warns that times and carriages can change. Not confirmed: seats left on any date, and how
          late the night trains usually run.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "How long is the train from Bangkok to Hua Hin?", a: "About 3 hours on train 43 and 3 hours 30 minutes to 4 hours 30 minutes on most others." },
          { q: "What is the last train from Hua Hin to Bangkok?", a: "In the afternoon, the 14:56 ordinary train to Hua Lamphong, just after the 14:36 express. After that, nothing leaves until 01:26." },
          { q: "How much is the Bangkok to Hua Hin train?", a: "From 42 THB on an ordinary train and 94 THB on a rapid train. The fastest daytime train is 330 THB." },
          { q: "Which Bangkok station do Hua Hin trains leave from?", a: "Most leave from Krung Thep Aphiwat. The ordinary trains leave from Hua Lamphong or Thon Buri." },
        ]}
      />
      <Related
        links={[
          { href: "/thailand/bangkok-to-koh-tao-overnight/", label: "Bangkok to Koh Tao overnight" },
          { href: "/hua-hin/night-markets-evening/", label: "Hua Hin in the evening" },
          { href: "/chiang-mai/bangkok-to-chiang-mai-night-train/", label: "Night train to Chiang Mai" },
          { href: "/pattaya/bangkok-to-pattaya/", label: "Bangkok to Pattaya" },
        ]}
      />
    </PageShell>
  );
}
