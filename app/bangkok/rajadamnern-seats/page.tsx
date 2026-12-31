import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Rajadamnern Stadium Seats: Which Tier for a First Fight",
  "The six seat tiers at Rajadamnern Stadium as the stadium describes them, who each one suits, how tickets work, and how to get there.",
  "/bangkok/rajadamnern-seats/",
);

export default function RajadamnernSeatsPage() {
  return (
    <PageShell
      path="/bangkok/rajadamnern-seats/"
      title="Rajadamnern Stadium Seats: Which Tier to Book"
      opening="For a first Muay Thai night, Club Class is the tier the stadium itself points first-timers and families to: a clear view of the whole ring and an easy walk to food and drink. Ringside puts you closest to the fighters. 2nd Class sits you beside the local betting crowd, and 3rd Class is open seating at the top. Prices are not printed on the stadium’s seat page; they show for each event on its booking page."
    >
      <GuidePhoto {...photos.rajadamnernStadium} />

      <Section title="The six tiers, from the balcony to the top row">
        <PriceTable
          caption="Rajadamnern Stadium seat tiers, as described on the stadium’s own seat page"
          headers={["Tier", "What the stadium says you get", "Who it suits"]}
          rows={[
            [
              "Superior Panoramic Balcony",
              "Saturday (RWS) cards only; 15 seats; inside the VIP Lounge on a higher level; food and snacks, beer and soft drinks included; private bar",
              "A big Saturday night with everything included",
            ],
            [
              "VIP Lounge",
              "Balcony, pair and sofa seats; unlimited soft drinks; spirits for sale; private bar",
              "Comfort and space over being close",
            ],
            ["Ringside", "Closest to the ring and the live band; a chance to fist-bump fighters", "Wanting to be as near as possible"],
            ["Club Class", "Unobstructed view of the whole ring; easy access to the food and drink kiosk", "First-timers and families, in the stadium’s own words"],
            ["2nd Class", "View of the entire ring, next to the local betting crowd", "Watching the crowd as much as the fight"],
            ["3rd Class", "Sit anywhere at the highest point; 360-degree view", "Open seating and the view from the top"],
          ]}
        />
        <p className="text-sm text-muted">
          The VIP Lounge has balcony, pair, sofa and wing seats within it. The “who it suits”
          column is our reading of the stadium’s descriptions, apart from Club Class, where the
          wording is the stadium’s. The order is the order the stadium lists them in, not a
          price list.
        </p>
      </Section>

      <Section title="How to choose">
        <Bullets>
          <li><strong>First time, want to follow the fight:</strong> Club Class. You see the whole ring, and it is the tier the stadium names for first-timers.</li>
          <li><strong>You came for the atmosphere:</strong> 2nd Class. The stadium describes it as the place to watch the public betting during traditional cards.</li>
          <li><strong>You want photos of the fighters up close:</strong> Ringside.</li>
          <li><strong>A group that wants a table and drinks:</strong> the VIP Lounge, or on a Saturday the Superior Panoramic Balcony.</li>
          <li><strong>You want to choose your own spot:</strong> 3rd Class. Seating is open, so arrive when the gates open.</li>
        </Bullets>
        <p>
          The kind of night matters as much as the seat. The stadium’s calendar shows 3-round
          cards and traditional cards with 5-round bouts on different nights; gate times and the
          weekly pattern are on our <A href="/bangkok/muay-thai/">Muay Thai tickets</A> page.
        </p>
      </Section>

      <Section title="Prices and tickets">
        <p>
          The stadium’s seat page says only that “current pricing and availability can be viewed
          directly on the booking page”. You pick an event and a seating zone there, pay, and
          receive a QR ticket. The ticket page adds that you can also buy at the stadium, and
          that prices depend on the tier. We did not go into the booking flow, so this page gives
          no prices; the ranges we could find elsewhere are on the{" "}
          <A href="/bangkok/muay-thai/">Muay Thai tickets</A> page, marked as not confirmed by the
          stadium.
        </p>
      </Section>

      <BookingBox
        title="See what tickets are on sale"
        items={[{ label: "Rajadamnern Stadium tickets", link: "muayThaiBangkok" }]}
      />

      <Section title="Getting to the stadium">
        <Bullets>
          <li>Address: 8 Rajadamnern Nok Road, Pom Prap Sattru Phai, Bangkok.</li>
          <li>By train, the stadium’s directions are BTS Ratchathewi or Victory Monument, or MRT Sam Yot, then a taxi.</li>
          <li>Buses it lists: 157, 509, 201 and 503.</li>
          <li>By canal boat it lists Talad Bobae and Panfa Leelard piers.</li>
        </Bullets>
        <p>
          There is no rail station at the door, so allow for the taxi leg. Getting home late:{" "}
          <A href="/bangkok/getting-around/">getting around Bangkok at night</A> and{" "}
          <A href="/bangkok/taxi-fare/">taxi fares</A>.
        </p>
      </Section>

      <Sources
        checked="26 December 2026"
        items={[
          {
            href: "https://rajadamnern.com/seats-type/",
            label: "Rajadamnern Stadium: seat types",
            note: "The tier names and what each includes; that prices are shown on the booking page; the QR ticket.",
          },
          {
            href: "https://rajadamnern.com/tickets/",
            label: "Rajadamnern Stadium: tickets",
            note: "Tickets can be reserved online or bought at the stadium; prices vary by seating tier.",
          },
          {
            href: "https://rajadamnern.com/how-to-get-here/",
            label: "Rajadamnern Stadium: how to get here",
            note: "The address, the stations, the bus numbers and the piers.",
          },
        ]}
      >
        <p>
          Not found on the stadium’s pages: prices by tier, whether 3rd Class can be booked ahead,
          and a dress code.
        </p>
      </Sources>

      <FaqList
        items={[
          {
            q: "What is the best seat at Rajadamnern Stadium for a first visit?",
            a: "Club Class. The stadium describes it as ideal for families and first-timers, with an unobstructed view of the whole ring and easy access to food and drink.",
          },
          {
            q: "How much are Rajadamnern Stadium tickets?",
            a: "The stadium does not print prices on its seat page. They are shown per event on its booking page, and they vary by tier.",
          },
          {
            q: "Are seats at Rajadamnern numbered?",
            a: "The stadium says 3rd Class lets you sit anywhere. For the other tiers you choose a seating zone when you book; its pages do not say more.",
          },
          {
            q: "Is there a seat only sold on Saturdays?",
            a: "Yes. The Superior Panoramic Balcony, 15 seats inside the VIP Lounge, is sold for Saturday RWS cards only.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/lumpinee-one-friday-fights/", label: "ONE Friday Fights at Lumpinee" },
          { href: "/bangkok/muay-thai/", label: "Muay Thai tickets in Bangkok" },
          { href: "/bangkok/muay-thai-first-night/", label: "Your first Muay Thai night" },
          { href: "/bangkok/areas/khao-san/", label: "Khao San Road, a short ride away" },
          { href: "/bangkok/getting-around/", label: "Getting around at night" },
          { href: "/bangkok/first-timer/", label: "First-timer guide" },
        ]}
      />
    </PageShell>
  );
}
