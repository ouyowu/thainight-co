import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok Luggage Storage for a Late Flight: Who Is Open at Night",
  "Checked out at noon and flying after midnight? Which Bangkok luggage counters stay open all night, which close at 22:00 and what they charge.",
  "/bangkok/luggage-storage-last-night/",
);

const at = (hour: number) => 20 + (hour / 24) * 320;

export default function LuggageStoragePage() {
  return (
    <PageShell
      path="/bangkok/luggage-storage-last-night/"
      title="Bangkok Luggage Storage for Your Last Night"
      opening="If you are going out before a late flight, leave your bags at the airport or with your hotel. The storage counters at Suvarnabhumi and Don Mueang are listed as open 24 hours. The ones in Sukhumvit malls close at 22:00, and a bag locked in a mall at 22:05 stays there until 10:00."
      lead="Published prices in July 2026 were 100 to 200 THB a bag for a day. Your hotel usually does it for nothing on the day you check out."
    >
      <Diagram
        title="Opening hours of luggage storage in Bangkok over 24 hours"
        desc="Airport counters at Suvarnabhumi and Don Mueang are open 24 hours. Mall counters at Terminal 21, Emporium and EMSPHERE are open from 10:00 to 22:00. A hotel desk depends on the hotel. After 22:00 only the airport counters, and some hotels, will give a bag back."
        height={262}
        caption="Hours as published by the operator, read in December 2026."
      >
        <rect x={at(22)} y={28} width={at(24) - at(22)} height={186} fill="var(--tarp)" opacity={0.35} />
        {[0, 6, 12, 18, 24].map((h) => (
          <g key={h}>
            <path d={`M${at(h)} 28V214`} stroke="var(--line)" strokeWidth={1} />
            <T x={at(h)} y={20} lines={`${String(h).padStart(2, "0")}:00`} size={12} ink="muted" anchor="middle" />
          </g>
        ))}
        <T x={20} y={48} lines="Airport counters" bold />
        <Box x={at(0)} y={56} w={at(24) - at(0)} h={26} tone="yellow" />
        <T x={at(0) + 8} y={74} lines="Open 24 hours" bold ink="dark" />
        <T x={20} y={110} lines="Mall counters on Sukhumvit" bold />
        <Box x={at(10)} y={118} w={at(22) - at(10)} h={26} tone="green" />
        <T x={at(10) + 8} y={136} lines="10:00 to 22:00" bold />
        <T x={20} y={172} lines="Your hotel desk" bold />
        <Box x={at(0)} y={180} w={at(24) - at(0)} h={26} />
        <T x={at(0) + 8} y={198} lines="Ask: is someone there at night?" />
        <T x={340} y={236} lines="After 22:00, a bag in a mall is locked in" ink="yellow" anchor="end" />
        <T x={340} y={253} lines="until 10:00 the next morning." ink="yellow" anchor="end" />
      </Diagram>

      <Section title="Where, when and how much">
        <PriceTable
          caption="Staffed luggage counters, prices per bag per day as published in July 2026"
          headers={["Counter", "Hours", "Price"]}
          rows={[
            ["Suvarnabhumi, B Floor by the Rail Link: AIRPORTELs", "24 hours", "100 THB, any size"],
            ["Suvarnabhumi, B Floor by FedEx: SmileLugg", "24 hours", "100 THB, S to L"],
            ["Suvarnabhumi, Floor 2 near Exit 4 and Floor 4 near Gate 7: Bellugg", "Published as 24 hours", "150 to 200 THB by size"],
            ["Don Mueang, Terminal 2, Floor 1, Gate 9: AIRPORTELs", "24 hours", "100 THB, any size"],
            ["Terminal 21 Asok, Floor 1: AIRPORTELs", "10:00–22:00", "150 THB, any size"],
            ["Emporium B2 and EMSPHERE B1, Phrom Phong: AIRPORTELs", "10:00–22:00", "150 THB, any size"],
          ]}
        />
        <p>
          These figures come from AIRPORTELs, which is one of the companies in the table and compares itself with the others. We did not
          find the same detail on an independent page, so check the price at the counter. We earn nothing from any of them.
        </p>
      </Section>

      <Section title="Three ways to plan the last evening">
        <Bullets>
          <li>
            <strong>Flight after 01:00, dinner in town.</strong> Leave the bags at the hotel. Pick them up at about 21:30 and go to the
            airport. This is free and needs one detour.
          </li>
          <li>
            <strong>Flight at dawn, out all night.</strong> Take the bags to the airport counter in the afternoon, by Rail Link, and come
            back light. You then go straight from the bar to the airport.
          </li>
          <li>
            <strong>Moving hotel or island next morning.</strong> A mall counter works if you collect before 22:00 or after 10:00. If the bus
            leaves at 07:00, it does not.
          </li>
        </Bullets>
        <p>
          The last train to the airport leaves Phaya Thai at midnight, and the MRT that connects with it stops a little earlier. After that
          it is a car. See <A href="/bangkok/early-flight-first-train/">early flights: first train or night taxi</A>.
        </p>
      </Section>

      <Section title="Ask the hotel these three things">
        <Bullets>
          <li>Is there someone at the desk when I come back, at the exact hour?</li>
          <li>Is the bag in a locked room, and will you give me a tag?</li>
          <li>Can I use a shower or a changing room before I leave?</li>
        </Bullets>
        <p>Small guesthouses and apartments may lock the door at night. If the answer is vague, use a counter.</p>
      </Section>

      <Section title="What to keep on you">
        <Bullets>
          <li>Passport, cards, cash, medicine and the phone charger. No counter should have those.</li>
          <li>The receipt. Take a photo of it, because you will want it at 02:00.</li>
          <li>Clothes for the flight, in a small bag, if you are going to a club first.</li>
        </Bullets>
        <p>
          Vapes and e-liquid are a problem in any bag in Thailand. Read <A href="/thailand/vaping-law-tourists/">the vaping law</A> before you
          hand one over with your bags.
        </p>
      </Section>

      <BookingBox
        title="For the last night"
        items={[
          { label: "Airport transfers", link: "klook" },
          { label: "Bangkok hotels", link: "hotelBangkok" },
        ]}
      />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.airportels.asia/luggage-storage/bangkok-airport-luggage-storage/", label: "AIRPORTELs: luggage storage at Bangkok airports", note: "Counters, hours and prices at both airports. The company says it checked them on 26 July 2026." },
          { href: "https://www.airportels.asia/luggage-storage/luggage-storage-sukhumvit/", label: "AIRPORTELs: luggage storage on Sukhumvit", note: "The three mall counters, 10:00 to 22:00, 150 THB." },
          { href: "https://en.thairath.co.th/news/society/2948045", label: "Thairath: Airport Rail Link service", note: "Last trains leave both ends at 24:00." },
        ]}
      >
        <p>Not confirmed: each counter’s hours on New Year’s Eve and other holidays, and Bellugg’s and SmileLugg’s own current price lists.</p>
      </Sources>

      <FaqList
        items={[
          { q: "Is there 24-hour luggage storage in Bangkok?", a: "Yes, at the airports. AIRPORTELs lists 24-hour counters at both Suvarnabhumi and Don Mueang. Its mall counters on Sukhumvit close at 22:00." },
          { q: "How much does it cost to store a bag at Suvarnabhumi?", a: "In July 2026 the published prices were 100 to 200 THB a bag for a day, depending on the company and the size." },
          { q: "Can I leave my luggage at Terminal 21 overnight?", a: "Yes, but you cannot collect it between 22:00 and 10:00. Do not use it if you have a night flight or an early bus." },
          { q: "Will my hotel keep my bags after checkout?", a: "Most do on the day you leave, usually free. Ask whether the desk is staffed at the hour you plan to come back." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/early-flight-first-train/", label: "Early flight: first train or taxi" },
          { href: "/bangkok/airport/", label: "Bangkok airports to the city" },
          { href: "/bangkok/one-night-plan/", label: "One night in Bangkok" },
          { href: "/pattaya/bangkok-to-pattaya/", label: "Bangkok to Pattaya" },
          { href: "/bangkok/airport-to-sukhumvit-taxi-price/", label: "Suvarnabhumi taxi price" },
        ]}
      />
    </PageShell>
  );
}
