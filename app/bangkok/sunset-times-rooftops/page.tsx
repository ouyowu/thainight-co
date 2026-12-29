import { BookingBox } from "@/components/BookingBox";
import { Diagram, T } from "@/components/Diagram";
import { Evening, eveningHeight, type EveningStep } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok Sunset Times 2027 and When to Reach a Rooftop",
  "Bangkok’s sun sets at 18:01 on 1 January 2027 and 18:29 on 1 April. When the best light starts, which rooftop bars open at 17:00, and when to arrive.",
  "/bangkok/sunset-times-rooftops/",
);

/** Minutes after 17:00. */
const months = [
  { name: "1 Jan", sunset: "18:01", at: 61 },
  { name: "1 Feb", sunset: "18:17", at: 77 },
  { name: "1 Mar", sunset: "18:26", at: 86 },
  { name: "1 Apr", sunset: "18:29", at: 89 },
  { name: "1 May", sunset: "18:33", at: 93 },
];
const x = (minutes: number) => 66 + minutes * 2.2;

const plan: EveningStep[] = [
  { time: "17:00", title: "Doors open", note: ["Most rooftop bars here start now."] },
  { time: "17:15", title: "Be at the lift", note: ["An hour before sunset on 1 February."], tone: "yellow" },
  { time: "17:47", title: "Golden light starts", note: ["Take the skyline photos now."] },
  { time: "18:17", title: "Sunset", note: ["Stay. The city lights come on next."], tone: "red" },
  { time: "18:39", title: "Dark", note: ["Now it is the night view."] },
];

export default function SunsetTimesPage() {
  return (
    <PageShell
      path="/bangkok/sunset-times-rooftops/"
      title="Bangkok Sunset Times, January to April 2027, and When to Reach a Rooftop"
      opening="In Bangkok the sun sets at 18:01 on 1 January 2027, 18:17 on 1 February, 18:26 on 1 March and 18:29 on 1 April. It hardly moves after that. Many rooftop bars open at 17:00, so the window between the door and the sunset is only 60 to 90 minutes. Aim to arrive about an hour before sunset, and stay half an hour after it for the city lights."
      lead="One arrival time covers the whole season: be at the lift between 17:00 and 17:30."
    >
      <Diagram
        title="How long you have between opening and sunset"
        desc="Time from 17:00, when many rooftop bars open, to sunset in Bangkok in 2027. 1 January: sunset 18:01, 61 minutes. 1 February: 18:17, 77 minutes. 1 March: 18:26, 86 minutes. 1 April: 18:29, 89 minutes. 1 May: 18:33, 93 minutes. After sunset it takes about 22 minutes to get dark."
        height={268}
        caption="Yellow: daylight after a 17:00 opening. Green: twilight, about 22 minutes."
      >
        {[
          ["17:00", 0],
          ["17:30", 30],
          ["18:00", 60],
          ["18:30", 90],
        ].map(([label, minutes]) => (
          <g key={label}>
            <T x={x(Number(minutes))} y={22} lines={String(label)} ink="muted" anchor="middle" />
            <path d={`M${x(Number(minutes))} 30V230`} stroke="var(--line)" strokeWidth={1} />
          </g>
        ))}
        {months.map((month, i) => (
          <g key={month.name}>
            <T x={10} y={57 + i * 40} lines={month.name} bold />
            <rect x={x(0)} y={38 + i * 40} width={month.at * 2.2} height={28} rx={4} fill="var(--accent)" />
            <rect x={x(month.at)} y={38 + i * 40} width={22 * 2.2} height={28} rx={4} fill="var(--bottle)" />
            <T x={x(month.at) - 7} y={57 + i * 40} lines={month.sunset} size={15} bold ink="dark" anchor="end" />
          </g>
        ))}
        <T x={10} y={256} lines="The number is the sunset. The right edge is dark." ink="muted" />
      </Diagram>

      <Section title="Sunset times by date">
        <PriceTable
          caption="Sunset in Bangkok, 2027"
          headers={["Date", "Sunset", "Arrive by"]}
          rows={[
            ["1 January", "18:01", "17:00"],
            ["15 January", "about 18:09", "17:10"],
            ["1 February", "18:17", "17:15"],
            ["14 February", "about 18:23", "17:20"],
            ["1 March", "18:26", "17:25"],
            ["15 March", "about 18:28", "17:30"],
            ["1 April", "18:29", "17:30"],
            ["15 April", "about 18:31", "17:30"],
            ["1 May", "18:33", "17:30"],
          ]}
        />
        <p>
          The first-of-the-month times are from a published table. The mid-month times marked “about” are our own calculation with the standard
          solar formula. It came within a minute of the published figure on all five dates we could compare. Thailand does not change its
          clocks.
        </p>
      </Section>

      <Section title="A 1 February evening, minute by minute">
        <Diagram
          title="A rooftop sunset on 1 February 2027"
          desc="17:00 doors open at most rooftop bars listed here. 17:15 be at the lift, an hour before sunset. 17:47 golden light starts. 18:17 sunset. 18:39 dark, and the night view begins."
          height={eveningHeight(plan)}
          caption="Light times for 1 February 2027. In March and April, add about ten minutes."
        >
          <Evening steps={plan} />
        </Diagram>
        <Bullets>
          <li><strong>Face west if you can choose.</strong> When you book, ask for a seat on the sunset side.</li>
          <li><strong>Cloud and haze win.</strong> No table can promise a visible sunset. The lights afterwards are the safer half of the evening.</li>
          <li><strong>Leave time for the ground floor.</strong> Some rooftops check clothes before the lift. <A href="/thailand/nightlife-dress-code/">What to wear</A>.</li>
        </Bullets>
      </Section>

      <Section title="Which rooftops are open before sunset">
        <Diagram
          title="Rooftop opening hours"
          desc="Mahanakhon SkyWalk: 10:00 to midnight, last entry 23:00. Octave: 17:00 to 02:00. Red Sky: 17:00 to 01:00. CRU Champagne Bar: 17:00 to 01:00. Belga Rooftop: 17:00 to 01:00. Sky on 20: 17:00 to 01:00. Tichuca: from 17:00, closing time not given. All are open before sunset."
          height={304}
          caption="Hours on each operator’s own page. The dashed line is sunset on 1 March, 18:26."
        >
          {[12, 15, 18, 21, 24].map((hour) => (
            <T key={hour} x={122 + (hour - 10) * 14} y={20} lines={hour === 24 ? "00" : String(hour)} ink="muted" anchor="middle" />
          ))}
          {(
            [
              ["SkyWalk", 10, 24],
              ["Octave", 17, 26],
              ["Red Sky", 17, 25],
              ["CRU", 17, 25],
              ["Belga", 17, 25],
              ["Sky on 20", 17, 25],
              ["Tichuca", 17, 19],
            ] as const
          ).map(([name, from, to], i) => (
            <g key={name}>
              <T x={10} y={49 + i * 34} lines={name} size={14} bold />
              <rect
                x={122 + (from - 10) * 14}
                y={33 + i * 34}
                width={(to - from) * 14}
                height={22}
                rx={4}
                fill={name === "SkyWalk" ? "var(--bottle)" : "var(--accent)"}
              />
              {name === "Tichuca" ? <T x={122 + (to - 10) * 14 + 8} y={49 + i * 34} lines="“till late”" /> : null}
            </g>
          ))}
          <path d={`M${122 + 8.43 * 14} 28V268`} stroke="var(--foreground)" strokeWidth={2} strokeDasharray="5 4" />
          <T x={122 + 8.43 * 14} y={288} lines="sunset" bold anchor="middle" />
        </Diagram>
        <PriceTable
          caption="Rooftops with hours on the operator’s own page"
          headers={["Place", "Hours", "For a sunset visit"]}
          rows={[
            ["Mahanakhon SkyWalk", "10:00–24:00, last entry 23:00", "1,200 THB for entry 15:30–19:00; 1,000 THB earlier"],
            ["Octave, Marriott Sukhumvit", "17:00–02:00", "The hotel itself sells it as a sunset spot"],
            ["Red Sky, Centara Grand", "17:00–01:00", "Last order 23:30"],
            ["CRU Champagne Bar, Centara Grand", "17:00–01:00", "Aged 20 and over only"],
            ["Belga, Sofitel Sukhumvit", "17:00–01:00", "No singlets or flip-flops"],
            ["Sky on 20, Novotel Sukhumvit 20", "17:00–01:00", "Happy hour 17:00–19:00, from 99 THB"],
            ["Tichuca", "17:00 till late", "Walk-in only, no bookings"],
          ]}
        />
        <p>
          The SkyWalk is the only one here where you can be settled well before the light changes, because it opens in the morning. At Tichuca
          you cannot reserve, so the 17:00 opening is the sunset plan. For prices and views, see <A href="/bangkok/rooftop-bars/">Bangkok
          rooftop bars</A> and <A href="/bangkok/soi-11-rooftop-bars/">the Soi 11 rooftops</A>.
        </p>
      </Section>

      <Section title="Or watch it from the river">
        <p>
          The same times work at ground level. An early-evening walk at <A href="/bangkok/asiatique-evening/">Asiatique</A> or <A href="/bangkok/iconsiam-evening/">ICONSIAM</A> costs
          nothing. If you are booking a dinner cruise for the sunset, compare its departure time with the table above first.
        </p>
      </Section>

      <BookingBox items={[{ label: "Rooftop bars and dining", link: "rooftopBangkok" }, { label: "Bangkok hotels", link: "hotelBangkok" }]} />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.sunrise-sunset.net/thailand/bangkok/2027/02", label: "Sunrise-Sunset: Bangkok, February 2027", note: "Sunset, golden light and twilight for 1 February. The January, March, April and May pages give the other first-of-month times." },
          { href: "https://kingpowermahanakhon.co.th/experience/mahanakhon-skywalk", label: "King Power Mahanakhon: SkyWalk", note: "Hours and the two ticket prices." },
          { href: "https://www.marriott.com/en-us/hotels/bkkms-bangkok-marriott-hotel-sukhumvit/dining/", label: "Bangkok Marriott Sukhumvit: dining", note: "Octave’s hours." },
          { href: "https://www.centarahotelsresorts.com/centaragrand/cgcw/red-sky-rooftop-restaurant", label: "Centara Grand: Red Sky", note: "Hours and last order." },
          { href: "https://www.centarahotelsresorts.com/centaragrand/cgcw/cru-champagne-bar", label: "Centara Grand: CRU Champagne Bar", note: "Hours and the age rule." },
          { href: "https://www.sofitel-bangkok-sukhumvit.com/restaurants-bars/rooftop-bar-bangkok/", label: "Sofitel Bangkok Sukhumvit: Belga", note: "Hours and dress code." },
          { href: "https://www.novotelbangkoksukhumvit20.com/bangkok-restaurants/sky-on-20/", label: "Novotel Sukhumvit 20: Sky on 20", note: "Hours and happy hour." },
          { href: "https://www.tichuca.co/post/tichuca-faqs", label: "Tichuca: questions and answers", note: "Opens 17:00, walk-ins only." },
        ]}
      >
        <p>
          We left out Sky Bar at lebua and Vertigo at Banyan Tree. The first shows no opening hours on the page we read, and the second would not
          load for us. Rooftops also close for rain, wind and private events.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What time is sunset in Bangkok in January?", a: "18:01 on 1 January 2027, moving to about 18:17 by the end of the month." },
          { q: "What time is sunset in Bangkok in February and March?", a: "18:17 on 1 February and 18:26 on 1 March 2027. By the end of March it is about 18:30." },
          { q: "What time should I get to a rooftop bar for sunset?", a: "About an hour before. From January to April that means between 17:00 and 17:30, close to opening time at many bars." },
          { q: "Which Bangkok rooftop opens before 17:00?", a: "Of the seven here, only Mahanakhon SkyWalk, which opens at 10:00. It is an observation deck with a ticket, not only a bar." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/rainy-season-evenings/", label: "Evenings in the rainy season" },
          { href: "/bangkok/rooftop-bars/", label: "Bangkok rooftop bars" },
          { href: "/bangkok/mahanakhon-skywalk/", label: "Mahanakhon SkyWalk tickets" },
          { href: "/bangkok/sky-bar/", label: "Sky Bar dress code" },
          { href: "/bangkok/hotels-with-rooftop-bar/", label: "Hotels with a rooftop bar" },
          { href: "/bangkok/soi-11-rooftop-bars/", label: "Soi 11 rooftop bars" },
        ]}
      />
    </PageShell>
  );
}
