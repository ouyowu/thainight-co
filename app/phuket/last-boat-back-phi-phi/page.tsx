import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Last Boat from Phi Phi to Phuket: 17:00, and What If You Miss It",
  "The last listed boat from Tonsai Pier to Rassada Pier is a 17:00 speedboat; most ferries finish at 14:30. All afternoon departures, prices and what to do if you miss yours.",
  "/phuket/last-boat-back-phi-phi/",
);

export default function LastBoatBackPhiPhiPage() {
  return (
    <PageShell
      path="/phuket/last-boat-back-phi-phi/"
      title="Last Boat from Phi Phi to Phuket"
      opening="The last boat we found from Phi Phi to Phuket is Bundhaya’s 17:00 speedboat from Tonsai Pier, which reaches Rassada Pier at 18:00. Big ferries stop much earlier: Andaman Wave Master’s last one leaves at 14:30. After 17:00 no scheduled boat was listed, so missing it means a night on the island."
      lead="Times are for the last days of December 2026, in high season. The boat companies change them with the season and the sea, so check your own date before you book."
    >
      <Section title="Afternoon boats from Tonsai to Rassada">
        <PriceTable
          caption="Phi Phi Tonsai Pier to Phuket Rassada Pier, afternoon departures"
          headers={["Leaves, arrives", "Boat", "Adult fare"]}
          rows={[
            ["12:40 – 13:40", "Speedboat, Andaman Wave Master", "825 THB"],
            ["13:40 – 14:40", "Speedboat, Bundhaya", "800 THB"],
            ["14:30 – 16:30", "Ferry, Andaman Wave Master", "550 THB"],
            ["14:30 – 15:30", "Speedboat, Andaman Wave Master", "825 THB"],
            ["15:45 – 16:45", "Speedboat, Andaman Wave Master", "850 THB"],
            ["16:00 – 17:00", "Speedboat, Bundhaya", "800 THB"],
            ["17:00 – 18:00", "Speedboat, Bundhaya", "800 THB"],
          ]}
        />
        <p>
          Every row comes from the company’s own booking page. A ticket seller, Direct Ferries, lists more companies
          on the same route, including a slow boat at 15:30 that arrives at 17:30. We could not confirm that one with
          the operator, so treat 14:30 as the last ferry unless you hold a ticket for a later one.
        </p>
      </Section>
      <Section title="Ferry or speedboat for the way back">
        <p>
          The ferry takes two hours and costs 550 THB. The speedboat takes one hour and costs 800 to 850 THB. On a day
          trip the price gap buys more than a shorter crossing: 17:00 instead of 14:30 is two and a half more hours on
          the island, for 250 THB extra.
        </p>
        <p>
          The ferry is the calmer choice if you get seasick or carry big bags. Andaman Wave Master allows one 18 kg bag
          and one handbag per person on its speedboats, and may charge for more at the pier.
        </p>
        <p>
          Do not plan around the 17:00 boat if you can avoid it. Nothing runs after it, so a slow lunch or a cancelled
          sailing leaves you with no second chance. Book 15:45 or 16:00 and the later boat becomes your spare, if it has
          seats.
        </p>
      </Section>
      <Section title="Work your day back from the boat">
        <p>
          Andaman Wave Master asks you to check in 30 minutes before departure. Its counters on Tonsai Pier are at the
          last pavilion and at a green tent, and they open about half an hour before each boat. For a 16:00 boat, count
          backwards:
        </p>
        <Bullets>
          <li>16:00: the boat leaves.</li>
          <li>15:30: be at the counter with your booking and your passport or ID.</li>
          <li>15:00: collect your bags and start walking to the pier.</li>
          <li>14:30: finish lunch, or be back from a longtail trip. Ask the boatman for this time, not for 16:00.</li>
        </Bullets>
        <p>
          Check the pier on your ticket too. Hotels in the north of the island use Laemtong, not Tonsai, and those boats
          keep different times.
        </p>
      </Section>
      <Section title="If you miss it">
        <Bullets>
          <li>Go straight to the counter of the company on your ticket. Ask for a seat on its next boat, then ask the other companies.</li>
          <li>Before 17:00, a new speedboat ticket at about 800 THB is the simplest way out. Your old ticket may be worth nothing with another company.</li>
          <li>After 17:00, look for a room. The first boats we found next morning leave at 09:00: a ferry at 650 THB and a speedboat at 825 THB.</li>
          <li>Tell your Phuket hotel you are not coming back tonight, so nobody releases your room or your luggage.</li>
          <li>Do not take a longtail across open sea in the dark. It is a long crossing in a small boat.</li>
        </Bullets>
        <p>
          If you fly home the next day, do not go to Phi Phi for the day before. One cancelled afternoon can cost you the
          flight.
        </p>
      </Section>
      <Section title="From Rassada Pier back to your hotel">
        <p>
          An 18:00 arrival lands you in Phuket Town’s evening traffic, on the opposite side of the island from Patong. Some
          tickets include a van; if yours does, the pick-up is arranged by the boat company. If not, book a car in an
          app once you are off the boat. The <A href="/phuket/smart-bus-last-bus/">last Smart Bus</A> page shows which
          buses still run at that hour, and <A href="/phuket/getting-around/">getting around Phuket</A> covers the rest.
        </p>
      </Section>
      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://www.andamanwavemaster.com/ferry/", label: "Andaman Wave Master: ferry and speedboat booking", note: "Searched Tonsai to Rassada for 28 December (ferry) and 29 December 2026 (speedboat)." },
          { href: "https://www.andamanwavemaster.com/faq/", label: "Andaman Wave Master: questions and answers", note: "Check-in time, counters at Tonsai and the luggage allowance." },
          { href: "https://www.bundhayaspeedboat.com/", label: "Bundhaya Speed Boat: booking", note: "Searched Tonsai to Rassada for 29 December 2026: 10:40, 13:40, 16:00 and 17:00." },
          { href: "https://www.directferries.com/koh_phi_phi_phuket_ferry.htm", label: "Direct Ferries: Phi Phi to Phuket", note: "A ticket seller’s list of seven companies, with first boat 09:00 and last 17:00." },
        ]}
      >
        <p>Not confirmed: low-season times, boats from Laemtong Pier, and each company’s rules for a missed boat.</p>
      </Sources>
      <FaqList
        items={[
          { q: "What time is the last boat from Phi Phi to Phuket?", a: "17:00 from Tonsai Pier, a Bundhaya speedboat that arrives at Rassada Pier at 18:00. That was the latest departure listed for the end of December 2026." },
          { q: "What time is the last ferry, not speedboat?", a: "14:30 with Andaman Wave Master, arriving at 16:30. A ticket seller also lists a slower boat at 15:30, which we could not confirm." },
          { q: "How much is the boat back?", a: "550 THB for the 14:30 ferry and 800 to 850 THB for a speedboat, one way for an adult." },
        ]}
      />
      <Related
        links={[
          { href: "/thailand/koh-chang-last-ferry/", label: "Last ferry to Koh Chang" },
          { href: "/phuket/smart-bus-last-bus/", label: "Phuket Smart Bus: last bus" },
          { href: "/phuket/getting-around/", label: "Getting around Phuket" },
          { href: "/phuket/first-timer/", label: "Phuket for first-timers" },
        ]}
      />
    </PageShell>
  );
}
