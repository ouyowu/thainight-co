import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Full Moon Party Dates 2027: All 12 Nights and Four Moved Ones",
  "The organisers’ list of 2027 Full Moon Party dates on Koh Phangan, with weekdays, the four nights moved for Buddhist holidays, and the day to arrive for each.",
  "/koh-phangan/full-moon-party-dates-2027/",
);

export default function FullMoonPartyDates2027Page() {
  return (
    <PageShell
      path="/koh-phangan/full-moon-party-dates-2027/"
      title="Full Moon Party Dates 2027 on Koh Phangan"
      opening="The first Full Moon Party of 2027 is Friday 22 January and the last is Monday 13 December. The Haad Rin organisers list 12 parties for the year, plus a New Year’s Eve countdown on 31 December. Four nights sit the day after a Buddhist holiday: 22 February, 21 May, 20 July and 16 October."
      lead="Those four are the ones people get wrong, because a moon calendar gives a different night. Go by the organisers’ list, and look at it once more before you pay for anything you cannot refund."
    >
      <Section title="Every 2027 date">
        <PriceTable
          caption="Full Moon Party dates published by the Haad Rin organisers"
          headers={["Party night", "Weekday", "Note"]}
          rows={[
            ["22 January", "Friday", "—"],
            ["22 February", "Monday", "Day after Makha Bucha"],
            ["22 March", "Monday", "—"],
            ["21 April", "Wednesday", "A week after Songkran"],
            ["21 May", "Friday", "Day after Visakha Bucha"],
            ["19 June", "Saturday", "—"],
            ["20 July", "Tuesday", "After Asalha Bucha and the start of Lent"],
            ["17 August", "Tuesday", "—"],
            ["15 September", "Wednesday", "—"],
            ["16 October", "Saturday", "Day after the end of Lent"],
            ["13 November", "Saturday", "—"],
            ["13 December", "Monday", "—"],
            ["31 December", "Friday", "New Year countdown, not a full moon"],
          ]}
        />
        <p>
          If you need a weekend, the choices are short: 19 June, 16 October and 13 November fall on a
          Saturday, and 22 January and 21 May on a Friday. The other seven are Monday to Wednesday.
        </p>
      </Section>

      <Section title="Why four nights moved">
        <p>
          The organisers’ notice of 10 March 2026 says their calendar had put parties on major Buddhist holy
          days, which confused visitors and businesses. The village committee and the business operators’
          committee agreed that a party falling on one of those days goes to the day after.
        </p>
        <Bullets>
          <li><strong>22 February:</strong> Makha Bucha is Sunday 21 February.</li>
          <li><strong>21 May:</strong> Visakha Bucha is Thursday 20 May.</li>
          <li><strong>20 July:</strong> two holy days run back to back, Asalha Bucha on 18 July and the start of Buddhist Lent on 19 July, so the party waits until Tuesday.</li>
          <li><strong>16 October:</strong> the organisers give 15 October as the end of Buddhist Lent.</li>
        </Bullets>
        <p>
          The same page warns that dates can still change after local or government announcements. An older
          blog post or a booking site may show the unmoved night.
        </p>
      </Section>

      <Section title="The catch: the night before is a dry one">
        <p>
          Those holy days are also Thailand’s alcohol-ban days. Shops and ordinary restaurants cannot sell
          alcohol; licensed hotels and licensed nightlife venues are exempt. So for the February, May and
          October parties, the evening before is a quiet one. For July it is two evenings, 18 and 19 July.
        </p>
        <p>
          That matters if you planned to arrive early and warm up. The full rules are on{" "}
          <A href="/thailand/alcohol-ban-days-2027/">the 2027 alcohol-ban page</A>.
        </p>
      </Section>

      <Section title="Which day to arrive">
        <p>
          Koh Phangan has no airport, so you depend on a boat. Our suggestion is to be on the island by the
          afternoon before the party. That leaves one spare day if a boat is full or cancelled.
        </p>
        <PriceTable
          caption="Worked examples, by our own arithmetic"
          headers={["Party", "Be on the island by", "Leave no earlier than"]}
          rows={[
            ["Fri 22 January", "Thu 21 January, afternoon", "Sat 23 January"],
            ["Mon 22 February", "Sun 21 February, afternoon", "Tue 23 February"],
            ["Tue 20 July", "Mon 19 July, afternoon", "Wed 21 July"],
            ["Sat 13 November", "Fri 12 November, afternoon", "Sun 14 November"],
          ]}
        />
        <Bullets>
          <li>
            <strong>Coming from Samui on the day:</strong> possible, but the scheduled boats back stop in the
            early evening. For 23 January 2027, Lomprayah’s search showed nothing to Samui after 18:30. See{" "}
            <A href="/koh-phangan/full-moon-party-ferries/">ferries and the last boat back</A>.
          </li>
          <li>
            <strong>Coming from Bangkok by night bus and boat:</strong> Lomprayah lists arrival at 10:30 the
            next morning. Leave Bangkok two evenings before the party, not one, if you want the spare day.
          </li>
          <li>
            <strong>Sleeping in Haad Rin:</strong> some hotels will not check you in on the day. Cocohut sets a
            five-night minimum in high season and no arrivals or departures on the party date or the day either
            side. See <A href="/koh-phangan/haad-rin-hotels/">Haad Rin hotels compared</A>.
          </li>
        </Bullets>
      </Section>

      <Section title="Which month to pick">
        <Bullets>
          <li><strong>You have a normal working week:</strong> 19 June, 16 October or 13 November. Saturday party, Sunday to recover, though you still need days for the boats.</li>
          <li><strong>You want Songkran too:</strong> 21 April. The national holiday is 13 to 15 April, which leaves five full days between the two.</li>
          <li><strong>You want to avoid dry evenings:</strong> skip February, May, July and October.</li>
          <li><strong>You missed the date:</strong> the island has other parties in between, such as the <A href="/koh-phangan/half-moon-festival/">Half Moon Festival</A>, which sells tickets and its own Samui boat.</li>
        </Bullets>
      </Section>

      <Section title="Before you pay">
        <Bullets>
          <li>Open the organisers’ date page and match the day and the weekday.</li>
          <li>Ask the hotel for its minimum stay over that date before you book a flight.</li>
          <li>Book the boat out for the day after the party, or later. Those fill first.</li>
          <li>Read <A href="/koh-phangan/full-moon-party-safety-costs/">what governments warn about and what it costs</A>. The organisers’ date page gives no entry fee and no start time.</li>
        </Bullets>
      </Section>

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://www.fullmoonpartythailand.com/dates", label: "Official Full Moon Party: upcoming event dates", note: "All 2027 dates and weekdays, the four holiday notes, the 10 March 2026 decision and the warning that dates may change." },
          { href: "https://www.lomprayah.com/time-table", label: "Lomprayah: timetable and booking search", note: "Boats back to Samui on 23 January 2027 and the arrival from Bangkok. Read on 27 December 2026." },
          { href: "https://www.cocohutkohphangan.com/", label: "Cocohut Beach Resort", note: "The minimum stay around the party. Read on 27 December 2026." },
        ]}
      >
        <p>
          Sources for the alcohol-ban rules are on the 2027 page linked above. Not confirmed: the entry fee and start time for 2027.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "When is the first Full Moon Party of 2027?", a: "Friday 22 January 2027, on the organisers’ list." },
          { q: "Is the February 2027 party on the 21st or the 22nd?", a: "Monday 22 February. Sunday 21 February is Makha Bucha, a Buddhist holy day, so the party is the day after." },
          { q: "Which 2027 parties fall on a Saturday?", a: "19 June, 16 October and 13 November." },
          { q: "Can the dates still change?", a: "Yes. The organisers say dates may change after local or government announcements, so check their page again before you travel." },
        ]}
      />
      <Related
        links={[
          { href: "/koh-phangan/full-moon-party-ferries/", label: "Ferries to the Full Moon Party" },
          { href: "/koh-phangan/haad-rin-hotels/", label: "Haad Rin hotels" },
          { href: "/koh-phangan/full-moon-party-safety-costs/", label: "Safety and costs" },
          { href: "/thailand/alcohol-ban-days-2027/", label: "Alcohol-ban days 2027" },
        ]}
      />
    </PageShell>
  );
}
