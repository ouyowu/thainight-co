import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok Ladies Night – Promo Nights for Visitors",
  "What a Bangkok ladies night really includes, from published offers: free entry, three or four drinks, start times, what men pay, and what to check first.",
  "/bangkok/ladies-night/",
);

export default function BangkokLadiesNightPage() {
  return (
    <PageShell path="/bangkok/ladies-night/" title="Bangkok Ladies Night">
      <p>
        “Ladies night” here means a <strong>club, bar or rooftop promo</strong>: free or cheaper entry, or a few free drinks, for women on a named
        night. It shows up on <A href="/bangkok/areas/soi-11/">Soi 11</A> and on club strips like{" "}
        <A href="/bangkok/areas/rca-thonglor/">RCA and Thonglor</A>. The offers that venues published lately all had free entry for women. Two of
        the three also gave three or four free drinks.
      </p>

      <Section title="What real offers looked like">
        <PriceTable
          caption="Published Bangkok ladies nights. All are past or undated, so use them as examples"
          headers={["Venue and date", "For women", "For men"]}
          rows={[
            ["El Santo, Wednesday 22 April 2026, 18:30–21:30", "Free entry, 4 drinks and canapés; more drinks 234 THB net", "300 THB net with 1 drink and canapés"],
            ["El Santo, Wednesday 20 May 2026, 19:30–23:00", "Free entry, 3 drinks and canapés; more drinks 234 THB net", "300 THB net with 1 drink and canapés"],
            ["Aces Nightclub, Thursdays from 22:00, announced August 2025", "Free entry and 3 signature drinks", "Not stated"],
            ["RedSquare rooftop, Thursday 7 August 2025, from 20:00", "Free entry, 2-for-1 cocktails, half-price snacks", "Not stated"],
          ]}
        />
        <Bullets>
          <li><strong>The night is usually Wednesday or Thursday.</strong> That is when venues need people, not Friday or Saturday.</li>
          <li><strong>The terms change between editions.</strong> El Santo gave four drinks in April and three in May, at different hours.</li>
          <li><strong>The free part has an end time.</strong> A bar’s offer may be over before a club’s begins.</li>
        </Bullets>
      </Section>

      <Section title="Which kind suits your group">
        <PriceTable
          caption="Choosing a type of promo night"
          headers={["You are", "Look for", "Because"]}
          rows={[
            ["Friends who want to talk", "A bar or restaurant offer, from about 18:30", "Food, seats and an early finish"],
            ["Friends who want to dance", "A club offer, from about 22:00", "The room fills late; use the free drinks first"],
            ["A mixed group", "An offer that prints a price for men", "Otherwise the men may pay full cover"],
            ["There for the view", "A normal night at a rooftop bar", "You choose the table and the time"],
          ]}
        />
      </Section>

      <Section title="Ask before you go">
        <Bullets>
          <li>Is it on <strong>this</strong> week, and until what time?</li>
          <li>Which drinks count? House cocktails and sparkling wine are common; brands may not be.</li>
          <li>Do we need a booking, or a table with a <A href="/thailand/corkage-minimum-spend/">minimum spend</A>?</li>
          <li>What do men in the group pay?</li>
          <li>What is the <A href="/thailand/nightlife-dress-code/">dress code</A>, and do you need the original passport? The legal age is 20.</li>
        </Bullets>
        <p>
          RCA cover is often in the 300–500 THB range and sometimes includes a drink. A promo night does not automatically make the bill cheap:
          Soi 11 rooftops and clubs charge more per drink than street bars. <A href="/bangkok/prices/">Bangkok prices</A>.
        </p>
      </Section>

      <Section title="Stay in charge of the free drinks">
        <Bullets>
          <li>Watch yours being poured, and keep it with you. <A href="/thailand/methanol-drink-spiking/">What to know about spiked drinks</A>.</li>
          <li>Set the ride home before the last free round. <A href="/bangkok/last-train-getting-back/">Last trains</A> go around midnight.</li>
          <li>Not drinking? Ask for the zero-alcohol version, or see <A href="/bangkok/nightlife-without-alcohol/">a night without alcohol</A>.</li>
        </Bullets>
      </Section>

      <Section title="No weekly calendar here">
        <p>
          We do not publish a venue-by-venue timetable, because we could not find one venue whose own site confirmed a weekly ladies night for
          January 2027. Check the venue’s social page on the day, then <A href="/bangkok/tonight/">Tonight in Bangkok</A> for the general pattern.
        </p>
      </Section>

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://megatix.in.th/events/ladies-night-22-april-el-santo-bangkok", label: "Megatix: El Santo, 22 April 2026", note: "Hours, free drinks and the price for men." },
          { href: "https://megatix.in.th/events/ladies-night-20-may-el-santo-bangkok", label: "Megatix: El Santo, 20 May 2026", note: "The same event a month later, with different terms." },
          { href: "https://www.thaipr.net/en/life_en/3628676", label: "ThaiPR.NET, August 2025: Aces", note: "A press release from the club’s side: Thursdays from 22:00." },
          { href: "https://thebeat.asia/bangkok/the-list/events/ladies-night-at-redsquare-rooftop-bar", label: "The Beat Bangkok: RedSquare, 7 August 2025", note: "One dated event." },
        ]}
      >
        <p>Not confirmed: that any of these still runs. The table shows what such nights include, not what is on this week.</p>
      </Sources>

      <FaqList
        items={[
          { q: "What night is ladies night in Bangkok?", a: "Most often Wednesday or Thursday. The published offers we read were all on those two days. Each venue sets its own, so check the same week." },
          { q: "Is ladies night in Bangkok really free?", a: "Entry usually is, and three or four drinks may be too. After that you pay the normal price, or a promo price such as El Santo’s 234 THB in 2026." },
          { q: "Can men go to ladies night in Bangkok?", a: "Usually, for a charge. El Santo asked men for 300 THB with one drink included in April and May 2026." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/tonight/", label: "Tonight" },
          { href: "/bangkok/areas/soi-11/", label: "Soi 11" },
          { href: "/bangkok/areas/rca-thonglor/", label: "RCA & Thonglor" },
          { href: "/bangkok/bar-types/", label: "Bar types" },
        ]}
      />
    </PageShell>
  );
}
