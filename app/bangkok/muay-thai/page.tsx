import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { KnowBeforeYouGo } from "@/components/KnowBeforeYouGo";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, CheckedNote, Related, Section, Sources } from "@/components/Prose";
import { StickyBookBar } from "@/components/StickyBookBar";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Muay Thai Tickets Bangkok – Rajadamnern & Lumpinee Prices",
  "Muay Thai tickets in Bangkok for 2026: Rajadamnern from 1,000 THB and Lumpinee from 1,000 THB, seat classes, weekly schedule, how to buy and ticket scams.",
  "/bangkok/muay-thai/",
);

export default function MuayThaiBangkokPage() {
  return (
    <PageShell
      path="/bangkok/muay-thai/"
      title="Muay Thai Tickets in Bangkok – Rajadamnern vs Lumpinee"
      lead="A live fight card is one of the best nights out in Bangkok. Pick the stadium by night and location, pick the seat by how close you want to be."
    >
      <KnowBeforeYouGo
        items={[
          { label: "Fight nights", value: "Rajadamnern most nights; Lumpinee strongest Fri–Sat" },
          { label: "Gates open", value: "17:00 or 18:00 at Rajadamnern, by night. Check its calendar" },
          { label: "Door prices", value: "1,000–2,500 THB; online is often lower" },
          { label: "Third class", value: "Door only, not sold in advance" },
        ]}
      />

      <Section title="The two big stadiums">
        <PriceTable
          caption="Rajadamnern vs Lumpinee"
          headers={["", "Rajadamnern", "Lumpinee"]}
          rows={[
            ["Where", "Ratchadamnoen Nok Rd, old town", "Ram Inthra Rd, north Bangkok"],
            ["Getting there", "Short Grab from Khao San / old town", "MRT Pink Line (Ram Inthra 3) or ~30 min by car"],
            ["Fight nights", "Most nights of the week", "Strongest on Fri and Sat"],
            ["Gates open", "17:00 or 18:00, by night", "Evening; check the card"],
            ["Best for", "First-timers, easy combo with Khao San", "Big weekend cards"],
          ]}
        />
        <p>Schedules change with promotions and holidays. Confirm the card and start time on the day.</p>
        <p>
          Which seat to book at Rajadamnern, tier by tier: <A href="/bangkok/rajadamnern-seats/">Rajadamnern seats</A>.
          What the evening is like if you have never been: <A href="/bangkok/muay-thai-first-night/">your first Muay Thai night</A>.
        </p>
      </Section>

      <Section title="2026 ticket prices">
        <PriceTable
          caption="Rajadamnern ticket prices 2026"
          headers={["Rajadamnern seat", "Door price (THB)", "Notes"]}
          rows={[
            ["Third class", "1,000", "Standing/bench, local crowd; not sold in advance"],
            ["Second class (Leo)", "1,500", "Full ring view"],
            ["Club class", "1,800", "Assigned seat; best value for most"],
            ["Singha Ringside", "2,500", "Closest to the ring"],
            ["VIP / lounge (free-flow beer)", "3,500–4,500+", "Balcony and box options on big nights"],
          ]}
        />
        <PriceTable
          caption="Lumpinee ticket prices 2026"
          headers={["Lumpinee event", "Seat", "Door price (THB)"]}
          rows={[
            ["Saturday Super Champ", "Grandstand / Club / Ringside", "1,000 / 1,500 / 2,000"],
            ["ONE Lumpinee (Friday)", "Cat 3 / Cat 2 / Cat 1 / Ringside", "1,000 / 2,000 / 2,750 / 3,500"],
          ]}
        />
        <p>
          ONE’s Friday nights at Lumpinee restart on 22 January 2027 with new prices. They are on{" "}
          <A href="/bangkok/lumpinee-one-friday-fights/">ONE Friday Fights at Lumpinee</A>.
        </p>
        <p>Online booking platforms often sell below door price; the official Rajadamnern site adds a small card fee.</p>
        <CheckedNote />
      </Section>

      <Section title="Rajadamnern weekly schedule">
        <PriceTable
          caption="Rajadamnern weekly schedule"
          headers={["Day", "Gates open"]}
          rows={[
            ["Mon, Tue, Fri", "18:00"],
            ["Wed, Thu, Sun", "17:00"],
            ["Sat (Rajadamnern World Series)", "18:00"],
          ]}
        />
        <p className="text-sm text-muted">
          Gate times from the stadium’s own calendar for 26 December 2026 to 4 January 2027. It
          gives when the gates open, not when the first bout starts, and one banner on the same
          site says 17:00 for Monday, Tuesday and Friday. Check the calendar for your night.
        </p>
      </Section>

      <Section title="Seat classes">
        <Bullets>
          <li><strong>Ringside</strong> — closest, priciest, best photos.</li>
          <li><strong>Club / 2nd class</strong> — good full-ring view, the best value for most visitors.</li>
          <li><strong>3rd class</strong> — highest and loudest, where local fans and gamblers sit; often not reservable in advance.</li>
          <li>Rajadamnern also sells premium VIP and balcony options on big nights.</li>
        </Bullets>
      </Section>

      <BookingBox
        title="Buy tickets"
        items={[{ label: "Rajadamnern / Lumpinee tickets", link: "muayThaiBangkok" }]}
      />

      <Section title="How to buy">
        <Bullets>
          <li>Online in advance — sometimes cheaper, and safe on busy nights.</li>
          <li>At the stadium box office on the day.</li>
          <li>Never from street sellers near the gates — fake and inflated tickets are common.</li>
        </Bullets>
      </Section>

      <Section title="Fit it into the night">
        <p>
          Fights early, drinks later. From Rajadamnern, Khao San Road is a short ride; from Lumpinee
          budget the trip back to Sukhumvit. Sample routes in{" "}
          <A href="/bangkok/one-night-plan/">one-night plans</A>.
        </p>
      </Section>

      <Sources
        checked="26 December 2026"
        items={[
          { href: "https://rajadamnern.com/", label: "Rajadamnern Stadium (official site)", note: "Fights seven nights a week; the calendar gives the gate time for each night." },
          { href: "https://rajadamnern.com/tickets/", label: "Rajadamnern Stadium: tickets", note: "Seats can be reserved online or bought at the stadium; prices vary by seating tier." },
        ]}
      >
        <p>
          Not found on the official sites: the ticket prices on this page (the stadium shows them only inside each event’s booking page) and that third-class tickets are sold at the door only. Lumpinee’s site showed no current prices.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Which stadium is better for a first visit?", a: "Rajadamnern: central, fights most nights, easy to combine with the old town and Khao San." },
          { q: "How long does a card last?", a: "Usually three to four hours. Main events come later in the evening; you don’t need to stay for every fight." },
          { q: "Can I take photos?", a: "Generally yes without flash. Video rules vary — ask staff." },
          { q: "How much are Muay Thai tickets in Bangkok in 2026?", a: "Rajadamnern runs from 1,000 THB (third class) to 2,500 THB ringside and more for VIP. Lumpinee Saturday Super Champ is 1,000–2,000 THB; ONE Lumpinee Fridays 1,000–3,500 THB." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/night-activities/", label: "Night activities" },
          { href: "/scams/", label: "Ticket scams" },
          { href: "/pattaya/night-activities/", label: "Muay Thai in Pattaya" },
        ]}
      />
      <StickyBookBar link="muayThaiBangkok" price="From 1,000 THB" />
    </PageShell>
  );
}
