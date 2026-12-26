import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Cabaret Show Seats in Thailand: Is VIP Worth the Extra?",
  "What the dearer seats add at Calypso, Alcazar and Tiffany’s, from the operators’ own pages where they publish it, and how much more each step costs.",
  "/thailand/cabaret-seats/",
);

export default function CabaretSeatsPage() {
  return (
    <PageShell
      path="/thailand/cabaret-seats/"
      title="Cabaret Show Seats: Is VIP Worth the Extra?"
      opening="Usually the middle seat is the one to buy. At Calypso in Bangkok, the 1,700 THB Premium seat is the first tier that guarantees an unobstructed view and gives you a table for two; VIP at 2,200 THB adds being closest to the stage. At Alcazar in Pattaya, the only ticket on the operator’s own site is the 1,800 THB VVIP, which bundles a drink, a snack and unlimited photos. At Tiffany’s, the listed regular prices more than double from the cheapest seat to the dearest."
    >
      <GuidePhoto {...photos.cabaret} />

      <Section title="Calypso, Bangkok: three tiers">
        <PriceTable
          caption="Calypso Cabaret seats, from the operator’s site"
          headers={["Seat", "Price (THB)", "What the operator says you get"]}
          rows={[
            ["Standard", "900", "A shared table for up to five. Some seats may have another guest in front"],
            ["Premium", "1,700", "A private table for two, lounge armchairs, central position, guaranteed unobstructed view. 32 seats a show"],
            ["VIP", "2,200", "A private table for two, wingback chairs, front and centre at stage eye level. 12 seats a show"],
          ]}
        />
        <Bullets>
          <li>Standard to Premium is 800 THB more per person. What it buys is the clear view and your own table.</li>
          <li>Premium to VIP is 500 THB more. What it buys is distance: the closest seats in the room.</li>
          <li>For two people, moving from Standard to Premium costs 1,600 THB in all. If the view matters to you, that is the step that changes the evening.</li>
        </Bullets>
        <p>
          Show times and how to get there: <A href="/bangkok/calypso-cabaret/">Calypso Cabaret</A>.
        </p>
      </Section>

      <Section title="Alcazar, Pattaya: one ticket on its own site">
        <p>
          The operator’s site lists a single ticket, the VVIP Experience at 1,800 THB: the best
          seating area, a snack and a drink, a meet and greet, unlimited photos with performers
          and a souvenir. It says there are 24 of these seats.
        </p>
        <p>
          Ticket sellers list cheaper seats, and the operator’s site does not say what photos cost
          with them. If you plan to take photos with several performers anyway, compare the
          cheaper ticket plus photos against 1,800 THB before you decide. Details:{" "}
          <A href="/pattaya/alcazar-show/">Alcazar Show</A>.
        </p>
      </Section>

      <Section title="Tiffany’s, Pattaya: four tiers">
        <PriceTable
          caption="Tiffany’s Show regular prices, from a bank promotion page"
          headers={["Seat", "Regular price (THB)", "Step up from the tier below"]}
          rows={[
            ["Mezzanine", "1,200", ""],
            ["VIP Silver", "2,200", "+1,000"],
            ["VIP Gold", "2,400", "+200"],
            ["VIP Diamond", "2,800", "+400"],
          ]}
        />
        <p>
          The big jump is from the mezzanine to the main floor. Once you are paying for VIP
          Silver, Gold is only 200 THB more. These are regular prices from a bank’s promotion
          page, not from the theatre, and online sellers often charge less, so compare the same
          tier across sellers before you compare tiers. We could not read the theatre’s own
          description of where each tier sits. Details:{" "}
          <A href="/pattaya/tiffany-show/">Tiffany’s Show</A>.
        </p>
      </Section>

      <Section title="A way to decide">
        <Bullets>
          <li><strong>You mainly want to see the show once:</strong> the cheapest seat gets you in, and the costumes and big numbers are the same from any seat.</li>
          <li><strong>You are short, or travelling with children:</strong> pay for a guaranteed clear view where one is offered, as at Calypso.</li>
          <li><strong>You want photos with the cast:</strong> check what they cost first. Calypso says they are free with every ticket; Alcazar includes them only in the VVIP it lists.</li>
          <li><strong>It is a special night for two:</strong> a private table is what the money buys at Calypso; closeness is the last 500 THB.</li>
        </Bullets>
      </Section>

      <BookingBox
        title="See what tickets are on sale"
        items={[
          { label: "Calypso Cabaret, Bangkok", link: "cabaretBangkok" },
          { label: "Tiffany’s Show, Pattaya", link: "cabaretPattaya" },
          { label: "Alcazar Show, Pattaya", link: "alcazarPattaya" },
        ]}
      />

      <Sources
        checked="26 December 2026"
        items={[
          {
            href: "https://calypsocabaret.com/",
            label: "Calypso Cabaret (operator’s site)",
            note: "The three seats, their prices, what each includes, the seats per show, and that photos with the cast are free.",
          },
          {
            href: "https://www.alcazarthailand.com/",
            label: "Alcazar Show (operator’s site)",
            note: "VVIP Experience 1,800 THB and what it includes; 24 VVIP seats.",
          },
          {
            href: "https://www.ktc.co.th/en/promotion/travel/attractions/tiffany-show-pattaya",
            label: "KTC: Tiffany’s Show Pattaya promotion (bank page, not the theatre)",
            note: "Regular prices for the four tiers. The promotion itself ended on 31 October 2026.",
          },
        ]}
      >
        <p>
          Not found on an official page: Tiffany’s own prices and seat positions, and Alcazar’s
          cheaper tickets. The step-up figures are arithmetic on the prices above.
        </p>
      </Sources>

      <FaqList
        items={[
          {
            q: "Is VIP worth it at Calypso Cabaret?",
            a: "Premium at 1,700 THB is the tier that adds a guaranteed unobstructed view and a private table for two. VIP at 2,200 THB adds the closest seats, 12 a show. Standard at 900 THB is a shared table and may have someone in front.",
          },
          {
            q: "What does the Alcazar VVIP ticket include?",
            a: "On the operator’s site: the best seating area, a snack and a drink, a meet and greet, unlimited photos with performers and a souvenir, for 1,800 THB.",
          },
          {
            q: "Which Tiffany’s Show seat is the best value?",
            a: "On the regular prices a bank page lists, the jump from Mezzanine (1,200 THB) to VIP Silver (2,200 THB) is the big one, and VIP Gold is only 200 THB above Silver. Sellers’ prices differ, so compare the same tier first.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/calypso-vs-golden-dome/", label: "Calypso vs Golden Dome" },
          { href: "/pattaya/cabaret-shows/", label: "Tiffany’s vs Alcazar" },
          { href: "/phuket/simon-cabaret/", label: "Simon Cabaret, Phuket" },
          { href: "/bangkok/calypso-cabaret/", label: "Calypso Cabaret tickets" },
        ]}
      />
    </PageShell>
  );
}
