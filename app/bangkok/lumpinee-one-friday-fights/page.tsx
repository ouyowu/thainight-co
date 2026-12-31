import { BookingBox } from "@/components/BookingBox";
import { Diagram } from "@/components/Diagram";
import { Evening, MapSketch, eveningHeight, type EveningStep } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "ONE Friday Fights at Lumpinee: 2027 Dates and Tickets",
  "ONE at Lumpinee restarts on 22 January 2027. Official ticket prices by seat, when doors open, the Saturday morning cards and the train back to the city.",
  "/bangkok/lumpinee-one-friday-fights/",
);

const friday: EveningStep[] = [
  { time: "17:30", title: "Doors open", note: ["The time on the official ticket page"] },
  { time: "18:30", title: "The Inner Circle", note: ["The first card of the night"], tone: "yellow" },
  { time: "20:30", title: "ONE Friday Fights", note: ["The second card, same ring"], tone: "yellow" },
  { time: "23:28", title: "Last full BTS south", note: ["From Wat Phra Sri Mahathat, one stop", "from the stadium’s Pink Line station"] },
  { time: "23:43", title: "Later BTS, to Samrong", note: ["Still stops at Siam and Asok"] },
];

export default function LumpineeOnePage() {
  return (
    <PageShell
      path="/bangkok/lumpinee-one-friday-fights/"
      title="ONE Friday Fights at Lumpinee: 2027 Dates, Tickets and Getting Home"
      opening="ONE Championship’s Friday nights at Lumpinee Stadium start again on 22 January 2027. The Inner Circle begins at 18:30 and ONE Friday Fights at 20:30, with doors at 17:30. From 29 January, official tickets are 1,000 THB for an unreserved seat up to 5,000 THB at ringside. Opening night runs from 1,500 to 8,000 THB."
      lead="Lumpinee is on Ram Inthra Road in north Bangkok, not in Lumphini Park. The old stadium by the park closed years ago, and drivers still mix them up."
    >
      <Diagram
        title="A Friday at Lumpinee, from doors to the last train"
        desc="Doors open at 17:30. The Inner Circle starts at 18:30. ONE Friday Fights starts at 20:30. The last BTS train that runs the full line south leaves Wat Phra Sri Mahathat at 23:28, and a later one at 23:43 runs as far as Samrong, stopping at Siam and Asok."
        height={eveningHeight(friday)}
        caption="Start times converted from the US times on ONE’s event list. Train times are for normal service."
      >
        <Evening steps={friday} />
      </Diagram>

      <Section title="Ticket prices for 2027">
        <PriceTable
          caption="Lumpinee, from the official ticket page, read on 31 December 2026"
          headers={["Seat", "Opening night, 22 January", "Fridays from 29 January"]}
          rows={[
            ["Ringside", "8,000 THB", "5,000 THB"],
            ["Cat 1", "4,500 THB", "3,500 THB"],
            ["Cat 2", "3,500 THB", "2,500 THB"],
            ["Cat 3", "1,500 THB", "2,000 THB"],
            ["Cat 4, unreserved", "Not listed", "1,000 THB"],
          ]}
        />
        <p>
          Thaiticketmajor adds a 30 THB fee to each ticket. Its main listing runs from 29 January to 17 December 2027. On opening night the better seats cost more, but Cat 3 is 500 THB cheaper. The two Friday
          cards are sold under one name, The Inner Circle and ONE Lumpinee.
        </p>
        <p>
          Which seat? Cat 4 is the cheap way to find out if you like it, but the seat is not reserved, so arrive when the doors open. Pay for
          a numbered seat if you plan to come after dinner for the 20:30 card.
        </p>
      </Section>

      <Section title="Dates on the official calendar">
        <PriceTable
          caption="ONE at Lumpinee, January to early March 2027, Bangkok time"
          headers={["Date", "Card", "Starts"]}
          rows={[
            ["Fri 22 January", "The Inner Circle 44, then ONE Friday Fights 184", "18:30, 20:30"],
            ["Fri 29 January", "The Inner Circle, then ONE Friday Fights", "18:30, 20:30"],
            ["Sat 30 January", "ONE Fight Night 51", "09:00, morning"],
            ["Fri 5, 12, 19, 26 February", "The Inner Circle, then ONE Friday Fights", "18:30, 20:30"],
            ["Sat 20 February", "ONE Fight Night 52", "09:00, morning"],
            ["Fri 5 March", "The Inner Circle, then ONE Friday Fights", "18:30, 20:30"],
            ["Sat 6 March", "ONE Fight Night 53", "09:00, morning"],
          ]}
        />
        <Bullets>
          <li><strong>There is no ONE card on the first three Fridays of January.</strong> Some fan calendars show 8 January. ONE’s own list and the ticket seller both start on the 22nd.</li>
          <li><strong>The Saturday cards really are in the morning.</strong> They are timed for Friday evening in the United States. For 30 January the ticket page gives doors at 08:00. Do not turn up at night.</li>
          <li><strong>Fighters change.</strong> Check the card a day or two before if you are going for one name.</li>
        </Bullets>
      </Section>

      <Section title="How to get there">
        <Diagram
          title="Map of Lumpinee Stadium and the Pink Line"
          desc="Sketch map, north up. Lumpinee Stadium is on Ram Inthra Road. The nearest station is Ram Inthra 3 on the MRT Pink Line, about 0.8 kilometres north-west in a straight line. One stop further west is Wat Phra Sri Mahathat, where the Pink Line meets the BTS, about 1.6 kilometres from the stadium. Lat Pla Khao station is about 1.1 kilometres south-east."
          height={222}
          caption="To scale, from OpenStreetMap data. Distances are straight lines, so the walk is longer."
        >
          <MapSketch
            south={13.8575}
            north={13.8805}
            west={100.589}
            east={100.6255}
            height={206}
            scaleKm={0.5}
            lines={[{ points: [[13.87436, 100.5972], [13.87095, 100.60262], [13.8628, 100.61781]], kind: "rail" }]}
            spots={[
              { at: [13.867, 100.60873], n: 1, label: "Lumpinee Stadium", anchor: "end", dy: 24 },
              { at: [13.87095, 100.60262], n: 2, label: "Ram Inthra 3 (PK17)" },
              { at: [13.87528, 100.59673], label: ["Wat Phra Sri Mahathat", "BTS N17, Pink Line PK16"], dx: 10, dy: -12 },
              { at: [13.8628, 100.61781], label: ["Lat Pla Khao", "PK18"], anchor: "end", dx: -8, dy: 14 },
            ]}
          />
        </Diagram>
        <Bullets>
          <li><strong>By train:</strong> BTS Sukhumvit Line north to Wat Phra Sri Mahathat, then the MRT Pink Line one stop to Ram Inthra 3. The stadium is about 0.8 km away in a straight line. Walk or take a short taxi.</li>
          <li><strong>By taxi or Grab:</strong> say “Sanam Muay Lumpinee, Ram Inthra”. If the map pin is beside Lumphini Park, it is wrong.</li>
          <li><strong>On a Friday,</strong> the roads north are slow from late afternoon. The train is the safer choice for 18:30.</li>
        </Bullets>
      </Section>

      <Section title="Getting back">
        <p>
          We found no official finishing time, and guides disagree, from about 22:30 to 23:30. So watch the clock, not the bill. From Wat Phra
          Sri Mahathat, the BTS lists 23:28 as the last train down the full line, 23:43 to Samrong, and 00:13 only as far as Ha Yaek Lat Phrao.
        </p>
        <p>
          Give yourself at least half an hour from your seat to that platform. That is our margin. If the main event starts after 23:00, stay for it
          and take a car: see <A href="/bangkok/taxi-fare/">what a taxi should cost</A>.
        </p>
      </Section>

      <Section title="Lumpinee or Rajadamnern?">
        <p>
          Choose a Friday at Lumpinee for a televised show with fighters from many countries. Choose Rajadamnern if you are free on another
          night or staying near the old town. The two are compared on <A href="/bangkok/muay-thai/">Muay Thai tickets in Bangkok</A>, and{" "}
          <A href="/bangkok/muay-thai-first-night/">your first Muay Thai night</A> explains what happens in the ring.
        </p>
      </Section>

      <BookingBox items={[{ label: "Compare Muay Thai tickets in Bangkok", link: "muayThaiBangkok" }]} />

      <Sources
        checked="31 December 2026"
        items={[
          { href: "https://www.onefc.com/events/", label: "ONE Championship: events", note: "Dates and US start times, which we converted to Bangkok time." },
          { href: "https://www.thaiticketmajor.com/sport/one-lumpinee-184.html", label: "Thaiticketmajor: ONE Lumpinee 184 (in Thai)", note: "22 January 2027: doors and prices." },
          { href: "https://www.thaiticketmajor.com/sport/one-lumpinee-2027.html", label: "Thaiticketmajor: The Inner Circle and ONE Lumpinee 2027 (in Thai)", note: "Doors, prices and which seats are reserved." },
          { href: "https://www.thaiticketmajor.com/sport/one-fight-night-51.html", label: "Thaiticketmajor: ONE Fight Night 51 (in Thai)", note: "30 January 2027, doors at 08:00." },
          { href: "https://muaythaistadiums.com/one-championship-one-lumpinee-friday-fights/", label: "Muay Thai Stadiums: ONE Lumpinee", note: "An independent guide that says the night usually ends by 23:30." },
          { href: "https://www.bts.co.th/eng/traintime-frequency/", label: "BTS: train times and frequency", note: "Last trains from Wat Phra Sri Mahathat, read on 29 December 2026." },
        ]}
      >
        <p>
          Not confirmed: when each night ends, how many seats are left, and prices at the stadium window. Map data: OpenStreetMap contributors.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What time does ONE Friday Fights start?", a: "20:30 in Bangkok. Another card, The Inner Circle, starts at 18:30 on the same night, and doors open at 17:30." },
          { q: "How much are ONE Lumpinee tickets in 2027?", a: "From 29 January: 1,000, 2,000, 2,500, 3,500 and 5,000 THB, plus a 30 THB fee per ticket. The opening night on 22 January is 1,500 to 8,000 THB." },
          { q: "Is there a ONE event at Lumpinee in early January 2027?", a: "None is on ONE’s own list before Friday 22 January 2027." },
          { q: "Which station is Lumpinee Stadium?", a: "Ram Inthra 3 on the MRT Pink Line, one stop from the BTS at Wat Phra Sri Mahathat. Lumphini station on the Blue Line is by the park, far from the stadium." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/muay-thai/", label: "Muay Thai tickets in Bangkok" },
          { href: "/bangkok/rajadamnern-seats/", label: "Rajadamnern seats" },
          { href: "/bangkok/muay-thai-first-night/", label: "Your first Muay Thai night" },
          { href: "/bangkok/last-train-getting-back/", label: "Last BTS by station" },
        ]}
      />
    </PageShell>
  );
}
