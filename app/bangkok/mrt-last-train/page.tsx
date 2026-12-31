import { BookingBox } from "@/components/BookingBox";
import { Diagram, T } from "@/components/Diagram";
import { LineTimes } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Last MRT Train in Bangkok: Blue Line Times by Station",
  "Last MRT Blue Line trains leave Sukhumvit at 23:42 and 23:58, Si Lom at 23:34 and 00:06. Official times by station, and the earlier Purple Line cut-off.",
  "/bangkok/mrt-last-train/",
);

export default function MrtLastTrainPage() {
  return (
    <PageShell
      path="/bangkok/mrt-last-train/"
      title="The Last MRT Train in Bangkok, Station by Station"
      opening="At Sukhumvit station the last MRT Blue Line trains leave at 23:58 towards Si Lom, Hua Lamphong and Lak Song, and at 23:42 towards Phra Ram 9, Chatuchak Park and Tao Poon. At Si Lom it is 00:06 and 23:34. The direction matters: at the same station the two last trains can be more than half an hour apart."
      lead="These are the operator’s own times, shown on its website for Tuesday 29 December 2026. It asks passengers to be at the station at least five minutes early."
    >
      <Diagram
        title="Last MRT Blue Line trains, by station and direction"
        desc="Towards Chatuchak Park and Tao Poon: Sanam Chai 23:24, Wat Mangkon 23:28, Hua Lamphong 23:30, Si Lom 23:34, Sukhumvit 23:42, Phra Ram 9 23:45, Chatuchak Park 00:01. Towards Hua Lamphong and Lak Song: Chatuchak Park 23:39, Phra Ram 9 23:54, Sukhumvit 23:58, Si Lom 00:06, Hua Lamphong 00:10, Wat Mangkon 00:12, Sanam Chai 00:16. From Chinatown back to Sukhumvit the last train is at 23:28."
        height={318}
        caption="Find your station, then read the side for the way you are going. Operator’s times for 29 December 2026."
      >
        <LineTimes
          y={8}
          up={["↑ Going up", "to Chatuchak"]}
          down={["↓ Going down", "to Lak Song"]}
          stations={[
            { name: "Chatuchak Park", up: "00:01", down: "23:39" },
            { name: "Phra Ram 9 (RCA)", up: "23:45", down: "23:54" },
            { name: "Sukhumvit (Asok)", up: "23:42", down: "23:58", key: true },
            { name: "Si Lom", up: "23:34", down: "00:06" },
            { name: "Hua Lamphong", up: "23:30", down: "00:10" },
            { name: "Wat Mangkon", up: "23:28", down: "00:12" },
            { name: "Sanam Chai", up: "23:24", down: "00:16" },
          ]}
        />
        <T x={180} y={290} lines={["Dinner in Chinatown, hotel on Sukhumvit?", "Your last train is 23:28, not midnight."]} anchor="middle" />
      </Diagram>

      <Section title="Last Blue Line trains from the stations you are likely to use">
        <PriceTable
          caption="MRT Blue Line, last departures"
          headers={["Station", "Towards Hua Lamphong and Lak Song", "Towards Chatuchak and Tao Poon"]}
          rows={[
            ["Chatuchak Park", "23:39", "00:01"],
            ["Thailand Cultural Centre (Jodd Fairs Ratchada)", "23:52", "23:48"],
            ["Phra Ram 9 (RCA)", "23:54", "23:45"],
            ["Phetchaburi (Airport Rail Link)", "23:56", "23:44"],
            ["Sukhumvit (Asok, Soi 11, Soi Cowboy)", "23:58", "23:42"],
            ["Lumphini", "00:04", "23:35"],
            ["Si Lom (Patpong)", "00:06", "23:34"],
            ["Hua Lamphong", "00:10", "23:30"],
            ["Wat Mangkon (Chinatown)", "00:12", "23:28"],
            ["Sanam Chai (Wat Pho)", "00:16", "23:24"],
          ]}
        />
        <p>
          West of Hua Lamphong, the first column is the train going on to Tha Phra, Bang Wa and Lak Song. The second
          column is the train coming back through Chinatown, Si Lom and Sukhumvit.
        </p>
      </Section>

      <Section title="How to pick the right column">
        <Bullets>
          <li><strong>Sukhumvit to Chinatown or Si Lom:</strong> the first column. You have until 23:58.</li>
          <li><strong>Chinatown to Sukhumvit:</strong> the second column. The last train leaves Wat Mangkon at 23:28, which is early for a Yaowarat dinner.</li>
          <li><strong>Si Lom to Sukhumvit:</strong> the second column again, 23:34. The BTS from Sala Daeng runs later, so use that and change at Siam.</li>
          <li><strong>Phra Ram 9 to Sukhumvit:</strong> the first column, 23:54.</li>
        </Bullets>
        <p>
          The BTS keeps its own hours. From Asok, beside MRT Sukhumvit, its last full-line trains are at 23:53 and 00:09. See{" "}
          <A href="/bangkok/last-train-getting-back/">the last BTS train</A> for the rest.
        </p>
      </Section>

      <Section title="Changing to the Purple Line: leave earlier">
        <p>
          Going to Nonthaburi or Khlong Bang Phai, you change at Tao Poon, where the last Purple Line train leaves at 23:35. The operator
          publishes the last Blue Line train that still connects:
        </p>
        <PriceTable
          caption="Last Blue Line train for the Purple Line"
          headers={["From", "Leaves"]}
          rows={[
            ["Wat Mangkon", "22:52"],
            ["Hua Lamphong", "22:54"],
            ["Si Lom", "22:58"],
            ["Sukhumvit", "23:06"],
            ["Phra Ram 9", "23:10"],
            ["Thailand Cultural Centre", "23:12"],
          ]}
        />
      </Section>

      <Section title="After the last train">
        <Bullets>
          <li><strong>From RCA and Thong Lo clubs</strong> you will miss it whatever you do. Clubs peak after the trains stop, so plan a car.</li>
          <li><strong>Walk away from the club door</strong> before you order a Grab. The pin is easier to find on a main road.</li>
          <li><strong>A metered taxi</strong> costs the same by the meter at 01:00 as at 20:00. Typical amounts are on <A href="/bangkok/taxi-fare/">taxi fares</A>.</li>
          <li><strong>The first train</strong> leaves the stations in the table between 05:47 and 06:00.</li>
        </Bullets>
      </Section>

      <Section title="New Year’s Eve is different">
        <p>
          On 31 December 2026 the MRT runs until about 02:00. Those times are on the{" "}
          <A href="/bangkok/new-years-eve/">New Year’s Eve page</A>. The table above is for an ordinary night.
        </p>
      </Section>

      <BookingBox
        title="Stay by a station"
        items={[
          { label: "Sukhumvit hotels", link: "hotelSukhumvit" },
          { label: "Bangkok hotels", link: "hotelBangkok" },
        ]}
      />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://metro.bemplc.co.th/Fare-Calculation?lang=en", label: "Bangkok Expressway and Metro: first and last trains", note: "The MRT operator’s table for every Blue and Purple Line station, shown for 29 December 2026, and the last connection to the Purple Line." },
          { href: "https://www.bts.co.th/eng/traintime-frequency/", label: "BTS: train times and frequency", note: "The Asok times, read on 29 December 2026." },
          { href: "https://bangkokscoop.com/en/news/bangkok-mrt-lines-run-until-2am-after-new-year-countdown", label: "BangkokScoop, 25 December 2026", note: "MRT lines until 02:00 after the New Year countdown." },
        ]}
      >
        <p>
          Not confirmed: whether weekend times differ. The operator’s page shows the table for the day you open it, so look again on the
          day you travel.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What time is the last MRT from Sukhumvit?", a: "23:58 towards Si Lom, Hua Lamphong and Lak Song, and 23:42 towards Phra Ram 9, Chatuchak Park and Tao Poon." },
          { q: "What time does the MRT stop running in Bangkok?", a: "The last Blue Line trains leave the main night-out stations between about 23:30 and 00:16, depending on station and direction." },
          { q: "What is the last MRT from Chinatown?", a: "From Wat Mangkon, 23:28 towards Si Lom and Sukhumvit, and 00:12 towards Lak Song." },
          { q: "Does the MRT run all night at weekends?", a: "We have read weekday tables only, so we cannot say how weekends differ. Open the operator’s page on the day, because it shows that day’s times." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/rajamangala-stadium-getting-home/", label: "Rajamangala Stadium: getting home" },
          { href: "/bangkok/impact-arena-getting-home/", label: "IMPACT Arena: last train home" },
          { href: "/bangkok/last-train-getting-back/", label: "Last BTS train" },
          { href: "/bangkok/river-boats-last-boat/", label: "Last river boat" },
          { href: "/bangkok/airport-after-midnight/", label: "Landing after midnight" },
          { href: "/bangkok/taxi-fare/", label: "Taxi fares" },
          { href: "/bangkok/areas/rca-thonglor/", label: "RCA and Thong Lo" },
          { href: "/bangkok/chinatown-hotels/", label: "Chinatown hotels" },
          { href: "/bangkok/khao-san-getting-home/", label: "Khao San Road: getting home at night" },
          { href: "/bangkok/early-flight-first-train/", label: "Early flight: first train or taxi" },
        ]}
      />
    </PageShell>
  );
}
