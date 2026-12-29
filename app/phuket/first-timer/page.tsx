import { BookingBox } from "@/components/BookingBox";
import { Diagram } from "@/components/Diagram";
import { Evening, eveningHeight, type EveningStep } from "@/components/DiagramParts";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, LinkList, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Phuket Nightlife First-Timer Guide",
  "First night in Phuket: Simon Cabaret or Muay Thai, then Bangla Road in Patong. Beach clubs and Old Town if you want a quieter evening.",
  "/phuket/first-timer/",
);

const evening: EveningStep[] = [
  { time: "18:00", title: "Simon Cabaret", note: ["Shows at 18:00, 19:30 and 21:00,", "about 70 minutes each"], tone: "yellow" },
  { time: "19:30", title: "Dinner in Patong", note: ["Bangla Road is closed to cars by now"] },
  { time: "21:00", title: "Last bus to Phuket Town", note: ["From the Patong Beach stop, 50 baht.", "The last one to the airport is at 20:20."], tone: "green" },
  { time: "21:30", title: "Walk Bangla Road once", note: ["Then choose a bar or a club"], tone: "yellow" },
  { time: "00:00", title: "Shops and restaurants stop", note: ["selling alcohol"], tone: "red" },
  { time: "01:00", title: "Last bus to Karon and Kata", note: ["Smart Bus from the PEA Patong stop,", "100 baht. The one before is at 00:15."], tone: "green" },
  { time: "04:00", title: "Latest a licensed club may close", note: ["Ride home by Grab or Bolt"], tone: "red" },
];

export default function PhuketFirstTimerPage() {
  return (
    <PageShell path="/phuket/first-timer/" title="Phuket Nightlife First-Timer Guide">
      <Section title="Quick answer">
        <p>
          Easiest first night: stay in Patong, see{" "}
          <A href="/phuket/simon-cabaret/">Simon Cabaret</A> or a{" "}
          <A href="/phuket/muay-thai/">Muay Thai</A> fight early, eat, then walk{" "}
          <A href="/phuket/bangla-road/">Bangla Road</A>. Want sunset and a pool instead of a club
          strip → a west-coast <A href="/phuket/beach-clubs/">beach club</A>, then an early night.
          Want a local bar, not a club → Phuket Old Town.
        </p>
      </Section>

      <Section title="The main areas">
        <PriceTable
          caption="The main areas"
          headers={["Area", "Best for", "What it is", "First-timer"]}
          rows={[
            ["Patong – Bangla Road", "First night, on foot", "Clubs and bar-hopping after the street closes to cars", "★★★★★"],
            ["West-coast beach clubs", "Daytime into sunset", "Pools and DJs at Bang Tao, Kamala and nearby", "★★★★"],
            ["Phuket Old Town", "Cocktails, Sunday market", "Quieter bars, a local crowd", "★★★★"],
            ["Kata and Karon", "A calm beach evening", "Beach bars and pubs that thin out late", "★★★"],
          ]}
        />
      </Section>

      <Section title="Recommended first night plan">
        <Diagram
          title="Your first night in Phuket, based in Patong, hour by hour"
          desc="18:00: Simon Cabaret. Shows at 18:00, 19:30 and 21:00, about 70 minutes each. 19:30: Dinner in Patong. Bangla Road is closed to cars by now. 21:00: Last bus to Phuket Town. From the Patong Beach stop, 50 baht. The last one to the airport is at 20:20. 21:30: Walk Bangla Road once. Then choose a bar or a club. 00:00: Shops and restaurants stop. selling alcohol. 01:00: Last bus to Karon and Kata. Smart Bus from the PEA Patong stop, 100 baht. The one before is at 00:15. 04:00: Latest a licensed club may close. Ride home by Grab or Bolt."
          height={eveningHeight(evening)}
          caption="The plan is our suggestion. Show and bus times were read on 29 December 2026."
        >
          <Evening steps={evening} />
        </Diagram>
        <ol className="list-decimal space-y-1 pl-5">
          <li>Late afternoon — beach time, or a sunset stop if you are already on the west coast</li>
          <li>18:00–20:30 — <A href="/phuket/simon-cabaret/">Simon Cabaret</A> or <A href="/phuket/muay-thai/">Muay Thai</A></li>
          <li>Dinner in Patong, or at a <A href="/phuket/night-markets/">night market</A> if the night is a market night</li>
          <li>21:00 onward — walk <A href="/phuket/bangla-road/">Bangla Road</A> once before you pick a club</li>
          <li>Home by Grab or Bolt, booked a couple of blocks off the pedestrian street. Staying in Karon or Kata? The <A href="/phuket/smart-bus-last-bus/">last Smart Bus</A> south is at 01:00</li>
        </ol>
        <p>
          Ticket prices live on the cabaret and Muay Thai pages. Drink and cover prices live on the
          Bangla Road page. This guide does not repeat a number unless that page has already
          published it.
        </p>
      </Section>

      <BookingBox
        items={[
          { label: "Simon Cabaret tickets", link: "cabaretPhuket" },
          { label: "Bangla Boxing Stadium tickets", link: "muayThaiPhuket" },
          { label: "Hotels in Phuket", link: "hotelPhuket" },
        ]}
      />

      <Section title="Simple rules">
        <Bullets>
          <li>Check the menu price before you order, and pay as you go in smaller bars</li>
          <li>Ignore flyers for a free show on the side sois</li>
          <li>Bring your passport. Clubs check ID, and the legal drinking age is 20</li>
          <li>Use Grab or Bolt. Agree a tuk-tuk fare before you sit down, or skip it</li>
          <li>Parts of Bangla Road are adult-entertainment venues. Thai Night does not cover them</li>
        </Bullets>
      </Section>

      <Section title="Where to stay">
        <p>
          A Patong hotel keeps Bangla Road, Simon Cabaret and the stadiums on foot or a short ride.
          Kata and Karon are quieter and add a car to every night out; four hotels there and their
          own Patong times are on <A href="/phuket/kata-karon-hotels/">Kata and Karon hotels</A>. See{" "}
          <A href="/phuket/where-to-stay/">where to stay in Phuket</A>. The hotel button searches
          Agoda for the whole island.
        </p>
      </Section>

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.thrillark.com/simon-cabaret-phuket-t-1139/", label: "Thrillark: Simon Cabaret tickets", note: "Daily shows at 18:00, 19:30 and 21:00, about 70 minutes. We found no working official site." },
          { href: "https://phuketsmartbus.com/timetable", label: "Phuket Smart Bus: timetable", note: "Last buses from Patong: 01:00 to Rawai by Karon and Kata, 21:00 to Phuket Town, 20:20 to the airport." },
          { href: "https://www.phuketsmartbus.com/payment", label: "Phuket Smart Bus: fares", note: "100 THB on the airport, Patong and Rawai route; 50 THB between Patong and the bus terminal." },
          { href: "https://traveltriangle.com/blog/bangla-road-at-phuket/", label: "TravelTriangle: Bangla Road", note: "Closed to traffic after 18:00." },
          { href: "https://nationthailand.com/thailand/general/40033866", label: "The Nation, 16 December 2023", note: "Registered venues in Bangkok, Phuket, Chon Buri, Chiang Mai and Koh Samui may open until 4 am." },
          { href: "https://www.tatnews.org/2026/05/alcohol-sales-and-consumption-rules-updated-in-thailand/", label: "Tourism Authority of Thailand, 29 May 2026", note: "General alcohol sales from 11:00 to 24:00; some venues have their own conditions." },
        ]}
      />

      <Section title="Next steps">
        <LinkList
          links={[
            { href: "/phuket/bangla-road/", label: "Bangla Road clubs and prices" },
            { href: "/phuket/beach-clubs/", label: "Beach clubs" },
            { href: "/phuket/getting-around/", label: "Getting around" },
            { href: "/phuket/airport-to-patong-taxi-price/", label: "Airport to Patong" },
            { href: "/thailand/alcohol-ban-days-2026/", label: "Alcohol ban days 2026" },
            { href: "/scams/", label: "Scams to avoid" },
          ]}
        />
      </Section>
    </PageShell>
  );
}
