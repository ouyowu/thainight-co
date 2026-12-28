import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Mahanakhon SkyWalk Tickets: Day Price vs Sunset Price",
  "King Power Mahanakhon’s own ticket prices by time of day, opening hours, what is on each floor and how to get there, with what the page leaves unsaid.",
  "/bangkok/mahanakhon-skywalk/",
);

export default function MahanakhonSkywalkPage() {
  return (
    <PageShell
      path="/bangkok/mahanakhon-skywalk/"
      title="Mahanakhon SkyWalk Tickets: Day Price vs Sunset Price"
      opening="The operator’s page lists two adult prices: 1,000 THB for entry from 10:00 to 15:30, and 1,200 THB from 15:30 to 19:00. So the sunset slot costs 200 THB more than a daytime visit. The deck is open daily from 10:00 to midnight, with last access at 23:00. The page gives no price for entry after 19:00, so check the ticket screen if you plan to come for the night view only."
    >
      <GuidePhoto {...photos.mahanakhonRooftop} />

      <Section title="Ticket prices">
        <PriceTable
          caption="Mahanakhon SkyWalk admission, from the operator’s page"
          headers={["Ticket", "10:00–15:30", "15:30–19:00"]}
          rows={[
            ["Adult", "1,000 THB", "1,200 THB"],
            ["Child (8–12) or senior (over 60)", "500 THB", "600 THB"],
          ]}
        />
        <p className="text-sm text-muted">
          Read on 26 December 2026. The ticket covers the indoor deck on the 74th floor and the
          outdoor deck on the 78th. The same page also shows a “THB 500 – 1,000” range in its
          summary box. It does not list a price for entry after 19:00, a price for children under
          8, or how long you may stay.
        </p>
      </Section>

      <Section title="Day ticket or sunset ticket">
        <Bullets>
          <li><strong>You want the view in daylight:</strong> enter before 15:30 for the lower price.</li>
          <li><strong>You want sunset and the lights coming on:</strong> that is the 15:30–19:00 slot. Look up the sunset time for your date and enter well before it.</li>
          <li><strong>You only want the city at night:</strong> the deck is open until midnight and last access is 23:00, but the operator’s page does not print a price for entry after 19:00. Check before you rely on a number.</li>
          <li><strong>A family:</strong> the 8–12 and over-60 price is half the adult one in both slots.</li>
        </Bullets>
        <p>
          The page does not say whether a ticket bought before 15:30 lets you stay through
          sunset. If that is your plan, ask at the counter on the 1st floor before you pay.
        </p>
      </Section>

      <Section title="What is on each floor">
        <Bullets>
          <li><strong>1st floor:</strong> lobby, entrance and ticket counter, then the lifts. The operator says they reach the 74th floor in under 50 seconds.</li>
          <li><strong>74th floor:</strong> the indoor observation deck, with a 360-degree view.</li>
          <li><strong>75th floor:</strong> mezzanine and the glass lift up.</li>
          <li><strong>78th floor:</strong> the outdoor rooftop. The glass floor is 63 square metres, 310 metres above the ground, and the highest point, The Peak, is at 314 metres.</li>
        </Bullets>
        <p>
          The rooftop is outdoors, so rain and wind decide how much of it you get. The operator’s
          page does not say what happens to your ticket in bad weather.
        </p>
      </Section>

      <Section title="Getting there">
        <Bullets>
          <li>Address: King Power Mahanakhon, 114 Narathiwas Ratchanakarin Road, Silom.</li>
          <li>BTS Chong Nonsi, exit 3.</li>
          <li>The operator says parking is limited.</li>
        </Bullets>
        <p>
          It sits in the same part of town as the Silom and Sathorn sky bars, so the deck before
          a drink is an easy pairing: <A href="/bangkok/rooftop-bars/">rooftop bars</A> and{" "}
          <A href="/bangkok/sky-bar/">Sky Bar</A>. The ride back:{" "}
          <A href="/bangkok/getting-around/">getting around at night</A>.
        </p>
      </Section>

      <StayNearby label="Search Bangkok hotels" link="hotelBangkok">
        <p>
          Silom and Sathorn put you a short ride from the tower and the sky bars. How the areas
          compare for a night out: <A href="/bangkok/where-to-stay/">where to stay in Bangkok</A>.
        </p>
      </StayNearby>

      <Sources
        checked="26 December 2026"
        items={[
          {
            href: "https://kingpowermahanakhon.co.th/skywalk/",
            label: "King Power Mahanakhon: Mahanakhon SkyWalk (operator’s page)",
            note: "Prices by time slot, ages for the child and senior ticket, opening hours and last access, the floors, the heights, the address and BTS exit.",
          },
        ]}
      >
        <p>
          Not on the operator’s page: a price after 19:00, how long a ticket lets you stay, and a
          bad-weather policy. We have no ticket link for the SkyWalk, so none is shown.
        </p>
      </Sources>

      <FaqList
        items={[
          {
            q: "How much is the Mahanakhon SkyWalk?",
            a: "On the operator’s page, adults pay 1,000 THB for entry from 10:00 to 15:30 and 1,200 THB from 15:30 to 19:00. Children aged 8–12 and seniors over 60 pay 500 THB and 600 THB.",
          },
          {
            q: "What time does the Mahanakhon SkyWalk close?",
            a: "It is open daily from 10:00 to midnight, with last access at 23:00.",
          },
          {
            q: "How high is the Mahanakhon SkyWalk?",
            a: "The glass floor is 310 metres above the ground and the highest point, The Peak, is at 314 metres, on the 78th floor.",
          },
          {
            q: "Which BTS station is Mahanakhon?",
            a: "Chong Nonsi, exit 3.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/sunset-times-rooftops/", label: "Sunset times and rooftop bars" },
          { href: "/bangkok/rooftop-bars/", label: "Rooftop bars" },
          { href: "/bangkok/sky-bar/", label: "Sky Bar dress code" },
          { href: "/bangkok/one-night-plan/", label: "One-night plans" },
          { href: "/bangkok/where-to-stay/", label: "Where to stay" },
        ]}
      />
    </PageShell>
  );
}
