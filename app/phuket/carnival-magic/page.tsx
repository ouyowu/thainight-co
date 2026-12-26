import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Carnival Magic Phuket: Tickets, Open Days and How to Plan It",
  "Carnival Magic’s own prices and timetable: the three open days, the 20:30 parade, tickets with and without the buffet, transfers, and what the two-park ticket includes.",
  "/phuket/carnival-magic/",
);

export default function CarnivalMagicPage() {
  return (
    <PageShell
      path="/phuket/carnival-magic/"
      title="Carnival Magic Phuket: Tickets and How to Plan It"
      opening="Carnival Magic in Kamala opens three nights a week, Monday, Wednesday and Saturday, from 17:00 to 23:30. The parade is at 20:30 and lasts 45 minutes. A ticket is 2,100 THB, or 2,600 THB for an adult with the buffet dinner, and the park says every official seller must charge the same price. Check the day first: on the other four nights it is closed."
    >
      <Section title="Tickets">
        <PriceTable
          caption="Carnival Magic prices, from the park’s own ticket page"
          headers={["Ticket", "Adult (THB)", "Child (THB)"]}
          rows={[
            ["Admission + buffet dinner", "2,600", "2,500"],
            ["Admission only", "2,100", "2,100"],
            ["Royal Seat upgrade, in the parade stadium", "+350", "+350"],
            ["Two-park ticket with Phuket FantaSea, both with buffet", "3,800", "3,700"],
            ["Shared transfer, any Phuket hotel, round trip", "450", "450"],
          ]}
        />
        <p className="text-sm text-muted">
          Read on 26 December 2026; the page says these prices apply to visits from 1 November
          2026. A child is 101 to 140 cm tall. Children of 100 cm or under are free and get no
          seat of their own. Every ticket includes the parade and the Kingdom of Lights park.
        </p>
      </Section>

      <Section title="The same price everywhere">
        <p>
          The park’s ticket page says these are standard prices for all nationalities, that its
          official agents are bound to charge the same, and that a voucher “bought at an
          unauthorized discount may be deemed invalid”, with no refund. So a much cheaper offer is
          a warning sign here, not a bargain. It also says it gives no group discount.
        </p>
      </Section>

      <Section title="The evening, by the clock">
        <PriceTable
          caption="Carnival Magic timetable, from the park’s information page"
          headers={["Time", "What happens"]}
          rows={[
            ["17:00", "Park opens; buffet dinner starts"],
            ["20:00", "Parade stadium gates open"],
            ["20:30", "River Carnival parade, 45 minutes"],
            ["After the parade", "Kingdom of Lights opens"],
            ["20:30", "Buffet ends (to 21:00 on busy days)"],
            ["23:30", "Park closes"],
          ]}
        />
        <Bullets>
          <li>The buffet stops when the parade starts. If you bought dinner, eat first.</li>
          <li>On some announced dates there is a second parade at 18:30. The gates then open 30 minutes before each one.</li>
          <li>Kingdom of Lights opens only after the main parade, so the walk through the lights is the end of the night, not the start.</li>
        </Bullets>
      </Section>

      <Section title="With or without the buffet">
        <Bullets>
          <li>The buffet adds 500 THB for an adult and 400 THB for a child.</li>
          <li>It runs from 17:00 to 20:30, so it only makes sense if you arrive early.</li>
          <li>Arriving at 20:00 just for the parade and the lights is what the admission-only ticket is for.</li>
        </Bullets>
      </Section>

      <Section title="The two-park ticket, and what it includes">
        <p>
          The combined ticket adds Phuket FantaSea, the sister park, on a different night:
          FantaSea opens on Tuesday, Friday and Sunday, and the voucher for the second park is
          valid for 14 days. Before you buy it, know what the second park is. FantaSea’s own site
          says its show includes “elephant performances and stunts” and describes a cast of over
          150 people and 30 elephants. We do not recommend or link to animal shows; if that
          matters to you, buy the Carnival Magic ticket on its own.
        </p>
      </Section>

      <Section title="Getting there">
        <Bullets>
          <li>The park is in Kamala, at 999 Moo 3.</li>
          <li>Its shared transfer is 450 THB per person, round trip, from any hotel in Phuket, and must be reserved. From Khao Lak it is 800 THB, on Wednesdays and Saturdays only.</li>
          <li>Be in your hotel lobby at least five minutes before the pick-up time.</li>
        </Bullets>
        <p>
          If you would rather arrange your own ride back: <A href="/phuket/getting-around/">getting around Phuket at night</A>.
        </p>
      </Section>

      <StayNearby label="Search Phuket hotels" link="hotelPhuket">
        <p>
          Kamala sits between Patong and Bang Tao. How the beaches compare for evenings:{" "}
          <A href="/phuket/where-to-stay/">where to stay in Phuket</A>.
        </p>
      </StayNearby>

      <Sources
        checked="26 December 2026"
        items={[
          {
            href: "https://www.carnivalmagic.fun/eng/ticket_information.php",
            label: "Carnival Magic: ticket information (park’s site)",
            note: "All prices, the child height band, the Royal Seat upgrade, the two-park ticket and its 14-day voucher, the transfer prices, and the single-price policy.",
          },
          {
            href: "https://www.carnivalmagic.fun/eng/Park_Information.php",
            label: "Carnival Magic: park information",
            note: "Open Monday, Wednesday and Saturday, 5:00 pm to 11:30 pm; parade at 8:30 pm, 45 minutes, gates at 8:00 pm; a second parade at 6:30 pm on announced dates; Kingdom of Lights after the parade; buffet hours; the address.",
          },
          {
            href: "https://phuketfantasea.fun/eng/show.php",
            label: "Phuket FantaSea: the show (park’s site)",
            note: "The show includes “elephant performances and stunts”.",
          },
        ]}
      >
        <p>
          FantaSea’s open days and the size of its cast were read from its site by a second
          reader, not by the writer of this page. This page has no photo because we found none of
          the park with a licence we can use, and no ticket link because we have none for it.
        </p>
      </Sources>

      <FaqList
        items={[
          {
            q: "Which days is Carnival Magic open?",
            a: "Monday, Wednesday and Saturday, from 17:00 to 23:30.",
          },
          {
            q: "How much is Carnival Magic?",
            a: "2,100 THB for admission only. With the buffet dinner it is 2,600 THB for an adult and 2,500 THB for a child 101–140 cm tall. Children of 100 cm or under are free.",
          },
          {
            q: "What time is the Carnival Magic parade?",
            a: "20:30, for 45 minutes. The parade stadium gates open at 20:00. On some announced dates there is another parade at 18:30.",
          },
          {
            q: "Does the two-park ticket include animal shows?",
            a: "The second park is Phuket FantaSea, and its own site says its show includes elephant performances. Carnival Magic can be bought on its own.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/phuket/", label: "Phuket nightlife" },
          { href: "/phuket/simon-cabaret/", label: "Simon Cabaret" },
          { href: "/phuket/getting-around/", label: "Getting around at night" },
          { href: "/phuket/where-to-stay/", label: "Where to stay" },
        ]}
      />
    </PageShell>
  );
}
