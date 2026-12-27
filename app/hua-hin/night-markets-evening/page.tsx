import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Hua Hin at Night: Cicada Market, Hotel Bars, Airport Bus",
  "What is open in Hua Hin after dark, from the venues’ own sites: Cicada Market’s days and show times, hotel bars that stay open to 23:00 or midnight, and the 18:30 last bus from Suvarnabhumi.",
  "/hua-hin/night-markets-evening/",
);

export default function HuaHinEveningPage() {
  return (
    <PageShell
      path="/hua-hin/night-markets-evening/"
      title="Hua Hin at Night: Cicada Market, Hotel Bars and the Last Airport Bus"
      opening="Hua Hin’s evenings are markets and hotel bars, not clubs. Cicada Market says it opens every Friday, Saturday and Sunday from 16:00 to 23:00, with live music at 19:00 and street-performer shows at 19:45 and 21:00. On the other four nights the town’s night market is the fallback; Thailand’s tourism authority says only that it “comes to life from early evening”. The latest closing time we found on any venue’s own site is midnight, at the Elephant Bar in the Centara Grand."
      lead="So plan the weekend around Cicada and treat a weeknight as dinner, a walk through the night market and one drink at a hotel bar."
    >
      <GuidePhoto {...photos.cicadaMarket} />

      <Section title="Cicada Market, by its own site">
        <PriceTable
          caption="Cicada Market, as its own site states it"
          headers={["What", "When", "Where"]}
          rows={[
            ["The market as a whole", "Friday, Saturday and Sunday, 16:00 to 23:00", "Khao Takiab, Hua Hin"],
            ["Shopping stalls", "4:30 PM to 11:00 PM", "Market section"],
            ["Hua Hin Weekend Music", "Show time 19:00", "Sasi Open Air Theatre"],
            ["Street-performer shows", "19:45 and 21:00", "Cicada Amphitheatre"],
          ]}
        />
        <p className="mt-3">
          The site divides the grounds into six parts: market, street food, art, music, theatre and
          activity. Thailand’s tourism authority describes it as “weekend arts-and-crafts stalls”.
        </p>
        <p className="mt-3">
          One caution about age. Cicada’s site still advertises a New Year festival for 2020, so the
          timetable above is what the market last published, not something it has confirmed this
          year. The three days and the 16:00 opening are the parts to rely on; check show times at the
          gate.
        </p>
        <p className="mt-3">
          The photo above, taken in June 2020, shows a booth marked “Coupon Box” beside the entrance.
          The site itself says nothing about coupons or how stalls take payment, so carry cash and
          expect to be told at the booth.
        </p>
      </Section>

      <Section title="Monday to Thursday">
        <Bullets>
          <li><strong>The night market in town.</strong> The tourism authority’s newsroom describes stalls selling clothing, crafts and local food, and grilled and steamed Gulf seafood at the night markets. We found no official page that gives its hours or names the road, so we give neither.</li>
          <li><strong>Tamarind Market.</strong> Amari Hua Hin lists it 0.35 km from the hotel and Cicada 0.5 km, so the two are a short walk apart. Tamarind has no site of its own that we could open, and we found no official days or hours for it.</li>
          <li><strong>Bluport.</strong> The mall’s own site gives shop hours of 11:00 AM to 9:00 PM every day, so it is an early-evening stop, not a late one.</li>
        </Bullets>
      </Section>

      <Section title="Hotel bars with stated hours">
        <PriceTable
          caption="Hua Hin hotel bars, hours from each hotel’s own site"
          headers={["Bar", "Hotel", "Hours it states", "What it says about itself"]}
          rows={[
            ["Elephant Bar", "Centara Grand Beach Resort & Villas Hua Hin", "11:00 to 24:00", "Cocktails and small bites “as our resident trio plays gentle tunes”"],
            ["COAST Beach Club & Bistro", "Centara Grand Beach Resort & Villas Hua Hin", "11:00 to 18:00 and 19:00 to 23:00", "“Laidback beachside dining with sea views”"],
            ["CoCco Bar", "InterContinental Hua Hin Resort", "Daily 4:00 pm to 11:00 pm; happy hours 5:00 to 6:00 pm and 9:00 to 10:00 pm", "Chilled-out music “from evening to night”"],
          ]}
        />
        <p className="mt-3">
          The InterContinental’s beach club, 111 Social House, closes at 7:00 pm, so it is a sunset
          stop only.
        </p>
      </Section>

      <Section title="Where to sleep for which evening">
        <PriceTable
          caption="Three Hua Hin hotels, by what each states about its location"
          headers={["Hotel", "What it states", "Suits"]}
          rows={[
            ["Amari Hua Hin", "Tamarind Market 0.35 km, Cicada Market 0.5 km, Hua Hin town 5 km and 10 minutes; a free shuttle to Bluport and Market Village; beside Khao Takiab beach", "A weekend built around Cicada"],
            ["Centara Grand Beach Resort & Villas Hua Hin", "“400 m from the center of Hua Hin”; opened in the 1920s as The Railway Hotel; a bar open to midnight", "Walking into town, and the latest bar"],
            ["InterContinental Hua Hin Resort", "“directly opposite Bluport Hua Hin Resort Mall”; about 10 minutes from the railway station; lists Cicada, Tamarind and the night market as “within easy reach” without distances", "The mall across the road and a bar to 23:00"],
          ]}
        />
        <p className="mt-3">
          Amari’s beach shuttle runs 08:00 to 18:00 only, and it gives no hours for the mall shuttle.
          Hilton, Hyatt Regency, Anantara and Holiday Inn would not open for us, so they are missing
          here for that reason and no other.
        </p>
      </Section>

      <Section title="Arriving from Bangkok’s airport in the evening">
        <p>
          A coach runs from Suvarnabhumi Airport to Hua Hin. Its operator, Roong Reuang Coach,
          publishes this:
        </p>
        <PriceTable
          caption="Suvarnabhumi Airport to Hua Hin coach, from the operator’s page"
          headers={["", "What the page states"]}
          rows={[
            ["Fare", "361 THB per seat"],
            ["Boards at", "Suvarnabhumi Airport, floor 1, by gate 8"],
            ["Leaves the airport", "6:30, 7:30, 8:30, 9:30, 10:30, 12:00, 13:30, 14:30, 16:00, 17:00, 18:30"],
            ["Leaves Hua Hin", "6:00, 8:00, 9:00, 10:00, 11:00, 12:00, 13:00, 14:00, 16:00, 17:00, 18:00"],
            ["Journey", "About 4 hours, depending on traffic"],
            ["Arrives at", "Hua Hin bus station on Phetkasem Road, near Hua Hin airport"],
          ]}
        />
        <Bullets>
          <li>The last coach is 18:30. Four hours on, that is about 22:30 at the bus station, by our arithmetic, not the operator’s. You will not make Cicada that night.</li>
          <li>The bus station is by Hua Hin’s airport, not in the centre, so add a taxi to your hotel.</li>
          <li>The page asks you to be at the stop 15 minutes early.</li>
          <li>Land after 18:30 and the coach is gone. The InterContinental puts the drive from Suvarnabhumi at about 3 hours by car. For the taxi queue and other ways out of the airport, see <A href="/bangkok/airport/">the Bangkok airport page</A>.</li>
        </Bullets>
      </Section>

      <BookingBox title="Arriving after the last coach" items={[{ label: "Private transfer from Bangkok to Hua Hin (Klook)", link: "transferBangkokPattaya" }]} />

      <StayNearby label="Search Hua Hin hotels" link="hotelHuaHin">
        <p>The button opens a search of Hua Hin and Cha-am hotels, not one of the three above.</p>
      </StayNearby>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://www.cicadamarket.com/", label: "Cicada Market (market’s own site; still promotes a 2020 event)", note: "“We open every Friday, Saturday, & Sunday from 16:00 PM - 23:00 PM”; “Timing : 4:30PM - 11:00PM”; “Show Time:19:45 & 21.00 PM. Place : Cicada Amphitheatre”; “Hua Hin Weekend Music @ Sasi Open Air Theatre … Show Time : 19:00 PM.”" },
          { href: "https://www.tatnews.org/2026/08/hua-hin-is-where-royal-legacy-meets-the-gulf-of-thailand/", label: "TAT Newsroom: Hua Hin (5 August 2026)", note: "“Cicada Market’s weekend arts-and-crafts stalls”; seafood “grilled and steamed at night markets”." },
          { href: "https://www.tatnews.org/2020/08/prachuap-khiri-khan-packages-idyllic-nature-exotic-temples-and-a-royal-touch-all-in-accessible-fashion/", label: "TAT Newsroom: Prachuap Khiri Khan (19 August 2020)", note: "Hua Hin Night Market “comes to life from early evening”, “with stalls selling clothing, crafts, delicious local cuisine and more”." },
          { href: "https://bluporthuahin.com/about-us/", label: "Bluport Hua Hin Resort Mall: about", note: "“Sun - Sat : 11.00 AM – 09.00 PM”." },
          { href: "https://www.centarahotelsresorts.com/centaragrand/chbr/restaurants-and-bars", label: "Centara Grand Beach Resort & Villas Hua Hin: restaurants and bars", note: "Elephant Bar “11:00 - 24:00 hrs.”; COAST “11:00 - 18:00 / 19:00 - 23:00”." },
          { href: "https://www.centarahotelsresorts.com/centaragrand/chbr", label: "Centara Grand Beach Resort & Villas Hua Hin", note: "“400 m from the center of Hua Hin”; “originally known as The Railway Hotel when it first opened in the early 1920s”." },
          { href: "https://huahin.intercontinental.com/dining/cocco-bar/", label: "InterContinental Hua Hin Resort: CoCco Bar", note: "“Open daily from 4:00 pm – 11:00 pm”; the two happy hours." },
          { href: "https://huahin.intercontinental.com/location", label: "InterContinental Hua Hin Resort: location", note: "“directly opposite Bluport Hua Hin Resort Mall”; “Hua Hin Railway Station is approximately 10 minutes from the resort”; Suvarnabhumi about 3 hours by car." },
          { href: "https://www.amari.com/huahin/location", label: "Amari Hua Hin: location", note: "“Tamarind Market 0.35 km”; “Cicada Market 0.5 km”; “Hua Hin Town 5 km 10 mins”; the two complimentary shuttles." },
          { href: "https://airportpattayabus.com/airport-hua-hin/", label: "Roong Reuang Coach: Suvarnabhumi Airport to Hua Hin (page in Thai, modified 27 October 2026)", note: "Fare 361 baht per seat; both departure lists; about 4 hours; floor 1, gate 8; the bus station’s location; arrive 15 minutes early." },
        ]}
      >
        <p>
          Not found on any official or venue page: Tamarind Market’s days and hours, the night
          market’s hours and road, and how Cicada’s coupons work. The 111 Social House hours are from
          the InterContinental’s own dining page.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Which days is Cicada Market open?", a: "Friday, Saturday and Sunday, from 16:00 to 23:00, according to the market’s own site. The site has not been updated for some years, so check show times on the day." },
          { q: "What is there to do in Hua Hin on a weeknight?", a: "The night market in town, which Thailand’s tourism authority says comes to life from early evening, and hotel bars. Cicada Market is closed Monday to Thursday." },
          { q: "How late do bars stay open in Hua Hin?", a: "Of the hotel bars that publish hours, the Elephant Bar at the Centara Grand closes at midnight; COAST and the InterContinental’s CoCco Bar close at 23:00." },
          { q: "When is the last bus from Suvarnabhumi Airport to Hua Hin?", a: "18:30, at 361 THB a seat, according to the operator’s page. The journey is about 4 hours and ends at the bus station near Hua Hin airport." },
        ]}
      />

      <Related
        links={[
          { href: "/hua-hin/bangkok-to-hua-hin-train/", label: "Bangkok to Hua Hin by train" },
          { href: "/bangkok/airport/", label: "Bangkok airport to the city" },
          { href: "/bangkok/night-markets/", label: "Bangkok night markets" },
          { href: "/cash/", label: "Cash and payments" },
          { href: "/thailand/", label: "Thailand guides" },
        ]}
      />
    </PageShell>
  );
}
