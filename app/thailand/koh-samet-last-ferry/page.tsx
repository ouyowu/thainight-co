import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Last Ferry to Koh Samet and Back: Plan for 17:00, Not 18:00",
  "Guides list the last Koh Samet ferry at 18:00, but booking sites stop at 17:00 and boats wait to fill. Which to plan on, the 50 THB fare and the park fee.",
  "/thailand/koh-samet-last-ferry/",
);

export default function KohSametLastFerryPage() {
  return (
    <PageShell
      path="/thailand/koh-samet-last-ferry/"
      title="The Last Ferry to Koh Samet, and the Last One Back"
      opening="Plan on 17:00 in both directions. Guides list hourly wooden boats between Ban Phe and Na Dan Pier until 18:00, but a booking site’s latest boat back is 17:00, and boats can wait until they have enough passengers. The slow boat costs 50 THB each way. After dark the only way across is a hired speedboat."
      lead="We could not find one official timetable. Several small companies run boats from piers next to each other in Ban Phe, so ask yours for its last boat back when you buy the ticket."
    >
      <Section title="What each source says">
        <PriceTable
          caption="Last slow boat between Ban Phe and Na Dan Pier"
          headers={["Source", "To the island", "Back to Ban Phe"]}
          rows={[
            ["Koh Samet ferry guide, December 2026", "18:00, hourly from 07:00", "Not listed separately; daylight only"],
            ["Thai travel guide, 2026", "18:00", "“Around 17:00 to 18:00”"],
            ["Ferry booking site, 20 December 2026", "Not used here", "17:00"],
            ["Thaizer, undated", "17:00", "18:00"],
          ]}
        />
        <p>
          The first guide adds that weather and the number of passengers can change departures, and that low season can mean longer waits. We would not plan a flight around the 18:00 boat.
        </p>
      </Section>

      <Section title="What it costs">
        <PriceTable
          caption="Boats and fees"
          headers={["", "Price", "Notes"]}
          rows={[
            ["Slow boat to Na Dan Pier", "50 THB one way", "About 45 minutes"],
            ["Slow boat to Ao Wong Duan", "70 THB one way", "Only a few a day"],
            ["Shared speedboat", "200–500 THB one way", "By beach; about 10 to 15 minutes"],
            ["Private speedboat to Na Dan", "From about 1,800 THB a boat", "200–500 THB more at night"],
            ["National park fee, foreign adult", "200 THB", "100 THB for a child; cash"],
            ["Pier fee at Na Dan", "20 THB", "Separate from the park fee"],
          ]}
        />
        <p>
          A first landing at Na Dan therefore costs a foreign adult about 270 THB with the slow boat. Bring cash for it.
        </p>
      </Section>

      <Section title="From Bangkok on the same day">
        <Bullets>
          <li><strong>Bus from Ekkamai:</strong> a guide lists direct buses to Ban Phe at 07:00, 09:00 and 11:00, taking about three and a half to four and a half hours with the boat. The 11:00 still leaves a margin.</li>
          <li><strong>From Suvarnabhumi:</strong> Ban Phe is a little over two hours by car. If you land after about 13:30, the same guide says to book a car with a speedboat or to sleep in Bangkok.</li>
          <li><strong>With your own car:</strong> it stays on the mainland. Overnight parking by the piers is typically about 100 THB.</li>
        </Bullets>
      </Section>

      <Section title="If you miss the last boat">
        <Bullets>
          <li><strong>Going out:</strong> ask at the piers for a private speedboat, with the price for the whole boat and the beach it lands at. Guides say they run at night, for more money.</li>
          <li><strong>Or wait:</strong> sleep in Ban Phe and take the first boat. In strong wind or rain that is the better choice, whatever the driver says.</li>
          <li><strong>Coming back:</strong> your hotel can call a speedboat. Agree the price before it leaves the mainland.</li>
        </Bullets>
      </Section>

      <Section title="A day trip, or a night?">
        <p>
          A day trip works if you are at Ban Phe before 10:00 and are back at Na Dan by about 16:00, with an hour in hand. You will miss what people come for in the evening:
          dinner tables on the sand at Sai Kaew and Ao Phai. For that, stay one night. Boats that go straight to a southern beach run only a few times a day, so if you miss yours, go to Na Dan by shared pickup.
        </p>
      </Section>

      <BookingBox
        title="Before you go"
        items={[
          { label: "A hotel in Bangkok for the night before", link: "hotelBangkok" },
          { label: "Pattaya hotels, on the way", link: "hotelPattaya" },
          { label: "Thailand eSIM", link: "esim" },
        ]}
      />

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://www.kohsametferries.com/", label: "Koh Samet ferry and speedboat timetables", note: "A travel guide’s December 2026 page: hours, fares, private boats, park and pier fees." },
          { href: "https://www.ferryscanner.com/en/ferry-routes/ferry-nadan-pier-koh-samet-ban-phe-all-ports-piers", label: "Ferryscanner: Na Dan to Ban Phe", note: "Updated 20 December 2026. Latest ferry 17:00." },
          { href: "https://maneechan.com/th/blog/how-to-get-to-koh-samet/", label: "Maneechan: getting to Koh Samet (in Thai)", note: "Hourly boats 07:00–18:00, the last one back around 17:00–18:00." },
          { href: "https://www.thaizer.com/boats-to-and-from-ko-samet/", label: "Thaizer: boats to Koh Samet", note: "Undated. Says boats wait for enough passengers." },
          { href: "https://www.visitthailandtoday.com/guides/bangkok-to-koh-samet", label: "Visit Thailand Today: Bangkok to Koh Samet", note: "Bus times and the advice for afternoon flights." },
        ]}
      >
        <p>Not confirmed: an official last boat for any one pier. We have not made this crossing for this article.</p>
      </Sources>

      <FaqList
        items={[
          { q: "What time is the last ferry to Koh Samet?", a: "Guides say 18:00 from Ban Phe, but plan on 17:00. Boats can wait for passengers, and times differ by company." },
          { q: "What time is the last ferry back from Koh Samet?", a: "17:00 is the latest on the booking site we checked. Some guides say 18:00. Ask when you buy your ticket." },
          { q: "Can I get to Koh Samet at night?", a: "Only by private speedboat, from about 1,800 THB for the boat plus a night surcharge. Do not take one in bad weather." },
          { q: "How much is the Koh Samet national park fee?", a: "200 THB for a foreign adult and 100 THB for a child, paid in cash on arrival." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/bangkok-to-koh-tao-overnight/", label: "Bangkok to Koh Tao overnight" },
          { href: "/thailand/scooter-drink-driving-law/", label: "Scooters and drink-driving" },
          { href: "/thailand/koh-chang-last-ferry/", label: "Last ferry to Koh Chang" },
          { href: "/pattaya/koh-larn-last-ferry/", label: "Last ferry from Koh Larn" },
          { href: "/koh-samui/last-ferry-to-samui/", label: "Last ferry to Koh Samui" },
          { href: "/phuket/last-boat-back-phi-phi/", label: "Last boat back from Phi Phi" },
          { href: "/bangkok/airport-after-midnight/", label: "Landing in Bangkok late" },
          { href: "/pattaya/", label: "Pattaya guide" },
        ]}
      />
    </PageShell>
  );
}
