import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Don Mueang to Sukhumvit Taxi Price – Meter, Tolls & Red Line",
  "Don Mueang (DMK) to Sukhumvit (Nana, Asok) in 2026: taxi about 220–400 THB plus tolls, a 50 THB airport surcharge, and Red Line plus MRT for 75 THB.",
  "/bangkok/don-mueang-to-sukhumvit-taxi-price/",
);

export default function DonMueangSukhumvitTaxiPage() {
  return (
    <PageShell
      path="/bangkok/don-mueang-to-sukhumvit-taxi-price/"
      title="Don Mueang to Sukhumvit: Taxi Price"
      lead="A metered taxi from Don Mueang to Nana or Asok is about 220–400 THB including the 50 THB airport surcharge, before tolls. The elevated tollway to Din Daeng is 90 THB for a car, and the expressway after it is 50 THB more. The Red Line plus MRT is 75 THB."
    >
      <Section title="2026 prices compared">
        <PriceTable
          caption="Don Mueang to Sukhumvit prices 2026"
          headers={["Option", "Price (THB)", "Time"]}
          rows={[
            ["Public metered taxi (official queue)", "about 220–400, plus tolls", "about 35–90 min"],
            ["Tolls", "90 on the tollway to Din Daeng; 50 more on the expressway. Paid by you", "Faster in traffic"],
            ["Grab / Bolt", "Live app price", "about 35–90 min"],
            ["SRT Red Line + MRT to Sukhumvit", "75 (33 + 42)", "about 55–70 min"],
            ["A1 / A2 airport bus to a BTS station", "30, then a BTS ticket", "about 40–90 min plus the train"],
          ]}
        />
        <Bullets>
          <li>The rule is meter plus a 50 THB airport surcharge. That surcharge is already inside the 220–400 THB band above, which is our estimate from the meter rates. You still pay toll booths yourself.</li>
          <li>Red Line adult fare Don Mueang → Krung Thep Aphiwat (Bang Sue) is 33 THB. MRT Bang Sue → Sukhumvit is 42 THB under the Blue Line fare in force since 3 July 2026 (11 stations). Trains stop around midnight.</li>
          <li>A1 and A2 are 30 THB for the whole line. A1 goes to BTS Mo Chit; A2 to Victory Monument. Buy the BTS ticket at the station. There is no direct bus to a Sukhumvit hotel door.</li>
        </Bullets>
        <p className="text-sm text-muted">
          Checked 26 December 2026. What was read where is listed under Sources below. Confirm
          before you pay.
        </p>
      </Section>

      <Section title="How the meter adds up">
        <p>
          Bangkok meters start at 35 THB, then charge about 6.50 THB per km to 10 km, 7 THB from
          10 to 20 km and 8 THB from 20 to 40 km. Each minute under 6 km/h adds 3 THB.
        </p>
        <PriceTable
          caption="Worked example: about 25 km to Nana or Asok"
          headers={["Item", "THB"]}
          rows={[
            ["Meter (35 start + distance bands)", "about 205"],
            ["Slow-traffic minutes", "0 late at night; often 50–150+ at rush hour"],
            ["Airport surcharge", "50"],
            ["Tolls, if used", "90 on the tollway; 50 more on the expressway"],
            ["Typical total", "about 345 late at night with the tollway, about 395 with the expressway too; more in traffic"],
          ]}
        />
        <p>
          Skipping the expressway saves the toll but usually costs more in traffic minutes at
          busy times. At night the expressway is the faster and only slightly dearer choice.
        </p>
      </Section>

      <BookingBox
        items={[
          { label: "Pre-book an airport transfer", link: "klook" },
          { label: "Thailand eSIM (for Grab on landing)", link: "esim" },
        ]}
      />

      <Section title="Grab and Bolt at Don Mueang">
        <p>
          Since 1 March 2026 Don Mueang keeps taxis, Grab and other ride services at separate
          pick-up points, and stops unbooked cars from waiting inside the airport. Book after you
          have your bags, then follow the pick-up pin and directions in the app. The announced
          pick-up points are Level 1 at Gates 3–4 in Terminal 1 and Gates 11–14 in Terminal 2. Terminal 1 is international, Terminal 2 domestic, so
          set the right terminal in the app.
        </p>
        <p>
          The app price is fixed before you ride. It is often close to the meter at night and can
          beat it at rush hour, when the meter adds traffic minutes.
        </p>
      </Section>

      <Section title="Landing after midnight">
        <p>
          The Red Line and MRT stop around midnight, so after that it is the taxi queue, an app,
          or the A1 and A2 buses if they are still running; check their last times at the stop. Night is when the meter is
          cheapest: light traffic keeps the total close to the worked example above.
        </p>
      </Section>

      <StayNearby label="Hotels in Sukhumvit (Nana / Asok)" link="hotelSukhumvit">
        <p>
          Nana, Asok and Phrom Phong are the usual nightlife bases on this route. Have the hotel
          name in Thai for the driver.
        </p>
      </StayNearby>

      <Section title="Scams to avoid">
        <Bullets>
          <li>Anyone offering a car inside the arrivals hall or the car park. Take a queue ticket at the official public-taxi stand: Gate 8 on Level 1 of Terminal 1, or the ground-floor taxi area of the car park beside Terminal 2.</li>
          <li>A driver who will not switch the meter on. Ask for the next cab. Flat fares well above the band above are the tell.</li>
          <li>Paying a toll twice. You hand the cash at the booth; it is not added again at the hotel.</li>
          <li>This page is Don Mueang only. Suvarnabhumi uses a different road and a different total: <A href="/bangkok/airport-to-sukhumvit-taxi-price/">Suvarnabhumi to Sukhumvit</A>.</li>
        </Bullets>
        <p>
          City meter rates: <A href="/bangkok/taxi-fare/">Bangkok taxi fares 2026</A>.
        </p>
      </Section>

      <Sources
        checked="26 December 2026"
        items={[
          { href: "https://www.nationthailand.com/thailand/general/40024046", label: "The Nation, 16 January 2023: Bangkok taxi fares to start rising from today", note: "Flag fall 35 THB for ordinary taxis and 40 THB for large cabs, the per-kilometre bands, 3 THB a minute under 6 km/h, 20 THB for a called taxi and 50 THB from either airport." },
          { href: "https://tollway.co.th/en/our-services/toll-rates", label: "Don Muang Tollway: toll rates", note: "90 THB for a four-wheel vehicle on the Don Muang to Din Daeng section, in force from 22 December 2024 to 21 December 2029." },
          { href: "https://expressway.bemplc.co.th/Rate?lang=en", label: "BEM: expressway toll rates", note: "50 THB for a four-wheel vehicle at the Si Rat expressway toll plazas. The page dates its table 20 February 2020." },
          { href: "https://www.srtet.co.th/en/fare-information", label: "SRT Electrified Train: Red Line fare information", note: "Adult fare Don Mueang to Krung Thep Aphiwat: 33 THB." },
          { href: "https://www.thaipbs.or.th/verify/en/content/13302", label: "Thai PBS Verify, 2 June 2026: new fares for the MRT Blue Line", note: "Fares by number of stations from 3 July 2026; 11 stations is 42 THB." },
          { href: "https://donmueang.airportthai.co.th/service/way-to-airport/detail/95", label: "Don Mueang Airport: how to get to the airport", note: "A1 and A2 buses, 30 THB for the whole line, and their hours." },
          { href: "https://en.thairath.co.th/news/governmentpolicy/2914110", label: "Thairath, 13 February 2026: Don Mueang separates taxi, Grab and CABB service points", note: "The rule from 1 March 2026 and the Grab pick-up points at Gates 3–4 and Gates 11–14." },
          { href: "https://www.nationthailand.com/news/general/40073046", label: "The Nation, 3 November 2026: Don Mueang airport transport guide", note: "Taxi queue tickets at Gate 8 of Terminal 1 or the car park beside Terminal 2; A1–A4 buses 30–50 THB." },
        ]}
      >
        <p>
          The 220–400 THB taxi band and the worked example are arithmetic on the meter rates, not
          quoted fares. We did not count the MRT stations on site; Bang Sue to Sukhumvit is 11
          stations on the line map.
        </p>
      </Sources>

      <FaqList
        items={[
          {
            q: "How much is a taxi from Don Mueang to Sukhumvit?",
            a: "About 220–400 THB on the meter including the 50 THB airport surcharge, before tolls. The tollway to Din Daeng is 90 THB for a car and the expressway after it 50 THB more. Confirm the meter before the car moves.",
          },
          {
            q: "Is there a Don Mueang airport taxi surcharge?",
            a: "Yes. The airport adds 50 THB to the meter. You also pay any expressway tolls.",
          },
          {
            q: "What is the cheapest way from Don Mueang to Sukhumvit?",
            a: "The A1 or A2 airport bus is 30 THB to a BTS station, then a BTS ticket. The Red Line plus MRT to Sukhumvit is 75 THB and skips the traffic.",
          },
          {
            q: "How long does Don Mueang to Nana or Asok take?",
            a: "About 35–90 minutes by taxi depending on traffic, and about 55–70 minutes by Red Line plus MRT.",
          },
          {
            q: "Where do I find Grab at Don Mueang?",
            a: "Since March 2026 Grab has its own pick-up points, separate from the taxi queue: Level 1 at Gates 3–4 in Terminal 1 and Gates 11–14 in Terminal 2. Follow the pin in the app.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/airport/", label: "Both airports to the city" },
          { href: "/bangkok/airport-to-sukhumvit-taxi-price/", label: "Suvarnabhumi to Sukhumvit" },
          { href: "/bangkok/hotels-nana-asok/", label: "Where to stay" },
          { href: "/bangkok/taxi-fare/", label: "Bangkok taxi fares" },
        ]}
      />
    </PageShell>
  );
}
