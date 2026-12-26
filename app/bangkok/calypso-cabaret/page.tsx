import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { KnowBeforeYouGo } from "@/components/KnowBeforeYouGo";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { StickyBookBar } from "@/components/StickyBookBar";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Calypso Cabaret Bangkok – Prices, Show Times & Getting There",
  "Calypso Cabaret at Asiatique: the three seat prices on the operator’s site, the two nightly show times, dinner combos, the free shuttle boat and the free photos after the show.",
  "/bangkok/calypso-cabaret/",
);

export default function CalypsoPage() {
  return (
    <PageShell
      path="/bangkok/calypso-cabaret/"
      title="Calypso Cabaret Bangkok Tickets"
      lead="On the operator’s own site a Calypso seat is 900 THB (Standard), 1,700 THB (Premium) or 2,200 THB (VIP). There are two shows a night, 19:15 and 21:00, about an hour each, at Warehouse 3, Asiatique."
    >
      <KnowBeforeYouGo
        items={[
          { label: "Price", value: "900, 1,700 or 2,200 THB by seat on the operator’s site" },
          { label: "Show times", value: "19:15 and 21:00, every day" },
          { label: "Length", value: "About an hour, Warehouse 3, Asiatique" },
          { label: "Getting there", value: "BTS Saphan Taksin → Sathorn Pier → free shuttle boat" },
        ]}
      />

      <Section title="2026 ticket prices">
        <PriceTable
          caption="Calypso Cabaret ticket prices 2026"
          headers={["Option", "Price (THB)", "Includes"]}
          rows={[
            ["Standard", "900 (regular price 1,200)", "Shared table for up to five"],
            ["Premium", "1,700 (regular price 2,000)", "Private table for two, 32 seats a show"],
            ["VIP", "2,200 (regular price 2,500)", "Front and centre, 12 seats a show"],
            ["Thai dinner + classical dance + cabaret", "Priced on the operator’s site", "Set dinner before the show"],
            ["Dinner cruise + cabaret", "Sold by cruise and ticket sites", "Chao Phraya cruise and show"],
            ["Photos with performers after", "Free", "The operator says photos with the cast are always free"],
          ]}
        />
        <p className="text-sm text-muted">
          Prices read from the operator’s site on 26 December 2026. It shows 1,200, 2,000 and
          2,500 THB as crossed-out regular prices; we found no separate door price there, and did
          not read the dinner or cruise combo prices.
        </p>
      </Section>

      <BookingBox
        title="Book ahead"
        items={[
          { label: "Calypso Cabaret tickets", link: "cabaretBangkok" },
          { label: "Dinner cruise + cabaret combo", link: "dinnerCruise" },
        ]}
      />

      <Section title="Show times">
        <p>
          Two shows every day, at 19:15 and 21:00. The operator asks you to arrive 30 minutes
          early; a free Thai classical dance is on before each show. Go by the time on your
          confirmation.
        </p>
      </Section>

      <Section title="Getting there">
        <Bullets>
          <li>BTS Saphan Taksin (exit 2) → Sathorn Pier → free Asiatique shuttle boat, roughly every 25–30 minutes until about 23:30.</li>
          <li>Grab or taxi to the Charoen Krung Road entrance — slow in evening traffic.</li>
          <li>Collect tickets at the Warehouse 3 counter, not the main Asiatique entrance. Allow 30 minutes.</li>
        </Bullets>
      </Section>

      <Section title="Make an evening of it">
        <p>
          Sunset at <A href="/bangkok/sky-bar/">Sky Bar</A> (near Saphan Taksin), then the boat to
          Asiatique for the show and dinner — or combine with a{" "}
          <A href="/bangkok/dinner-cruise/">dinner cruise</A>.
        </p>
      </Section>

      <Sources
        checked="26 December 2026"
        items={[
          { href: "https://calypsocabaret.com/", label: "Calypso Cabaret (operator’s site)", note: "Shows at 7:15 PM and 9:00 PM daily at Asiatique The Riverfront, Warehouse 3; Standard 900, Premium 1,700 and VIP 2,200 THB per seat; arrive 30 minutes early; photos with the cast after the show are free; the show lasts one hour." },
        ]}
      >
        <p>
          Not found on the operator’s site: what a seat includes to drink, and the shuttle-boat timetable from Sathorn Pier.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "How much is Calypso Cabaret in 2026?", a: "On the operator’s site: Standard 900 THB, Premium 1,700 THB, VIP 2,200 THB per seat. Dinner combos are priced there too." },
          { q: "Where is Calypso Cabaret?", a: "Warehouse 3 at Asiatique The Riverfront, reached by free shuttle boat from Sathorn Pier." },
          { q: "Can I take photos during the show?", a: "Photos without flash are generally allowed; video and flash are not. Photos with the performers after the show are free, the operator says." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/cabaret-with-kids/", label: "Can children watch?" },
          { href: "/bangkok/asiatique-evening/", label: "An evening at Asiatique: show or cruise" },
          { href: "/bangkok/calypso-vs-golden-dome/", label: "Calypso vs Golden Dome" },
          { href: "/thailand/cabaret-seats/", label: "Is the VIP seat worth it?" },
          { href: "/pattaya/cabaret-shows/", label: "Pattaya cabaret shows" },
          { href: "/bangkok/night-activities/", label: "Bangkok night activities" },
          { href: "/bangkok/one-night-plan/", label: "One-night plans" },
        ]}
      />
      <StickyBookBar link="cabaretBangkok" price="About 900 THB online" />
    </PageShell>
  );
}
