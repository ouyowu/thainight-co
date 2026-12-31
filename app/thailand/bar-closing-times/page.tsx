import { Diagram, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "What Time Do Bars Close in Thailand? 2 am, 4 am or Midnight",
  "Where in Thailand clubs may stay open until 4 am, when shops and restaurants stop selling alcohol, and the fine for drinking after hours, with sources.",
  "/thailand/bar-closing-times/",
);

const HOUR = 26;
const hourAt = (hour: number) => 26 + (hour - 18) * HOUR;

const closing: { who: string[]; until: number; label: string; fill: string; ink: "cream" | "dark" }[] = [
  { who: ["Shops, and restaurants without", "an entertainment licence"], until: 24, label: "sales stop 00:00", fill: "var(--tarp)", ink: "cream" },
  { who: ["Bars and clubs outside the", "4 am areas"], until: 26, label: "close by 02:00", fill: "var(--accent)", ink: "dark" },
  { who: ["Licensed venues in the 4 am areas,", "and bars inside hotels"], until: 28, label: "may open until 04:00", fill: "var(--bottle)", ink: "cream" },
  { who: ["New Year’s Eve only, licensed", "venues everywhere"], until: 30, label: "may open until 06:00", fill: "var(--bottle)", ink: "cream" },
];

export default function BarClosingTimesPage() {
  return (
    <PageShell
      path="/thailand/bar-closing-times/"
      title="What Time Do Bars Close in Thailand? 2 am, 4 am and the Midnight Rule"
      opening="Three clocks matter. Licensed entertainment venues in Bangkok, Phuket, Chon Buri (which includes Pattaya), Chiang Mai and Koh Samui, and bars inside hotels anywhere in the country, have been allowed to stay open until 4 am since 15 December 2023. Elsewhere the older 2 am limit was left in place. And shops and ordinary restaurants may sell alcohol only from 11:00 to midnight, a rule the tourism authority restated on 29 May 2026."
      lead="Being allowed to open until 4 am is a ceiling for venues that hold an entertainment licence, not a promise. Plenty of bars close earlier, and a restaurant without that licence stops serving at midnight."
    >
      <GuidePhoto {...photos.rca} />

      <Diagram
        title="How late you can be served in Thailand, by kind of place"
        desc="Shops, and restaurants without an entertainment licence, stop selling alcohol at midnight. Bars and clubs outside the 4 am areas close by 2 am. Licensed venues in the 4 am areas, and bars inside hotels, may open until 4 am. On New Year’s Eve licensed venues everywhere may open until 6 am. The 4 am areas are: in Bangkok, Silom and Patpong, RCA and New Phetchaburi Road, and Ratchadaphisek; plus Phuket, Chon Buri including Pattaya, Chiang Mai and Koh Samui."
        height={378}
        caption="The legal limits, not opening hours: many places close earlier. Read 29 December 2026."
      >
        {[18, 20, 22, 24, 26, 28, 30].map((hour) => (
          <g key={hour}>
            <path d={`M${hourAt(hour)} 28V286`} stroke="var(--line)" strokeWidth={1} />
            <T x={hourAt(hour)} y={20} lines={String(hour % 24).padStart(2, "0")} ink="muted" anchor="middle" />
          </g>
        ))}
        {closing.map((row, i) => {
          const y = 34 + i * 64;
          return (
            <g key={row.label}>
              <rect x={24} y={y} width={330} height={33} fill="var(--card)" />
              <T x={26} y={y + 12} lines={row.who} />
              <rect x={hourAt(18)} y={y + 35} width={hourAt(row.until) - hourAt(18)} height={22} rx={4} fill={row.fill} />
              <T x={hourAt(18) + 8} y={y + 51} lines={row.label} bold ink={row.ink} />
            </g>
          );
        })}
        <T x={26} y={308} lines="Where 4 am applies" size={14} bold ink="yellow" />
        <T x={26} y={327} lines={["Bangkok: Silom, RCA, Ratchadaphisek only.", "Phuket, Chon Buri (Pattaya), Chiang Mai,", "Koh Samui: venues with a licence."]} />
      </Diagram>

      <Section title="The three limits">
        <PriceTable
          caption="Closing and alcohol sale limits in Thailand"
          headers={["Limit", "Applies to", "Since", "Source"]}
          rows={[
            ["4 am", "Registered entertainment venues in Bangkok, Phuket, Chon Buri, Chiang Mai and Koh Samui; bars in hotels nationwide", "15 December 2023", "Interior Ministry regulation, as reported by The Nation and Bangkok Post"],
            ["2 am", "Pubs, bars and clubs outside those areas and zones", "Older rule, left unchanged in 2023", "Bangkok officials, quoted by The Nation"],
            ["Midnight", "Alcohol sales in shops, restaurants and other places without an entertainment licence: 11:00 to 24:00", "29 May 2026 in its current form", "Tourism Authority of Thailand"],
            ["6 am, one night a year", "Venues everywhere on New Year’s Eve, into 1 January", "Same 2023 regulation", "Interior Ministry spokesperson, quoted by Thai Post"],
          ]}
        />
      </Section>

      <Section title="Where 4 am applies">
        <Bullets>
          <li><strong>Bangkok.</strong> Before the rule started, the governor named three zones: Silom and Patpong, Royal City Avenue (RCA) and New Phetchaburi Road, and Ratchadaphisek. His adviser said bars in other areas “like Thonglor” would still close at 2 am.</li>
          <li><strong>Phuket.</strong> Bangkok Post counted more than 150 night venues in six zones in Patong.</li>
          <li><strong>Pattaya.</strong> The regulation names Chon Buri province. We found no official list of zones inside it.</li>
          <li><strong>Chiang Mai.</strong> A local tourism figure told The Nation the city had 27 registered entertainment places, only 10 still operating. In practice most Chiang Mai bars are not the kind of venue the 4 am rule covers.</li>
          <li><strong>Koh Samui.</strong> The Thai text says Ko Samui district of Surat Thani. Koh Phangan is a separate district and is not named; its parties are on <A href="/koh-phangan/full-moon-party-safety-costs/">the Full Moon Party page</A>.</li>
          <li><strong>Hotels, anywhere.</strong> Entertainment venues located inside a hotel may open until 4 am nationwide.</li>
        </Bullets>
        <p className="mt-3">
          A venue needs a licence under the entertainment places law to use the later hour. Officials
          said so before the start and repeated it after: only venues with a valid licence can sell
          alcohol after midnight.
        </p>
      </Section>

      <Section title="When alcohol can be sold">
        <p>
          From 29 May 2026, alcohol “may generally be sold from 11.00 to 24.00 Hrs.”, in the tourism
          authority’s words. The old break from 14:00 to 17:00 is gone: it was lifted for a 180-day
          trial on 3 December 2025 and then made permanent. If you read that you cannot buy a beer in
          a 7-Eleven at 3 pm, that advice is out of date.
        </p>
        <p className="mt-3">
          The same notice says some places follow different conditions: international airport areas,
          hotels, licensed entertainment venues and approved event spaces. That is how a licensed
          club pours until 4 am while the restaurant next door stops at midnight.
        </p>
      </Section>

      <Section title="Drinking after the cut-off">
        <p>
          An amended alcohol law took effect on 8 November 2025. As The Nation reported it, a customer
          who keeps drinking in a restaurant or shop during the hours when sales are banned can be
          fined up to 10,000 THB, even if the drink was bought before midnight. Licensed
          entertainment venues, hotels and international airport lounges were exempt.
        </p>
        <Bullets>
          <li>The Public Health Ministry said at the time that the focus would be warnings, not immediate fines.</li>
          <li>In December 2025 the Associated Press reported that customers could keep drinking until 1 am even though sales end at midnight.</li>
          <li>We could not confirm whether that one-hour allowance still stands after the May 2026 notice. That notice, as Thairath printed it, sets sales hours only and replaces only the December 2025 notice on sales hours; it says nothing about finishing a drink.</li>
        </Bullets>
        <p className="mt-3">
          The practical version: in a restaurant or an unlicensed bar, order your last drink before
          midnight and finish it when the staff ask.
        </p>
      </Section>

      <Section title="Nights when the rules change">
        <Bullets>
          <li><strong>New Year’s Eve.</strong> Venues in every part of the country may open until 6 am on 1 January. Countdown plans are on <A href="/bangkok/new-years-eve/">the Bangkok New Year’s Eve page</A>.</li>
          <li><strong>Buddhist holidays.</strong> Sales are banned on five days a year. A new notification took effect on 7 November 2026 with exemptions for international airports, licensed entertainment venues and hotels. Dates are on <A href="/thailand/alcohol-ban-days-2026/">the 2026 ban days page</A> and <A href="/thailand/alcohol-ban-days-2027/">the 2027 page</A>.</li>
          <li><strong>Elections.</strong> For the general election of 8 February 2026 the ban ran from 18:00 the evening before to 18:00 on polling day. Local elections bring the same window inside the voting area only.</li>
        </Bullets>
      </Section>

      <Section title="Age and ID">
        <p>
          The legal drinking age is 20, and the Interior Ministry told venues to keep under-20s out
          when it extended the hours. Clubs check ID at the door; what they accept is on{" "}
          <A href="/thailand/nightlife-dress-code/">the dress code and ID page</A> and{" "}
          <A href="/thailand/carry-passport-night-out/">the passport page</A>.
        </p>
      </Section>

      <Section title="What we could not confirm">
        <Bullets>
          <li>Any change to venue closing hours after December 2023. We found none reported, so the five areas are the last confirmed state.</li>
          <li>The outcome of an October 2025 government study on ending the zones and allowing 4 am everywhere. It was reported as a plan with a January 2026 target; we found no report that it became law, and none that it was dropped.</li>
          <li>The text of the regulations themselves. We read the tourism authority’s notice, press reports quoting officials and Thairath’s English version of the May 2026 notice, not the Royal Gazette itself.</li>
        </Bullets>
      </Section>

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.tatnews.org/2026/05/alcohol-sales-and-consumption-rules-updated-in-thailand/", label: "Tourism Authority of Thailand newsroom (29 May 2026)", note: "“Effective 29 May 2026, alcoholic beverages may generally be sold from 11.00 to 24.00 Hrs.”; the 14.00–17.00 period; the places with different conditions; “The legal drinking age in Thailand is 20”." },
          { href: "https://en.thairath.co.th/news/society/2936028", label: "Thairath English (28 May 2026)", note: "The articles of the notice on sales hours, with the earlier notice of 1 December 2025 repealed." },
          { href: "https://nationthailand.com/thailand/general/40033866", label: "The Nation (16 December 2023)", note: "“The extended operating hours apply to registered establishments” in the five areas, “and bars in hotels nationwide”; the Chiang Mai count." },
          { href: "https://nationthailand.com/thailand/general/40032589", label: "The Nation (6 November 2023)", note: "The three Bangkok zones; venues in other zones “like Thonglor, will still have to close at 2am”; the licence condition." },
          { href: "https://www.bangkokpost.com/thailand/general/2706504/night-venues-warned-to-respect-late-opening-rules", label: "Bangkok Post (16 December 2023)", note: "The same list of areas; Patong’s six zones; only venues with a valid licence can sell alcohol after midnight." },
          { href: "https://www.thaipost.net/hi-light/502015/", label: "Thai Post, quoting the Interior Ministry spokesperson (15 December 2023, in Thai)", note: "The regulation’s name and Gazette date; Ko Samui district; hotel venues nationwide; 6.00 on New Year’s Eve; keeping under-20s out." },
          { href: "https://www.nationthailand.com/news/general/40058015", label: "The Nation (10 November 2025)", note: "“a fine of up to 10,000 baht under Section 37/1”; the exempt venues." },
          { href: "https://www.nationthailand.com/news/general/40058091", label: "The Nation (11 November 2025)", note: "“the focus is on education and warnings rather than immediate fines”." },
          { href: "https://www.yahoo.com/news/articles/thailand-lifts-ban-afternoon-alcohol-103558189.html", label: "Associated Press (3 December 2025)", note: "The 180-day trial; “customers at nightlife venues are allowed to keep drinking until 1 a.m.”" },
          { href: "https://www.nationthailand.com/news/policy/40073217", label: "The Nation (7 November 2026)", note: "The new Buddhist-holiday notification, its five days and its exemptions." },
          { href: "https://www.nationthailand.com/news/general/40062222", label: "The Nation (7 February 2026)", note: "“from 6:00 PM on February 7, 2026, until 6:00 PM on February 8, 2026”." },
          { href: "https://www.nationthailand.com/news/general/40057165", label: "The Nation (22 October 2025)", note: "The study on moving closing time “from 2am to 4am” nationwide, with a January 2026 target." },
        ]}
      >
        <p>The photo shows the entrance to RCA, one of the three Bangkok zones the governor named.</p>
      </Sources>

      <FaqList
        items={[
          { q: "What time do clubs close in Bangkok?", a: "Licensed venues in three zones, Silom and Patpong, RCA and New Phetchaburi Road, and Ratchadaphisek, may open until 4 am. Officials said bars in other areas, such as Thonglor, close at 2 am." },
          { q: "Can you buy alcohol in the afternoon in Thailand?", a: "Yes. Since 29 May 2026 alcohol may generally be sold from 11:00 to midnight. The old 14:00 to 17:00 break was lifted on trial in December 2025 and then removed." },
          { q: "Can I be fined for drinking after midnight?", a: "Under a law in force since 8 November 2025, a customer drinking in a restaurant or shop during banned hours can be fined up to 10,000 THB. Licensed entertainment venues and hotels are exempt. Officials said they would start with warnings." },
          { q: "Do bars in Pattaya and Phuket stay open until 4 am?", a: "They may, if licensed: Chon Buri province and Phuket are both named in the 2023 regulation. Individual bars choose their own hours inside that limit." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/smoking-law-bars-beaches/", label: "Smoking in bars, markets and on beaches" },
          { href: "/bangkok/late-night-food/", label: "Food open after midnight in Bangkok" },
          { href: "/thailand/beer-photo-law/", label: "Can you post a beer photo?" },
          { href: "/thailand/alcohol-ban-days-2026/", label: "Alcohol ban days 2026" },
          { href: "/thailand/alcohol-ban-days-2027/", label: "Alcohol ban days 2027" },
          { href: "/bangkok/rca-clubs/", label: "RCA clubs" },
          { href: "/bangkok/last-train-getting-back/", label: "Last train and getting back" },
          { href: "/safety/", label: "Safety" },
        ]}
      />
    </PageShell>
  );
}
