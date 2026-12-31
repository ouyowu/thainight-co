import { Diagram, T } from "@/components/Diagram";
import { LineTimes } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { BookingBox } from "@/components/BookingBox";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Last BTS Train in Bangkok, and How to Get Back After It",
  "Last BTS train times from Nana, Asok, Thong Lo, Ekkamai, Mo Chit, Sala Daeng and Saphan Taksin, as published by BTS, and what to do when you have missed it.",
  "/bangkok/last-train-getting-back/",
);

export default function LastTrainPage() {
  return (
    <PageShell
      path="/bangkok/last-train-getting-back/"
      title="Last BTS Train in Bangkok, and How to Get Back After It"
      opening="On the Sukhumvit line the last through trains leave the nightlife stations just around midnight: from Nana at about 23:55 northbound and 00:07 southbound, from Asok at 23:53 and 00:09, from Thong Lo at 23:49 and 00:13. A few extra trains run later but stop short of the end of the line. BTS calls all of these times approximate, and stations stay open until 01:00."
      lead="After that it is a taxi or a ride-hailing app. The MRT stops earlier in some directions: its last trains leave Sukhumvit at 23:42 and 23:58."
    >
      <GuidePhoto {...photos.asokDusk} />

      <Diagram
        title="Last through BTS trains on the Sukhumvit Line, by station and direction"
        desc="Last full-line trains. Northbound, towards Mo Chit and Khu Khot: Ekkamai 23:48, Thong Lo 23:49, Asok 23:53, Nana 23:55, Siam 00:02, Phaya Thai 00:05, Mo Chit 00:16. Southbound, towards Samrong and Kheha: Mo Chit 23:46, Phaya Thai 23:56, Siam 00:02, Nana 00:07, Asok 00:09, Thong Lo 00:13, Ekkamai 00:14. At Siam, 00:02 is the last train that connects to every station."
        height={318}
        caption="Find your station, then read the side for the way you are going. BTS marks these times as approximate. Read 29 December 2026."
      >
        <LineTimes
          y={8}
          up={["↑ Going north", "to Mo Chit"]}
          down={["↓ Going south", "to Samrong"]}
          stations={[
            { name: "Mo Chit", up: "00:16", down: "23:46" },
            { name: "Phaya Thai", up: "00:05", down: "23:56" },
            { name: "Siam (change here)", up: "00:02", down: "00:02", key: true },
            { name: "Nana", up: "23:55", down: "00:07" },
            { name: "Asok", up: "23:53", down: "00:09" },
            { name: "Thong Lo", up: "23:49", down: "00:13" },
            { name: "Ekkamai", up: "23:48", down: "00:14" },
          ]}
        />
        <T x={180} y={290} lines={["00:02 at Siam is the last train", "that still connects to every station."]} anchor="middle" />
      </Diagram>

      <Section title="Last trains from the stations you are likely to use">
        <p>Times as published by BTS, effective from 1 January 2026. BTS marks them “approx”.</p>
        <PriceTable
          caption="Last trains from the stations you are likely to use"
          headers={["Station", "Last train to Kheha (full line, southbound)", "Last train to Khu Khot (full line, northbound)", "Later train, only as far as Samrong", "Later train, only as far as Ha Yaek Lat Phrao"]}
          rows={[
            ["Nana (E3)", "00:07", "23:55", "00:20", "00:10"],
            ["Asok (E4)", "00:09", "23:53", "00:21", "00:08"],
            ["Thong Lo (E6)", "00:13", "23:49", "00:25", "00:04"],
            ["Ekkamai (E7)", "00:14", "23:48", "00:27", "00:02"],
            ["Mo Chit (N8)", "23:46", "00:16", "00:00", "00:29"],
          ]}
        />
        <PriceTable
          caption="Silom Line: last trains from Sala Daeng and Saphan Taksin"
          headers={["Station", "Last train to Bang Wa", "Later train towards Bang Wa", "Last train to National Stadium", "Later train towards National Stadium"]}
          rows={[
            ["Sala Daeng (Patpong, Silom)", "00:07", "00:20", "23:54", "00:09"],
            ["Saphan Taksin (river piers)", "00:14", "00:27", "23:46", "00:01"],
          ]}
        />
        <p>
          The later Silom Line trains also run through: 00:20 and 00:27 go to Bang Wa, and 00:09 and
          00:01 go to National Stadium. By then the connections at Siam are partial, as below.
        </p>
        <p>
          From ICONSIAM, the Gold Line’s last train from Charoen Nakhon to Krung Thon Buri is at
          00:17, but to change there for any station on the Sukhumvit or Silom Line you need the
          23:33, which arrives at 23:37.
        </p>
      </Section>

      <Section title="Changing at Siam">
        <p>BTS’s own note for Siam, the interchange between its two lines:</p>
        <Bullets>
          <li>The 00:02 train from Siam is the last that can reach every station.</li>
          <li>The 00:15 train from Siam reaches only Samrong, Ha Yaek Lat Phrao, Bang Wa and National Stadium.</li>
        </Bullets>
        <p>So if your hotel is beyond those four on either line, be at Siam before midnight.</p>
      </Section>

      <Section title="What the last hour looks like">
        <Bullets>
          <li>Trains run about every 8 minutes between 22:00 and midnight.</li>
          <li>Stations are open from 05:00 to 01:00.</li>
          <li>Ticket offices are open from 06:00 to midnight.</li>
        </Bullets>
      </Section>

      <Section title="First trains in the morning" id="first-trains">
        <PriceTable
          caption="First BTS trains, as published by BTS"
          headers={["Station", "Northbound or to National Stadium", "Southbound or to Bang Wa"]}
          rows={[
            ["Ekkamai", "05:30", "05:42"],
            ["Thong Lo", "05:32", "05:40"],
            ["Phrom Phong", "05:34", "05:38"],
            ["Asok", "05:36", "05:36"],
            ["Nana", "05:38", "05:35"],
            ["Siam (Sukhumvit Line)", "05:43", "05:29"],
            ["Phaya Thai (Airport Rail Link)", "05:47", "05:25"],
            ["Mo Chit", "05:57", "05:15"],
            ["Sala Daeng (Silom Line)", "05:49", "05:37"],
            ["Saphan Taksin (Silom Line)", "05:41", "05:44"],
          ]}
        />
        <p>
          Catching a plane? See <A href="/bangkok/early-flight-first-train/">early flight: first train or taxi</A>.
        </p>
      </Section>

      <Section title="If you have missed it">
        <Bullets>
          <li><strong>Metered taxi.</strong> The meter starts at 35 THB; <A href="/bangkok/taxi-fare/">the fares page on this site</A> has the full rates and their source. Flag a moving taxi on the main road and ask for the meter before you get in.</li>
          <li><strong>Grab or Bolt.</strong> The price is shown before you book. This site’s taxi page says app prices after midnight are often similar to or a little above the meter.</li>
          <li><strong>Walk, if it is one stop.</strong> Sukhumvit’s main road is lit and busy late. We have not timed any walk, so we do not give minutes.</li>
        </Bullets>
      </Section>

      <Section title="Plan it before the first drink">
        <Bullets>
          <li>Look at the row for your station, not a rule of thumb about midnight. Northbound from Thong Lo the last full-line train is at 23:49.</li>
          <li>If you are changing lines, use the Siam note above.</li>
          <li>Staying one or two stops from where you drink turns a missed train into a short taxi.</li>
        </Bullets>
      </Section>

      <BookingBox title="Stay online" items={[{ label: "Thailand eSIM, for booking a ride after the last train", link: "esim" }]} />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://metro.bemplc.co.th/Fare-Calculation?lang=en", label: "MRT operator: first and last trains", note: "The two Sukhumvit times, shown for 29 December 2026." },
          { href: "https://www.bts.co.th/eng/traintime-frequency/", label: "BTS: train times and frequency", note: "The first-train and last-train times by station, station opening hours, how often trains run late at night, and that the times are approximate." },
        ]}
      />

      <FaqList
        items={[
          { q: "What time is the last BTS train from Nana?", a: "About 23:55 towards Khu Khot and 00:07 towards Kheha. Later trains at about 00:10 and 00:20 go only part of the way." },
          { q: "Does the BTS run all night?", a: "No. Stations are open 05:00 to 01:00. The first trains leave Asok at about 05:36 in both directions." },
          { q: "What about the MRT?", a: "The last Blue Line trains leave Sukhumvit at 23:58 towards Si Lom and Hua Lamphong, and at 23:42 towards Phra Ram 9 and Chatuchak Park. The MRT page has every main station." },
          { q: "Do trains run later on New Year's Eve?", a: "Operators have extended hours on New Year's Eve in the past. See the New Year's Eve page for this year's announcements." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/rajamangala-stadium-getting-home/", label: "Rajamangala Stadium: getting home" },
          { href: "/bangkok/late-night-food/", label: "Food open after midnight in Bangkok" },
          { href: "/bangkok/impact-arena-getting-home/", label: "IMPACT Arena: last train home" },
          { href: "/bangkok/mrt-last-train/", label: "Last MRT train" },
          { href: "/bangkok/airport-after-midnight/", label: "Landing after midnight" },
          { href: "/bangkok/river-boats-last-boat/", label: "Last public river boat" },
          { href: "/bangkok/chinatown-hotels/", label: "Chinatown hotels and the last MRT" },
          { href: "/bangkok/taxi-fare/", label: "Taxi fares" },
          { href: "/bangkok/getting-around/", label: "Getting around at night" },
          { href: "/bangkok/bangkok-to-ayutthaya-evening/", label: "Ayutthaya for the evening by train" },
          { href: "/bangkok/new-years-eve/", label: "New Year’s Eve late trains" },
          { href: "/bangkok/hotels-nana-asok/", label: "Sukhumvit hotels for nightlife" },
          { href: "/scams/", label: "Scams" },
          { href: "/bangkok/motorbike-taxi-at-night/", label: "Motorbike taxis at night" },
        ]}
      />
    </PageShell>
  );
}
