import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Last Boat on the Chao Phraya: Bangkok River Boat Times by Day",
  "Bangkok’s river boats stop early. The last Chao Phraya Express Boat from Sathorn is 19:05 on weekdays, and weekend boats finish before 18:00. Times, fares, and what to take after.",
  "/bangkok/river-boats-last-boat/",
);

export default function RiverBoatsLastBoatPage() {
  return (
    <PageShell
      path="/bangkok/river-boats-last-boat/"
      title="The Last Boat on the Chao Phraya, and How to Get Back After It"
      opening="On weekdays the last Chao Phraya Express Boat leaves Sathorn Pier at 19:05, going north to Nonthaburi. On Saturdays and Sundays the last boats leave the ends of the line at 17:00 and 17:45. So the river boat takes you to dinner, but it does not bring you back."
      lead="These times are from the operator’s timetable in force since 23 November 2026. Many guides still say the boats run until 20:00 or later."
    >
      <Section title="Last departures by day">
        <PriceTable
          caption="Chao Phraya Express Boat, from 23 November 2026"
          headers={["From", "Going to", "Mon–Fri", "Saturday", "Sunday"]}
          rows={[
            ["Sathorn (BTS Saphan Taksin)", "Nonthaburi, north", "19:05, yellow flag", "See next row", "See next row"],
            ["Wat Rajsingkorn, the southern end", "Nonthaburi, north", "18:05, orange flag", "17:45", "17:45"],
            ["Nonthaburi, the northern end", "Wat Rajsingkorn, south", "18:05, orange flag", "17:00", "17:00"],
            ["Sathorn", "Pak Kret, far north", "17:45, green-yellow flag", "None", "None"],
          ]}
        />
        <p>
          The times are when a boat leaves the first pier. It reaches the piers in the middle later, and the timetable does not say
          when. At a weekend, a northbound boat that left Wat Rajsingkorn at 17:45 still has to come up to Sathorn, so it passes some time after that. Be on the pier at Sathorn
          by 17:45 and you should not miss it.
        </p>
      </Section>

      <Section title="Which flag, and what it costs">
        <PriceTable
          caption="Fares from the operator’s page"
          headers={["Flag", "When", "Fare"]}
          rows={[
            ["Orange", "Weekday mornings and late afternoons", "18 THB flat"],
            ["Yellow", "Weekday rush hours to and from Sathorn", "23 THB flat"],
            ["Green-yellow", "Weekday rush hours, Pak Kret", "16 to 35 THB"],
            ["Red, air-conditioned", "Weekday mornings only; the evening boats are marked “No service”", "32 THB flat"],
          ]}
        />
        <p>
          A yellow boat also runs through the middle of the day, every day, between Nonthaburi and Wat Rajsingkorn. Express boats skip
          piers, so say your stop to the crew before you get on. Oriental Pier (N1) is closed for renovation.
        </p>
      </Section>

      <Section title="The blue-flag tourist boat">
        <p>
          This is a separate boat for visitors, with a day pass, between Phra Arthit near Khao San and Sathorn, going on to
          Asiatique later in the day. We could not read a timetable on its own website. Sellers and guides give its last boat as
          19:15 from Sathorn and 18:30 or 19:00 from Phra Arthit. Do not build an evening on it until the staff at the pier have
          told you the last one.
        </p>
      </Section>

      <Section title="Three evenings that work">
        <Bullets>
          <li><strong>Boat there, train back.</strong> Take the river to Sathorn before dinner. BTS Saphan Taksin is beside the pier and runs until about midnight. See <A href="/bangkok/last-train-getting-back/">the last BTS train</A>.</li>
          <li><strong>Sunset, then Chinatown.</strong> Get off at Ratchawong for Yaowarat, eat, and go home from MRT Wat Mangkon.</li>
          <li><strong>The river after dark.</strong> That is a dinner cruise, not a bus boat. The piers and prices are on <A href="/bangkok/dinner-cruise/">dinner cruise prices</A>.</li>
        </Bullets>
        <p>
          Staying on the river? Some hotels run their own boat later than the public ones. The{" "}
          <A href="/bangkok/riverside-hotels-boat-shuttle/">riverside hotels page</A> says which.
        </p>
      </Section>

      <Section title="If the boat has gone">
        <Bullets>
          <li><strong>At Sathorn:</strong> walk to BTS Saphan Taksin.</li>
          <li><strong>Near Wat Pho and Wat Arun:</strong> MRT Sanam Chai is on the Wat Pho side.</li>
          <li><strong>Near Khao San:</strong> there is no train close by. Take a metered taxi or an app car, and see <A href="/bangkok/taxi-fare/">taxi fares</A>.</li>
          <li><strong>A longtail offered at the pier:</strong> agree the whole price for the boat, not per person, before you step in.</li>
        </Bullets>
      </Section>

      <BookingBox title="See the river at night" items={[{ label: "Chao Phraya dinner cruises", link: "dinnerCruise" }]} />

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://www.chaophrayaexpressboat.com/chaophrayaexpressboat?lang=en", label: "Chao Phraya Express Boat: boat service", note: "The timetable from 23 November 2026, published as a picture on 20 November; fares by flag; Oriental Pier closed." },
          { href: "https://www.nationthailand.com/news/general/40063934", label: "The Nation: updated timetable, March 2026", note: "The earlier timetable. It has the same 19:05 last yellow-flag boat from Sathorn." },
          { href: "https://thaiest.com/thailand/bangkok/river-boats", label: "Thaiest: Bangkok river boats", note: "A guide’s times for the blue-flag tourist boat." },
        ]}
      >
        <p>
          Not confirmed: which timetable runs on public holidays, and the tourist boat’s official last departure. The operator posts changes on
          its Facebook page, and does so for royal and festival events.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What time is the last Chao Phraya Express Boat?", a: "On weekdays, 19:05 from Sathorn to Nonthaburi. On Saturdays and Sundays the last boats leave Nonthaburi at 17:00 and Wat Rajsingkorn at 17:45." },
          { q: "Do Bangkok river boats run at night?", a: "The public express boats do not. After about 19:00 on weekdays, and earlier at weekends, use the BTS, MRT or a taxi, or book a dinner cruise." },
          { q: "How much is the Chao Phraya Express Boat?", a: "18 THB on the orange flag, 23 THB on the yellow flag to Sathorn, 32 THB on the red flag and 16 to 35 THB on the green-yellow flag." },
          { q: "Can I take the boat back from ICONSIAM or Asiatique at night?", a: "Do not count on a public one. Ask your hotel about its own boat, or plan on the train or a taxi." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/last-train-getting-back/", label: "Last BTS train" },
          { href: "/bangkok/dinner-cruise/", label: "Dinner cruise prices" },
          { href: "/bangkok/riverside-hotels-boat-shuttle/", label: "Riverside hotels with a boat" },
          { href: "/bangkok/asiatique-evening/", label: "An evening at Asiatique" },
          { href: "/bangkok/iconsiam-evening/", label: "ICONSIAM in the evening" },
          { href: "/bangkok/taxi-fare/", label: "Taxi fares" },
          { href: "/bangkok/khao-san-getting-home/", label: "Khao San Road: getting home at night" },
        ]}
      />
    </PageShell>
  );
}
