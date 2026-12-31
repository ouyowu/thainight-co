import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok Rooftop Bar and Club Dress Codes, Venue by Venue",
  "Dress, age and ID rules that Bangkok rooftop bars and clubs print on their own sites: what is banned at the door, who checks passports, when shorts pass.",
  "/thailand/nightlife-dress-code/",
);

export default function NightlifeDressCodePage() {
  return (
    <PageShell
      path="/thailand/nightlife-dress-code/"
      title="Bangkok Rooftop Bar and Club Dress Codes: What Each Venue Publishes"
      opening="Across the Bangkok venues that publish a rule, the same three things get people stopped: flip-flops, sleeveless tops on men, and sportswear. Shorts are less clear-cut. Lebua’s Sky Bar and SEEN allow them; Levels does not. Clubs add a second check: you must be 20, with original photo ID. Tichuca and Levels both say photocopies and phone pictures are refused."
      lead="Long trousers, closed shoes and a shirt with sleeves pass every rule on this page. That is our reading of the tables below, not a rule any venue wrote."
    >
      <GuidePhoto {...photos.lebuaDome} />

      <Section title="Rooftop bars">
        <PriceTable
          caption="Rooftop bar dress, age and ID rules from each venue’s own page"
          headers={["Venue", "Dress rule it publishes", "Age and ID", "Also stated"]}
          rows={[
            ["Sky Bar and Sirocco (Lebua)", "Smart casual. For men, collared shirts, t-shirts, tailored shorts, loafers or elegant sandals are welcome. Not permitted: athletic wear, swimwear, sleeveless shirts for men, flip-flops and beach slippers", "Sky Bar: children aged 7 and above with an adult. Sirocco: all ages", "Bars are walk-in only; the dress code applies to children too"],
            ["SEEN (Avani+ Riverside)", "Smart casual. Indoors: shorts fine, covered shoes required, no rubber flip-flops, no hotel slippers, no tank tops for men. Outdoors: rubber flip-flops allowed, but still no hotel slippers or tank tops for men", "Not stated; the adults-only SIN rooftop upstairs is 18+", "THB 5,000 minimum spend for premium outdoor tables by the window"],
            ["Tichuca", "None stated", "20 or above. Only original passports; copies and digital versions refused. The Thai ID app is not accepted either", "Walk-ins only"],
            ["CRU Champagne Bar", "None stated on the page read", "20+ only", "17:00 to 01:00 daily; last drink orders 00:45"],
            ["Paradise Lost (Siam@Siam)", "“There isn’t a specific dress code, but smart casual is recommended.”", "Best suited to adults, it says", "Daily 5 PM to 1 AM; no entry fee"],
            ["Octave (Bangkok Marriott Sukhumvit)", "“Smart Casual”, with no list", "Not stated", "Every day 5:00 PM to 2:00 AM"],
            ["Red Sky (Centara Grand at CentralWorld)", "“Smart Casual”, with no list", "Not stated", "Dinner 17:00 to 01:00, last order 23:30"],
          ]}
        />
        <p className="mt-3">
          Sky Bar has its own page here with the full rules:{" "}
          <A href="/bangkok/sky-bar/">Sky Bar dress code</A>.
        </p>
      </Section>

      <Section title="Clubs">
        <PriceTable
          caption="Bangkok club door rules from each club’s own page"
          headers={["Club", "Dress rule it publishes", "Age and ID", "Opening"]}
          rows={[
            ["Levels (Sukhumvit 11)", "Smart casual only: no shorts, flip-flops or open-toe shoes, hoodies, vests, baseball caps or snapbacks, or sportswear. Its terms add sleeveless shirts on men and ripped clothing", "20. Original government-issued photo ID: passport, Thai ID card or driver’s licence. Photocopies not accepted", "From 10 PM, seven days"],
            ["Sugar Club (Sukhumvit 11)", "“No flip flops (Slippers), vests or tanktops.”", "Not on the page read", "From 10 pm, seven days"],
            ["Sing Sing Theater", "“Strict smart casual. Open-toe shoes, sandals, singlets and sports shorts are not permitted.”", "20 or older, with a valid photo ID", "Tuesday to Saturday from 9 pm; closed Sunday and Monday"],
            ["Mustache (Silom)", "“No swim shorts, no singlets, no flip flops.”", "20+, real ID at the door", "Friday and Saturday only, doors 22:00, close 03:30"],
            ["Onyx (RCA)", "None stated in its terms", "20 or older; valid proof of identity such as a passport or Thai national ID card", "Not on the page read"],
          ]}
        />
      </Section>

      <Section title="What the rules have in common">
        <Bullets>
          <li><strong>Footwear is the usual reason.</strong> Flip-flops are named by Lebua, SEEN (indoors), Levels, Sugar and Mustache. Sing Sing and Levels go further and exclude open-toe shoes altogether.</li>
          <li><strong>Men’s sleeveless tops.</strong> Named by Lebua, SEEN, Levels, Sugar, Sing Sing and Mustache. None of the pages restricts sleeveless tops for women.</li>
          <li><strong>Shorts depend on the door.</strong> Tailored shorts are welcome at Lebua and shorts are fine at SEEN; Levels bans them and Sing Sing bans sports shorts.</li>
          <li><strong>ID is stricter than dress.</strong> Two venues spell out that a photo of your passport will not do. If the night includes Tichuca or Levels, carry the original. The wider question is on <A href="/thailand/carry-passport-night-out/">the passport page</A>.</li>
        </Bullets>
      </Section>

      <Section title="Outside Bangkok">
        <Bullets>
          <li><strong>Nikki Beach Koh Samui:</strong> “Beach chic resort wear.” Not allowed: hoodies, sweatpants, sports or athletic wear, cargo shorts or undershirts. In the dining and bar areas, shoes, cover-ups and sleeved shirts for men are mandatory.</li>
          <li><strong>HONG’s Sky Bar, InterContinental Chiang Mai:</strong> “Smart Casual”, with no list.</li>
          <li><strong>Carpe Diem Beach Club, Phuket:</strong> guests must be at least 15 for the pool and beach bed areas, and it says large groups of men are not admitted.</li>
        </Bullets>
      </Section>

      <Section title="Places that publish no rule">
        <p>
          We found no dress rule on the sites of Route 66, Yao Rooftop or Illuzion Phuket, on the
          Rajadamnern Stadium ticket pages, which say there is no age limit to attend, or on the home
          pages of Chao Phraya Princess and Chaophraya Cruise. No published rule does not mean no
          rule at the door. Vertigo and Moon Bar, Spectrum, ThreeSixty and Bar.Yard are missing here
          because their pages would not open for us.
        </p>
      </Section>

      <BookingBox title="Rooftop evenings" items={[{ label: "Bangkok rooftop bar deals on Klook", link: "rooftopBangkok" }]} />

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://lebua.com/dress-code-policy/", label: "Lebua: dress code", note: "“Not permitted: Athletic wear, swimwear, sleeveless shirts (for men), flip-flops, and beach slippers.”; walk-in only." },
          { href: "https://lebua.com/restaurants/sky/", label: "Lebua: Sky Bar", note: "Children aged 7 and above at Sky Bar; all ages at Sirocco; the code applies to children." },
          { href: "https://www.tablecheck.com/en/avani-plus-seen-restaurant-and-bar-bangkok/reserve", label: "SEEN Restaurant & Bar: booking page with the venue’s policy", note: "“Indoor: Shorts fine. Covered shoes required.”; “Outdoor: Shorts fine. Rubber flip-flops allowed. No hotel slippers.”; no tank tops for men in any area; the window-table minimum." },
          { href: "https://www.tichuca.co/post/tichuca-faqs", label: "Tichuca: FAQs", note: "“20 years old or above only.”; “Only original passports are acceptable.”; walk-ins only." },
          { href: "https://www.centarahotelsresorts.com/centaragrand/cgcw/cru-champagne-bar", label: "CRU Champagne Bar", note: "“Age Restriction: 20+ only”; hours and last orders." },
          { href: "https://www.paradiselostbangkok.com/faqs", label: "Paradise Lost: FAQs", note: "The dress line quoted above; hours; no entry fee." },
          { href: "https://www.marriott.com/en-us/hotels/bkkms-bangkok-marriott-hotel-sukhumvit/dining/", label: "Bangkok Marriott Hotel Sukhumvit: dining", note: "Octave: “Everyday 5:00 PM-2:00 AM … Dress Code: Smart Casual”." },
          { href: "https://www.centarahotelsresorts.com/centaragrand/cgcw/red-sky-rooftop-restaurant", label: "Centara Grand at CentralWorld: Red Sky", note: "“Dinner: 17:00 - 01:00 hrs. daily (Last Order 23:30 Hrs.) … Smart Casual”." },
          { href: "https://www.levelsclub.com/terms-and-conditions/", label: "Levels: home page and terms", note: "The dress list; minimum age 20; “Photocopies are not accepted.”" },
          { href: "https://www.sugarclub-bangkok.com/", label: "Sugar Club", note: "“Please Note: No flip flops (Slippers), vests or tanktops.”" },
          { href: "https://singsingtheater.com/", label: "Sing Sing Theater", note: "The dress line quoted above; “Guests must be 20 or older, with a valid photo ID.”; opening days." },
          { href: "https://mustachebangkok.com/", label: "Mustache", note: "“No swim shorts, no singlets, no flip flops.”; “20+, real ID at the door”." },
          { href: "https://onyxbangkok.club/terms", label: "Onyx: terms", note: "Entry limited to persons aged 20 or older; proof of identity." },
          { href: "https://nikkibeach.com/koh-samui/booking-reservation-policy/", label: "Nikki Beach Koh Samui: policy", note: "“Dress code: Beach chic resort wear.”; the list of items not allowed." },
          { href: "https://carpediemphuket.com/beach-club/", label: "Carpe Diem Beach Club, Phuket", note: "Minimum age 15 for pool and beach beds; the door policy." },
          { href: "https://www.tablecheck.com/en/intercontinental-chiang-mai-hongs-sky-bar/reserve", label: "HONG’s Sky Bar, InterContinental Chiang Mai: booking page", note: "“Dress code Smart Casual”." },
        ]}
      >
        <p>The photo shows the dome above Sky Bar at Lebua, from 2007.</p>
      </Sources>

      <FaqList
        items={[
          { q: "Can I wear shorts to a Bangkok rooftop bar?", a: "At some. Lebua’s Sky Bar welcomes tailored shorts and SEEN says shorts are fine. Clubs are stricter: Levels bans shorts and Sing Sing bans sports shorts." },
          { q: "Are flip-flops allowed?", a: "Rarely. Lebua, SEEN indoors, Levels, Sugar Club and Mustache all name flip-flops as not allowed. SEEN allows rubber flip-flops in its outdoor area." },
          { q: "Do Bangkok clubs check passports?", a: "The ones that publish a rule do. Levels asks for original government-issued photo ID and refuses photocopies; Tichuca accepts only original passports from foreign visitors. The minimum age is 20." },
          { q: "Is there a dress code for women?", a: "The published bans are mostly about footwear, sportswear and swimwear, which apply to everyone. The sleeveless-top rules on these pages are written for men only." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/smoking-law-bars-beaches/", label: "Smoking in bars, markets and on beaches" },
          { href: "/thailand/beer-photo-law/", label: "Can you post a beer photo?" },
          { href: "/bangkok/sky-bar/", label: "Sky Bar dress code" },
          { href: "/bangkok/rooftop-bars/", label: "Bangkok rooftop bars" },
          { href: "/thailand/carry-passport-night-out/", label: "Passport on a night out" },
          { href: "/thailand/bar-closing-times/", label: "What time bars close" },
        ]}
      />
    </PageShell>
  );
}
