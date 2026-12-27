import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Fisherman’s Village Hotels, Bophut: Which Ones Are Actually in the Village",
  "Six Bophut hotels on Koh Samui, sorted by what each says on its own site: two place themselves inside Fisherman’s Village and its Friday walking street, four only on Bophut beach.",
  "/koh-samui/bophut-fishermans-village-hotels/",
);

export default function BophutHotelsPage() {
  return (
    <PageShell
      path="/koh-samui/bophut-fishermans-village-hotels/"
      title="Fisherman’s Village Hotels, Bophut: Which Ones Are Actually in the Village"
      opening="Plenty of Bophut hotels use the Fisherman’s Village name, but only two of the six we read say in their own words that they are in it. The Waterfront Hotel, fifteen rooms beside the beach, says the Friday Walking Street is “just a saunter away”. Eden Bungalows says it is in the heart of the village, 20 metres from the beach. Hansar, Zazen, Bandara and Bo Phut Resort place themselves on Bophut beach or bay and give no distance to the village at all."
      lead="That matters on a Friday, when the beach road becomes the walking street. If the market on foot is why you are staying in Bophut, book one of the first two or ask the others how far the walk is."
    >
      <GuidePhoto {...photos.bophutFishermansVillage} />

      <Section title="In the village, by their own account">
        <PriceTable
          caption="Two hotels that place themselves in Fisherman’s Village"
          headers={["Hotel", "Where it says it is", "The walking street", "Size and setting"]}
          rows={[
            ["The Waterfront Hotel, Bophut", "“@ Fisherman’s Village”, with “fifteen rooms right beside the beach”", "“the very popular Friday Walking Street with its myriad of stalls, as well as the Wednesday Walking Street, are just a saunter away”", "Fifteen rooms; calls itself peaceful"],
            ["Eden Bungalows", "“in the heart of FISHERMAN VILLAGE BOPHUT … in a shopping district and only 20 meters from the BOPHUT beach”", "“Every Friday, the whole area becomes the site of the Fisherman’s Village Walking Street market”", "Bungalows in a tropical garden"],
          ]}
        />
      </Section>

      <Section title="On Bophut beach, distance to the village not stated">
        <PriceTable
          caption="Four Bophut beach hotels"
          headers={["Hotel", "Where it says it is", "After dark on site", "Also stated"]}
          rows={[
            ["Hansar Samui", "101/28 Moo 1, Bophut; its pool is “just a few steps from the beach”", "H Bistro serves dinner 18.00 to 23.00, last order 22.30; Chill Bar opens daily 1:00 P.M. to 10:00 P.M.", "A 15 by 30 metre infinity pool"],
            ["Zazen Boutique Resort & Spa", "“Nestled in the sunrise beach of Bophut Bay”; 177 Moo 1, Bophut", "A new beach club, The Club by Zazen; no hours on the page read", "Opened in 2000"],
            ["Bandara Spa Resort & Pool Villas", "“set directly on the pristine white sand beachfront location of the idyllic BOPHUT BEACH”; 178/2 Moo 1", "Not stated", "168 rooms and suites"],
            ["Bo Phut Resort & Spa", "“in the northern tip of the island, approximately 7.5 km. from Samui International Airport”", "Its Thai restaurant, Krua Bophut, is in Fisherman’s Village", "—"],
          ]}
        />
        <p className="mt-3">
          Hansar, Zazen and Bandara all give addresses in Moo 1, Bophut. That tells you they are in
          the same village district, not how long the walk to the walking street is; none of the
          three says.
        </p>
      </Section>

      <Section title="The walking street: what is agreed and what is not">
        <Bullets>
          <li><strong>Friday is certain.</strong> Both village hotels, Amari on Chaweng (“visit Fisherman’s Village in Bophut on a Friday evening”) and newspaper reports going back to 2013 all name Friday.</li>
          <li><strong>Other nights are not.</strong> The Waterfront mentions a Wednesday walking street as well. A 2023 Bangkok Post feature described a food market on Monday, Wednesday and Friday. No official page confirms the extra nights or gives hours.</li>
          <li><strong>What it is like.</strong> In January 2023 The Nation counted more than 100 street vendors along a one-kilometre walking street on the coast.</li>
        </Bullets>
        <p className="mt-3">
          This site’s <A href="/koh-samui/where-to-stay/">Koh Samui where-to-stay page</A> gives the
          hours two hotel groups publish for the market.
        </p>
      </Section>

      <Section title="Bophut or Chaweng">
        <Bullets>
          <li>Bophut’s evening is the market, dinner and a hotel bar. The latest on-site hour any of these six publishes is Hansar’s restaurant, to 23:00.</li>
          <li>Chaweng is where the beach clubs and the 3 am bar are: see <A href="/koh-samui/chaweng-nightlife/">Chaweng nightlife by the clock</A> and <A href="/koh-samui/chaweng-hotels/">Chaweng hotels</A>.</li>
          <li>Staying in Bophut and going to Chaweng for one night means a taxi both ways. We found no official fare to quote; agree it before you get in.</li>
        </Bullets>
      </Section>

      <Section title="What we left out, and why">
        <Bullets>
          <li>Room prices, which we did not check.</li>
          <li>Anantara Bophut and the former Peace Resort: their sites would not open.</li>
          <li>Walking times. No hotel here gives one, and nobody here has walked them.</li>
        </Bullets>
      </Section>

      <StayNearby label="Search Koh Samui hotels" link="hotelKohSamui">
        <p>The button searches the whole island, including Bophut, not one of the six above.</p>
      </StayNearby>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://www.thewaterfrontbophut.com/", label: "The Waterfront Hotel, Bophut", note: "“has fifteen rooms right beside the beach”; “the very popular Friday Walking Street with its myriad of stalls, as well as the Wednesday Walking Street, are just a saunter away”." },
          { href: "https://www.edenbungalows.com/", label: "Eden Bungalows", note: "“located in the heart of FISHERMAN VILLAGE BOPHUT in KOH SAMUI, in a shopping district and only 20 meters from the BOPHUT beach”; “Every Friday, the whole area becomes the site of the Fisherman’s Village Walking Street market”." },
          { href: "https://www.hansarsamui.com/dining/", label: "Hansar Samui: home and dining pages", note: "“Dinner: 18.00 - 23.00 (Last order at 22.30)”; “Chill Bar Open Daily: 1:00 P.M. - 10:00 P.M.”; the pool “just a few steps from the beach”; the address." },
          { href: "https://samuizazen.com/", label: "Zazen Boutique Resort & Spa", note: "“Nestled in the sunrise beach of Bophut Bay”; “our new beach club, The Club by Zazen”; “Zazen was born in 2000”." },
          { href: "https://www.bandaragroup.com/bandara-samui-resort/", label: "Bandara Spa Resort & Pool Villas, Samui", note: "“set directly on the pristine white sand beachfront location of the idyllic BOPHUT BEACH in KOH SAMUI offering 168 cozily appointed guestrooms and suites”; the address." },
          { href: "https://www.bophutresort.com/", label: "Bo Phut Resort & Spa", note: "“approximately 7.5 km. from Samui International Airport”; “Krua Bophut … located in the beautiful Fisherman Village”." },
          { href: "https://www.amari.com/koh-samui", label: "Amari Koh Samui", note: "“visit Fisherman’s Village in Bophut on a Friday evening, when the area comes alive with colourful street stalls”." },
          { href: "https://www.nationthailand.com/thailand/tourism/40023899", label: "The Nation (11 January 2023)", note: "“more than 100 street vendors that line the 1-kilometre walking street on Samui’s coastline”." },
          { href: "https://www.nationthailand.com/life/30217998", label: "The Nation (25 October 2013)", note: "Walking streets by day of the week, with “Bophut on Friday”." },
          { href: "https://www.bangkokpost.com/life/travel/2586965/koh-samui-reinvented-one-of-thailands-best-holiday-islands-evolves-to-cater-for-gen-z-and-digital-nomads-heres-what-is-new", label: "Bangkok Post (7 June 2023)", note: "A food market at Fisherman’s Village every Monday, Wednesday and Friday." },
        ]}
      >
        <p>
          The photo, from about 2013, shows the village’s beachfront buildings, not one of the hotels
          and not the market. We found no night photo of the walking street with a licence we can use.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Which hotels are in Fisherman’s Village, Koh Samui?", a: "Of the six we read, The Waterfront Hotel and Eden Bungalows say so themselves. Hansar, Zazen, Bandara and Bo Phut Resort describe themselves as on Bophut beach or bay and give no distance to the village." },
          { q: "Which night is the Fisherman’s Village walking street?", a: "Friday, on every source we read. One hotel also mentions Wednesday and a 2023 newspaper feature mentions Monday and Wednesday; no official page confirms those." },
          { q: "Is Bophut good for nightlife?", a: "For a market evening and dinner, yes. For beach clubs and late bars you go to Chaweng; the latest on-site hour these Bophut hotels publish is 23:00." },
          { q: "How far is Bophut from Samui airport?", a: "Bo Phut Resort & Spa gives approximately 7.5 km. The other hotels here state no distance on the pages we read." },
        ]}
      />

      <Related
        links={[
          { href: "/koh-samui/where-to-stay/", label: "Koh Samui where to stay" },
          { href: "/koh-samui/chaweng-hotels/", label: "Chaweng hotels" },
          { href: "/koh-samui/chaweng-nightlife/", label: "Chaweng nightlife by the clock" },
          { href: "/koh-phangan/full-moon-party-ferries/", label: "Samui to the Full Moon Party" },
        ]}
      />
    </PageShell>
  );
}
