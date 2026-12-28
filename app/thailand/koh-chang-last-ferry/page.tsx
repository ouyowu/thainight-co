import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Last Ferry to Koh Chang: 18:30, From One Pier Only",
  "The last car ferry to Koh Chang leaves Ao Thammachat at 18:30, and the last one back is 18:30 too. The 90 THB fare, the pier that has closed, and what to do if you are late.",
  "/thailand/koh-chang-last-ferry/",
);

export default function KohChangLastFerryPage() {
  return (
    <PageShell
      path="/thailand/koh-chang-last-ferry/"
      title="The Last Ferry to Koh Chang, and What to Do If You Are Late"
      opening="The last ferry to Koh Chang leaves Ao Thammachat Pier, near Trat, at 18:30. The last one back to the mainland, from Ao Sapparot Pier, is at 18:30 as well. A ticket is 90 THB per person, cash only, and the crossing takes about half an hour. There is no night boat."
      lead="Be at the pier by 18:00. Three separate Koh Chang guides give the same closing time, and older pages that say 19:00 or 19:30 are out of date."
    >
      <Section title="The crossing in one table">
        <PriceTable
          caption="Ferry Koh Chang, Ao Thammachat to Ao Sapparot"
          headers={["", "What the guides say"]}
          rows={[
            ["First boat", "06:30, both ways"],
            ["Last boat", "18:30, both ways"],
            ["In between", "When the boat is full; about every 20 to 45 minutes in high season"],
            ["Adult", "90 THB one way"],
            ["Child 110–150 cm", "40 THB; under 110 cm free"],
            ["Car", "200 THB, plus a ticket for each person"],
            ["Motorbike", "90 THB up to 125cc, 150 THB from 150cc"],
            ["Time on the water", "25 to 35 minutes"],
          ]}
        />
        <p>
          You cannot book ahead. Buy at the pier with cash. The fares went up in April 2026, so a page that says 80 THB is old.
        </p>
      </Section>

      <Section title="Go to the right pier">
        <p>
          There used to be two car-ferry piers. The other one, Centrepoint (also called Trat Ferry), has been closed since 2024. Maps and old
          blogs still send drivers there. Set your map to <strong>Ao Thammachat Pier</strong>, or “Ferry Koh Chang”.
        </p>
      </Section>

      <Section title="Can you make it from Bangkok the same day?">
        <Bullets>
          <li><strong>Government bus 999 from Ekkamai, 07:45.</strong> One guide has it at the pier at about 13:30. That is the safe choice.</li>
          <li><strong>By car:</strong> about five hours from Bangkok to the pier area. Leave by 11:00 to have a margin, and earlier on a Friday or before a holiday.</li>
          <li><strong>The afternoon flight to Trat,</strong> listed as landing at 17:15, is the last one that works. You have 75 minutes to reach the pier. One ferry guide says that is plenty, and that the last boat waits for passengers from Trat Airport if the flight is late. Book the minibus or car before you fly, so the driver knows about you.</li>
          <li><strong>Landing in Bangkok after midday</strong> and going on by road leaves no margin: five hours of driving takes you to the closing time. We would sleep in Bangkok and go in the morning.</li>
        </Bullets>
      </Section>

      <Section title="If you miss the 18:30">
        <Bullets>
          <li>Sleep in Trat town or near the pier. Trat is about 20 km from the ferry, and shared pickups to the pier leave when they are full, without fixed times.</li>
          <li>Message your island hotel that evening. Ask them to keep the room, so that you are not marked as a no-show.</li>
          <li>Be back for the 06:30.</li>
          <li>Do not count on a speedboat. The guide we read says there is none from the main pier; one resort runs its own boat from another pier, timed to flights.</li>
        </Bullets>
      </Section>

      <Section title="Leaving the island">
        <p>
          The ferry leaves from Ao Sapparot, in the north. Lonely Beach and Bang Bao are at the other end, over a steep, winding road, and the shared
          pickups wait until they fill. We found no published travel time, so ask your hotel how long to allow, and add an hour. For a flight home from Bangkok, cross the day
          before.
        </p>
        <p>
          The road is also the reason to be careful at night. If you plan to drink, walk to a bar near your hotel or take a pickup, and leave the
          motorbike.
        </p>
      </Section>

      <BookingBox
        title="Before you go"
        items={[
          { label: "A hotel in Bangkok for the night before", link: "hotelBangkok" },
          { label: "Thailand eSIM", link: "esim" },
        ]}
      />

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://iamkohchang.com/getting-here/bus-timetables.html", label: "I Am Koh Chang: buses and ferries", note: "Updated for the 2026–2027 high season. Hours, fares, the closed pier and the flight times." },
          { href: "https://kohchangferries.com/", label: "Koh Chang Ferries guide", note: "06:30 to 18:30, cash only, boats leaving when full, and the fare rise in April 2026." },
          { href: "https://www.visitthailandtoday.com/guides/koh-chang-ferry", label: "Visit Thailand Today: Koh Chang ferry", note: "The same hours in both directions, fares for people and vehicles, and the 07:45 bus." },
        ]}
      >
        <p>Not confirmed: extra boats on holiday weekends. These are guides, not the ferry company’s own page, and we have not made this crossing for this article.</p>
      </Sources>

      <FaqList
        items={[
          { q: "What time is the last ferry to Koh Chang?", a: "18:30 from Ao Thammachat Pier. Be there by 18:00." },
          { q: "What time is the last ferry from Koh Chang to the mainland?", a: "18:30 from Ao Sapparot Pier, in the north of the island." },
          { q: "How much is the Koh Chang ferry?", a: "90 THB per adult each way, in cash. A car is 200 THB plus the passengers." },
          { q: "Is there a night ferry to Koh Chang?", a: "No. The next boat after 18:30 is at 06:30." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/scooter-drink-driving-law/", label: "Scooters and drink-driving" },
          { href: "/thailand/koh-samet-last-ferry/", label: "Last ferry to Koh Samet" },
          { href: "/pattaya/koh-larn-last-ferry/", label: "Last ferry from Koh Larn" },
          { href: "/koh-samui/last-ferry-to-samui/", label: "Last ferry to Koh Samui" },
          { href: "/phuket/last-boat-back-phi-phi/", label: "Last boat back from Phi Phi" },
          { href: "/bangkok/airport-after-midnight/", label: "Landing in Bangkok late" },
          { href: "/thailand/esim-for-tourists/", label: "eSIM for Thailand" },
        ]}
      />
    </PageShell>
  );
}
