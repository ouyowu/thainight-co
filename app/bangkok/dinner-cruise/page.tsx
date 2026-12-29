import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { KnowBeforeYouGo } from "@/components/KnowBeforeYouGo";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { StickyBookBar } from "@/components/StickyBookBar";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Chao Phraya Dinner Cruise Price – Bangkok Cruises Compared",
  "Bangkok dinner cruise prices in 2026: buffet cruises from about 1,200 THB to luxury set menus over 3,000 THB, piers at Asiatique, ICONSIAM and River City.",
  "/bangkok/dinner-cruise/",
);

export default function DinnerCruisePage() {
  return (
    <PageShell
      path="/bangkok/dinner-cruise/"
      title="Chao Phraya Dinner Cruise Prices"
      lead="On their own sites, Chao Phraya Princess advertises its buffet cruise at 1,200 THB and Manohra’s set-menu dinner starts at 3,600 THB net. Buffet boats in general run about 1,200–2,000 THB; we have confirmed three boats with their operators and say below which ones."
    >
      <KnowBeforeYouGo
        items={[
          { label: "Departs", value: "18:00–20:30 from Asiatique, ICONSIAM or a hotel pier" },
          { label: "Arrive", value: "30 minutes early for a window table on buffet boats" },
          { label: "Dress code", value: "Smart casual; some luxury boats ask for more" },
          { label: "Price", value: "Buffet 1,200–2,000 THB walk-in; online is often lower" },
        ]}
      />

      <Section title="Three boats, from their own websites">
        <PriceTable
          caption="Bangkok dinner cruises confirmed on the operator’s own site"
          headers={["Cruise", "Pier", "Time", "Meal", "Price on its site (THB)"]}
          rows={[
            ["Chao Phraya Princess", "ICONSIAM Pier 4", "19:30–21:30", "International buffet; coffee, tea and water included", "1,200 adult, shown as a promotion from 1,900; child 4–10 950"],
            ["Chaophraya Cruise", "Asiatique Pier 1", "Check-in 17:30–18:45; cruising 19:15–21:15", "Thai and international buffet with coffee and tea", "None shown"],
            ["Manohra (Anantara Riverside)", "Anantara Riverside Bangkok Resort", "Three rounds: 18:00–20:00, 19:00–21:00, 20:30–22:30", "Thai set menu on a restored rice barge", "3,600 net with soft drinks; 4,600 net with wine and beer"],
          ]}
        />
        <Bullets>
          <li>Manohra’s prices are per person and include tax and service. Its premium set menu is 4,600 or 5,600 THB net on the same two drink options. Welcome drinks start 30 minutes before each round in its lounge.</li>
          <li>Chao Phraya Princess runs an Indian buffet from a different pier, Charoen Nakhon Soi 61. More on it and its no-refund rule: <A href="/bangkok/dinner-cruise-princess-vs-chaophraya/">Chao Phraya Princess vs Chaophraya Cruise</A>.</li>
        </Bullets>
      </Section>

      <Section title="Six more boats we have not confirmed">
        <PriceTable
          caption="Bangkok dinner cruises not confirmed with the operator"
          headers={["Cruise", "Pier · Departs", "Meal", "Walk-in (THB)"]}
          rows={[
            ["Royal Princess", "Asiatique · 19:30", "Buffet, 2 h", "about 1,190"],
            ["White Orchid", "Asiatique or ICONSIAM · 19:45", "Buffet, 2 h", "about 1,600"],
            ["Wonderful Pearl", "River City · 19:30", "Buffet, 2 h", "about 1,800"],
            ["Horizon (Shangri-La)", "NEXT2 pier · 19:15", "Buffet, ~2 h 45", "about 2,900"],
            ["Saffron (Banyan Tree)", "ICONSIAM · 19:00", "4-course set, 3 h", "about 3,300"],
            ["Apsara (Banyan Tree)", "River City · 18:45", "4-course set, 3 h", "about 3,800"],
          ]}
        />
        <p>
          These six rows are older figures that we could not match to the operator’s own website on
          26 December 2026. Treat the piers, times and prices as rough and confirm them when you book.
        </p>
      </Section>

      <BookingBox title="Book online" items={[{ label: "Compare Chao Phraya dinner cruise deals", link: "dinnerCruise" }]} />

      <Section title="How to choose">
        <Bullets>
          <li><strong>Budget, groups:</strong> a big buffet boat from Asiatique or ICONSIAM.</li>
          <li><strong>Couples, special occasion:</strong> a small set-menu boat (Saffron, Manohra, Apsara). Manohra says its barge takes at most 60 guests.</li>
          <li><strong>Want drinks included?</strong> Check the package — many include only soft drinks.</li>
          <li>Prices rise on Loy Krathong, Christmas, New Year and Valentine’s Day; boats pause for annual dry-dock.</li>
          <li>On 31 December 2026 the river is also where ICONSIAM holds its countdown. How its free places work: <A href="/bangkok/new-years-eve/">New Year’s Eve countdown</A>.</li>
        </Bullets>
      </Section>

      <Section title="Getting to the piers">
        <Bullets>
          <li><strong>Asiatique / River City / ICONSIAM:</strong> BTS Saphan Taksin, then the river shuttle from Sathorn Pier (ICONSIAM also has the Gold Line).</li>
          <li>Hotel transfers are often extra — check before booking.</li>
          <li>Arrive 30 minutes early to check in and pick a window table on buffet boats.</li>
        </Bullets>
      </Section>

      <Section title="Traps">
        <Bullets>
          <li>Touts at Sathorn Pier selling “cruise tickets” for unknown boats — buy from the operator or a known platform.</li>
          <li>Drinks and service charges added on board — read the package inclusions.</li>
        </Bullets>
        <p>Pair it with a sunset drink: <A href="/bangkok/sky-bar/">Sky Bar</A> is a short walk from Saphan Taksin.</p>
      </Section>

      <Sources
        checked="26 December 2026"
        items={[
          { href: "https://www.chaophrayaprincess.com/", label: "Chao Phraya Princess", note: "The promotion banner, THB 1,900 to THB 1,200, and what the programme includes." },
          { href: "https://www.chaophrayaprincess.com/reservations.php", label: "Chao Phraya Princess: reservations", note: "Dinner programme 19.30–21.30, ICONSIAM Pier 4, the Indian buffet pier and the child price." },
          { href: "https://www.chaophrayacruise.com/", label: "Chaophraya Cruise", note: "Check-in and cruising times, Asiatique Pier 1, the buffet; no price shown." },
          { href: "https://www.manohracruises.com/events-offers/dinner-river-cruise/", label: "Manohra Cruises: dinner river cruise", note: "The three rounds, the set-menu and premium prices, and that prices include 7% tax and 10% service charge." },
          { href: "https://www.manohracruises.com/cruises/manohra-star/", label: "Manohra Cruises: Manohra Star", note: "Maximum capacity 60 guests." },
        ]}
      />

      <FaqList
        items={[
          { q: "How much is a Chao Phraya dinner cruise in 2026?", a: "Chao Phraya Princess advertises 1,200 THB on its own site for a buffet cruise, and Manohra lists its set-menu dinner from 3,600 THB net. Other buffet boats run roughly 1,200–2,000 THB." },
          { q: "Which pier do dinner cruises leave from?", a: "Chao Phraya Princess uses ICONSIAM Pier 4, Chaophraya Cruise uses Asiatique Pier 1 and Manohra leaves from Anantara Riverside. Other boats use Asiatique, ICONSIAM, River City or a hotel pier." },
          { q: "Is there a dress code?", a: "Smart casual for most; some luxury boats ask for more formal dress." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/rainy-season-evenings/", label: "Evenings in the rainy season" },
          { href: "/bangkok/river-boats-last-boat/", label: "Last public river boat" },
          { href: "/bangkok/dinner-cruise-princess-vs-chaophraya/", label: "Chao Phraya Princess vs Chaophraya Cruise" },
          { href: "/bangkok/asiatique-evening/", label: "An evening at Asiatique: show or cruise" },
          { href: "/bangkok/night-activities/", label: "Night activities" },
          { href: "/bangkok/one-night-plan/", label: "One-night plans" },
          { href: "/bangkok/night-markets/", label: "Night markets" },
          { href: "/bangkok/sky-bar/", label: "Sky Bar" },
          { href: "/bangkok/riverside-hotels-boat-shuttle/", label: "Riverside hotels: which run a boat" },
        ]}
      />
      <StickyBookBar link="dinnerCruise" price="From about 1,200 THB" label="Compare cruises" />
    </PageShell>
  );
}
