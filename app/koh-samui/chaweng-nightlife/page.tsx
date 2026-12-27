import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Chaweng Nightlife, Koh Samui: Beach Clubs, Bars, Muay Thai",
  "A Chaweng night in order, from the venues’ own sites: ARKbar’s hourly fire show and free entry, CLUB SEEN’s age rules, Hush Bar until 3 am and Muay Thai on Tuesday, Friday and Sunday.",
  "/koh-samui/chaweng-nightlife/",
);

export default function ChawengNightlifePage() {
  return (
    <PageShell
      path="/koh-samui/chaweng-nightlife/"
      title="Chaweng Nightlife, Koh Samui: Beach Clubs, a Late Bar and Muay Thai, by the Clock"
      opening="On Koh Samui the late night is on Chaweng Beach, and one evening there can run from a pool party to 3 am without paying a door charge. ARKbar Beach Club says entry is free, runs a fire show on the hour from 20:00 to midnight and a beach party until 2 am. Hush Bar, in Soi Green Mango, is free to enter and open every day from 9 pm to 3 am. CLUB SEEN asks for “Beach Chic” dress and is 18+ every day this high season. Three nights a week there is Muay Thai at the stadium behind Laem Din Market."
      lead="Koh Samui is one of the five areas where licensed venues may open until 4 am, but none of the venues below publishes a closing time later than 03:00."
    >
      <GuidePhoto {...photos.arkbarChawengNight} />

      <Section title="The evening by the clock">
        <PriceTable
          caption="What is on in Chaweng, hour by hour, from each venue’s own site"
          headers={["Time", "Where", "What", "Entry"]}
          rows={[
            ["14:00 to 19:00", "ARKbar Beach Club", "Pool party, daily", "Free entry; 500 THB minimum spend per person at the pool party"],
            ["From 18:00", "CLUB SEEN", "Evening bookings 6:00 PM to 11:00 PM; the UNSEEN club room on selected event dates only", "No entry fee published; minimum spend on daybeds, sofas and tables"],
            ["20:00 to midnight", "ARKbar Beach Club", "Fire show at the start of every hour, weather permitting", "Free; no ticket or booking needed"],
            ["20:00 to 02:00", "ARKbar Beach Club", "Beach party with DJs", "Free; beach tables have no minimum spend"],
            ["Gates 20:00, fights from 21:00 or 21:30", "Samui International Muay Thai Stadium", "6 to 7 bouts, Tuesday, Friday and Sunday", "Ticketed; the site prints no price per seat type"],
            ["21:00 to 03:00", "Hush Bar, Soi Green Mango", "Hip hop, R&B and Afro beats; busiest after 23:00", "Free"],
          ]}
        />
      </Section>

      <Section title="ARKbar Beach Club">
        <Bullets>
          <li><strong>Hours.</strong> Beach club 10 AM to 2 AM. Pool party 14:00 to 19:00, beach party 20:00 to 02:00.</li>
          <li><strong>Money.</strong> Free entry and no cover charge on normal nights. Beach loungers carry a 300 THB minimum spend and the pool 500 THB; booked tables start from a 2,000 THB minimum spend, “set by table and season”.</li>
          <li><strong>Age.</strong> After 9:00 PM no guests under 18 are allowed.</li>
          <li><strong>New Year’s Eve.</strong> 31 December 2026 is ticketed, adults only, with no parking at the venue. Online sales have ended and booked tables are sold out; ARKbar says a limited number of standing tickets will be sold at the door from 5:00 PM, 500 THB, cash or card.</li>
        </Bullets>
      </Section>

      <Section title="CLUB SEEN">
        <p>
          The venue that was SEEN Beach Club now calls itself CLUB SEEN, and gives its address on Sala
          Koy Road in Bophut subdistrict, on Chaweng Beach.
        </p>
        <Bullets>
          <li><strong>Hours, with a contradiction.</strong> Its home page says the beach club runs 11:00 AM to 7:00 PM, with UNSEEN from 6:00 PM to late. Its terms page says the beach club runs 11 AM to 11 PM and that the UNSEEN club room opens “exclusively on selected event dates”. Check the event calendar for your night.</li>
          <li><strong>Dress.</strong> “Beach Chic” at all times.</li>
          <li><strong>Age.</strong> 18+ every day from 19 December 2026 to 27 March 2027, except 25 December. Outside that season, 14+ on regular days, all ages on Wednesdays and Sundays, and 18+ with valid ID at night parties.</li>
          <li><strong>Bottles.</strong> No outside food or drink; corkage is THB 1,500 for wine and THB 1,900 for spirits or champagne.</li>
          <li><strong>Now.</strong> The site carries a notice that renovation work is under way and there may be noise.</li>
        </Bullets>
      </Section>

      <Section title="Hush Bar and Soi Green Mango">
        <p>
          Hush Bar gives its address as Soi Green Mango, off Chaweng Beach Road, and its hours as
          every day from 9:00 pm to 03:00 am, with free entry. “Doors open around 9pm and the real
          energy kicks in after 11pm.” The Green Mango Club, which the lane is named after, describes
          itself as being in the centre of Chaweng with a capacity of more than 1,000, but its site
          was last dated 2022 and gives no hours or entry fee.
        </p>
        <p className="mt-3">
          Parts of the Chaweng beach road include adult-entertainment venues, which Thai Night does
          not cover.
        </p>
      </Section>

      <Section title="Muay Thai nights">
        <Bullets>
          <li>Samui International Muay Thai Stadium holds fight nights every Tuesday, Friday and Sunday, with 6 to 7 bouts.</li>
          <li>Gates open at 20:00. The site says the main events start at 21:30 in one place and gives 9.00 PM for tonight’s card in another; arrive for 21:00.</li>
          <li>It is behind Laem Din Market, at 3/4 Laem Din Road, and all seating is covered.</li>
          <li>Four seat types are listed: stadium, ringside, VIP standard and VIP premium. The pages show no price for each. The site’s own listing data gives one range for the venue, 750 to 3,000 THB, without saying which seat is which, so ask. The site says you can pay on arrival.</li>
        </Bullets>
        <p className="mt-3">
          How a fight night runs, and what to expect in each seat type, is explained on{" "}
          <A href="/bangkok/muay-thai-first-night/">the first Muay Thai night page</A>, written for
          Rajadamnern in Bangkok.
        </p>
      </Section>

      <Section title="Quieter, or earlier">
        <Bullets>
          <li><strong>The Jungle Club,</strong> on the hill above Chaweng Noi: a restaurant with a view over the gulf, open 08.00 am to 11.00 pm. Outside guests are welcome in the restaurant but not the pool, and it asks for table reservations at least 3 days ahead.</li>
          <li><strong>Fisherman’s Village, Bophut,</strong> on a Friday evening: the walking street is the one weekly market every source agrees on. Hotels beside it are on <A href="/koh-samui/bophut-fishermans-village-hotels/">the Bophut hotels page</A>.</li>
          <li><strong>Nikki Beach</strong> is on the other side of the island at Lipa Noi, 45 minutes from the airport by its own account, and closes at 7 PM. It is a day out, not a night out.</li>
        </Bullets>
      </Section>

      <Section title="Getting back">
        <Bullets>
          <li>The stadium’s own directions name three options: a songthaew, the Navigo app or a taxi.</li>
          <li>Grab lists Samui among its Thailand locations and says you see the price before you book, except on GrabTaxi.</li>
          <li>We found no official songthaew fare and no current official meter rate for Samui. Agree the price before you get in.</li>
          <li>If you would rather walk home, pick a hotel on the beach road: <A href="/koh-samui/chaweng-hotels/">Chaweng hotels compared</A>.</li>
        </Bullets>
      </Section>

      <StayNearby label="Search Koh Samui hotels" link="hotelKohSamui">
        <p>
          The button searches the whole island. Which beach suits which evening is on{" "}
          <A href="/koh-samui/where-to-stay/">where to stay on Koh Samui</A>.
        </p>
      </StayNearby>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://www.ark-bar.com/about-us/faqs/", label: "ARKbar Beach Club: FAQs, home and beach party pages", note: "“Beach Party: 20:00 – 02:00”; “Pool Party: 14:00 – 19:00”; the fire show on the hour; “Entry to ARKbar is free for all guests”; the minimum spends; “no guests under 18” after 9:00 PM; the New Year’s Eve rules." },
          { href: "https://www.seenbeachclubsamui.com/terms-and-conditions/", label: "CLUB SEEN Koh Samui: terms and home page", note: "“BEACH CLUB: 11 AM – 11 PM”; “UNSEEN CLUB ROOM: Open exclusively on selected event dates”; the home page’s “11:00 AM – 7:00 PM”; Beach Chic; the age rules; corkage." },
          { href: "https://www.hushbarsamui.com/", label: "Hush Bar", note: "“Everyday 9:00pm - 03:00am”; “With free entry and a nightly open-time from 9 pm”; the address." },
          { href: "https://www.greenmangoclub.com/", label: "The Green Mango Club (footer 2022)", note: "“Located in the centre of Chaweng”; “+1000 capacity”." },
          { href: "https://www.samuimuaythaitickets.com/", label: "Samui International Muay Thai Stadium: ticketing site", note: "“Live fight nights are held every Tuesday, Friday, and Sunday.”; “750-3,000 THB” in the page’s structured data; gates at 8:00 PM and main events at 9:30 PM; “at 9.00 PM” for 27 December 2026; the address; covered seating; pay on arrival." },
          { href: "https://www.jungleclubsamui.com/restaurant/", label: "The Jungle Club: restaurant", note: "“Opening hours 08.00 am – 11.00 pm”; outside guests; reservations 3 days ahead." },
          { href: "https://nikkibeach.com/koh-samui/dine-drink/nikki-beach-restaurant-beach-club/", label: "Nikki Beach Koh Samui", note: "“Daily 11AM - 7PM”; Lipa Noi Beach; 45 minutes from the airport." },
          { href: "https://www.amari.com/koh-samui", label: "Amari Koh Samui", note: "“visit Fisherman’s Village in Bophut on a Friday evening”." },
          { href: "https://www.grab.com/th/en/locations/", label: "Grab Thailand: locations", note: "“Surat Thani (Surat Thani/Samui)”." },
          { href: "https://nationthailand.com/thailand/general/40033866", label: "The Nation (16 December 2023)", note: "Samui among the areas where registered venues may open until 4 am." },
        ]}
      >
        <p>
          Not found: sites of their own for Coco Tam’s, Elephant Beach Club, Bar Ice, Henry Africa’s
          or the other boxing stadiums, so they are not described. Nothing here was checked on the
          spot.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Is there a cover charge at Chaweng beach clubs?", a: "ARKbar says entry is free, with minimum spends only for loungers, the pool and booked tables. Hush Bar is free to enter. CLUB SEEN publishes no entry fee but applies a minimum spend to seating." },
          { q: "What time does the ARKbar fire show start?", a: "At the start of every hour from 20:00 to midnight, weather permitting. No ticket or booking is needed." },
          { q: "How late do bars stay open in Chaweng?", a: "The latest published closing time we found is 03:00, at Hush Bar. ARKbar’s beach party ends at 02:00. Licensed venues on Koh Samui are allowed to open until 4 am." },
          { q: "Which nights is Muay Thai on in Koh Samui?", a: "Tuesday, Friday and Sunday at Samui International Muay Thai Stadium in Chaweng. Gates open at 20:00." },
        ]}
      />

      <Related
        links={[
          { href: "/koh-samui/chaweng-hotels/", label: "Chaweng hotels" },
          { href: "/koh-samui/where-to-stay/", label: "Koh Samui where to stay" },
          { href: "/koh-samui/last-ferry-to-samui/", label: "Last ferry to Koh Samui" },
          { href: "/thailand/bar-closing-times/", label: "What time bars close" },
          { href: "/koh-phangan/full-moon-party-ferries/", label: "Samui to the Full Moon Party" },
        ]}
      />
    </PageShell>
  );
}
