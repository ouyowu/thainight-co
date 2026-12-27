import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Chiang Rai at Night: Night Bazaar, Clock Tower Show and Walking Streets",
  "Chiang Rai after dark by day of the week: the Night Bazaar every evening from 18:30, the Saturday and Sunday walking streets, and the clock tower light show, with how old each source is.",
  "/chiang-rai/night-bazaar-clock-tower/",
);

export default function ChiangRaiNightPage() {
  return (
    <PageShell
      path="/chiang-rai/night-bazaar-clock-tower/"
      title="Chiang Rai at Night: Night Bazaar, Clock Tower Show and Walking Streets"
      opening="An evening in Chiang Rai town is a market and a clock. The Night Bazaar on Prasopsuk Road is listed as open every day from 6:30 p.m. to 11:00 p.m. The gold clock tower puts on a light-and-music show on the hour; Thailand’s tourism authority gives 19:00, 20:00 and 21:00. On Saturday a walking street runs on Thanalai Road from 5:30 p.m., and on Sunday another on San Khong Noi Road from 16:00 to 23:30."
      lead="These times come from a Chiang Rai airport page dated 2021 and a tourism authority article from 2017. We found nothing newer from an official source, so treat them as the published pattern and confirm at your hotel."
    >
      <GuidePhoto {...photos.chiangRaiClockTower} />

      <Section title="What is on, by night of the week">
        <PriceTable
          caption="Chiang Rai evening markets, as listed by Chiang Rai airport"
          headers={["Night", "What", "Where", "Hours listed"]}
          rows={[
            ["Every night", "Chiang Rai Night Bazaar", "Prasopsuk Road, “in an old bus station area”", "6:30 p.m. to 11:00 p.m."],
            ["Saturday", "Chiang Rai Walking Street", "Thanalai Road, in the clock tower area", "From 5:30 p.m. onwards"],
            ["Sunday", "Khon Muan Road", "San Khong Noi Road Soi 1", "16.00 to 23.30"],
            ["Every night", "Clock tower light show", "The clock tower", "19:00, 20:00 and 21:00 (tourism authority, 2017)"],
          ]}
        />
      </Section>

      <Section title="The Night Bazaar">
        <p>
          The airport’s page describes a market “full of souvenirs and local products”, where “you can
          enjoy Thai dancing, local performances, and Lanna arts”. It does not say when the
          performances start or whether they run every night. This is the one market that does not
          depend on the day you arrive.
        </p>
      </Section>

      <Section title="The clock tower show">
        <p>
          The clock was designed by the national artist Chalermchai Khositpipat. The
          tourism authority’s newsroom describes the show this way: for several minutes the clock is
          lit, “changing colour while music plays”, and “nearby bars put out tables, so sit down and
          enjoy the show”.
        </p>
        <Bullets>
          <li>That 2017 article lists shows at 19:00, 20:00, 21:00 and also 24:00. An older newspaper piece, from 2012, says 7 to 9 pm. The three evening hours are common to both; we would not stay up for midnight on the strength of one line.</li>
          <li>The photo on this page carries a timestamp of 19:58 on 10 April 2023, with the tower lit red and gold.</li>
        </Bullets>
      </Section>

      <Section title="Saturday and Sunday">
        <Bullets>
          <li><strong>Saturday, Thanalai Road.</strong> Local products and food along the road, with “busking performances and dancing”. The listing places it in the clock tower area, so the 19:00 or 20:00 show fits into the same walk.</li>
          <li><strong>Sunday, San Khong Noi Road.</strong> “Reasonably priced shops, local products, a variety of food”, and performances on a stage. The listing calls it Khon Muan Road. It is a different street from Saturday’s, so check the distance from your hotel.</li>
        </Bullets>
      </Section>

      <Section title="One evening, in order">
        <Bullets>
          <li>18:30: the Night Bazaar opens. Eat there.</li>
          <li>Before 20:00: walk or ride to the clock tower for the show on the hour.</li>
          <li>Saturday: carry on along Thanalai Road. Sunday: take a ride to San Khong Noi Road instead.</li>
          <li>A quieter end: Chivit Thamma Da, a bistro and bar with an address in Rim Kok, states opening hours of 09:00 to 22:00, Monday to Sunday.</li>
        </Bullets>
        <p className="mt-3">
          Coming from Chiang Mai, where the weekend markets are bigger, compare with{" "}
          <A href="/chiang-mai/night-markets/">Chiang Mai’s night markets</A>.
        </p>
      </Section>

      <Section title="What we could not confirm">
        <Bullets>
          <li>Any of these times for this season. The newest official page is from November 2021.</li>
          <li>Bar closing times in town. No bar near the clock tower publishes hours on a site of its own that we could open.</li>
          <li>Prices at the markets. None of the sources gives any.</li>
        </Bullets>
      </Section>

      <StayNearby label="Search Chiang Rai hotels" link="hotelChiangRai">
        <p>The button opens a search of Chiang Rai hotels. We have not compared hotels in the town.</p>
      </StayNearby>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://chiangrai.airportthai.co.th/explore/attration/detail/617", label: "Mae Fah Luang – Chiang Rai International Airport: three walking streets (9 November 2021)", note: "“Location: Prasopsuk Road, Chiang Rai Open: Every day, 6:30 p.m. – 11:00 p.m.”; “Thanalai Road, Chiang Rai Open: Every Saturday from 5:30 p.m. onwards”; “San Khong Noi Road Soi 1 … Open: Every Sunday 16.00 – 23.30”." },
          { href: "https://www.tatnews.org/2017/03/northern-delights-three-days-in-chiang-mai-and-chiang-rai/", label: "TAT Newsroom: three days in Chiang Mai and Chiang Rai (2 March 2017)", note: "“Shows take place at 19:00, 20:00, 21:00 and 24:00 when for several minutes the clock is illuminated changing colour while music plays”; the designer; the bars’ tables." },
          { href: "https://www.nationthailand.com/thai-destination/30174400", label: "The Nation (24 January 2012)", note: "The show “is held from 7 to 9pm at the new clock tower”." },
          { href: "https://www.chivitthammada.com/", label: "Chivit Thamma Da (venue’s own site)", note: "“Monday - Sunday”, “09:00 - 22:00”; the address in Rim Kok." },
          { href: "https://commons.wikimedia.org/wiki/File:New_clock_tower_of_Chiang_Rai_at_night.jpg", label: "Wikimedia Commons: photo record", note: "Taken on 10 April 2023, 19:58:06." },
        ]}
      />

      <FaqList
        items={[
          { q: "What time is the Chiang Rai clock tower light show?", a: "Thailand’s tourism authority lists 19:00, 20:00 and 21:00, in an article from 2017 that also mentions 24:00. A 2012 newspaper report says 7 to 9 pm. We found no newer official source." },
          { q: "Is the Chiang Rai Night Bazaar open every day?", a: "Yes, according to Chiang Rai airport’s 2021 listing: every day from 6:30 p.m. to 11:00 p.m., on Prasopsuk Road." },
          { q: "Which night is the Chiang Rai walking street?", a: "Saturday on Thanalai Road, from 5:30 p.m. A second street market runs on Sunday on San Khong Noi Road, from 16:00 to 23:30." },
          { q: "Does it cost anything to watch the clock tower show?", a: "None of the sources mentions a ticket. The tourism authority describes people watching from tables that nearby bars put out." },
        ]}
      />

      <Related
        links={[
          { href: "/chiang-mai/night-markets/", label: "Chiang Mai night markets" },
          { href: "/chiang-mai/", label: "Chiang Mai nightlife" },
          { href: "/cash/", label: "Cash and payments" },
          { href: "/thailand/", label: "Thailand guides" },
        ]}
      />
    </PageShell>
  );
}
