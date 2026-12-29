import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Corkage, Minimum Spend and “++” in Thailand, With Real Fees",
  "Real corkage fees, cover charges and minimum spends from venues’ own pages in Bangkok, Chiang Mai, Phuket and Koh Samui, and how “++” turns 1,000 THB into 1,177.",
  "/thailand/corkage-minimum-spend/",
);

export default function CorkageMinimumSpendPage() {
  return (
    <PageShell
      path="/thailand/corkage-minimum-spend/"
      title="Corkage, Minimum Spend and “++” in Thailand: What Venues Publish"
      opening="Restaurants in Thailand that publish a corkage fee charge between 800 and 3,000 THB a bottle, and several waive it for each bottle you buy from their list. A minimum spend is not a fee: it is an amount you agree to order, and where it is published it runs from 300 THB for a beach lounger on Koh Samui to 5,000 THB for a club table in Phuket. Two plus signs after a price mean 10% service charge and 7% VAT are still to come, which adds 17.7%."
      lead="Every figure below is from the venue’s own page. Ask before you sit: most venues publish none of this."
    >
      <GuidePhoto {...photos.rooftop} />

      <Section title="What “++” adds">
        <p>
          Service charge is added first and VAT is charged on the total, so the multiplier is 1.10 ×
          1.07 = 1.177. One Bangkok restaurant does the sum for you: “THB 7,500++ per person
          (Equivalent to THB 8,828 net per person)”.
        </p>
        <PriceTable
          caption="A “++” price and what you pay"
          headers={["Printed price", "With 10% service charge", "With 7% VAT on top (net)"]}
          rows={[
            ["1,000++", "1,100", "1,177"],
            ["2,000++", "2,200", "2,354"],
            ["3,000++", "3,300", "3,531"],
            ["7,500++", "8,250", "8,828"],
          ]}
        />
        <Bullets>
          <li>The Revenue Department gives the general VAT rate as 7 percent. In July 2026 the rate was extended for another year, to 30 September 2027.</li>
          <li>Service charge is the venue’s own charge, not a tax. In 2022 a Consumer Protection Board official told Bangkok Post that restaurants may collect it only when it is clearly displayed to customers, that it is normally no more than 10%, and that customers can refuse it if it was not displayed.</li>
          <li>“Net” means both are already included.</li>
        </Bullets>
      </Section>

      <Section title="Corkage: bringing your own bottle">
        <PriceTable
          caption="Published corkage fees"
          headers={["Venue", "City", "Fee per bottle", "Conditions it states"]}
          rows={[
            ["Gaa", "Bangkok", "THB 3,000++", "Wine only; waived one for one against bottles bought from its list"],
            ["Baan Tepa", "Bangkok", "THB 2,000++ per 75 cl", "Wine, champagne or spirits; waived if you also order a bottle from the list"],
            ["Lawry’s The Prime Rib", "Bangkok", "THB 2,000", "Wine, champagne or spirits"],
            ["Acqua", "Bangkok", "THB 1,000 wine; THB 2,000 spirits", "—"],
            ["Restaurant Belén", "Chiang Mai", "THB 2,000 plus service charge and VAT", "Per 750 ml bottle of wine or champagne; waived one for one against bottles bought from its list; no spirits allowed in"],
            ["HONG’s Sky Bar (InterContinental)", "Chiang Mai", "THB 1,000++", "Wine, liquors or spirits"],
            ["Friend’s Table", "Chiang Mai", "THB 800", "“1-for-1 policy”"],
            ["CLUB SEEN (beach club)", "Koh Samui", "THB 1,500 wine; THB 1,900 spirits or champagne", "No other outside food or drink"],
          ]}
        />
        <p className="mt-3">
          Two patterns: spirits cost as much as wine or more, and the waiver, where there is one, is
          bottle for bottle. Beach clubs differ: CLUB SEEN on Koh Samui prints a fee, while Nikki Beach
          Koh Samui says outside food and beverages are not permitted at all. We found no
          nightclub and no venue in Pattaya that publishes a corkage fee.
        </p>
      </Section>

      <Section title="Cover charge: paying to get in">
        <PriceTable
          caption="Published entry charges"
          headers={["Venue", "What it charges"]}
          rows={[
            ["Sing Sing Theater, Bangkok", "Tuesday and Thursday free; Wednesday 300 THB at the door including one drink; Friday and Saturday 300 THB at the door"],
            ["Paradise Lost, Bangkok", "No entry fee for regular visits"],
            ["ARKbar, Koh Samui", "“Entry to ARKbar is free for all guests”"],
          ]}
        />
        <p className="mt-3">
          Where a cover includes a drink, part of it comes back to you. Promo nights are on{" "}
          <A href="/bangkok/ladies-night/">the ladies night page</A>.
        </p>
      </Section>

      <Section title="Minimum spend: tables, daybeds and loungers">
        <PriceTable
          caption="Published minimum spends and package prices"
          headers={["Venue", "City", "For", "Amount"]}
          rows={[
            ["ARKbar", "Koh Samui", "Beach lounger", "300 THB minimum spend; free for hotel guests"],
            ["ARKbar", "Koh Samui", "Pool, and the daytime pool party", "500 THB minimum spend per person, children included"],
            ["Carpe Diem Beach Club", "Phuket", "Lounge chair up to pool deck bed", "From THB 3,000 to THB 6,000 per guest; the 6,000 bed carries THB 4,000 of food and drink credit"],
            ["Carpe Diem Beach Club", "Phuket", "Cabana", "THB 5,000 per guest, with THB 3,000 food and drink credit"],
            ["Illuzion", "Phuket", "VIP table", "Minimum spending “starts from 5,000 THB”"],
            ["SEEN", "Bangkok", "Premium outdoor table by the window", "THB 5,000 minimum spend"],
            ["Mustache", "Bangkok", "New Year’s Eve table package", "6,500 THB: 3 entries plus 5,000 spend"],
          ]}
        />
        <Bullets>
          <li><strong>A minimum spend is credit, not a charge,</strong> if you would have ordered that much anyway. Carpe Diem is the exception to read closely: its bed price is higher than the credit that comes with it.</li>
          <li><strong>A table may not cover entry.</strong> Mustache says so directly: “The table is minimum spend only, every guest still needs an entry ticket.”</li>
          <li><strong>Often there is a minimum and no published number.</strong> Levels says all VIP table reservations require one; Nikki Beach Koh Samui says the same of its daybeds. Ask for the figure in writing when you book.</li>
          <li><strong>Check whether the minimum is “++”.</strong> A 5,000++ minimum is met at 5,000 of menu prices, but the bill will be 5,885.</li>
        </Bullets>
      </Section>

      <Section title="Four questions to ask before you sit down">
        <Bullets>
          <li>Is there a minimum spend for this table, and is it per person or per table?</li>
          <li>Are menu prices net or “++”?</li>
          <li>Does the table include entry for everyone in the group?</li>
          <li>If I bring a bottle, what is the corkage, and is it waived if I buy one?</li>
        </Bullets>
        <p className="mt-3">
          What drinks cost once you are in is on <A href="/prices/">the prices page</A>, and paying by
          card or cash on <A href="/cash/">the cash page</A>.
        </p>
      </Section>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://www.gaabkk.com/", label: "Gaa, Bangkok", note: "“our corkage fee is THB 3,000++ per bottle”; wine bottles only." },
          { href: "https://baantepabkk.com/contact", label: "Baan Tepa, Bangkok", note: "“THB 2,000++ per 75cl bottle (wine, champagne, or spirits)”; the waiver; “THB 7,500++ per person (Equivalent to THB 8,828 net per person)”; “This price excludes a 10% service charge and 7% VAT.”" },
          { href: "https://lawrysthailand.com/faq-2/", label: "Lawry’s The Prime Rib, Bangkok: FAQ", note: "“a corkage fee of 2,000 THB per bottle”." },
          { href: "https://www.acquarestaurantbangkok.com/", label: "Acqua, Bangkok", note: "“Corkage charge 1000 THB per bottle - Spirits charge 2000 THB per bottle.”" },
          { href: "https://restaurantbelen.com/faq", label: "Restaurant Belén, Chiang Mai: FAQ", note: "“A corkage fee of 2,000 THB (subject to service charge and VAT)”; the one-for-one waiver; no spirits." },
          { href: "https://www.seenbeachclubsamui.com/terms-and-conditions/", label: "CLUB SEEN Koh Samui: terms", note: "Corkage of THB 1,500 for wine and THB 1,900 for spirits or champagne." },
          { href: "https://www.tablecheck.com/en/intercontinental-chiang-mai-hongs-sky-bar/reserve", label: "HONG’s Sky Bar, InterContinental Chiang Mai: booking page", note: "“THB 1000++ per bottle, i.e. wine, liquors or spirits”." },
          { href: "https://www.tablecheck.com/en/friends-table-chiang-mai/reserve/landing", label: "Friend’s Table, Chiang Mai: booking page", note: "“Corkage: THB 800 per bottle (1-for-1 policy).”" },
          { href: "https://singsingtheater.com/", label: "Sing Sing Theater, Bangkok", note: "The entrance fees by night." },
          { href: "https://www.paradiselostbangkok.com/faqs", label: "Paradise Lost, Bangkok: FAQs", note: "No entry fee and no standard minimum spend for regular visits." },
          { href: "https://www.ark-bar.com/about-us/faqs/", label: "ARKbar, Koh Samui: FAQs", note: "“Lounger on the Beach: 300 THB minimum spend”; “A 500 THB minimum spend is required to use the pool facilities.”; free entry." },
          { href: "https://carpediemphuket.com/beach-club/", label: "Carpe Diem Beach Club, Phuket", note: "“THB 6,000 PER GUEST” with “THB 4,000 Food & Beverage credit per person” for a pool deck bed; the cabana; the range from THB 3,000." },
          { href: "https://www.illuzionphuket.com/vip-table-booking/", label: "Illuzion Phuket: VIP tables", note: "“The minimum spending for one VIP table starts from 5,000 THB.”" },
          { href: "https://www.tablecheck.com/en/avani-plus-seen-restaurant-and-bar-bangkok/reserve", label: "SEEN Restaurant & Bar, Bangkok: booking page", note: "“THB 5,000 minimum spend required for Premium Outdoor tables by the window”." },
          { href: "https://mustachebangkok.com/", label: "Mustache, Bangkok", note: "The table packages for 31 December 2026; “every guest still needs an entry ticket”." },
          { href: "https://www.levelsclub.com/terms-and-conditions/", label: "Levels, Bangkok: terms", note: "“All VIP table reservations require a minimum spend.”" },
          { href: "https://nikkibeach.com/koh-samui/booking-reservation-policy/", label: "Nikki Beach Koh Samui: policy", note: "“Outside food and beverages are not permitted in the venue.”; daybeds subject to a minimum spend." },
          { href: "https://www.rd.go.th/english/6043.html", label: "Revenue Department: value added tax", note: "“General Rate Currently, the rate is 7 percent.”" },
          { href: "https://nationthailand.com/news/policy/40069105", label: "The Nation (27 July 2026)", note: "The 7% rate extended “from October 1, 2026, to September 30, 2027”." },
          { href: "https://www.bangkokpost.com/learning/advanced/2407506/restaurants-warned-over-10-service-charge", label: "Bangkok Post (5 October 2022)", note: "The Consumer Protection Board official’s statement on displaying the service charge. We give its substance, not its wording." },
        ]}
      >
        <p>
          The net figures in the first table are our arithmetic. The photo is a Bangkok rooftop bar,
          not one of the venues listed.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "How much is corkage in Bangkok?", a: "Among restaurants that publish it: 1,000 THB a bottle of wine at Acqua, 2,000 THB at Lawry’s, THB 2,000++ at Baan Tepa and THB 3,000++ at Gaa. Baan Tepa and Gaa waive it against bottles bought from their lists." },
          { q: "What does ++ mean on a Thai menu?", a: "The price excludes 10% service charge and 7% VAT. Together they add 17.7%, so 1,000++ becomes 1,177 THB." },
          { q: "Is a minimum spend the same as a cover charge?", a: "No. A cover charge is paid to enter. A minimum spend is an amount you must order at a table, daybed or lounger; what you order counts towards it." },
          { q: "Do I have to pay the service charge?", a: "A Consumer Protection Board official said in 2022 that restaurants may collect it only if it is clearly displayed, and that customers can refuse it when it was not. It is usually 10%." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/tipping-bars-restaurants/", label: "Tipping and service charge" },
          { href: "/prices/", label: "Prices" },
          { href: "/cash/", label: "Cash and payments" },
          { href: "/phuket/beach-clubs/", label: "Phuket beach clubs" },
          { href: "/koh-samui/chaweng-nightlife/", label: "Chaweng nightlife, Koh Samui" },
          { href: "/thailand/nightlife-dress-code/", label: "Dress codes and ID" },
        ]}
      />
    </PageShell>
  );
}
