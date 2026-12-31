import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Full Moon Party Ferries: Koh Samui and Mainland to Haad Rin",
  "Ferry times and fares to Koh Phangan from Koh Samui, Donsak, Surat Thani, Chumphon and Bangkok, plus the last boat back and the road to Haad Rin.",
  "/koh-phangan/full-moon-party-ferries/",
);

export default function FullMoonPartyFerriesPage() {
  return (
    <PageShell
      path="/koh-phangan/full-moon-party-ferries/"
      title="Getting to the Full Moon Party: Ferries to Koh Phangan and On to Haad Rin"
      opening="Koh Phangan has no airport, so every route ends on a boat. The big ferries land at Thong Sala pier, and the party is at Haad Rin, a 20 to 30 minute drive beyond it; smaller boats from Samui go straight to Haad Rin’s own pier. From Koh Samui to Thong Sala, Lomprayah lists ten crossings a day from Bangrak, 30 minutes, 350 THB on most sailings. From the mainland at Donsak its boats cost 550 THB and the Raja car ferry 270 THB. The catch is the way back: Lomprayah’s booking search showed us no boat to Samui after 18:30."
      lead="So do not count on a scheduled ferry back to Samui the same night. Either sleep on Koh Phangan or buy a party-night speedboat, and book the ferry out early, because the boats fill up on the days after the party."
    >
      <GuidePhoto {...photos.longtailSamuiPhangan} />

      <Section title="From Koh Samui">
        <PriceTable
          caption="Koh Samui to Koh Phangan, from each operator’s own site"
          headers={["Operator", "Leaves from", "Departures listed", "Crossing", "Adult fare"]}
          rows={[
            ["Lomprayah", "Bangrak", "08:00, 09:30, 10:30, 11:30, 12:15, 12:30, 13:30, 14:30, 15:30, 17:30 (for 21 January 2027)", "30 minutes", "350 THB; 250 THB on the 12:15"],
            ["Lomprayah", "Pralarn Pier", "08:00, 11:00, 12:30 (for 21 January 2027)", "30 minutes", "350 THB; 250 THB on the 11:00"],
            ["Seatran Discovery", "Bangrak Pier, to Thong Sala", "Not printed; booking form only", "“around 30 to 45 minutes”", "Not printed"],
            ["Songserm", "Petcherat Marina in Bangrak, or Nathon", "Sample for early December 2026: speedboats 09:30, 11:30, 14:00, 16:29 from Bangrak and 17:15 from Nathon; ferry 10:30 from Nathon", "About 20 minutes by speedboat from Bangrak; about 50 by ferry from Nathon", "Not printed"],
          ]}
        />
        <p className="mt-3">
          Seatran puts Bangrak Pier “just a 10-minute drive from Samui International Airport”. Times
          change by date, so treat the lists as the pattern and check your own day on the operator’s
          site.
        </p>
      </Section>

      <Section title="The last boat back to Samui">
        <p>
          For 23 January 2027, Lomprayah’s booking search returned last departures from Koh Phangan
          at 18:00 to Bangrak and 18:30 to Pralarn Pier, and a first boat of the day at 07:30. Those
          times came from the search, not from a printed timetable, and a wrong last boat strands you:
          confirm them for your own date before you travel. Party-night speedboats fill the gap:
        </p>
        <Bullets>
          <li>Seatran’s booking menu lists a “Full Moon Party (Koh Phangan Speed Boat Round Trip)” product, with no times or prices in the page text.</li>
          <li>Haad Rin Queen runs between Bo Phut on Samui and Haad Rin’s own pier, the short way to the party. Its schedule search returned no sailings for any date we tried, including 22 January 2027, so get times and fares from the office (077-375-113, open 08:00 to 18:00).</li>
          <li>For comparison, the Half Moon Festival sells its own Samui boat: out at 22:00, last van to the pier at 04:00. See <A href="/koh-phangan/half-moon-festival/">the Half Moon page</A>.</li>
        </Bullets>
        <p className="mt-3">
          We found no official late-night timetable for Full Moon nights, so we print none. Ask the
          operator for the return time in writing before you pay, and keep the ticket dry.
        </p>
      </Section>

      <Section title="From the mainland and Bangkok">
        <PriceTable
          caption="Mainland routes to Koh Phangan"
          headers={["From", "Operator", "Departures listed", "Arrives", "Adult fare"]}
          rows={[
            ["Donsak pier", "Raja Ferry (car ferry, to Thong Sala)", "04:00, 08:00, 11:00, 14:00, 18:00", "About 2 hours 30 minutes later", "270 THB; child 100 to 120 cm, 135 THB"],
            ["Donsak pier", "Lomprayah", "11:00, 15:00", "12:45, 16:30", "550 THB"],
            ["Surat Thani Airport", "Lomprayah, bus and boat", "09:30, 12:30", "The 09:30 arrives 12:45", "950 THB"],
            ["Surat Thani railway station", "Lomprayah, bus and boat", "09:30", "—", "850 THB"],
            ["Chumphon railway station", "Lomprayah, bus and boat", "06:00, 12:00", "10:30, 16:45", "1,250 THB"],
            ["Bangkok, Khao San", "Lomprayah, bus and boat", "06:00, 21:30, 22:00", "16:45 the same day; the two night buses 10:30 next morning", "1,150 to 1,350 THB"],
          ]}
        />
        <Bullets>
          <li>Lomprayah’s rows are what its booking search returned for travel on 21 January 2027, pier to pier. Tickets that include a hotel transfer on Koh Phangan cost more. Its printed timetable is still the 2026 edition.</li>
          <li>Lomprayah moved its Pralarn Pier boats to Bangrak from 5 November to 5 December 2026. The pier on your ticket is the one to trust.</li>
          <li>Raja Ferry’s schedule page says, in Thai, that it lays on extra sailings when many vehicles are waiting to cross. It does not publish when.</li>
          <li>The overnight bus from Bangkok lands you on the island the morning of the party with no bed. If you take it, book a room for that day as well as that night.</li>
        </Bullets>
      </Section>

      <Section title="Thong Sala to Haad Rin">
        <Bullets>
          <li><strong>Skipping the drive.</strong> Tommy Resort recommends that its own guests coming from Samui Airport take a boat directly to Haad Rin pier, about 30 minutes, rather than land at Thong Sala.</li>
          <li><strong>Distance.</strong> Tommy Resort, on Haad Rin beach, gives about 11 km and “around 20–30 minutes” by road. Sunrise Resort says a 30 minute drive.</li>
          <li><strong>What runs.</strong> Seatran says shared taxis (songthaews), motorbike rentals and private transfers wait at Thong Sala pier.</li>
          <li><strong>Fares.</strong> We found no official songthaew fare. Agree the price per person before you get in.</li>
          <li><strong>Hotel pick-ups.</strong> Tommy Resort collects from both Thong Sala and Haad Rin piers; Cocohut offers a free pick-up from Haad Rin pier. More in <A href="/koh-phangan/haad-rin-hotels/">Haad Rin hotels</A>.</li>
        </Bullets>
        <p className="mt-3">
          On a rented motorbike the law requires a helmet, and the UK government’s advice is not to
          hand over your passport as a rental deposit.
        </p>
      </Section>

      <Section title="Which night is it?">
        <p>
          We could not find an official list of Full Moon Party dates for 2027. The schedule kept by
          Tommy Resort, a founding member of the Haad Rin business association, still ends on 31
          December 2026. Two organisers give a hint for January. Jungle Experience says its party
          takes place “1 day before the Full Moon Party” and is selling tickets for 21 January. The
          Half Moon Festival, held “2 weeks before, and 2 weeks after”, has nights on 16 and 31
          January. That points to about 22 January 2027, which is our inference, not a published date.
          Confirm with your hotel before you book a ferry.
        </p>
      </Section>

      <Section title="Booking and timing">
        <Bullets>
          <li>Seatran recommends booking online in advance around Full Moon Party dates and says ferries fill up quickly “on the days immediately following” it.</li>
          <li>It asks you to be at Thong Sala pier 30 to 45 minutes before departure.</li>
          <li>Leaving the morning after: the booking search showed a first Lomprayah boat to Samui at 07:30 on the date we checked.</li>
        </Bullets>
      </Section>

      <StayNearby label="Search Koh Phangan hotels" link="hotelKohPhangan">
        <p>
          The button opens a search of the whole island. For the beach itself, see{" "}
          <A href="/koh-phangan/haad-rin-hotels/">hotels in Haad Rin</A>.
        </p>
      </StayNearby>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://www.lomprayah.com/time-table", label: "Lomprayah: timetable and booking search", note: "Departure times and adult one-way fares returned by the site’s booking search for 21 and 23 January 2027; the printed timetable is headed “TIME TABLE LOMPRAYAH 2026”." },
          { href: "https://lomprayah.com/news/temporary-pier-change-th?lang=en", label: "Lomprayah: temporary pier change (5 November 2026)", note: "Pralarn Pier departures moved to Bangrak from 5 November to 5 December 2026." },
          { href: "https://www.seatrandiscovery.com/how-to-get-from-koh-samui-to-koh-phangan-seatran-discovery", label: "Seatran Discovery: Koh Samui to Koh Phangan (28 October 2026)", note: "“takes only around 30 to 45 minutes”; “just a 10-minute drive from Samui International Airport”; songthaews at Thong Sala; advance booking around Full Moon." },
          { href: "https://www.seatrandiscovery.com/how-to-get-from-koh-phangan-to-koh-samui-seatran-discovery", label: "Seatran Discovery: Koh Phangan to Koh Samui (8 November 2026)", note: "“Ferries fill up quickly”, especially just after the party; arrive 30 to 45 minutes early." },
          { href: "https://songserm.com/discover/787/koh-samui-to-koh-phangan-ferry-with-songserm-timetable-boat-types-and-departure-piers", label: "Songserm: Koh Samui to Koh Phangan (9 December 2026)", note: "“The sample timetable for early December 2026 lists six departures”; the piers and crossing times." },
          { href: "https://www.rajaferryport.com/sailing-schedule?route=sailing-schedule-donsak-koh-phangan", label: "Raja Ferry: Donsak to Koh Phangan schedule and fare pages", note: "The five sailings; about 2 hours 30 minutes; adult 270.00 and child 135.00 baht; extra sailings when many vehicles are waiting (Thai text)." },
          { href: "https://www.haadrinqueen.com/", label: "Haad Rin Queen", note: "Its Koh Phangan pier, which its map link names Haad Rin Pier, and its Samui pier in Bo Phut; office hours; a schedule search that returned no sailings." },
          { href: "https://tommyresort.net/full-moon-festival", label: "Tommy Resort: Full Moon guide", note: "“approximately 11 km and normally takes around 20–30 minutes”; the direct boat to Haad Rin pier; a “2026 SCHEDULE” ending 31 December 2026." },
          { href: "https://www.sunrisephangan.com/", label: "Sunrise Resort", note: "“a 30 minutes drive to Thong Sala pier”." },
          { href: "https://jungle-experience.com/about/", label: "Jungle Experience: about and tickets", note: "“takes place 1 day before the Full Moon Party”; a ticket on sale for “21st january”." },
          { href: "https://www.halfmoonfestival.com/ticketing-faq", label: "Half Moon Festival: FAQ and 2027 dates", note: "“Held 2 weeks before, and 2 weeks after the famous Full Moon Party.”" },
          { href: "https://www.gov.uk/foreign-travel-advice/thailand/safety-and-security", label: "UK government travel advice: Thailand (updated 22 December 2026)", note: "“By law, you must wear a helmet when riding a motorcycle.”; do not hand over your passport as a guarantee." },
        ]}
      >
        <p>
          Not found: Seatran and Songserm fares, Haad Rin Queen’s timetable, any official Full Moon
          night boat schedule, and official taxi fares on the island.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "How do you get to the Full Moon Party from Koh Samui?", a: "Take a ferry from Bangrak to Thong Sala on Koh Phangan, about 30 minutes and 350 THB on most Lomprayah sailings, then a shared taxi to Haad Rin, about 20 to 30 minutes by road. Haad Rin Queen sails direct to Haad Rin pier; ask it for times." },
          { q: "Can I go back to Koh Samui the same night?", a: "Do not count on a scheduled ferry: Lomprayah’s booking search showed us no boat to Samui after 18:30 on the date we checked. You need a party-night speedboat, whose times the operators do not print, or a room on Koh Phangan. Confirm the last boat for your date." },
          { q: "What is the cheapest way from the mainland?", a: "The Raja car ferry from Donsak to Thong Sala, 270 THB for an adult and about 2 hours 30 minutes. Lomprayah’s boat on the same route is 550 THB and faster." },
          { q: "When is the Full Moon Party in January 2027?", a: "No official date list was published where we looked. Organisers of two other parties imply about 22 January 2027; confirm with your hotel." },
        ]}
      />

      <Related
        links={[
          { href: "/koh-samui/bangkok-to-samui-overnight-train/", label: "Bangkok to Samui and Koh Phangan overnight" },
          { href: "/koh-phangan/full-moon-party-dates-2027/", label: "Full Moon Party dates 2027" },
          { href: "/koh-phangan/full-moon-party-safety-costs/", label: "Full Moon Party: safety and costs" },
          { href: "/koh-phangan/haad-rin-hotels/", label: "Hotels in Haad Rin" },
          { href: "/koh-phangan/half-moon-festival/", label: "Half Moon Festival" },
          { href: "/koh-samui/where-to-stay/", label: "Koh Samui where to stay" },
        ]}
      />
    </PageShell>
  );
}
