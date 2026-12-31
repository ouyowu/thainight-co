import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, T } from "@/components/Diagram";
import { MapSketch } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Rajamangala Stadium: Getting There and Home at Night",
  "Rajamangala Stadium has no train station yet. Which line to ride, how far it still is, the last trains after a concert and where to order the car.",
  "/bangkok/rajamangala-stadium-getting-home/",
);

const lastTrains = [
  { time: "23:57", to: "Hua Mak to Phaya Thai", via: "Rail Link; sources differ, see below", tone: "yellow" },
  { time: "00:00", to: "Hua Mak to Suvarnabhumi", via: "Rail Link; sources differ, see below", tone: "plain" },
  { time: "23:56", to: "Phetchaburi to Hua Lamphong", via: "MRT Blue Line, from Makkasan", tone: "plain" },
  { time: "23:44", to: "Phetchaburi to Chatuchak", via: "MRT Blue Line, from Makkasan", tone: "plain" },
] as const;

export default function RajamangalaPage() {
  return (
    <PageShell
      path="/bangkok/rajamangala-stadium-getting-home/"
      title="Rajamangala Stadium: Getting There, and Getting Home After a Show"
      opening="Rajamangala National Stadium has no train station of its own. The usual way in is the Airport Rail Link to Ramkhamhaeng or Hua Mak, then a taxi, motorbike taxi or bus for the last stretch: each station is about 3 km from the stadium in a straight line. Going home, aim to be on the platform at Hua Mak by 23:45: one operator’s sheet puts the last train into the city at 23:57, and you still need a ride to the station."
      lead="Bangkok’s biggest concerts are here, and tens of thousands of people leave at once. Plan the first kilometre home, not only the train."
    >
      <Diagram
        title="Map of Rajamangala Stadium and the nearest stations and piers"
        desc="Sketch map, north up. Rajamangala Stadium is in the middle. Two canal boat piers, Ramkhamhaeng University and Mahat Thai, are about 0.8 kilometres north. The MRT Yellow Line curves around the north and east: Lat Phrao 101 is about 2.3 kilometres away. Ramkhamhaeng station on the Airport Rail Link is about 2.7 kilometres south-west, and Hua Mak about 3.1 kilometres south-east."
        height={300}
        caption="To scale, from OpenStreetMap data. Distances on this page are straight lines, so the road is longer."
      >
        <MapSketch
          south={13.727}
          north={13.784}
          west={100.594}
          east={100.653}
          height={284}
          scaleKm={1}
          lines={[
            { points: [[13.743, 100.60015], [13.73798, 100.64456]], kind: "rail" },
            { points: [[13.77837, 100.62316], [13.77463, 100.62984], [13.76908, 100.63977], [13.76182, 100.64557], [13.75041, 100.64479], [13.73615, 100.64114]], kind: "rail" },
          ]}
          spots={[
            { at: [13.75539, 100.62209], n: 1, label: "Stadium" },
            { at: [13.74299, 100.60015], n: 2, label: ["Ramkhamhaeng", "Rail Link A5"], dx: -6, dy: -30 },
            { at: [13.73798, 100.64456], n: 3, label: ["Hua Mak", "Rail Link A4"], anchor: "end", dx: -14, dy: 18 },
            { at: [13.77463, 100.62984], label: "Lat Phrao 101", dx: 8, dy: -2 },
            { at: [13.76153, 100.61832], label: "Boat piers", anchor: "middle", dx: 14, dy: -10 },
            { at: [13.76216, 100.62369] },
          ]}
        />
      </Diagram>

      <Section title="The way in">
        <PriceTable
          caption="Nearest stops to Rajamangala Stadium"
          headers={["Stop", "Line", "Straight-line distance", "Then"]}
          rows={[
            ["Ramkhamhaeng (A5)", "Airport Rail Link", "About 2.7 km", "Taxi, motorbike taxi or bus"],
            ["Hua Mak (A4)", "Airport Rail Link; Yellow Line next door", "About 3.1 km", "Taxi, motorbike taxi or bus"],
            ["Lat Phrao 101 (YL07)", "MRT Yellow Line", "About 2.3 km", "Taxi"],
            ["Mahat Thai pier", "Saen Saep canal boat", "About 0.8 km", "Walk; for arriving only"],
          ]}
        />
        <Bullets>
          <li><strong>From Siam or Asok,</strong> ride the BTS to Phaya Thai, or the MRT to Phetchaburi and walk to Makkasan. Both meet the Airport Rail Link.</li>
          <li><strong>By boat,</strong> get off at Ramkhamhaeng University or Mahat Thai pier. It skips the road traffic and leaves the shortest walk. Time Out says some boats finish before 20:30, so it will not take you home.</li>
          <li><strong>By car,</strong> expect to be dropped short of the gate. For the December 2026 BTS shows, cars were sent to Ramkhamhaeng University, the Sports Authority of Thailand or the area near Thepleela School.</li>
          <li><strong>By bus,</strong> routes that Time Out lists include 22, 60, 71, 92, 93, 113, 115, 126, 137, 173, 501 and 545. The bus company’s phone line, 1348, can confirm yours.</li>
        </Bullets>
      </Section>

      <Section title="The last trains home">
        <Diagram
          title="Last trains that help after a Rajamangala show"
          desc="Airport Rail Link from Hua Mak, by the earlier of two published sources: 23:57 to Phaya Thai and 00:00 to Suvarnabhumi Airport. MRT Blue Line from Phetchaburi, beside Makkasan: 23:56 towards Hua Lamphong and Lak Song, and 23:44 towards Chatuchak."
          height={254}
          caption="Published times for normal days. Be at Hua Mak by 23:45. Allow for the ride to Hua Mak and the queue for tickets."
        >
          <T x={12} y={24} lines="Last departures" bold ink="yellow" />
          {lastTrains.map((row, i) => (
            <g key={row.time}>
              <Box x={12} y={38 + i * 52} w={84} h={42} tone={row.tone} />
              <T x={54} y={66 + i * 52} lines={row.time} size={21} bold anchor="middle" ink={row.tone === "yellow" ? "dark" : "cream"} />
              <T x={110} y={55 + i * 52} lines={row.to} size={15} bold />
              <T x={110} y={74 + i * 52} lines={row.via} ink="muted" />
            </g>
          ))}
        </Diagram>
        <p>
          The Blue Line is the one that catches people out. To change at Makkasan for Sukhumvit station, the train from Hua Mak has to
          leave well before 23:57. If you are on that last Rail Link train, stay on it to Phaya Thai and take a taxi from there.
        </p>
        <p>
          The sources do not agree. The Yellow Line’s sheet gives 23:57 and 00:00 at Hua Mak. Thairath reported in July 2026 that the last trains leave
          both ends of the line at midnight, which would bring them past Hua Mak a little later. We use the earlier times, because being early costs you nothing. We found
          no official sheet for Ramkhamhaeng station.
        </p>
      </Section>

      <Section title="A plan that works after the encore">
        <Bullets>
          <li><strong>Fix a meeting point before you go in.</strong> Phone networks can be slow when a stadium empties.</li>
          <li><strong>Walk before you book.</strong> Time Out warns that waits for a ride can pass 30 minutes. It suggests walking a block or two from the crowd to a pickup point you have agreed. Stay on lit main roads.</li>
          <li><strong>Ride to Hua Mak or Ramkhamhaeng, not all the way home,</strong> if it is before about 23:15. A short trip is easier to find, and the train passes the jam. The 23:15 is our own margin, not an operator’s.</li>
          <li><strong>After that, take a car to your hotel.</strong> Use the meter or a price fixed in the app. <A href="/bangkok/taxi-fare/">How the meter works</A>.</li>
          <li><strong>Do not book a flight for the same night.</strong> Time Out says the drive to Suvarnabhumi could easily take over an hour while the stadium empties.</li>
        </Bullets>
        <p>
          Staying near the stadium for one night is the simplest answer if you have an early start. Look around Ramkhamhaeng Road or Hua Mak
          station, and check the walk on a map before you pay.
        </p>
      </Section>

      <Section title="Big shows announced for 2027">
        <PriceTable
          caption="Rajamangala concerts, read on 31 December 2026"
          headers={["Dates", "Act", "Tickets"]}
          rows={[
            ["Sat 13 and Sun 14 February", "Bodyslam (BODYSLAMFEST)", "On sale 9 January 2027 from 10:00, Thaiticketmajor; 900–4,000 THB"],
            ["Sat 24 and Sun 25 April", "Bruno Mars", "ticketmaster.co.th only; mobile tickets, none at a box office"],
          ]}
        />
        <p>
          The gate rules change with each organiser. At the BTS shows in December 2026, bags had to be no larger than A5, 21 by 14.8 cm, and
          nobody could go back in after leaving. Read the rules for your own show before you pack.
        </p>
      </Section>

      <Section title="When will there be a station?">
        <p>
          The MRT Orange Line will have a stop called Sports Authority of Thailand beside the stadium. Free trial rides are planned for
          December 2027, with fares from January 2028, according to Time Out. That is a plan, and it does not help with any show listed above.
        </p>
      </Section>

      <BookingBox items={[{ label: "Bangkok hotels", link: "hotelBangkok" }]} />

      <Sources
        checked="31 December 2026"
        items={[
          { href: "https://www.timeout.com/bangkok/music/bts-world-tour-arirang-in-bangkok", label: "Time Out Bangkok: guide to the BTS shows, November 2026", note: "Ways in, drop-off points, bag and re-entry rules, waits for a ride, last boats." },
          { href: "https://www.ebm.co.th/cms-routemap/WareHouse/TimeTable/YL_First-Last_Train.pdf", label: "MRT Yellow Line: first and last trains (PDF)", note: "The Airport Rail Link’s last trains from Hua Mak: 23:57 and 00:00." },
          { href: "https://en.thairath.co.th/news/society/2948045", label: "Thairath: Airport Rail Link service", note: "Last trains leave Phaya Thai and Suvarnabhumi at 24:00." },
          { href: "https://metro.bemplc.co.th/Fare-Calculation?lang=en", label: "Bangkok Expressway and Metro: first and last trains", note: "Last Blue Line trains from Phetchaburi, read on 29 December 2026." },
          { href: "https://www.timeout.com/bangkok/news/free-trial-rides-are-planned-for-late-2027-120126", label: "Time Out Bangkok: Orange Line, 1 December 2026", note: "The stadium stop and the trial dates." },
          { href: "https://www.thaiticketmajor.com/concert/bodyslamfest2027.html", label: "Thaiticketmajor: BODYSLAMFEST (in Thai)", note: "Dates, sale date and prices." },
          { href: "https://www.timeout.com/bangkok/news/bruno-mars-in-bangkok-082726", label: "Time Out Bangkok: Bruno Mars", note: "Dates and how tickets are sold." },
        ]}
      >
        <p>
          Not confirmed: walking times to the gates, extra trains on show nights, and where cars will be allowed in 2027. Map data:
          OpenStreetMap contributors.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Which BTS or MRT station is Rajamangala Stadium?", a: "None yet. Use the Airport Rail Link to Ramkhamhaeng or Hua Mak, then a taxi or motorbike taxi. An Orange Line station beside the stadium is planned to open for trial rides in December 2027." },
          { q: "What time is the last train after a Rajamangala concert?", a: "From Hua Mak, the Yellow Line’s sheet lists the last Airport Rail Link train to Phaya Thai at 23:57 and to Suvarnabhumi at 00:00. Another report puts them slightly later, so be on the platform by 23:45. Hua Mak is about 3 km from the stadium in a straight line." },
          { q: "Can I take the canal boat home?", a: "Do not count on it. Some Saen Saep boats finish before 20:30, so use the boat to arrive." },
          { q: "How far is Rajamangala Stadium from Suvarnabhumi Airport?", a: "Allow well over an hour by car after a show. Time Out advises against a flight on the same night." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/impact-arena-getting-home/", label: "IMPACT Arena: last train home" },
          { href: "/bangkok/last-train-getting-back/", label: "Last BTS by station" },
          { href: "/bangkok/mrt-last-train/", label: "Last MRT by station" },
          { href: "/bangkok/getting-around/", label: "Getting around at night" },
        ]}
      />
    </PageShell>
  );
}
