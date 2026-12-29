import { Diagram } from "@/components/Diagram";
import { HourBars, hourBarsHeight, type HourRow } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { StayNearby } from "@/components/StayNearby";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Phuket Beach Clubs – Minimum Spend, Prices & Which to Choose",
  "Phuket beach clubs compared: hours and age rules from Catch, Café del Mar and Carpe Diem, what a daybed costs, and which club suits your evening.",
  "/phuket/beach-clubs/",
);

const hours: HourRow[] = [
  { name: "Catch Beach Club, Bang Tao", from: 7.5, to: 24, label: "7:30–24:00" },
  { name: "Café del Mar, Kamala", from: 11, to: 24, label: "11:00–24:00" },
  { name: "Café del Mar Clubroom", from: 22, to: 26, label: "Wed–Sun, 22:00–late", tone: "red" },
  { name: "Carpe Diem, Bang Tao", from: 11, to: 24, label: "11:00–24:00" },
];

export default function PhuketBeachClubsPage() {
  return (
    <PageShell
      path="/phuket/beach-clubs/"
      title="Phuket Beach Clubs – Minimum Spend & Prices"
      lead="Most Phuket beach clubs charge no entry but set a minimum spend for daybeds and sunbeds, credited to food and drinks. Cocktails run about 300–500 THB. Three of the big ones publish their hours: Catch, Café del Mar and Carpe Diem all close at midnight."
    >
      <Section title="Opening hours, from the clubs’ own sites">
        <Diagram
          title="Phuket beach club hours"
          desc="On a clock from 7:00 to 02:00. Catch Beach Club, Bang Tao: daily 7:30 to midnight. Café del Mar, Kamala: daily 11:00 to midnight. Café del Mar’s Clubroom: Wednesday to Sunday from 22:00 until late. Carpe Diem, Bang Tao: daily 11:00 to midnight."
          height={hourBarsHeight(hours)}
          caption="Only the Clubroom runs on after midnight. “Late” is the club’s word, so the end of that bar is open."
        >
          <HourBars from={7} to={27} step={5} rows={hours} />
        </Diagram>
        <Bullets>
          <li><strong>Catch</strong> sells a day pass for 11:00 to 18:00, a Friday barbecue from 19:00 to 22:00 and a Sunday brunch from 12:00 to 15:00.</li>
          <li><strong>Café del Mar</strong> takes last orders for food and drinks at 23:30. On big DJ days, read the event page first.</li>
          <li><strong>Carpe Diem</strong> has age limits: 12 and over in the restaurant, 15 and over by the pool and on the beach beds.</li>
        </Bullets>
      </Section>

      <Section title="What a bed costs">
        <PriceTable
          caption="Phuket beach clubs: daybed cost and how sure we are of it"
          headers={["Club", "Area", "Bed or minimum spend (THB)", "Where the figure is from"]}
          rows={[
            ["Carpe Diem", "Bang Tao", "3,000–6,000 per guest, part of it back as food and drink credit", "The club, on our minimum-spend page"],
            ["Catch Beach Club", "Bang Tao", "about 6,000–8,000", "Visitor reports, October 2026"],
            ["Café del Mar", "Kamala", "about 3,000–5,000", "Visitor reports, October 2026; others vary widely"],
            ["XANA Beach Club", "Bang Tao (Angsana)", "about 2,500–4,000", "Visitor reports, October 2026"],
          ]}
        />
        <p>
          Minimum spends are usually per daybed or group, and rise at weekends, on holidays and on event days. Get the figure in writing when you
          book. <A href="/thailand/corkage-minimum-spend/">How minimum spend and “++” work</A>.
        </p>
        <p>
          An earlier version of this page listed Bimi Beach Club in Rawai with no minimum spend. We could not confirm either point: other listings
          put it on the Bang Tao side. We have taken it out until the club publishes details we can read.
        </p>
      </Section>

      <Section title="Which one for your evening">
        <PriceTable
          caption="Choosing a Phuket beach club"
          headers={["You want", "Go to", "Why"]}
          rows={[
            ["A whole day, breakfast to dinner", "Catch", "Opens at 7:30, and dinner orders run to 22:30"],
            ["Sunset, then a dance floor", "Café del Mar, Wednesday to Sunday", "The Clubroom opens at 22:00 in the same place"],
            ["A long lunch and a pool", "Carpe Diem", "Restaurant tables need no deposit; beds are prepaid"],
            ["A beach day with small children", "Not Carpe Diem’s pool", "It is 15 and over; ask the others before you book"],
            ["Clubs until 4 am", "Bangla Road afterwards", "Most beach clubs stop at midnight"],
          ]}
        />
      </Section>

      <Section title="Tips">
        <Bullets>
          <li>Book daybeds ahead for weekends and sunset; bar seats are often walk-in.</li>
          <li>Check whether the minimum spend includes service charge and VAT.</li>
          <li>Plan transport back: west-coast clubs are 20–40 minutes from Patong by Grab, and many people leave at midnight.</li>
          <li>Go late afternoon for sunset, then dinner, then Bangla Road if you still have energy.</li>
        </Bullets>
      </Section>

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.catchbeachclub.com/", label: "Catch Beach Club", note: "Daily hours, day pass, Friday barbecue and Sunday brunch." },
          { href: "https://phuket.cafedelmar.com/", label: "Café del Mar Phuket", note: "Daily hours, last orders and the Clubroom’s days." },
          { href: "https://carpediemphuket.com/", label: "Carpe Diem Beach Club", note: "Hours, age limits, deposits and prepaid beds." },
        ]}
      >
        <p>Not confirmed: XANA’s hours, any minimum spend except Carpe Diem’s, and current cocktail prices. The clubs do not publish them where we could read them.</p>
      </Sources>

      <FaqList
        items={[
          { q: "Do Phuket beach clubs charge entry?", a: "Most don’t charge entry; they set a minimum spend for daybeds or sunbeds that goes toward food and drinks." },
          { q: "Which Phuket beach club is cheapest?", a: "Of the big clubs, XANA was reported at the lower end, about 2,500–4,000 THB per bed, in October 2026. A restaurant table at Carpe Diem needs no deposit, so lunch can cost less than a bed." },
          { q: "What time do Phuket beach clubs close?", a: "Catch, Café del Mar and Carpe Diem all list midnight. Café del Mar’s Clubroom opens at 22:00 from Wednesday to Sunday and runs late." },
          { q: "Are children allowed at Phuket beach clubs?", a: "It depends on the club. Carpe Diem sets 12 and over for the restaurant and 15 and over for the pool and beach beds. Ask the others before you book." },
        ]}
      />

      <Related
        links={[
          { href: "/phuket/", label: "Phuket nightlife" },
          { href: "/phuket/bangla-road/", label: "Bangla Road" },
          { href: "/phuket/night-markets/", label: "Night markets" },
        ]}
      />

      <StayNearby label="Hotels in Phuket" link="hotelPhuket">
        <p className="mt-2">
          Staying in Bang Tao or Kamala puts the big beach clubs close by. Four hotels on the beach:{" "}
          <A href="/phuket/bang-tao-hotels/">Bang Tao hotels</A>.
        </p>
      </StayNearby>
    </PageShell>
  );
}
