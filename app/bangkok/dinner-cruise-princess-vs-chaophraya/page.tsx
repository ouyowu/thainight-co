import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Chao Phraya Princess vs Chaophraya Cruise: Two Dinner Boats",
  "Two Bangkok dinner cruises compared from their own websites: where each leaves from, when, what is included, the booking rules, and what neither site tells you.",
  "/bangkok/dinner-cruise-princess-vs-chaophraya/",
);

export default function PrincessVsChaophrayaPage() {
  return (
    <PageShell
      path="/bangkok/dinner-cruise-princess-vs-chaophraya/"
      title="Chao Phraya Princess vs Chaophraya Cruise"
      opening="The names are nearly the same and the boats are not. Chao Phraya Princess leaves from ICONSIAM, lists its dinner programme as 19:30 to 21:30, and advertises 1,200 THB on its own site. Chaophraya Cruise leaves from Asiatique, sails 19:15 to 21:15 after a check-in that closes at 18:45, and prints no price on its site. Pick by which pier is on your side of the river, then read the booking rules: the Princess says a reservation cannot be refunded, cancelled or changed."
    >
      <GuidePhoto {...photos.asiatiqueWheel} />

      <Section title="Side by side">
        <PriceTable
          caption="Two dinner cruises, from each operator’s own site"
          headers={["", "Chao Phraya Princess", "Chaophraya Cruise"]}
          rows={[
            ["Leaves from", "ICONSIAM Pier 4 (international buffet)", "Asiatique The Riverfront, Pier 1"],
            ["Time on its site", "Dinner programme 19:30–21:30", "Check-in 17:30–18:45, cruising 19:15–21:15"],
            ["Where you check in", "Not stated on the pages we read", "Its counter in Warehouse 3 at Asiatique"],
            ["Food", "International buffet; a separate Indian buffet programme", "Thai and international buffet, desserts, coffee or tea"],
            ["Entertainment", "Not read on the pages we could open", "Live music with singers and a Thai greeting dance"],
            ["Price on its own site", "Adult (over 10) 1,200 THB, shown as a promotion from 1,900; child 4–10 950 THB; under 4 free", "None"],
            ["Booking rules", "Non-refundable; cannot be cancelled or changed", "Not stated"],
            ["Boats", "Not stated on the pages we read", "Two: 500 and 290 passengers, an air-conditioned lower deck and an open upper deck"],
          ]}
        />
        <p className="text-sm text-muted">
          Read from the two operators’ sites on 26 December 2026. The Princess’s Indian buffet
          programme leaves from a different pier, at Charoen Nakhon Soi 61.
        </p>
      </Section>

      <Section title="Choose by pier">
        <Bullets>
          <li><strong>You are near ICONSIAM, or want to shop there first:</strong> the Princess.</li>
          <li><strong>You want the night market and the Ferris wheel in the same evening:</strong> Chaophraya Cruise. It leaves from Asiatique itself and returns at 21:15, while the site is open until midnight.</li>
          <li><strong>You want to see Calypso Cabaret too:</strong> not on the same night as the boat from Asiatique. The times collide: <A href="/bangkok/asiatique-evening/">an evening at Asiatique</A>.</li>
        </Bullets>
      </Section>

      <Section title="Before you pay">
        <Bullets>
          <li><strong>The Princess does not refund.</strong> Its reservation page says the booking is non-refundable and cannot be cancelled or changed. Fix your date before you book. Same-day bookings close online at 16:00; after that it is by phone.</li>
          <li><strong>Say which programme you want.</strong> The Princess’s form defaults an international buffet booking to ICONSIAM Pier 4 and an Indian buffet booking to Charoen Nakhon Soi 61. Turning up at the wrong pier is the easy mistake.</li>
          <li><strong>Chaophraya Cruise closes check-in at 18:45.</strong> That is half an hour before it sails, so do not plan to arrive at 19:10.</li>
          <li><strong>Its price is not on its site.</strong> Whatever a ticket site shows you for Chaophraya Cruise, we could not check it against the operator.</li>
        </Bullets>
        <p>
          Other boats on the river, with walk-in price ranges we have not been able to confirm
          with their operators, are on the <A href="/bangkok/dinner-cruise/">dinner cruise</A>{" "}
          page.
        </p>
      </Section>

      <BookingBox
        title="See what cruises are on sale"
        items={[{ label: "Chao Phraya dinner cruises", link: "dinnerCruise" }]}
      />

      <Section title="Getting to the piers">
        <p>
          For Asiatique, Calypso Cabaret’s directions are the ones we could read: BTS Saphan
          Taksin, exit 2, then the free Asiatique shuttle boat from Sathorn Pier, about 10
          minutes. We did not read directions to ICONSIAM Pier 4 on the Princess’s site. The ride
          back afterwards: <A href="/bangkok/taxi-fare/">Bangkok taxi fares</A> and{" "}
          <A href="/bangkok/getting-around/">getting around at night</A>.
        </p>
      </Section>

      <Sources
        checked="26 December 2026"
        items={[
          {
            href: "https://www.chaophrayaprincess.com/",
            label: "Chao Phraya Princess (operator’s site)",
            note: "The promotion banner: THB 1,900 to THB 1,200.",
          },
          {
            href: "https://www.chaophrayaprincess.com/reservations.php",
            label: "Chao Phraya Princess: reservations",
            note: "Dinner programme 19.30–21.30; international buffet from ICONSIAM Pier 4, Indian buffet from Charoen Nakhon Pier Soi 61; adult, child and under-4 prices on the form; same-day online booking until 16:00; non-refundable, cannot be cancelled or changed.",
          },
          {
            href: "https://www.chaophrayacruise.com/",
            label: "Chaophraya Cruise (operator’s site)",
            note: "Check-in 17:30–18:45 at its counter in Warehouse 3; cruising 19:15–21:15 from Asiatique Pier 1; the buffet, music and dance; the two boats; no price shown.",
          },
          {
            href: "https://www.asiatiquethailand.com/",
            label: "Asiatique The Riverfront (official site)",
            note: "Open every day from 11:00 to 00:00.",
          },
        ]}
      >
        <p>
          Not found on the pages we could open: Chaophraya Cruise’s price, and either boat’s
          route. The link above
          opens a list of cruises on a ticket site, not one of these two boats.
        </p>
      </Sources>

      <FaqList
        items={[
          {
            q: "Are Chao Phraya Princess and Chaophraya Cruise the same?",
            a: "No. They are two operators. Chao Phraya Princess leaves from ICONSIAM Pier 4; Chaophraya Cruise leaves from Asiatique Pier 1.",
          },
          {
            q: "How much is the Chao Phraya Princess dinner cruise?",
            a: "Its own site advertises 1,200 THB for adults, shown as a promotion from 1,900 THB, and its reservation form lists 950 THB for children aged 4–10, with under-4s free.",
          },
          {
            q: "What time does the Chaophraya Cruise dinner cruise leave?",
            a: "Its site gives check-in from 17:30 to 18:45 at Asiatique and cruising from 19:15 to 21:15.",
          },
          {
            q: "Can I cancel a Chao Phraya Princess booking?",
            a: "Its reservation page says no: the booking is non-refundable and cannot be cancelled or changed.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/dinner-cruise/", label: "Dinner cruise prices" },
          { href: "/bangkok/asiatique-evening/", label: "An evening at Asiatique" },
          { href: "/bangkok/calypso-cabaret/", label: "Calypso Cabaret tickets" },
          { href: "/bangkok/night-activities/", label: "Bangkok night activities" },
        ]}
      />
    </PageShell>
  );
}
