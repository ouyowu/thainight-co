import { BookingBox } from "@/components/BookingBox";
import { Diagram } from "@/components/Diagram";
import { Evening, eveningHeight, type EveningStep } from "@/components/DiagramParts";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, LinkList, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Pattaya Nightlife First-Timer Guide",
  "First night in Pattaya: cabaret show, Walking Street, Tree Town and Soi Buakhao compared, with current prices and practical rules for 2026.",
  "/pattaya/first-timer/",
);

const evening: EveningStep[] = [
  { time: "18:00", title: "Early cabaret slot", note: ["Tiffany’s 18:00, 19:30 or 21:00.", "Alcazar 17:00, 18:30 or 20:00."], tone: "yellow" },
  { time: "20:00", title: "Baht bus south, 15 baht", note: ["Second Road runs north only. Walk one", "block to Beach Road for the bus south."], tone: "green" },
  { time: "20:30", title: "Dinner", note: ["Seafood near Walking Street, or", "street food on Soi Buakhao"] },
  { time: "22:00", title: "Walking Street", note: ["No cars at night. Walk the whole street", "once, then choose a bar."], tone: "yellow" },
  { time: "00:00", title: "Shops and restaurants stop", note: ["selling alcohol"], tone: "red" },
  { time: "04:00", title: "Latest a licensed club may close", note: ["Many close earlier. The baht bus thins", "out after midnight, so plan a Grab."], tone: "red" },
];

export default function PattayaFirstTimerPage() {
  return (
    <PageShell path="/pattaya/first-timer/" title="Pattaya Nightlife First-Timer Guide">
      <Section title="Quick answer">
        <p>
          Classic first night: a cabaret show at 18:00 or 19:30, dinner, then Walking Street from
          about 22:00 for the neon, clubs and live music. Want cheaper and more relaxed → Tree Town
          and Soi Buakhao. Many people do one of each over two nights.
        </p>
      </Section>

      <Section title="Main areas compared">
        <PriceTable
          caption="Main areas compared"
          headers={["Area", "Peak hours", "Style", "Cost"]}
          rows={[
            ["Walking Street", "21:30–02:00", "Clubs, live music, spectacle", "Higher"],
            ["Tree Town", "18:00–late", "Open-air bars, bands, food", "Lower"],
            ["Soi Buakhao", "19:00–late", "Beer bars, street food", "Lower"],
            ["Beach Road", "Sunset–late", "Seafront bars, promenade", "Mid"],
          ]}
        />
      </Section>

      <Section title="Recommended first night plan">
        <Diagram
          title="Your first night in Pattaya, hour by hour"
          desc="18:00: Early cabaret slot. Tiffany’s 18:00, 19:30 or 21:00. Alcazar 17:00, 18:30 or 20:00. 20:00: Baht bus south, 15 baht. Second Road runs north only. Walk one block to Beach Road for the bus south. 20:30: Dinner. Seafood near Walking Street, or street food on Soi Buakhao. 22:00: Walking Street. No cars at night. Walk the whole street once, then choose a bar. 00:00: Shops and restaurants stop. selling alcohol. 04:00: Latest a licensed club may close. Many close earlier. The baht bus thins out after midnight, so plan a Grab."
          height={eveningHeight(evening)}
          caption="The plan is our suggestion. Show times, the fare and the rules were read on 29 December 2026."
        >
          <Evening steps={evening} />
        </Diagram>
        <ol className="list-decimal space-y-1 pl-5">
          <li>Book a <A href="/pattaya/cabaret-shows/">cabaret show</A> for the early slot. The theatres are on Second Road, about 35 minutes on foot from Walking Street, so take a baht bus from Beach Road</li>
          <li>Dinner — seafood near Walking Street or street food on Soi Buakhao</li>
          <li>Walking Street around 22:00; walk the full length once before sitting</li>
          <li>Pick one live-music bar, then a club if you still want to</li>
          <li>Decide your spend before you start</li>
        </ol>
      </Section>

      <Section title="2026 price range">
        <PriceTable
          caption="2026 price range"
          headers={["Item", "Typical price"]}
          rows={[
            ["Beer, open beer bar", "60–130 THB"],
            ["Beer, Walking Street bar or club", "150–250 THB"],
            ["Cocktail, club", "250–400 THB"],
            ["Baht bus ride on a fixed route", "15 THB per person up to 10 km, 20 THB at most"],
          ]}
        />
        <p>
          More: <A href="/prices/">prices</A> · <A href="/budgets/">budget bands</A>.
        </p>
      </Section>

      <BookingBox
        items={[
          { label: "Cabaret show tickets", link: "cabaretPattaya" },
          { label: "Bangkok → Pattaya transfer", link: "transferBangkokPattaya" },
          { label: "Hotels near Walking Street", link: "hotelWalkingStreet" },
        ]}
      />

      <Section title="Simple rules">
        <Bullets>
          <li>Walk the street first, sit second</li>
          <li>Check the menu price before ordering; keep your bill tab in view</li>
          <li>Keep small notes (100s and 50s)</li>
          <li>Ignore touts offering “free shows” off the main street</li>
        </Bullets>
      </Section>

      <Section title="Where to stay">
        <p>
          Central Pattaya near Beach Road or Walking Street cuts transport friction. See{" "}
          <A href="/pattaya/hotels-walking-street/">where to stay for nightlife</A>.
        </p>
      </Section>

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.ktc.co.th/en/promotion/travel/attractions/tiffany-show-pattaya", label: "KTC: Tiffany’s Show promotion (bank page)", note: "Daily shows at 18:00, 19:30 and 21:00." },
          { href: "https://www.pelago.com/en-SG/activity/pp0u2-alcazar-cabaret-show-tickets-pattaya/", label: "Pelago: Alcazar tickets", note: "Shows on sale at 17:00, 18:30 and 20:00." },
          { href: "https://www.pattayamail.com/?p=544173", label: "Pattaya Mail, 16 April 2026", note: "15 THB for 1 to 10 km, 20 THB at most, from 10 April 2026." },
          { href: "https://nationthailand.com/thailand/general/40033866", label: "The Nation, 16 December 2023", note: "Registered venues in Bangkok, Phuket, Chon Buri, Chiang Mai and Koh Samui may open until 4 am." },
          { href: "https://www.tatnews.org/2026/05/alcohol-sales-and-consumption-rules-updated-in-thailand/", label: "Tourism Authority of Thailand, 29 May 2026", note: "General alcohol sales from 11:00 to 24:00; some venues have their own conditions." },
          { href: "https://www.openstreetmap.org/copyright", label: "OpenStreetMap contributors", note: "One-way directions of Beach Road and Second Road, and the walking distance from the theatres." },
        ]}
      />

      <Section title="Next steps">
        <LinkList
          links={[
            { href: "/pattaya/one-night-plan/", label: "One-night plans" },
            { href: "/pattaya/areas/walking-street/", label: "Walking Street guide" },
            { href: "/pattaya/areas/tree-town/", label: "Tree Town" },
            { href: "/pattaya/night-activities/", label: "Muay Thai, markets and other night activities" },
            { href: "/pattaya/getting-around/", label: "Getting around" },
            { href: "/pattaya/faq/", label: "FAQ" },
            { href: "/scams/", label: "Scams to avoid" },
          ]}
        />
      </Section>
    </PageShell>
  );
}
