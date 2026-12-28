import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok to Ayutthaya for the Evening: Last Train Back and Lit Temples",
  "The last evening train from Ayutthaya to Bangkok is 21:22. Afternoon trains out, fares from 15 THB, when the temples are lit at night, and two plans that work.",
  "/bangkok/bangkok-to-ayutthaya-evening/",
);

export default function BangkokAyutthayaEveningPage() {
  return (
    <PageShell
      path="/bangkok/bangkok-to-ayutthaya-evening/"
      title="Bangkok to Ayutthaya for the Evening: The Last Train Back"
      opening="The last evening train from Ayutthaya to Bangkok leaves at 21:22 and gets to Krung Thep Aphiwat station at 22:15, for 261 THB. The cheaper one before it leaves at 19:50. Miss the 21:22 and the next train is at 03:07. So you can do sunset, dinner and even the lit temples in one trip, if the temples are lit that night. On most nights of the year they are not."
      lead="Train times and fares are from the State Railway of Thailand’s online timetable, which calls its fares estimates. The temple lighting is seasonal, and we found no dates announced for this winter."
    >
      <Section title="Trains out in the afternoon">
        <PriceTable
          caption="Bangkok to Ayutthaya"
          headers={["Train", "Leaves, arrives", "Fare"]}
          rows={[
            ["9007, weekends and holidays only", "12:55 – 14:10", "30–50 THB"],
            ["109 Rapid", "14:15 – 15:18", "from 44 THB"],
            ["207, from Hua Lamphong", "14:20 – 16:07", "15 THB"],
            ["9009, Monday to Friday only", "16:25 – 17:40", "30–50 THB"],
            ["301, from Hua Lamphong", "16:45 – 18:38", "15 THB"],
            ["9011", "18:15 – 19:30", "30–50 THB"],
          ]}
        />
        <p>
          Trains without a station named leave from Krung Thep Aphiwat, the big station in Bang Sue on the MRT Blue
          Line. The 9000 numbers are a commuter service that started on 1 November 2026, so older guides do not
          mention it. For it, the State Railway gives 30 or 50 THB by distance, not a price for each stop.
        </p>
      </Section>

      <Section title="Trains back at night">
        <PriceTable
          caption="Ayutthaya to Bangkok"
          headers={["Train", "Leaves, arrives", "Fare"]}
          rows={[
            ["9010", "17:55 – 19:10", "30–50 THB"],
            ["210, to Hua Lamphong", "18:21 – 20:05", "15 THB"],
            ["102 Rapid", "18:59 – 20:05", "44–61 THB"],
            ["9012", "19:50 – 20:55", "30–50 THB"],
            ["22 Special Express", "21:22 – 22:15", "261–341 THB"],
            ["142 Rapid", "03:07 – 04:10", "44–61 THB"],
          ]}
        />
        <p>
          Trains 102 and 22 come from Chiang Mai and Ubon Ratchathani, so they can reach Ayutthaya late. The 9012
          starts in Ayutthaya. If you have a choice, plan on the 19:50 and keep the 21:22 as your spare.
        </p>
      </Section>

      <Section title="Are the temples lit at night?">
        <p>
          Only in season. Last winter the Fine Arts Department lit Wat Chaiwatthanaram and other ruins every night from
          26 December 2025 to 4 January 2026, then on Fridays, Saturdays and Sundays from 9 January to 1 February. The
          programme ran 16:30 to 21:30. A mid-January notice gave the lit hours at Wat Chaiwatthanaram and Wat Phra Ram
          as 18:30 to 21:30.
        </p>
        <p>
          On 28 December 2026 we could not find dates for this winter. Some travel sites say Wat Chaiwatthanaram is lit
          every night of the year. Others say it is not, and the department only announces seasons. Before you
          buy a ticket for the lights, ask the historical park: 035 242 525, or its Facebook page, Ayutthaya Historical
          Park.
        </p>
      </Section>

      <Section title="Plan A: an ordinary evening">
        <Bullets>
          <li>
            <strong>14:15 train, in at 15:18.</strong> Take a tuk-tuk from the station to the island. The ruins are on
            the other side of the Pa Sak river. Agree the price first.
          </li>
          <li>
            <strong>Two temples before they close.</strong> Entry for foreigners was 80 THB at each site in the Fine
            Arts Department’s January 2026 notice. Listings give closing as 18:00 or 18:30, so be inside your last one by 17:00.
          </li>
          <li>
            <strong>Sunset.</strong> About 18:00 at the turn of the year and 18:20 by mid-February.
          </li>
          <li>
            <strong>Early dinner.</strong> The night market on Bang Ian Road is listed as daily, 16:00 to 21:00, but
            reviewers report stalls packing up early. Go straight after sunset.
          </li>
          <li>
            <strong>19:50 train, in at 20:55.</strong> The MRT is still running at Bang Sue, so you are back in town
            for a late drink.
          </li>
        </Bullets>
      </Section>

      <Section title="Plan B: a night when the lights are on">
        <Bullets>
          <li>Take the same 14:15 train, or the 16:25 on a Friday if you only want the lights. The 18:15 gets in at 19:30, which leaves less than two hours before the last train.</li>
          <li>See one lit site, not three. Wat Chaiwatthanaram is across the river from the island, so it takes a ride each way.</li>
          <li>Ask your driver to wait, and leave the temple by 20:45. The lights stay on until 21:30, but the last train does not wait for them.</li>
          <li>Going and coming back on the 109 and the 22 costs from 305 THB per person, plus 80 THB for the temple.</li>
        </Bullets>
        <p>
          If that sounds rushed, it is. With two or more people, one night in Ayutthaya is the better version: you see
          the lights without watching the clock and take a 15 THB train back in the morning.
        </p>
      </Section>

      <Section title="If you miss the 21:22">
        <Bullets>
          <li>The next train is 03:07, in Bangkok at 04:10. Then 03:25 and 03:42. They are long-distance trains and can be late.</li>
          <li>It is 64 km to Bangkok by rail and a little more by road. We have not confirmed a night fare, so look at the price in the app before you accept.</li>
          <li>A room in Ayutthaya may cost less than the car.</li>
        </Bullets>
        <p>
          Once you are in Bangkok, the MRT and BTS have their own last trains. They are on{" "}
          <A href="/bangkok/last-train-getting-back/">last trains and getting back</A>.
        </p>
      </Section>

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://www.railway.co.th/SRTTimetable/StationList", label: "State Railway of Thailand: timetable search (in Thai)", note: "Times, running days, train numbers and estimated fares between Ayutthaya and Krung Thep Aphiwat or Hua Lamphong." },
          { href: "https://www.finearts.go.th/promotion/view/61910", label: "Fine Arts Department: Ayutthaya at night, 16–18 January 2026 (in Thai)", note: "Wat Chaiwatthanaram and Wat Phra Ram lit 18:30–21:30, Friday to Sunday; 80 THB for foreigners; phone number." },
          { href: "https://www.bangkokbiznews.com/lifestyle/art-living/1211189", label: "Krungthep Turakij: last winter’s night programme (in Thai)", note: "26 December 2025 to 4 January 2026, then Friday to Sunday to 1 February, 16:30–21:30." },
          { href: "https://www.visitthailandtoday.com/markets-shopping/ayutthaya/nightmarket", label: "Visit Thailand Today: Bang Ian Road night market", note: "Listed hours, and reviewers finding it closing early." },
        ]}
      >
        <p>
          Not confirmed: any lighting dates for winter 2026–27, the exact closing time of each temple, tuk-tuk prices
          and how late trains 102 and 22 usually run. Sunset times are our own calculation for Ayutthaya.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What is the last train from Ayutthaya to Bangkok?", a: "The 21:22 special express, train 22, which reaches Krung Thep Aphiwat at 22:15. After that there is nothing until 03:07." },
          { q: "How much is the train to Ayutthaya?", a: "15 THB on an ordinary train from Hua Lamphong, 30 or 50 THB on the new commuter trains, and from 44 THB on a rapid train." },
          { q: "Can you visit the Ayutthaya temples at night?", a: "Only during the seasonal night programme. Last winter it ran nightly from 26 December to 4 January and then Friday to Sunday until 1 February, until 21:30." },
          { q: "How long is the train ride?", a: "About 55 minutes on an express, a little over an hour on rapid and commuter trains, and up to 2 hours from Hua Lamphong." },
        ]}
      />
      <Related
        links={[
          { href: "/bangkok/last-train-getting-back/", label: "Last BTS and MRT trains" },
          { href: "/hua-hin/bangkok-to-hua-hin-train/", label: "Bangkok to Hua Hin train" },
          { href: "/chiang-mai/bangkok-to-chiang-mai-night-train/", label: "Night train to Chiang Mai" },
        ]}
      />
    </PageShell>
  );
}
