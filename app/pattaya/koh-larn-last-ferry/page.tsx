import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Last Ferry From Koh Larn to Pattaya: 17:00 and 18:00, by Pier",
  "The last ferry back from Koh Larn leaves Tawaen Pier at 17:00 and Na Baan Pier at 18:00. When to leave each beach, the 40 THB fare, and what to do if you miss it.",
  "/pattaya/koh-larn-last-ferry/",
);

export default function KohLarnLastFerryPage() {
  return (
    <PageShell
      path="/pattaya/koh-larn-last-ferry/"
      title="The Last Ferry From Koh Larn Back to Pattaya"
      opening="The last public ferry back to Pattaya leaves Koh Larn at 18:00, from Na Baan Pier. From Tawaen Pier, next to the busiest beach, the last one is an hour earlier, at 17:00. Both cost 40 THB and take 35 to 45 minutes. After 18:00 there is no public boat until 06:30 the next morning."
      lead="The two piers are on different sides of the island, so the mistake that strands people is simple: they walk to the wrong one. Read the name on the boat you arrive on and ask the crew when the last one goes back."
    >
      <Section title="The last boats">
        <PriceTable
          caption="Koh Larn ferries, one way 40 THB"
          headers={["Route", "Last boat", "Lands about"]}
          rows={[
            ["Na Baan Pier to Pattaya", "18:00", "18:40"],
            ["Tawaen Pier to Pattaya", "17:00", "17:40"],
            ["Pattaya to Na Baan Pier", "18:30, no ferry back that night", "19:10"],
            ["Pattaya to Tawaen Pier", "13:00", "13:40"],
          ]}
        />
        <p>
          These times come from an independent Koh Larn guide that copied the ferry operator’s timetable and compared it
          with photos of the board at the pier from December 2026. We did not find the timetable on an official website.
          In Pattaya, all of them use Bali Hai Pier, just past the end of{" "}
          <A href="/pattaya/areas/walking-street/">Walking Street</A>.
        </p>
      </Section>

      <Section title="When to leave the beach">
        <p>
          The same guide worked out the latest time to leave each beach. It counts the wait for a shared truck to fill,
          the ride, and half an hour at the pier.
        </p>
        <PriceTable
          caption="Latest time to leave the sand"
          headers={["Beach", "For the 18:00, Na Baan", "For the 17:00, Tawaen"]}
          rows={[
            ["Tawaen", "17:05", "16:25"],
            ["Samae", "17:05", "16:05"],
            ["Tien", "16:55", "15:55"],
            ["Nual", "17:00", "15:55"],
            ["Ta Yai", "17:05", "Not from this pier"],
          ]}
        />
        <p>
          On a weekend or a holiday, take off another half hour. That means you can see the light turn gold on Koh Larn,
          but not the sunset itself, unless you sleep there. Pattaya’s sun sets between about 17:45 and 18:45 through the year.
        </p>
      </Section>

      <Section title="If you miss it">
        <Bullets>
          <li><strong>Missed the 17:00 at Tawaen?</strong> The 18:00 from Na Baan is still ahead of you. Take a truck or a motorbike taxi across at once.</li>
          <li><strong>Missed the 18:00?</strong> Look for a room in the village by Na Baan Pier. The first boat back is at 06:30.</li>
          <li><strong>A speedboat</strong> for your group is listed from 1,800 THB one way. Do not count on finding one after dark, and we would not choose a small boat at night.</li>
          <li><strong>Sleeping on the beach</strong> or at a viewpoint is not allowed, according to the guide.</li>
        </Bullets>
      </Section>

      <Section title="Tickets and rough days">
        <Bullets>
          <li>Walk to the far end of Bali Hai Pier, past the speedboat counters. The public ferry sells its own tickets there, in cash.</li>
          <li>The counter closes about 20 minutes before a boat leaves, and earlier for the 15:30. For the 07:00, 08:00, 17:00 and 18:30 you pay on board.</li>
          <li>A ticket is for one trip, so you buy the way back on the island.</li>
          <li>Pages that say 30 THB are out of date. Thai news reported the rise to 40 THB from 10 April 2026.</li>
          <li>In strong waves ferries cannot dock at Tawaen, and everyone goes from Na Baan. Check the board before you settle in for the afternoon.</li>
          <li>Na Baan Pier is being rebuilt until about August 2027, with a temporary pier beside it. Allow a few extra minutes.</li>
        </Bullets>
        <p>
          A seat in a shared speedboat costs 150 to 300 THB and takes 15 to 20 minutes. It goes when it is full, so it
          has no last departure you can plan on. Ask for the time back before you pay.
        </p>
      </Section>

      <Section title="An evening after the island">
        <p>
          The 17:00 from Na Baan lands at about 17:40. That leaves time for a shower and a late show: Tiffany’s last usual show is
          at 21:00. See <A href="/pattaya/tiffany-show/">Tiffany’s Show</A> and the{" "}
          <A href="/pattaya/one-night-plan/">one-night plans</A>. Going back to Bangkok the same day is
          tight. From the 18:00 ferry you can still make the 20:00 or 22:00 coach to Ekkamai, covered in{" "}
          <A href="/pattaya/last-bus-to-bangkok/">last bus to Bangkok</A>.
        </p>
      </Section>

      <BookingBox
        title="Book the evening"
        items={[
          { label: "Tiffany’s Show tickets", link: "cabaretPattaya" },
          { label: "Pattaya hotels", link: "hotelPattaya" },
        ]}
      />

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://kohlarnpattaya.pages.dev/ferry-times", label: "TimPaemi: Koh Larn ferry times", note: "An independent guide, checked 25 December 2026. All departures by pier, the 40 THB fare, when to leave each beach, rough-sea rules and the pier rebuilding." },
          { href: "https://kohlarnpattaya.pages.dev/speedboats", label: "TimPaemi: speedboats", note: "Shared seats 150 to 300 THB and boats from 1,800 THB." },
          { href: "https://www.pattayamail.com/latestnews/news/how-to-get-from-pattaya-to-koh-larn-ferry-times-prices-and-beach-guide-for-2026-561423", label: "Pattaya Mail: getting to Koh Larn in 2026", note: "Confirms the two piers and the crossing time. It still gives the old 30 THB fare and says final boats run in the early evening." },
        ]}
      >
        <p>Not confirmed: any extra boats on holidays. We have not made this crossing ourselves for this page.</p>
      </Sources>

      <FaqList
        items={[
          { q: "What time is the last ferry from Koh Larn to Pattaya?", a: "18:00 from Na Baan Pier and 17:00 from Tawaen Pier. After that there is no public boat until 06:30." },
          { q: "How much is the ferry to Koh Larn?", a: "40 THB each way, in cash. Older pages still say 30 THB." },
          { q: "Can I watch the sunset on Koh Larn and still get back?", a: "Not reliably on the public ferry. You need to leave the beach by about 17:00 for the 18:00 boat, so stay the night if you want the sunset." },
          { q: "How long does the ferry take?", a: "35 to 45 minutes. A speedboat takes 15 to 20." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/koh-samet-last-ferry/", label: "Last ferry to Koh Samet" },
          { href: "/pattaya/last-bus-to-bangkok/", label: "Last bus from Pattaya to Bangkok" },
          { href: "/pattaya/areas/walking-street/", label: "Walking Street" },
          { href: "/pattaya/one-night-plan/", label: "Pattaya one-night plans" },
          { href: "/pattaya/tiffany-show/", label: "Tiffany’s Show" },
          { href: "/phuket/last-boat-back-phi-phi/", label: "Last boat back from Phi Phi" },
          { href: "/pattaya/where-to-stay/", label: "Where to stay in Pattaya" },
        ]}
      />
    </PageShell>
  );
}
