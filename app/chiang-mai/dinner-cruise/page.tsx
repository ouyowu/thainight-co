import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Chiang Mai Dinner Cruise on the Ping River: Two Boats Compared",
  "Two dinner cruises on Chiang Mai’s Ping River, from the operators’ own sites: the 200 THB boat at The Riverside and the 18:30 Mae Ping cruise with hotel pick-up.",
  "/chiang-mai/dinner-cruise/",
);

export default function ChiangMaiDinnerCruisePage() {
  return (
    <PageShell
      path="/chiang-mai/dinner-cruise/"
      title="Chiang Mai Dinner Cruise on the Ping River: Two Boats Compared"
      opening="Two operators publish a dinner cruise on the Ping River, and they work differently. The Riverside Bar & Restaurant charges 200 THB per person for 90 minutes on the water, and you order food and drinks from its menu on top. Mae Ping River Cruise runs one boat each evening at 18:30, back at about 20:00, with a set menu or your own choice of Thai dishes and a free pick-up from hotels in the city area; its page gives no price."
      lead="Both are small boats on a quiet river, 40 to 50 seats, nothing like the big buffet boats in Bangkok. Pick The Riverside if you want a stated price and live music afterwards, Mae Ping if you want to be collected from your hotel."
    >
      <GuidePhoto {...photos.cmNawaratBridge} />

      <Section title="Side by side">
        <PriceTable
          caption="Chiang Mai dinner cruises, as each operator describes its own"
          headers={["", "The Riverside Bar & Restaurant", "Mae Ping River Cruise"]}
          rows={[
            ["Price", "“฿200 per person” for the boat, ฿100 for children under 10; food and drinks are separate", "Not on its dinner cruise page"],
            ["Time on the water", "“90-minute cruise”", "Leaves 18:30, returns “at around 8.00 pm”"],
            ["Departure time", "Not on the page read", "“only 1 time 6.30 pm”, every evening"],
            ["Boat", "Two: a 50-person dinner boat and a 40-person cocktail boat", "“the special 48-seater craft”"],
            ["Food", "Pre-ordered from the restaurant’s menu when you book, served on board; beer and drinks from a small bar", "“Thai and Northern dinner”; “Set menu or your own choice of Thai dinner”"],
            ["Booking", "Individuals and groups; an enquiry form on the site", "Book before 17:00 on the day"],
            ["Hotel pick-up", "Not mentioned; free guarded parking across the street", "“Free pick up at hotel”, for hotels in the Chiang Mai city area"],
            ["Where it starts", "9-11 Charoenrat Road, Chang Moi", "133 Charoenprathet Road, Chang Khlan"],
          ]}
        />
        <p className="mt-3">
          The two addresses are on different roads; each boat leaves from the operator’s own
          restaurant jetty. We have not ridden either boat, and neither site describes the route.
        </p>
      </Section>

      <Section title="What the 200 THB does and does not cover">
        <p>
          At The Riverside the 200 THB is the fare for the boat, or 100 THB for a child under 10. Dinner is whatever you order from the
          restaurant’s Thai and Western menu, at menu prices, so the evening costs 200 THB plus your
          meal and drinks. Food is ordered in advance, when you
          book. The cruise page does not print menu prices.
        </p>
        <p className="mt-3">
          Mae Ping River Cruise sells dinner and boat together, and its page shows no figure at all.
          Ask for the per-person price, and whether drinks are in it, when you book.
        </p>
      </Section>

      <Section title="How old the information is">
        <Bullets>
          <li>Mae Ping River Cruise’s dinner page is dated 19 May 2017 and the site’s footer says 2017. The timetable may still hold, but confirm the 18:30 departure by phone or email before you rely on it.</li>
          <li>The Riverside’s page does not print a cruise departure time and says its opening hours are kept on its Google Maps listing. Ask for tonight’s boat time when you reserve.</li>
        </Bullets>
      </Section>

      <Section title="After the boat">
        <p>
          The Riverside says its live music starts at 8:00 PM and runs until about 1:00 AM, with a new
          singer or band roughly every hour, so an early boat there leads straight into the music room
          or the terrace. The Mae Ping cruise is back at about 20:00, early enough for the Night
          Bazaar, which this site’s <A href="/chiang-mai/night-markets/">night markets page</A> covers,
          or for the bands along the river on{" "}
          <A href="/chiang-mai/old-city-nightlife/">the Old City and riverside page</A>.
        </p>
      </Section>

      <Section title="What to ask before you book">
        <Bullets>
          <li>Tonight’s departure time, and how early to arrive.</li>
          <li>Mae Ping: the price per person and what it includes; whether your hotel is inside its pick-up area.</li>
          <li>The Riverside: which of its two boats you are on. The larger is set up for dinner, the smaller for drinks.</li>
          <li>Either boat: what happens in heavy rain or when the river is high. The Riverside says staff will confirm its bad-weather policy before you book.</li>
        </Bullets>
      </Section>

      <StayNearby label="Search Chiang Mai hotels" link="hotelChiangMai">
        <p>
          Both jetties are east of the Old City, by the river. Areas compared:{" "}
          <A href="/chiang-mai/where-to-stay/">where to stay in Chiang Mai</A>.
        </p>
      </StayNearby>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://riverside1984.com/river-cruises", label: "The Riverside Bar & Restaurant: river cruises and live music pages", note: "“฿200 per person”; “฿100 for children under 10.”; “90-minute cruise”; the two boats; pre-ordering; “Music begins at 8:00 PM and continues until approximately 1:00 AM”; the address." },
          { href: "https://maepingrivercruise.com/dinnercruise-90minutes/", label: "Mae Ping River Cruise: dinner cruise (page dated 19 May 2017)", note: "“Dinner Cruise at 6.30 pm. Each evening”; “the special 48-seater craft”; “Set menu or your own choice of Thai dinner”; “Return to the jetty at around 8.00 pm”; booking before 5.00 pm; “Free pick up at hotel”." },
          { href: "https://maepingrivercruise.com/contact-us/", label: "Mae Ping River Cruise: contact", note: "“133 Charoenprathet Rd.”" },
        ]}
      >
        <p>
          Not found on either site: a route or a dress code. Mae Ping prints no child price or wet-weather policy. The
          photo shows Nawarat Bridge on the same river, not either boat.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "How much is a dinner cruise in Chiang Mai?", a: "The Riverside Bar & Restaurant charges 200 THB per person for the 90-minute boat, 100 THB for children under 10, with food and drinks ordered separately from its menu. Mae Ping River Cruise does not publish a price on its dinner cruise page." },
          { q: "What time does the Chiang Mai dinner cruise leave?", a: "Mae Ping River Cruise states one departure each evening at 18:30, returning at about 20:00, on a page dated 2017. The Riverside does not print a departure time on the page we read; ask when you reserve." },
          { q: "Is hotel pick-up included?", a: "Mae Ping River Cruise says it offers free pick-up from hotels in the Chiang Mai city area. The Riverside does not mention pick-up." },
          { q: "How big are the boats?", a: "Small. Mae Ping describes a 48-seater. The Riverside has two boats, for 50 and 40 people." },
        ]}
      />

      <Related
        links={[
          { href: "/chiang-mai/old-city-nightlife/", label: "Old City and riverside live music" },
          { href: "/chiang-mai/khantoke-dinner/", label: "Khantoke dinner show" },
          { href: "/chiang-mai/night-markets/", label: "Chiang Mai night markets" },
          { href: "/bangkok/dinner-cruise/", label: "Bangkok dinner cruise prices" },
        ]}
      />
    </PageShell>
  );
}
