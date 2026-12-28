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
          BTS lists the later Silom Line trains separately from the last full-line train; we did not
          note how far they run, so check the platform board before relying on one.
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
        checked="28 December 2026"
        items={[
          { href: "https://metro.bemplc.co.th/Fare-Calculation?lang=en", label: "MRT operator: first and last trains", note: "The two Sukhumvit times, shown for 28 December 2026." },
          { href: "https://www.bts.co.th/traintime-frequency/", label: "BTS: train times and frequency", note: "The last-train times by station in the table, station opening hours, how often trains run late at night, and that the times are approximate." },
        ]}
      />

      <FaqList
        items={[
          { q: "What time is the last BTS train from Nana?", a: "About 23:55 towards Khu Khot and 00:07 towards Kheha. Later trains at about 00:10 and 00:20 go only part of the way." },
          { q: "Does the BTS run all night?", a: "No. Stations are open 05:00 to 01:00." },
          { q: "What about the MRT?", a: "The last Blue Line trains leave Sukhumvit at 23:58 towards Si Lom and Hua Lamphong, and at 23:42 towards Phra Ram 9 and Chatuchak Park. The MRT page has every main station." },
          { q: "Do trains run later on New Year's Eve?", a: "Operators have extended hours on New Year's Eve in the past. See the New Year's Eve page for this year's announcements." },
        ]}
      />

      <Related
        links={[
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
