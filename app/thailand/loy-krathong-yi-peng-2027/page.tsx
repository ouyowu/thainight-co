import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Loy Krathong 2027 and Yi Peng: 13 November, Not 14",
  "By the Thai lunar calendar, Loy Krathong 2027 is Saturday 13 November. Why many travel sites say the 14th, when to be in Chiang Mai for Yi Peng, and what to book first.",
  "/thailand/loy-krathong-yi-peng-2027/",
);

export default function LoyKrathong2027Page() {
  return (
    <PageShell
      path="/thailand/loy-krathong-yi-peng-2027/"
      title="Loy Krathong and Yi Peng 2027: Which Night to Be There"
      opening="Loy Krathong 2027 falls on Saturday 13 November by the Thai lunar calendar. Yi Peng, Chiang Mai’s lantern festival, is the same full-moon period. Several English travel sites print Sunday 14 November. If you can, stay for both nights, 13 and 14 November, and arrive on the 12th."
      lead="No official 2027 programme is out yet. The Tourism Authority of Thailand published its 2026 calendar on 5 November 2026, less than three weeks before the festival, so book rooms by the moon and choose events later."
    >
      <Section title="Why two dates are going round">
        <p>
          Loy Krathong is on the 15th day of the waxing moon in the twelfth Thai lunar month. Thai calendars for 2027 (the Thai year 2570) put
          that on Saturday 13 November. The astronomical full moon comes on Sunday 14 November, in the morning, Thai time. A site that looks up
          “full moon” gets the 14th.
        </p>
        <p>
          You can check it. Asalha Bucha, a public holiday, is the 15th waxing day of the eighth month, and Loy Krathong comes 118 days
          later:
        </p>
        <PriceTable
          caption="Asalha Bucha plus 118 days"
          headers={["Year", "Asalha Bucha", "118 days later", "Loy Krathong"]}
          rows={[
            ["2024", "20 July", "15 November", "15 November"],
            ["2025", "10 July", "5 November", "5 November"],
            ["2026", "29 July", "24 November", "24 November"],
            ["2027", "18 July", "13 November", "13 November, by the same count"],
          ]}
        />
        <p>
          The 18 July date is on the Bank of Thailand’s 2027 holiday calendar. Loy Krathong itself is not a public holiday, so banks and
          offices do not close and that calendar does not list it.
        </p>
      </Section>

      <Section title="What the festival looked like in 2026">
        <p>The last one shows how far the events spread around the night itself, which was 24 November:</p>
        <PriceTable
          caption="From the Tourism Authority’s 2026 calendar"
          headers={["Place", "2026 dates", "Compared with the full-moon night"]}
          rows={[
            ["Bangkok, citywide", "17–29 November", "A week before to five days after"],
            ["Bangkok, Phra Sumen Fort and Maha Kan Fort", "23–25 November", "The night before to the night after"],
            ["Sukhothai", "15–24 November", "Nine days before, ending on the night"],
            ["Chiang Mai, CAD sky lanterns (ticketed)", "24–25 November", "The night and the night after"],
          ]}
        />
        <p>
          If 2027 follows the same shape, 12 to 14 November covers the main nights in Bangkok and Chiang Mai. That is our guess from
          one year, not an announcement.
        </p>
      </Section>

      <Section title="Water or sky: they are two different things">
        <Bullets>
          <li><strong>Loy Krathong</strong> is the small float with a candle, let go on a river, canal or lake. It happens all over Thailand, and it is free.</li>
          <li><strong>Yi Peng</strong> is the northern lantern festival. Lanterns hang all over Chiang Mai’s Old City, and that part is free too.</li>
          <li><strong>The mass release of sky lanterns</strong> you have seen in photos is a ticketed event outside the city. In 2026 the one on the Tourism Authority’s list was in Mae On district, about 45 minutes away.</li>
        </Bullets>
        <p>
          Do not buy a sky lantern in the street and let it go in town. Guides report that releases inside Chiang Mai city are banned because of
          aircraft and fire, and we did not find the 2027 rules. Use an organised event.
        </p>
      </Section>

      <Section title="What to book, in order">
        <Bullets>
          <li><strong>Room in Chiang Mai, 12 to 15 November.</strong> It is a Saturday in the high season. Take a rate you can cancel. See <A href="/chiang-mai/where-to-stay/">where to stay in Chiang Mai</A>.</li>
          <li><strong>Transport.</strong> Fly in by Friday 12 November. Stray lanterns have got into flight paths here before, so ask your airline before you book an evening flight on the 13th or 14th. The <A href="/chiang-mai/bangkok-to-chiang-mai-night-train/">night train</A> is the other way up.</li>
          <li><strong>The lantern event.</strong> Wait until the organiser prints a 2027 date. A guide put 2026 tickets at about 4,900 to 15,900 THB at the largest one, so check the date on the ticket before you pay.</li>
          <li><strong>Bangkok instead?</strong> The river is the place. Dinner cruises fill up that night, so compare them early on <A href="/bangkok/dinner-cruise/">dinner cruise prices</A>.</li>
        </Bullets>
      </Section>

      <Section title="On the night">
        <Bullets>
          <li>Buy a krathong made of banana leaf or bread, not foam.</li>
          <li>Go early, and use a pier or a park with staff. Riverbanks are dark, wet and crowded.</li>
          <li>Keep long hair and loose sleeves away from the candle.</li>
          <li>Plan the way home before you go. Public river boats stop early: see <A href="/bangkok/river-boats-last-boat/">the last boat on the Chao Phraya</A>.</li>
        </Bullets>
        <p>
          Koh Phangan’s party calendar also has a <A href="/koh-phangan/full-moon-party-dates-2027/">Full Moon Party</A> on 13 November, at the
          other end of the country. Pick one.
        </p>
      </Section>

      <BookingBox
        title="Hold a room for the weekend"
        items={[
          { label: "Chiang Mai hotels", link: "hotelChiangMai" },
          { label: "Bangkok hotels", link: "hotelBangkok" },
        ]}
      />

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://mondeedee.com/buddhist-calendar/2570/", label: "Thai lunar calendar for 2027 (in Thai)", note: "Saturday 13 November 2027 as the 15th waxing day of the twelfth month." },
          { href: "https://wanyut.com/wan-yut/loy-krathong/", label: "Wanyut: Loy Krathong 2570 (in Thai)", note: "The same date, and that it is not a public holiday." },
          { href: "https://www.tatnews.org/2026/11/loi-krathong-2026-lights-up-thailands-rivers-and-historic-cities/", label: "Tourism Authority of Thailand: Loi Krathong 2026", note: "Published 5 November 2026. The 2026 events, places and dates." },
          { href: "https://www.umetravel.com/loy-krathong-festival/dates.html", label: "Ume Travel: Loy Krathong dates", note: "An example of a travel site that prints Sunday 14 November 2027." },
          { href: "https://www.chiangraitimes.com/destinations/yi-peng-lantern-festival-2026/", label: "Chiang Rai Times: Yi Peng 2026", note: "Ticket prices, the distance to the venue and the ban on releases in the city, as reported by a guide." },
        ]}
      >
        <p>Not confirmed: any official 2027 event, date or lantern rule. We will update this page when the programme is published.</p>
      </Sources>

      <FaqList
        items={[
          { q: "When is Loy Krathong in 2027?", a: "Saturday 13 November 2027 by the Thai lunar calendar. Some travel sites say 14 November, which is the date of the astronomical full moon." },
          { q: "When is Yi Peng 2027 in Chiang Mai?", a: "Around the same night, 13 November. The city’s programme is not published yet; in 2026 the main nights ran from the full-moon night to the night after." },
          { q: "Is Loy Krathong a public holiday?", a: "No. It is a traditional festival, not a day off, so banks and offices are open as usual." },
          { q: "Do I need a ticket?", a: "Not to float a krathong or to see the lanterns in Chiang Mai’s Old City. You do for the organised mass release of sky lanterns." },
        ]}
      />

      <Related
        links={[
          { href: "/chiang-mai/first-night/", label: "First night in Chiang Mai" },
          { href: "/chiang-mai/where-to-stay/", label: "Where to stay in Chiang Mai" },
          { href: "/bangkok/dinner-cruise/", label: "Bangkok dinner cruises" },
          { href: "/koh-phangan/full-moon-party-dates-2027/", label: "Full Moon Party dates 2027" },
          { href: "/thailand/alcohol-ban-days-2027/", label: "Alcohol-ban days 2027" },
          { href: "/bangkok/songkran/", label: "Songkran 2027" },
        ]}
      />
    </PageShell>
  );
}
