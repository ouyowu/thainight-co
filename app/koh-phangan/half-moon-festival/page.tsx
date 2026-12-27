import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Half Moon Festival, Koh Phangan: Dates, Ticket Prices and How It Differs",
  "The Half Moon Festival’s published dates for January and February 2027, its three ticket prices, opening hours and door rules, and how it differs from the Full Moon Party and Jungle Experience.",
  "/koh-phangan/half-moon-festival/",
);

export default function HalfMoonFestivalPage() {
  return (
    <PageShell
      path="/koh-phangan/half-moon-festival/"
      title="Half Moon Festival, Koh Phangan: Dates, Ticket Prices and How It Differs"
      opening="The Half Moon Festival is a ticketed party in the forest at Ban Tai, held two weeks before and two weeks after each Full Moon Party. Its organiser has published four dates so far for 2027: 3–4 January, 15–16 January, 30–31 January and 13–14 February. Each is two days, a beach club party from the afternoon and the main forest party the following night. Entrance prices are 1,500 THB for the day party, 3,500 THB for the night party and 4,500 THB for both, with free drinks included."
      lead="The Full Moon Party is an open beach with many bars. This is one site with a gate, a wristband, a search on entry and a medical booth, run by one organiser who publishes its prices."
    >
      <Section title="Dates published for 2027">
        <PriceTable
          caption="Half Moon Festival dates, from the organiser’s 2027 dates page"
          headers={["Day party at Harmony Beach", "Night party at Halfmoon Magic Forest"]}
          rows={[
            ["3 January", "4 January"],
            ["15 January", "16 January"],
            ["30 January", "31 January"],
            ["13 February", "14 February"],
          ]}
        />
        <p className="mt-3">
          Nothing after 14 February was listed when we read the page. The organiser calls it a
          bi-weekly event, so later dates should follow the same two-week rhythm; check the page.
        </p>
      </Section>

      <Section title="Tickets">
        <PriceTable
          caption="Half Moon Festival ticket prices, from the organiser’s ticket page"
          headers={["Ticket", "Price", "Covers", "Free drinks"]}
          rows={[
            ["1 day pass, day party", "1,500 THB", "Harmony Beach Club", "1"],
            ["1 day pass, night party (main event)", "3,500 THB", "Halfmoon Magic Forest", "4"],
            ["2 days pass", "4,500 THB", "Both", "5"],
            ["Samui boat package, day party", "2,700 THB online", "Day party entry, plus taxi from your Samui hotel and a return speedboat from Bangrak", "1"],
            ["Samui boat package, night party", "4,500 THB online", "Night party entry, with the same taxi and speedboat", "4"],
          ]}
        />
        <Bullets>
          <li>The free drinks are a vodka mixer or a beer.</li>
          <li>The passes are the printed entrance prices. The organiser promises lower rates for booking two weeks ahead, without printing them on that page.</li>
          <li> Early-bird tickets cannot be refunded, and its general rule is that all tickets are non-refundable and non-transferable.</li>
          <li>Bring the ticket and photo ID to check-in: passport, national ID card or driving licence. The name must match.</li>
          <li>There is no re-entry once you leave.</li>
        </Bullets>
      </Section>

      <Section title="Hours, and one inconsistency">
        <p>
          The organiser’s own pages disagree by an hour. The dates page says the beach party runs
          “3pm till midnight” and the forest party “9pm till sunrise”. The ticket page says 14:00 and
          22:00. The FAQ says 14:00 for the day party and 21:00 to 06:00 for the night. Plan on the
          night party being under way by 22:00.
        </p>
        <p className="mt-3">
          It also advises arriving before midnight: most people come at the same time, “which can
          cause waiting up to 1 hour”.
        </p>
      </Section>

      <Section title="Door rules">
        <Bullets>
          <li><strong>Age.</strong> Only people aged 20 or older are admitted “unless accompanied by an adult”.</li>
          <li><strong>Search.</strong> Everyone entering may be searched, and the organiser states a zero-tolerance policy on drugs.</li>
          <li><strong>Not allowed in.</strong> Outside food and drinks, glass bottles, weapons of any kind including pocket knives and pepper spray, and pets.</li>
          <li><strong>Medicine.</strong> Prescription medicine is allowed with a valid medical certificate.</li>
          <li><strong>First aid.</strong> A medical booth at the entrance and an ambulance on standby.</li>
          <li><strong>Rain.</strong> Covered stages and shelter on site.</li>
        </Bullets>
      </Section>

      <Section title="Coming from Koh Samui for the night">
        <p>
          The night-party boat times, as the organiser prints them: hotel pick-up 21:00 to 21:30, boat
          leaves at 22:00, meet for the return at 03:45, and the last van to the pier leaves at
          04:00 sharp. The day-party boat leaves at 18:00 and you meet at 00:30 to return. Pick-ups in Laem
          Sor, Taling Ngam and Lipa Noi cost 500 THB a person extra. Two conditions are worth reading twice. Boats run subject to weather and sea
          conditions, and a missed return is at your own expense.
        </p>
        <p className="mt-3">
          Scheduled ferries do not run at those hours; daytime options are on{" "}
          <A href="/koh-phangan/full-moon-party-ferries/">the ferries page</A>.
        </p>
      </Section>

      <Section title="Half Moon, Full Moon or Jungle Experience">
        <PriceTable
          caption="Three Koh Phangan parties compared"
          headers={["", "Half Moon Festival", "Jungle Experience", "Full Moon Party"]}
          rows={[
            ["When", "Two weeks before and after the full moon", "“1 day before the Full Moon Party”", "The full moon night"],
            ["Where", "A forest site and a beach club, both in Ban Tai", "A jungle location", "Haad Rin beach"],
            ["Ticket", "1,500 to 4,500 THB with free drinks", "1,000 THB online, 1,200 THB at the gate, one free drink (November 2026 event)", "We found no current official entry fee"],
            ["Gates", "Night party from 21:00 or 22:00", "10 PM for the November event; its about page says 9pm", "No gate times published"],
            ["Age", "20+ unless accompanied by an adult", "20+ events, with valid ID", "No published rule found"],
            ["Published dates", "Four for early 2027", "One for 2027 so far: 21 January", "None for 2027 found"],
          ]}
        />
        <p className="mt-3">
          Jungle Experience describes two music stages and a fire performance stage, and its November
          event included a Muay Thai arena in the ticket. It asks guests to leave bank cards and
          valuables locked at their accommodation. For the beach party itself, see{" "}
          <A href="/koh-phangan/full-moon-party-safety-costs/">Full Moon Party safety and costs</A>.
        </p>
      </Section>

      <StayNearby label="Search Koh Phangan hotels" link="hotelKohPhangan">
        <p>
          Both Half Moon venues give addresses in Ban Tai. The
          button opens a search of the whole island.
        </p>
      </StayNearby>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://www.halfmoonfestival.com/2027-dates", label: "Half Moon Festival: 2027 dates", note: "“3rd JAN:Harmony beach (3pm till midnight) // 4th JAN: Halfmoon magic forest (9pm till sunrise)”, and the same pattern for 15–16 January, 30–31 January and 13–14 February." },
          { href: "https://www.halfmoonfestival.com/halfmoon-festival-ticketdetails", label: "Half Moon Festival: ticket details", note: "“Entrance Price: 1500฿”, “3500฿” and “4500฿” for the passes, and the drinks with each; Samui packages at 2700฿ and 4500฿ and their times; “we recommend arriving before midnight for check-in”; ID at check-in; no re-entry." },
          { href: "https://www.halfmoonfestival.com/ticketing-faq", label: "Half Moon Festival: FAQ", note: "“Held 2 weeks before, and 2 weeks after the famous Full Moon Party.”; festival times; banned items; the medical booth; shelter." },
          { href: "https://www.halfmoonfestival.com/copy-of-privacy-policy", label: "Half Moon Festival: terms of entry", note: "The age policy; search on entry; zero tolerance towards drug use." },
          { href: "https://www.halfmoonfestival.com/", label: "Half Moon Festival: home", note: "The two venue addresses in Ban Tai." },
          { href: "https://jungle-experience.com/about/", label: "Jungle Experience: about", note: "“this open air party takes place 1 day before the Full Moon Party”; the stages." },
          { href: "https://jungle-experience.com/jungle-experience-festival-23rd-november-2026/", label: "Jungle Experience: 23 November 2026 event", note: "Online and agencies ฿1,000, at the gate ฿1,200; one free drink; gates open 10 PM; 20+ with valid ID; the Muay Thai arena; the advice on valuables." },
          { href: "https://jungle-experience.com/tickets/", label: "Jungle Experience: tickets", note: "Dates on sale: 30 December and 21 January." },
        ]}
      >
        <p>
          This page has no photo: we found none of the festival with a licence we can use. Waterfall
          Party is not covered because it has no organiser site we could find.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "When is the Half Moon Festival in 2027?", a: "The organiser lists 3–4 January, 15–16 January, 30–31 January and 13–14 February 2027. The first date of each pair is the beach day party and the second is the main forest night party." },
          { q: "How much are Half Moon Festival tickets?", a: "The printed entrance prices are 1,500 THB for the day party with 1 free drink, 3,500 THB for the night party with 4, and 4,500 THB for both days with 5. The organiser says booking two weeks ahead is cheaper." },
          { q: "What is the difference between the Half Moon and Full Moon parties?", a: "The Half Moon Festival is a ticketed event in the forest at Ban Tai, two weeks either side of the full moon. The Full Moon Party is on Haad Rin beach on the full moon night." },
          { q: "Is there an age limit?", a: "The organiser admits only people aged 20 or older unless accompanied by an adult, and asks for photo ID at check-in." },
        ]}
      />

      <Related
        links={[
          { href: "/koh-phangan/full-moon-party-ferries/", label: "Ferries to Koh Phangan" },
          { href: "/koh-phangan/full-moon-party-safety-costs/", label: "Full Moon Party: safety and costs" },
          { href: "/koh-phangan/haad-rin-hotels/", label: "Hotels in Haad Rin" },
          { href: "/thailand/carry-passport-night-out/", label: "Passport on a night out" },
        ]}
      />
    </PageShell>
  );
}
