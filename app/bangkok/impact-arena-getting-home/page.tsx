import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, Down, T } from "@/components/Diagram";
import { MapSketch } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { mrtPinkBranch, mrtPinkLine } from "@/lib/mapLines";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "IMPACT Arena: Last Train Home After a Concert",
  "IMPACT Arena has its own MRT station. Be on a train by 23:02 for the BTS, or 22:32 for the MRT Purple Line. Route in, last trains and what to do after.",
  "/bangkok/impact-arena-getting-home/",
);

const cutoffs = [
  { time: "22:32", to: "MRT Purple Line", via: "change at Nonthaburi Civic Center", tone: "plain" },
  { time: "23:02", to: "BTS to Mo Chit, Siam, Asok", via: "change at Wat Phra Sri Mahathat", tone: "yellow" },
  { time: "23:22", to: "SRT Red Line", via: "change at Lak Si", tone: "plain" },
  { time: "00:02", to: "Pink Line main station only", via: "Muang Thong Thani: no city link left", tone: "red" },
] as const;

export default function ImpactArenaPage() {
  return (
    <PageShell
      path="/bangkok/impact-arena-getting-home/"
      title="IMPACT Arena: Getting There, and the Last Train Home"
      opening="IMPACT Arena is in Muang Thong Thani, north of the city, and since 2025 it has its own station: IMPACT Muang Thong Thani, MT01, on a short branch of the MRT Pink Line. To reach Siam or Asok by train after a concert, the line’s own timetable says to leave MT01 before 23:02. The last train of all leaves at 00:02, but by then the BTS connection it was meant to meet has gone."
      lead="Decide on the way in which train you are leaving on. If the encore runs past 22:45, you are choosing between the last song and the BTS."
    >
      <Diagram
        title="Leave IMPACT Muang Thong Thani station before these times"
        desc="From IMPACT Muang Thong Thani station, MT01: before 22:32 to connect with the MRT Purple Line at Nonthaburi Civic Center; before 23:02 to connect with the BTS at Wat Phra Sri Mahathat, for Mo Chit, Siam and Asok; before 23:22 to connect with the SRT Red Line at Lak Si; 00:02 is the last train to Muang Thong Thani main station, with no city rail connection left."
        height={262}
        caption="Operator’s connection times, for normal service. They are approximate, so aim to be earlier."
      >
        <T x={12} y={24} lines="Leave MT01 before" bold ink="yellow" />
        {cutoffs.map((row, i) => (
          <g key={row.time}>
            <Box x={12} y={38 + i * 54} w={84} h={42} tone={row.tone} />
            <T x={54} y={66 + i * 54} lines={row.time} size={21} bold anchor="middle" ink={row.tone === "yellow" ? "dark" : "cream"} />
            <T x={110} y={55 + i * 54} lines={row.to} size={15} bold />
            <T x={110} y={74 + i * 54} lines={row.via} ink="muted" />
          </g>
        ))}
      </Diagram>

      <Section title="The route in">
        <Diagram
          title="Three trains from Siam to IMPACT Arena"
          desc="From Siam or Asok take the BTS Sukhumvit Line north to Wat Phra Sri Mahathat, N17. Walk to the MRT Pink Line and ride to Muang Thong Thani, PK10. Change to the branch for one stop to IMPACT Muang Thong Thani, MT01, and leave by Exit 3 for IMPACT Arena."
          height={294}
          caption="Two changes. The operator allows ten minutes for the walk between the BTS and the Pink Line."
        >
          <Box x={12} y={10} w={336} h={46} />
          <T x={24} y={30} lines="BTS Sukhumvit Line, north" size={15} bold />
          <T x={24} y={48} lines="to Wat Phra Sri Mahathat (N17)" ink="muted" />
          <Down x={40} y1={58} y2={90} />
          <T x={58} y={79} lines="Walk across. Allow 10 minutes." />
          <Box x={12} y={92} w={336} h={46} />
          <T x={24} y={112} lines="MRT Pink Line, towards Nonthaburi" size={15} bold />
          <T x={24} y={130} lines="to Muang Thong Thani (PK10)" ink="muted" />
          <Down x={40} y1={140} y2={172} />
          <T x={58} y={161} lines="Change to the branch platform." />
          <Box x={12} y={174} w={336} h={46} />
          <T x={24} y={194} lines="Pink Line branch, one stop" size={15} bold />
          <T x={24} y={212} lines="to IMPACT Muang Thong Thani (MT01)" ink="muted" />
          <Down x={40} y1={222} y2={252} />
          <Box x={12} y={254} w={336} h={30} tone="yellow" />
          <T x={24} y={274} lines="Exit 3 for IMPACT Arena" size={15} bold ink="dark" />
        </Diagram>
        <Bullets>
          <li><strong>Do not get off at Muang Thong Thani and walk.</strong> The names are close, but that is PK10 on the main road. The arena stop is one more, on the branch.</li>
          <li><strong>From the MRT Blue Line,</strong> change to the BTS first: Sukhumvit to Asok, or Chatuchak Park to Mo Chit.</li>
          <li><strong>Lake Muang Thong Thani, MT02,</strong> is the end of the branch. A trade-show guide sends visitors there for Forum Hall 4, not for the arena.</li>
        </Bullets>
        <p>
          A Thai newspaper gave the branch fare as 15 to 23 THB when charging began in June 2025, and 45 THB at most for the Pink Line and the
          branch together. The BTS is charged separately.
        </p>
      </Section>

      <Section title="Where the station is">
        <Diagram
          title="Map of the arena and the Pink Line"
          desc="Sketch map, north up. The Pink Line runs along the bottom, through Muang Thong Thani station, PK10. A branch runs north to IMPACT Muang Thong Thani, MT01, and on to Lake Muang Thong Thani, MT02. IMPACT Arena is roughly 450 metres east of MT01 in a straight line, and about 1.6 kilometres north of PK10."
          height={262}
          caption="To scale, from OpenStreetMap data. Distances are straight lines, so the walk is longer."
        >
          <MapSketch
            south={13.8925}
            north={13.9225}
            west={100.528}
            east={100.5665}
            height={244}
            scaleKm={1}
            lines={[
              { points: mrtPinkLine, kind: "rail" },
              { points: mrtPinkBranch, kind: "rail" },
            ]}
            spots={[
              { at: [13.8974, 100.5484], label: ["Muang Thong Thani", "PK10, change here"], dx: 10, dy: -26 },
              { at: [13.9104, 100.5443], n: 1, label: "MT01", anchor: "end" },
              { at: [13.9184, 100.5456], label: "Lake, MT02", anchor: "end" },
              { at: [13.9116, 100.5484], n: 2, label: "IMPACT Arena" },
            ]}
          />
        </Diagram>
        <p>
          Exit 3 also leads to the covered link into the Challenger Halls. The organiser of a 2027 trade show lists its hours as 08:00 to
          22:00 on weekdays and 08:00 to 23:30 at weekends and on public holidays, and says they can change. After a weekday concert, be ready
          to go back at street level.
        </p>
      </Section>

      <Section title="Last trains from MT01">
        <PriceTable
          caption="Last connections from IMPACT Muang Thong Thani, normal service"
          headers={["Going to", "Leave MT01 before", "The train you are catching"]}
          rows={[
            ["MRT Purple Line, Tao Poon", "22:32", "23:18 from Nonthaburi Civic Center"],
            ["BTS, all the way to Siam, Asok and Kheha", "23:02", "23:28 from Wat Phra Sri Mahathat"],
            ["SRT Red Line, Krung Thep Aphiwat", "23:22", "00:11 from Lak Si"],
            ["Muang Thong Thani main station only", "00:02, last train", "None into the city"],
          ]}
        />
        <p>
          There is a little slack after 23:02 that the Pink Line sheet does not mention. The BTS also lists a 23:43 train from Wat Phra Sri
          Mahathat as far as Samrong, which passes Siam and Asok, and a 00:13 as far as Ha Yaek Lat Phrao. The sheet allows 26 minutes
          between leaving MT01 and the BTS departure. By that sum, leaving MT01 by about 23:15 could still catch the 23:43. That is our
          arithmetic, not a promise from either operator.
        </p>
        <p>
          The operator says it may add trains for special events. When the branch opened, a newspaper reported that fans from shows ending near
          midnight had missed it, and that organisers were being asked to finish earlier. So check the event’s own page for extra trains, and do not count on them.
        </p>
      </Section>

      <Section title="If you miss it">
        <Bullets>
          <li><strong>Order the car away from the doors.</strong> Walk to a hotel or shop front first, so the driver can find you. See <A href="/bangkok/getting-around/">getting around at night</A>.</li>
          <li><strong>Agree on the meter</strong> if you flag a taxi. <A href="/bangkok/taxi-fare/">How the meter works</A>.</li>
          <li><strong>Vans are not a way home.</strong> The venue lists its vans to Victory Monument until 22:00 and Chatuchak until 21:00.</li>
          <li><strong>Flying the next morning?</strong> The venue puts Don Mueang Airport at about 15 minutes by taxi and Suvarnabhumi at about 45. A hotel out here may suit you better than one downtown.</li>
        </Bullets>
        <p>
          Driving instead? The venue lists its arena car parks as open mostly 06:00 to midnight, with the Portal car park to 02:00 on event days.
        </p>
      </Section>

      <Section title="Concerts listed at IMPACT Arena, early 2027">
        <PriceTable
          caption="Three shows on the promoter’s own pages, read on 29 December 2026"
          headers={["Date", "Act", "What the promoter’s page says"]}
          rows={[
            ["Monday 25 January 2027", "Westlife", "IMPACT Arena; no start time shown"],
            ["Tuesday 9 February 2027", "Maroon 5", "IMPACT Arena; e-ticket only; no start time shown"],
            ["Friday 12 February 2027", "KATSEYE", "IMPACT Arena; mobile ticket only; no start time shown"],
          ]}
        />
        <p>
          All three are sold through ticketmaster.co.th, according to the promoter. We did not check what is left. The start time matters for the train, so look for it on your ticket.
        </p>
      </Section>

      <BookingBox items={[{ label: "Bangkok hotels", link: "hotelBangkok" }]} />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.ebm.co.th/cms-routemap/WareHouse/TimeTable/PK_First-Last_Train.pdf", label: "MRT Pink Line: first and last trains (PDF)", note: "All MT01 times and connection cut-offs. The sheet has no issue date and calls its times approximate." },
          { href: "https://www.nbm.co.th/en/traintime-frequency/", label: "MRT Pink Line: train times", note: "Links to that sheet, and says trains may be added for special events." },
          { href: "https://www.bts.co.th/eng/traintime-frequency/", label: "BTS: train times and frequency", note: "The 23:28, 23:43 and 00:13 departures from Wat Phra Sri Mahathat." },
          { href: "https://www.motorexpo.co.th/en/news/5041", label: "Motor Expo, 20 May 2025: Pink Line extension", note: "Exit 3 for IMPACT Arena, and the change at Muang Thong Thani." },
          { href: "https://propakasia.com/ppka/2027/en/venue.asp", label: "ProPak Asia 2027: getting to the venue", note: "Exits for each hall, and the hours of the covered link." },
          { href: "https://www.dailynews.co.th/news/4820545/", label: "Daily News, June 2025 (in Thai)", note: "Branch fares and the missed-last-train reports. One source for the fares." },
          { href: "https://www.impact.co.th/en/visitors/transportation-parking", label: "IMPACT: transport and parking", note: "Vans, taxi times and car-park hours." },
          { href: "https://www.livenationtero.co.th/event/westlife-25-the-anniversary-world-tour-bangkok-tickets-edp1686411", label: "Live Nation Tero: Westlife", note: "Date and venue. The Maroon 5 and KATSEYE pages are on the same site." },
        ]}
      >
        <p>
          Not confirmed: the walking time from MT01 to the arena door, show times, and whether extra trains will run on any 2027 date. Map
          outline: OpenStreetMap contributors.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Which station is IMPACT Arena?", a: "IMPACT Muang Thong Thani, MT01, on the branch of the MRT Pink Line. Use Exit 3. Change trains at Muang Thong Thani, PK10." },
          { q: "What time is the last train from IMPACT Arena?", a: "The last train leaves MT01 at 00:02, but it only reaches Muang Thong Thani. For the BTS to Siam or Asok, the operator says to leave MT01 before 23:02." },
          { q: "How do I get from Siam to IMPACT Arena by train?", a: "BTS Sukhumvit Line north to Wat Phra Sri Mahathat, MRT Pink Line to Muang Thong Thani, then one stop on the branch to IMPACT Muang Thong Thani." },
          { q: "Is IMPACT Arena near Don Mueang Airport?", a: "Yes. The venue gives about 15 minutes by taxi, against about 45 minutes from Suvarnabhumi. Traffic after a show can change both." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/rajamangala-stadium-getting-home/", label: "Rajamangala Stadium: getting home" },
          { href: "/bangkok/last-train-getting-back/", label: "Last BTS by station" },
          { href: "/bangkok/mrt-last-train/", label: "Last MRT by station" },
          { href: "/bangkok/taxi-fare/", label: "Bangkok taxi fares" },
          { href: "/bangkok/don-mueang-to-sukhumvit-taxi-price/", label: "Don Mueang to Sukhumvit by taxi" },
        ]}
      />
    </PageShell>
  );
}
