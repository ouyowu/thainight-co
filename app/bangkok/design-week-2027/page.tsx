import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, T } from "@/components/Diagram";
import { Evening, MapSketch, eveningHeight, type EveningStep } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { chaoPhraya, mrtBlueLineWest } from "@/lib/mapLines";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok Design Week 2027: Dates and an Evening Plan",
  "Bangkok Design Week runs 18–28 February 2027, centred on Charoen Krung and Talat Noi. What stayed open late in 2026, how to get there, and last trains.",
  "/bangkok/design-week-2027/",
);

const DATES = [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28];

const evening: EveningStep[] = [
  { time: "16:30", title: "MRT Hua Lamphong", note: ["Walk south into Talat Noi while it is light."] },
  { time: "17:30", title: "Talat Noi lanes", note: ["Small venues first. They close first."] },
  { time: "18:25", title: "Sunset by the river", note: ["Around River City and Si Phraya pier."] },
  { time: "19:00", title: "Grand Postal Building", note: ["The hub. Its show ran to 22:00 in 2026."], tone: "yellow" },
  { time: "21:00", title: "Dinner on Charoen Krung", note: ["Or a taxi to Phra Nakhon for the lights."] },
  { time: "23:15", title: "Head for the train", note: ["Hua Lamphong to Sukhumvit: last at 23:30."], tone: "red" },
];

export default function DesignWeekPage() {
  return (
    <PageShell
      path="/bangkok/design-week-2027/"
      title="Bangkok Design Week 2027: Dates, Area and an Evening Plan"
      opening="Bangkok Design Week 2027 runs from Thursday 18 to Sunday 28 February. It is the tenth edition, and the hub is again Charoen Krung and Talat Noi, by the river. The programme and opening hours were not out when we checked on 29 December 2026. In 2026 many outdoor and headline pieces were listed until 22:00, and most were free, which makes it one of the easier evenings out in the city."
      lead="Start in the late afternoon, finish at the hub after dark, and be at Hua Lamphong before 23:30 if you are staying on Sukhumvit."
    >
      <Diagram
        title="Bangkok Design Week 2027 on the calendar"
        desc="Calendar for 15 to 28 February 2027, Monday to Sunday. The festival runs from Thursday 18 to Sunday 28 February. Sunday 21 February is Makha Bucha, when ordinary shops and restaurants cannot sell alcohol. The two weekends inside the festival are 20 to 21 and 27 to 28 February."
        height={196}
        caption="Dates from the festival’s own site. The holiday is from the Bank of Thailand calendar."
      >
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
          <T key={day} x={35 + i * 48.5} y={24} lines={day} ink="muted" anchor="middle" />
        ))}
        {DATES.map((date, i) => {
          const on = date >= 18;
          const holiday = date === 21;
          return (
            <g key={date}>
              <Box x={14 + (i % 7) * 48.5} y={34 + Math.floor(i / 7) * 50} w={42} h={42} tone={holiday ? "red" : on ? "yellow" : "plain"} />
              <T
                x={35 + (i % 7) * 48.5}
                y={61 + Math.floor(i / 7) * 50}
                lines={String(date)}
                size={17}
                bold={on}
                anchor="middle"
                ink={holiday ? "cream" : on ? "dark" : "muted"}
              />
            </g>
          );
        })}
        <Box x={14} y={142} w={18} h={18} tone="yellow" />
        <T x={40} y={156} lines="Design Week, 18–28 February" />
        <Box x={14} y={168} w={18} h={18} tone="red" />
        <T x={40} y={182} lines="Design Week and Makha Bucha: few alcohol sales" />
      </Diagram>

      <Section title="What is confirmed, and what is not">
        <PriceTable
          caption="Bangkok Design Week 2027, as published by 29 December 2026"
          headers={["", "Status"]}
          rows={[
            ["Dates", "18–28 February 2027, confirmed by the organiser"],
            ["Theme", "“Design to Last”"],
            ["Hub", "Charoen Krung and Talat Noi"],
            ["Other areas on the festival site", "Phra Nakhon, Pak Khlong Talat, Yaowarat and Song Wat, Bang Pho, Khlong San, Sam Yan and Siam"],
            ["Programme and venues", "Not published yet"],
            ["Opening hours", "Not published yet"],
            ["Tickets", "Not published yet. Most 2026 listings we read were free"],
          ]}
        />
      </Section>

      <Section title="How late things stayed open in 2026">
        <Diagram
          title="Closing times in the 2026 programme"
          desc="Hours printed for the 2026 festival. TCDC inside the Grand Postal Building: 10:30 to 19:00. An exhibition at River City: 11:00 to 20:00. The General Post Office show: 11:00 to 22:00. New World Mall in Bang Lamphu: 11:00 to 22:00. The Phra Nakhon pavilion: 11:00 to 22:00. The Bang Lamphu canal lights: 11:00 to 22:00."
          height={272}
          caption="Six 2026 listings. A guide to the pattern only: 2027 hours may differ."
        >
          {[11, 14, 17, 20, 22].map((hour) => (
            <g key={hour}>
              <T x={140 + (hour - 10) * 16} y={20} lines={String(hour)} ink="muted" anchor="middle" />
              <path d={`M${140 + (hour - 10) * 16} 28V240`} stroke="var(--line)" strokeWidth={1} />
            </g>
          ))}
          {(
            [
              ["TCDC", 10.5, 19],
              ["River City show", 11, 20],
              ["Post Office show", 11, 22],
              ["New World Mall", 11, 22],
              ["Phra Nakhon", 11, 22],
              ["Canal lights", 11, 22],
            ] as const
          ).map(([name, from, to], i) => (
            <g key={name}>
              <T x={10} y={52 + i * 35} lines={name} bold={to === 22} />
              <rect
                x={140 + (from - 10) * 16}
                y={36 + i * 35}
                width={(to - from) * 16}
                height={22}
                rx={4}
                fill={to === 22 ? "var(--accent)" : "var(--bottle)"}
              />
            </g>
          ))}
          <T x={10} y={262} lines="Green: closes by 20:00. Yellow: open to 22:00." ink="muted" />
        </Diagram>
        <Bullets>
          <li><strong>Go inside first, outside later.</strong> The indoor design centre closed at 19:00. The light pieces are the ones worth saving for after dark.</li>
          <li><strong>One show was timed.</strong> The New World Mall light show was listed for 20:00 to 21:00, with tickets at 149 to 199 THB. The rest of that building was free.</li>
          <li><strong>2026 ran earlier in the year,</strong> 29 January to 8 February. Old posts with those dates are not about 2027.</li>
        </Bullets>
      </Section>

      <Section title="Where it is">
        <Diagram
          title="Map of the Design Week hub"
          desc="Sketch map, north up. The Chao Phraya river runs down the left. MRT Hua Lamphong is at the top, about 1.2 kilometres from the Grand Postal Building in a straight line. BTS Saphan Taksin is at the bottom, about 900 metres from it. Si Phraya pier is on the river, about 400 metres from it. Talat Noi lies between Hua Lamphong and Si Phraya pier."
          height={322}
          caption="To scale, from OpenStreetMap data. Distances are straight lines, so walks are longer."
        >
          <MapSketch
            south={13.7155}
            north={13.7435}
            west={100.499}
            east={100.532}
            height={304}
            scaleKm={0.5}
            lines={[
              { points: chaoPhraya, kind: "water" },
              { points: mrtBlueLineWest, kind: "rail" },
            ]}
            spots={[
              { at: [13.7376, 100.5171], n: 1, label: "MRT Hua Lamphong", dy: -8 },
              { at: [13.7335, 100.513], n: 2, label: "Talat Noi" },
              { at: [13.7295, 100.513], label: "Si Phraya pier", anchor: "end", dx: -14 },
              { at: [13.7271, 100.5153], n: 3, label: ["Grand Postal", "Building"] },
              { at: [13.7188, 100.5142], n: 4, label: "BTS Saphan Taksin" },
              { at: [13.7422, 100.5099], label: "Wat Mangkon", anchor: "end", dy: 14 },
            ]}
          />
        </Diagram>
        <Bullets>
          <li><strong>MRT Hua Lamphong</strong> puts you at the top of Talat Noi. Time Out suggests it, as street parking is scarce.</li>
          <li><strong>Boat to Si Phraya pier</strong> is the other suggestion, for the way in. Public boats stop early in the evening. <A href="/bangkok/river-boats-last-boat/">Last boats by pier</A>.</li>
          <li><strong>BTS Saphan Taksin</strong> is nearer to the Grand Postal Building than Hua Lamphong is. The building is at 1160 Charoen Krung Road.</li>
        </Bullets>
      </Section>

      <Section title="An evening that works">
        <Diagram
          title="An evening at Bangkok Design Week"
          desc="16:30 MRT Hua Lamphong, walk south into Talat Noi. 17:30 the Talat Noi lanes, small venues first. About 18:25 sunset by the river near River City and Si Phraya pier. 19:00 the Grand Postal Building hub, where the 2026 show ran to 22:00. 21:00 dinner on Charoen Krung, or a taxi to Phra Nakhon for the lights. 23:15 head for the train: the last MRT from Hua Lamphong to Sukhumvit is 23:30."
          height={eveningHeight(evening)}
          caption="Our suggestion, built on 2026 hours. Check the 2027 programme before you follow it."
        >
          <Evening steps={evening} />
        </Diagram>
        <PriceTable
          caption="Last trains near the hub, normal service"
          headers={["From", "Towards", "Last train"]}
          rows={[
            ["MRT Hua Lamphong", "Si Lom, Sukhumvit, Chatuchak", "23:30"],
            ["MRT Hua Lamphong", "Tha Phra, Lak Song", "00:10"],
            ["BTS Saphan Taksin", "Siam and National Stadium", "23:46"],
            ["BTS Saphan Taksin", "Bang Wa", "00:14"],
          ]}
        />
      </Section>

      <Section title="If you want a drink, mind Sunday 21 February">
        <p>
          Sunday 21 February 2027 is Makha Bucha. Shops and ordinary restaurants cannot sell alcohol that day. Licensed hotels and licensed
          nightlife venues are exempt, but some choose not to serve. It is a good evening for the exhibitions, and a poor one for a bar crawl.
          See <A href="/thailand/alcohol-ban-days-2027/">alcohol-free days in 2027</A>. On any other night, two bars from our <A href="/bangkok/live-jazz-bars/">jazz guide</A> are close: Foojohn on Charoen Krung 31 and The
          Bamboo Bar at the Mandarin Oriental.
        </p>
      </Section>

      <BookingBox items={[{ label: "Bangkok hotels", link: "hotelBangkok" }, { label: "Chao Phraya dinner cruises", link: "dinnerCruise" }]} />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.bangkokdesignweek.com/en/bkkdw2027/about", label: "Bangkok Design Week 2027 (organiser)", note: "Dates, theme, hub and the list of areas." },
          { href: "https://www.cea.or.th/news-updates/Bangkok-Design-Week-2027-en", label: "Creative Economy Agency, 26 August 2026", note: "The announcement of the tenth edition." },
          { href: "https://www.timeout.com/bangkok/news/bangkok-design-week-122326", label: "Time Out Bangkok, 23 December 2026", note: "Getting there by MRT or boat." },
          { href: "https://www.timeout.com/bangkok/things-to-do/must-see-bangkok-design-week-highlights", label: "Time Out Bangkok: 2026 highlights", note: "2026 hours and the New World Mall ticket." },
          { href: "https://www.bangkokdesignweek.com/en/bkkdw2026/program/145915", label: "2026 programme: Canal Glow", note: "11:00–22:00, free. The Phra Nakhon pavilion and River City listings are on the same site." },
          { href: "https://metro.bemplc.co.th/Fare-Calculation?lang=en", label: "MRT Blue Line operator", note: "Hua Lamphong last trains, shown for 29 December 2026." },
          { href: "https://www.bts.co.th/eng/traintime-frequency/", label: "BTS: train times and frequency", note: "Saphan Taksin last trains." },
        ]}
      >
        <p>
          We will add hours when the organiser prints the programme. Map outlines: OpenStreetMap contributors.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "When is Bangkok Design Week 2027?", a: "Thursday 18 to Sunday 28 February 2027. It is the tenth edition." },
          { q: "Is Bangkok Design Week free?", a: "The 2027 ticket details are not out. In 2026 most listings we read were free, with a few ticketed shows such as one at 149 to 199 THB." },
          { q: "Is Bangkok Design Week open at night?", a: "In 2026 several outdoor and headline pieces were listed until 22:00, while the design centre closed at 19:00. Hours for 2027 are not published yet." },
          { q: "How do I get to Talat Noi and Charoen Krung?", a: "Take the MRT to Hua Lamphong for Talat Noi, or the BTS to Saphan Taksin for the southern end of Charoen Krung. By day, public boats stop at Si Phraya pier." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/chinatown-hotels/", label: "Chinatown hotels" },
          { href: "/bangkok/river-boats-last-boat/", label: "Last river boat" },
          { href: "/bangkok/live-jazz-bars/", label: "Live jazz bars" },
          { href: "/bangkok/iconsiam-evening/", label: "An evening at ICONSIAM" },
          { href: "/thailand/alcohol-ban-days-2027/", label: "Alcohol-free days in 2027" },
        ]}
      />
    </PageShell>
  );
}
