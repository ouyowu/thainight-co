import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Thailand Alcohol Ban Days 2027: The Dates",
  "Thailand’s 2027 alcohol-ban days: Makha Bucha 21 February, Visakha Bucha 20 May, Asalha Bucha 18 July, Buddhist Lent the day after. Which bars and hotels are exempt.",
  "/thailand/alcohol-ban-days-2027/",
);

export default function AlcoholBanDays2027Page() {
  return (
    <PageShell
      path="/thailand/alcohol-ban-days-2027/"
      title="Thailand Alcohol Ban Days 2027"
      opening="Shops and ordinary restaurants cannot sell alcohol in Thailand on five Buddhist days a year. In 2027 three of them are dated on the Bank of Thailand’s holiday calendar: Makha Bucha on Sunday 21 February, Visakha Bucha on Thursday 20 May and Asalha Bucha on Sunday 18 July. Buddhist Lent begins the day after Asalha Bucha, Monday 19 July. The fifth, the end of Lent in October, is not on that calendar."
      lead="Licensed hotels, licensed nightlife venues and international airports are exempt, so the night is not over. A licensed hotel bar is the safest bet."
    >
      <Section title="The 2027 dates">
        <PriceTable
          caption="Buddhist alcohol-ban days in Thailand in 2027"
          headers={["Day", "2027 date", "Where the date comes from"]}
          rows={[
            ["Makha Bucha", "Sunday 21 February", "Bank of Thailand 2027 calendar"],
            ["Visakha Bucha", "Thursday 20 May", "Bank of Thailand 2027 calendar"],
            ["Asalha Bucha", "Sunday 18 July", "Bank of Thailand 2027 calendar"],
            ["Start of Buddhist Lent (Khao Phansa)", "Monday 19 July", "Always the day after Asalha Bucha; the calendar does not name it"],
            ["End of Buddhist Lent (Ok Phansa)", "Friday 15 October, by the Thai lunar calendar", "Not a bank holiday, so not on the bank calendar; no official notice yet"],
          ]}
        />
        <Bullets>
          <li>
            <strong>18 and 19 July come back to back.</strong> That is two days in a row, Sunday and
            Monday. It is the one to plan around.
          </li>
          <li>
            <strong>The Monday off is not the ban day.</strong> Banks close on Monday 22 February to make
            up for Makha Bucha falling on a Sunday. In 2026, when Visakha Bucha fell on a Sunday, the sales
            ban was reported for the Sunday, not for the substitute Monday.
          </li>
          <li>
            <strong>Songkran is not on the list.</strong> 13 to 15 April 2027 are bank holidays, not
            Buddhist ban days. See <A href="/bangkok/songkran/">Songkran in Bangkok</A>.
          </li>
        </Bullets>
      </Section>

      <Section title="Where you can still get a drink">
        <p>
          A new notice took effect on 7 November 2026 and replaced the 2025 one. The Nation reports that it
          keeps the ban on all five days and lets five kinds of place sell:
        </p>
        <Bullets>
          <li>Hotels licensed under Thai hotel law</li>
          <li>Licensed entertainment venues</li>
          <li>Passenger buildings at airports with international flights</li>
          <li>Similar venues in tourist areas, but only areas the Minister of Public Health has named</li>
          <li>Venues hosting big national or international events, again only those on an official list</li>
        </Bullets>
        <p>
          A 7-Eleven, a supermarket and a normal restaurant are not on that list. A bar may be, and it
          depends on its licence. Being allowed to open does not mean a bar will, so message it that
          afternoon.
        </p>
      </Section>

      <Section title="If your night falls on one of these days">
        <Bullets>
          <li>Buy anything you want to drink in your room the day before.</li>
          <li>Pick a hotel rooftop or hotel bar and ask whether it is serving that date.</li>
          <li>Do something that does not need a bar. Shows and night markets are the obvious ones, but check that yours is running.</li>
          <li>On the Buddhist days, assume the ban runs from midnight to midnight. That is how it was reported for Visakha Bucha in 2026.</li>
        </Bullets>
      </Section>

      <Section title="What could still change">
        <p>
          Elections have their own ban, from the evening before until the evening of voting day. It covered
          serving as well as selling at the February 2026 election, and the Buddhist-day exemptions were not
          mentioned. We list no election dates here because we have not confirmed any for 2027. How the 2026
          days worked in practice is on <A href="/thailand/alcohol-ban-days-2026/">the 2026 page</A>.
        </p>
      </Section>

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://mondeedee.com/buddhist-calendar/2570/", label: "Thai lunar calendar for 2027 (in Thai)", note: "End of Buddhist Lent on Friday 15 October 2027. Read on 28 December 2026." },
          { href: "https://www.bot.or.th/en/financial-institutions-holiday.html", label: "Bank of Thailand: Financial Institutions Holiday", note: "The page opens on 2026; use the arrow for 2027. The Buddhist dates above are in brackets beside the substitute holidays." },
          { href: "https://www.nationthailand.com/news/policy/40073217", label: "The Nation, 7 November 2026: five exemptions on Buddhist holidays", note: "The five ban days and the five kinds of exempt venue." },
        ]}
      >
        <p>
          Not confirmed: an official notice for the end of Lent, which the Thai lunar calendar puts on Friday 15 October 2027, any 2027 election dates, and which tourist
          areas or events are on the ministers’ lists.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "When are the alcohol-free days in Thailand in 2027?", a: "Makha Bucha on 21 February, Visakha Bucha on 20 May, Asalha Bucha on 18 July and the start of Buddhist Lent on 19 July. The end of Lent is Friday 15 October by the Thai lunar calendar; we have not found an official notice for it yet." },
          { q: "Can I buy beer at 7-Eleven on Makha Bucha 2027?", a: "No. Shops are not among the exempt places. Buy it before midnight on Saturday 20 February, inside normal sale hours." },
          { q: "Are bars open on Buddhist holidays in Thailand?", a: "Licensed entertainment venues and licensed hotels are allowed to sell. Some still choose to close, so ask the venue." },
          { q: "Is alcohol banned during Songkran 2027?", a: "Songkran is not one of the five Buddhist ban days. Local rules for particular streets or events can still apply." },
        ]}
      />
      <Related
        links={[
          { href: "/bangkok/nightlife-without-alcohol/", label: "Bangkok nightlife without alcohol" },
          { href: "/thailand/beer-photo-law/", label: "Can you post a beer photo?" },
          { href: "/thailand/alcohol-ban-days-2026/", label: "Alcohol ban days in 2026" },
          { href: "/thailand/bar-closing-times/", label: "Bar closing times in Thailand" },
        ]}
      />
    </PageShell>
  );
}
