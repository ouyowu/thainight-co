import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "An Evening at Asiatique: Dinner Cruise or Cabaret, and When",
  "How the Calypso show times and the dinner cruise that leaves from Asiatique fit together, what else is on site, and how to get there and back.",
  "/bangkok/asiatique-evening/",
);

export default function AsiatiqueEveningPage() {
  return (
    <PageShell
      path="/bangkok/asiatique-evening/"
      title="An Evening at Asiatique: Dinner Cruise or Cabaret"
      opening="You can fit one ticketed thing into an Asiatique evening, not two. Calypso Cabaret plays at 19:15 and 21:00. The dinner cruise that leaves from Asiatique’s own pier sails from 19:15 to 21:15. The cruise overlaps the first show and returns after the second has started, so choose the show or the boat, and spend the rest of the night on the market, the food and the Ferris wheel."
    >
      <GuidePhoto {...photos.asiatiqueWheel} />

      <Section title="The clock">
        <PriceTable
          caption="What happens when at Asiatique, from the operators’ own sites"
          headers={["Time", "Calypso Cabaret", "Chaophraya Cruise dinner cruise"]}
          rows={[
            ["17:30–18:45", "", "Check-in at its counter, Warehouse 3"],
            ["18:45", "Arrive for the first show; free Thai classical dance before it", ""],
            ["19:15", "First show starts (one hour)", "Boat leaves Asiatique Pier 1"],
            ["20:30", "Arrive for the second show", "On the river"],
            ["21:00", "Second show starts (one hour)", "On the river"],
            ["21:15", "", "Boat returns"],
          ]}
        />
        <p className="text-sm text-muted">
          Times read from the two operators’ sites on 26 December 2026. Other dinner cruises
          leave from other piers at other times; this table is only the one that sails from
          Asiatique.
        </p>
      </Section>

      <Section title="Three ways to spend the evening">
        <Bullets>
          <li><strong>Early show, then eat:</strong> arrive by 18:45, see Calypso at 19:15, and be out at about 20:15, then eat on site.</li>
          <li><strong>Eat first, late show:</strong> walk the market and have dinner, then the 21:00 show. You come out at about 22:00, so settle how you are getting back before you sit down.</li>
          <li><strong>The boat:</strong> check in between 17:30 and 18:45, sail at 19:15 with a Thai and international buffet and live music, and step off at 21:15. Asiatique’s own site gives its hours as 11:00 to midnight every day, so there is time for a walk round afterwards.</li>
        </Bullets>
        <p>
          Seat prices for the show are on our <A href="/bangkok/calypso-cabaret/">Calypso Cabaret</A>{" "}
          page, and the other boats on the river are compared on the{" "}
          <A href="/bangkok/dinner-cruise/">dinner cruise</A> page.
        </p>
      </Section>

      <Section title="What else is on site">
        <p>
          Asiatique’s own site lists the Asiatique Sky Ferris wheel, which it gives as 60 metres
          high and the largest in Thailand, a merry-go-round, the Mystery Mansion haunted house,
          and a large spread of restaurants and street food. We did not find the wheel’s ticket
          price or opening hours on the pages we could open, so buy on the spot and treat any
          number you see elsewhere as unconfirmed.
        </p>
      </Section>

      <BookingBox
        title="See what tickets are on sale"
        items={[
          { label: "Calypso Cabaret tickets", link: "cabaretBangkok" },
          { label: "Chao Phraya dinner cruises", link: "dinnerCruise" },
        ]}
      />

      <Section title="Getting there and back">
        <Bullets>
          <li>Calypso’s directions: BTS Saphan Taksin, exit 2, then the free Asiatique shuttle boat from Sathorn Pier, about 10 minutes.</li>
          <li>The show is in Warehouse 3, and the cruise counter is in Warehouse 3 too.</li>
          <li>We did not find the shuttle boat’s last departure on the pages we read. After a 21:00 show, plan on a taxi or an app car unless you have checked the boat that day.</li>
        </Bullets>
        <p>
          Fares and what to do if a driver will not use the meter:{" "}
          <A href="/bangkok/taxi-fare/">Bangkok taxi fares</A>. How Asiatique compares with the
          other big market: <A href="/bangkok/jodd-fairs-vs-asiatique/">Jodd Fairs vs Asiatique</A>.
        </p>
      </Section>

      <Sources
        checked="26 December 2026"
        items={[
          {
            href: "https://calypsocabaret.com/",
            label: "Calypso Cabaret (operator’s site)",
            note: "Shows at 7:15 PM and 9:00 PM, one hour; arrive 30 minutes early; Warehouse 3; BTS Saphan Taksin exit 2 and the free shuttle boat from Sathorn Pier, about 10 minutes.",
          },
          {
            href: "https://www.chaophrayacruise.com/",
            label: "Chaophraya Cruise (operator’s site)",
            note: "Check-in 17:30–18:45 at its counter in Warehouse 3; cruising 19:15–21:15 from Asiatique The Riverfront Pier 1; buffet and live music.",
          },
          {
            href: "https://www.asiatiquethailand.com/",
            label: "Asiatique The Riverfront (official site)",
            note: "Open every day from 11:00 to 00:00; Asiatique Sky, a 60-metre Ferris wheel; the merry-go-round; Mystery Mansion; Calypso.",
          },
        ]}
      >
        <p>
          Not found on the pages we read: the cruise’s price, the Ferris wheel’s price and hours,
          and the shuttle boat’s timetable. The link above for cruises opens a list of boats on
          a ticket site, not this one boat.
        </p>
      </Sources>

      <FaqList
        items={[
          {
            q: "Can I do a dinner cruise and Calypso Cabaret on the same night?",
            a: "Not with the cruise that leaves from Asiatique. It sails 19:15–21:15, which overlaps the 19:15 show and ends after the 21:00 show has started.",
          },
          {
            q: "What time should I get to Asiatique for Calypso?",
            a: "The operator asks you to arrive 30 minutes early: 18:45 for the 19:15 show, 20:30 for the 21:00 show.",
          },
          {
            q: "How do I get to Asiatique?",
            a: "Calypso’s directions are BTS Saphan Taksin, exit 2, then the free Asiatique shuttle boat from Sathorn Pier, about 10 minutes.",
          },
          {
            q: "How tall is the Asiatique Ferris wheel?",
            a: "Asiatique’s own site gives Asiatique Sky as 60 metres high.",
          },
        ]}
      />

      <Related
        links={[{ href: "/bangkok/iconsiam-evening/", label: "ICONSIAM in the evening" },
          { href: "/bangkok/calypso-cabaret/", label: "Calypso Cabaret tickets" },
          { href: "/bangkok/dinner-cruise/", label: "Dinner cruise prices" },
          { href: "/bangkok/dinner-cruise-princess-vs-chaophraya/", label: "Two dinner boats compared" },
          { href: "/bangkok/jodd-fairs-vs-asiatique/", label: "Jodd Fairs vs Asiatique" },
          { href: "/bangkok/night-markets/", label: "Bangkok night markets" },
        ]}
      />
    </PageShell>
  );
}
