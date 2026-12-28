import { HotelCta } from "@/components/HotelCta";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

const sources = [
  {
    href: "https://www.nationthailand.com/news/general/40074978",
    label: "The Nation, December 2026, Red Line to run until 2am after the countdown",
  },
  {
    href: "https://www.nationthailand.com/news/general/40074922",
    label: "The Nation, 22 December 2026, BTS and Gold Line last trains on New Year’s Eve",
  },
  {
    href: "https://www.thaipbsworld.com/travel-tourism/574783",
    label: "Thai PBS World, 25 December 2026, MRTA extends four MRT lines to 2am",
  },
  {
    href: "https://thethaiger.com/news/bangkok/bangkok-mrt-lines-2am-new-years-eve-2027",
    label: "Thaiger, 25 December 2026, Blue Line last trains and frequency from the City Hall meeting",
  },
  {
    href: "https://iconsiam.com/en/promotions/amazing-thailand-countdown-2027-how-to-get-ticket",
    label: "ICONSIAM, guide to event access for Amazing Thailand Countdown 2027",
  },
  {
    href: "https://www.tatnews.org/2026/11/tat-and-iconsiam-unveil-amazing-thailand-countdown-2027-in-bangkok/",
    label: "TAT Newsroom, 16 November 2026, Amazing Thailand Countdown 2027 at ICONSIAM",
  },
  {
    href: "https://www.nationthailand.com/pr-news/pr-news/40074911",
    label: "One Bangkok press release in The Nation, 22 December 2026, stage times and transport",
  },
  {
    href: "https://www.nationthailand.com/business/corporate/40074356",
    label: "The Nation, 7 December 2026, centralwOrld line-up and free concerts",
  },
  {
    href: "https://www.nationthailand.com/news/tourism/40075030",
    label: "The Nation, 24 December 2026, 12 Bangkok countdown venues with hours",
  },
  {
    href: "https://www.tatnews.org/2026/12/thailand-countdown-2027-lights-up-cities-and-coastlines-nationwide/",
    label: "TAT Newsroom, 21 December 2026, nationwide Countdown 2027 calendar",
  },
  {
    href: "https://thethaiger.com/news/pattaya/pattaya-countdown-2027-lineup-fireworks",
    label: "Thaiger, 25 December 2026, Pattaya Countdown 2027 free entry and fireworks",
  },
  {
    href: "https://thethaiger.com/hot-news/law/governor-signs-bangkok-fireworks-ban-for-new-year-2027",
    label: "Thaiger, 24 December 2026, Bangkok notice on fireworks and sky lanterns",
  },
  {
    href: "https://www.nationthailand.com/news/general/40075081",
    label: "The Nation, 26 December 2026, 24 countdown events across Thailand",
  },
];

export const metadata = pageMeta(
  "Bangkok New Year’s Eve Countdown 2027: Last Trains & Free Entry",
  "31 December 2026 in Bangkok: BTS and MRT last trains after 2am by station, how ICONSIAM’s 2,800 free walk-in places work, and One Bangkok and centralwOrld times.",
  "/bangkok/new-years-eve/",
);

export default function BangkokNewYearsEvePage() {
  return (
    <PageShell
      path="/bangkok/new-years-eve/"
      showUpdated={false}
      title="Bangkok New Year’s Eve Countdown 2027: Last Trains and Free Entry"
      opening="On Thursday 31 December 2026 the BTS, the Gold Line and four MRT lines run until about 2am, and the last BTS trains leave Siam at 2.45am. The three biggest public countdowns are ICONSIAM on the river, centralwOrld at Ratchaprasong and One Bangkok on Wireless Road. ICONSIAM’s free places are capped and handed out from 10:00 that morning."
      lead="The times and entry rules below were read from the operators’ and organisers’ own announcements, or from named news reports of them, on 26 December 2026. Times can still move. Recheck the venue’s page on the day."
    >
      <Section title="Last trains after midnight">
        <PriceTable
          caption="Last departures in the early hours of 1 January 2027"
          headers={["Line", "Last departure", "From"]}
          rows={[
            ["BTS Sukhumvit Line", "2.00am", "Khu Khot (N24) and Kheha (E23)"],
            ["BTS Silom Line", "2.22am", "Bang Wa (S12)"],
            ["BTS Silom Line", "2.44am", "National Stadium (W1)"],
            ["BTS at Siam", "2.45am", "Siam (CEN), all Sukhumvit and Silom destinations"],
            ["Gold Line", "2.25am", "Charoen Nakhon (G2) and Khlong San (G3)"],
            ["MRT Blue Line", "2.02am and 2.05am", "Lak Song, then Tha Phra"],
            ["MRT Purple, Yellow, Pink", "2.00am", "Terminal stations"],
            ["SRT Red Line", "Runs until 2am", "Don Mueang and Rangsit side; no station times published"],
          ]}
        />
        <p className="text-sm text-muted">
          BTS and Gold Line times are from The Nation’s 22 December report of the operator’s
          timetable. The 2am MRT close is from Thai PBS World’s 25 December report of the MRTA
          announcement. The two Blue Line minutes are from Thaiger’s report of the 24 December
          Bangkok City Hall meeting. The Red Line’s 2am close is from The Nation, read on 28 December
          2026. The rest was checked on 26 December 2026.
        </p>
        <Bullets>
          <li>
            Those are departures from the end of the line. A train that leaves Khu Khot at 2am
            reaches the middle of Sukhumvit later than that. Siam’s 2.45am is the one fixed time in
            the centre.
          </li>
          <li>
            Thaiger reports Blue Line trains about every five minutes from 11pm to 2am, and says
            anyone changing to the Purple Line at Tao Poon should be there before its last train.
          </li>
          <li>
            Charoen Nakhon is the Gold Line stop for ICONSIAM. The Nation’s list gives no last
            connection from the Gold Line onto the Silom Line at Krung Thon Buri. Check the BTS app
            (THE SKYTRAINs) or a ticket office before you rely on it.
          </li>
          <li>
            We found no New Year’s Eve announcement for the Airport Rail Link as of 28 December
            2026. Do not plan a late airport run on it without checking.
          </li>
          <li>
            The Nation reports tighter bag checks at BTS stations. Balloons, fireworks and anything
            that makes sparks are on the banned list.
          </li>
        </Bullets>
        <p>
          Buy the return ticket before the countdown, or tap in with a contactless card on the MRT.
          The ordinary night is covered in{" "}
          <A href="/bangkok/getting-around/">getting around Bangkok at night</A>.
        </p>
      </Section>

      <Section title="The three big countdowns">
        <PriceTable
          caption="ICONSIAM, centralwOrld and One Bangkok on 31 December 2026"
          headers={["Where", "Hours", "Entry"]}
          rows={[
            [
              "ICONSIAM, River Park. Gold Line Charoen Nakhon.",
              "5pm–12.30am",
              "Free walk-in places are capped; see the next section",
            ],
            [
              "centralwOrld. BTS Siam or Chit Lom, by skywalk.",
              "5.30pm–12.30am",
              "Not confirmed here; check centralwOrld",
            ],
            [
              "One Bangkok Park. MRT Lumphini, Exit 1.",
              "Stage from 5pm, countdown 11.50pm",
              "Free walk-in public viewing area",
            ],
          ]}
        />
        <p className="text-sm text-muted">
          Hours for ICONSIAM and centralwOrld are from The Nation’s 24 December venue list. One
          Bangkok’s are from its own press release of 22 December. Checked 26 December 2026.
        </p>
        <p>
          <strong>ICONSIAM</strong> runs Amazing Thailand Countdown 2027 for five nights, 27 to 31
          December, with the Tourism Authority of Thailand. The TAT release describes a 1,400-metre
          fireworks display over the Chao Phraya on New Year’s Eve.
        </p>
        <p>
          <strong>centralwOrld</strong> runs free concerts every night from 21 to 30 December. The
          Nation’s 7 December report lists Billkin, PP Krit and Jeff Satur for the 31st, with drones
          and fireworks, and 10 screens around Ratchaprasong for people far from the stage. We could
          not open an official page that states the entry rules for the 31st, so this page does not
          print any. Check centralwOrld’s own channels before you go.
        </p>
        <p>
          <strong>One Bangkok</strong> publishes a full running order. The first act is at 17:00,
          the headliner is on from 23:20 to 23:50, and the countdown from 23:50 to 00:01 has a drone
          show and fireworks. The release says the general public has a dedicated viewing area with
          free walk-in admission. From BTS Phloen Chit, Exit 2, a free shuttle runs every 15 minutes
          from 09:00 until 02:00.
        </p>
      </Section>

      <Section title="ICONSIAM: how the free places work on the 31st">
        <p>
          ICONSIAM’s access guide lists two free walk-in options for New Year’s Eve. Both need the
          ONESIAM SuperApp or a ONESIAM Global Visitor Card, and both are one place per person.
          Together they come to 2,800 places.
        </p>
        <PriceTable
          caption="ICONSIAM free walk-in standing places on 31 December 2026"
          headers={["Area", "Places", "What you do"]}
          rows={[
            [
              "River Park, G Floor (Zones F and G)",
              "1,300",
              "Queue ticket at Bodhi Tree Plaza, G Floor, 10:00–15:00. Swap it for a sticker at Suralai Hall, Level 7, at 16:30. Entrance 10 opens at 16:30.",
            ],
            [
              "ICONSIAM Park, Level 2",
              "1,500",
              "Collect a sticker at Suralai Hall, Level 7, 15:30–19:00. Gates open at 15:30.",
            ],
          ]}
        />
        <p className="text-sm text-muted">
          From ICONSIAM’s “Guide to Getting Event Access for Amazing Thailand Countdown 2027”, read
          26 December 2026. River Park is the stage area. The guide describes Level 2 as a place to
          watch the fireworks, with the stage shown on LED screens. It does not say how early the
          queue tickets run out.
        </p>
        <Bullets>
          <li>
            The seated zones for the 31st went to shoppers and prize winners in promotions that
            closed earlier in December. They are not on sale at the door in that guide.
          </li>
          <li>
            On 27 to 30 December the free walk-in zone has 2,000 places a night. Queue tickets are
            handed out 10:00–14:00 and gates open at 15:30.
          </li>
          <li>
            If you miss a place, a <A href="/bangkok/dinner-cruise/">dinner cruise</A> or a{" "}
            <A href="/bangkok/rooftop-bars/">rooftop</A> is the paid way to see the river. Book
            either one ahead for New Year’s Eve. <A href="/bangkok/sky-bar/">Sky Bar</A> asks for a full
            non-refundable deposit on special dates.
          </li>
        </Bullets>
      </Section>

      <Section title="Which one fits your night">
        <Bullets>
          <li>
            <strong>You want the river fireworks and can give up the afternoon:</strong> ICONSIAM.
            Be at Bodhi Tree Plaza in the morning, and plan the 2.25am Gold Line as the last way out
            by rail.
          </li>
          <li>
            <strong>You want to turn up in the evening with no app:</strong> One Bangkok. It is the
            only one of the three whose organiser states plain free walk-in, and Lumphini is on the
            Blue Line that runs every five minutes after 11pm.
          </li>
          <li>
            <strong>You want the biggest street crowd and a Thai pop bill:</strong> centralwOrld.
            Siam’s 2.45am is the latest departure in the table above.
          </li>
          <li>
            <strong>You are staying on Sukhumvit and want a short trip:</strong> the EM District
            countdown at EmQuartier is on The Nation’s list for 31 December, 5pm–12.30am.
          </li>
        </Bullets>
        <p>
          The Nation’s 24 December list also has Asiatique (5pm–12.30am), Siam Paragon (28–31
          December), Samyan Mitrtown (4pm–1am) and River City Bangkok (9pm–1am).
        </p>
      </Section>

      <Section title="Drinks, bars and the ride home">
        <p>
          New Year’s Eve and New Year’s Day are not on the{" "}
          <A href="/thailand/alcohol-ban-days-2026/">confirmed alcohol-ban list</A>. We found no
          2026 notice that changes bar closing times for the night, so this page does not print a
          later hour. Ask the venue. The legal drinking age in Thailand is 20. Carry ID.
        </p>
        <Bullets>
          <li>
            Expect ride-hail cars to be hard to get near a countdown venue around midnight. Make
            the train the plan and a car the backup.
          </li>
          <li>
            Walk a few blocks from the crowd before you set a pickup pin. Agree nothing with a taxi
            that refuses the meter. See <A href="/bangkok/taxi-fare/">taxi fares</A> and{" "}
            <A href="/scams/">scams</A>.
          </li>
          <li>
            Keep the phone and wallet in a front pocket in a packed crowd. Read{" "}
            <A href="/safety/">safety</A> first.
          </li>
          <li>
            Do not bring your own fireworks or sky lanterns. Thaiger reports a Bangkok notice signed
            on 23 December: setting them off without permission can mean up to three years in
            prison, a fine of up to 60,000 baht, or both.
          </li>
        </Bullets>
        <p>
          A room near a station on the line you will use saves the 2am problem. See{" "}
          <A href="/bangkok/where-to-stay/">where to stay in Bangkok</A>.
        </p>
        <HotelCta label="Search hotels in Bangkok" link="hotelBangkok" />
      </Section>

      <Section title="Pattaya, Chiang Mai and Phuket">
        <PriceTable
          caption="Public countdowns outside Bangkok for 2027"
          headers={["Event", "Dates", "Where"]}
          rows={[
            [
              "Pattaya Countdown Festival 2027",
              "29–31 December",
              "Central Pattaya Beach, on Beach Road",
            ],
            ["Chiang Mai Countdown 2027", "29–31 December", "Nawarat Bridge"],
            ["Phuket Christmas Countdown 2027", "24–31 December", "Rhythm Park, Choeng Thale"],
          ]}
        />
        <p className="text-sm text-muted">
          Pattaya is from the TAT calendar of 21 December and Thaiger’s 25 December report. Chiang
          Mai and Phuket are from The Nation’s 26 December list, which gives no stage times.
          Neither list has a public countdown in Patong. Checked 26 December 2026.
        </p>
        <p>
          Thaiger quotes Pattaya’s mayor: entry to the main stage is free from 5pm on all three
          nights, and the New Year fireworks run for about 10 minutes.
        </p>
        <p>
          Choeng Thale is north of Patong on Phuket’s west coast. It is not Patong. For the usual night there,
          see <A href="/phuket/bangla-road/">Bangla Road</A>. Pattaya’s Beach Road is the same road
          as in <A href="/pattaya/getting-around/">getting around Pattaya</A>.
        </p>
      </Section>

      <Section title="Sources">
        <ul className="list-disc space-y-1 pl-5">
          {sources.map((source) => (
            <li key={source.href}>
              <a href={source.href} className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <FaqList
        items={[
          {
            q: "What time is the last BTS train on New Year’s Eve in Bangkok?",
            a: "On the night of 31 December 2026 the last BTS trains leave Siam at 2.45am on 1 January for all Sukhumvit and Silom Line destinations. Last trains leave the Khu Khot and Kheha terminals at 2.00am, Bang Wa at 2.22am and National Stadium at 2.44am, according to The Nation’s 22 December report of the operator’s timetable.",
          },
          {
            q: "Does the MRT run late on New Year’s Eve?",
            a: "Yes. Thai PBS World reported on 25 December 2026 that the Blue, Purple, Yellow and Pink lines run until 2am on 1 January. Thaiger reports the last Blue Line trains leave Lak Song at 2.02am and Tha Phra at 2.05am.",
          },
          {
            q: "Is the ICONSIAM countdown free?",
            a: "ICONSIAM’s guide lists 2,800 free walk-in standing places for 31 December 2026: 1,300 at River Park on the G Floor and 1,500 at ICONSIAM Park on Level 2. You need the ONESIAM SuperApp or a ONESIAM Global Visitor Card. River Park queue tickets are handed out at Bodhi Tree Plaza from 10:00 to 15:00.",
          },
          {
            q: "Which Bangkok countdown needs no ticket or app?",
            a: "One Bangkok’s press release says the general public has a dedicated viewing area with free walk-in admission at One Bangkok Park on 31 December 2026. The stage starts at 17:00 and the countdown runs from 23:50.",
          },
          {
            q: "Is alcohol banned on New Year’s Eve in Thailand?",
            a: "New Year’s Eve is not on Thai Night’s confirmed alcohol-ban list, which covers Buddhist holy days and election windows. The legal drinking age is 20.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/scooter-drink-driving-law/", label: "Scooters and drink-driving" },
          { href: "/bangkok/getting-around/", label: "Getting around at night" },
          { href: "/bangkok/rooftop-bars/", label: "Rooftop bars" },
          { href: "/bangkok/dinner-cruise/", label: "Dinner cruise prices" },
          { href: "/bangkok/where-to-stay/", label: "Where to stay in Bangkok" },
          { href: "/bangkok/songkran/", label: "Songkran nightlife 2027" },
          { href: "/safety/", label: "Safety" },
        ]}
      />
    </PageShell>
  );
}
