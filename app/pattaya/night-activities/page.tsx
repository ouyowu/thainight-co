import { BookingBox } from "@/components/BookingBox";
import { Diagram } from "@/components/Diagram";
import { HourBars, hourBarsHeight, type HourRow } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Pattaya Night Activities – Cabaret, Muay Thai, Markets, Bars",
  "Things to do in Pattaya at night, by start time: cabaret shows, Max Muay Thai, night markets, Walking Street and Tree Town, and how to fit them together.",
  "/pattaya/night-activities/",
);

const evening: HourRow[] = [
  { name: "Alcazar cabaret", from: 17, to: 22.67, label: "four shows", tone: "yellow" },
  { name: "Tiffany’s cabaret", from: 18, to: 22.25, label: "three shows", tone: "yellow" },
  { name: "Sanctuary of Truth, evening", from: 18.33, to: 20.5, label: "last ticket 19:30" },
  { name: "Max Muay Thai", from: 19, to: 22, label: "first fight 19:00–19:45" },
  { name: "Walking Street", from: 21.5, to: 26, label: "best after 21:30", tone: "red" },
];

export default function PattayaNightActivitiesPage() {
  return (
    <PageShell path="/pattaya/night-activities/" title="Pattaya Night Activities">
      <p>
        Pick one anchor for the evening, then a bar area. Shows and fights start early, so they fit
        neatly before Walking Street.
      </p>

      <Section title="What starts when">
        <Diagram
          title="A Pattaya evening on one clock"
          desc="On a clock from 17:00 to 02:00. Alcazar cabaret: four shows, usually at 17:00, 18:30, 20:00 and 21:30, about 70 minutes each. Tiffany’s cabaret: three shows, usually at 18:00, 19:30 and 21:00, about 75 minutes each. Sanctuary of Truth evening session: rounds from 18:20 to 20:30, last ticket 19:30. Max Muay Thai: first fight around 19:00 on weekdays and 19:45 at weekends. Walking Street: best after 21:30."
          height={hourBarsHeight(evening)}
          caption="Usual times from our own guides. The end of the Muay Thai card is our guess, and Walking Street runs later than shown."
        >
          <HourBars from={17} to={26} step={3} rows={evening} />
        </Diagram>
        <PriceTable
          caption="Pattaya evening anchors compared"
          headers={["Anchor", "Usual start", "Allow", "After it"]}
          rows={[
            [<A key="a" href="/pattaya/alcazar-show/">Alcazar</A>, "17:00, 18:30, 20:00, 21:30", "About 70 minutes", "Walking Street"],
            [<A key="t" href="/pattaya/tiffany-show/">Tiffany’s</A>, "18:00, 19:30, 21:00", "About 75 minutes", "Walking Street or Beach Road"],
            [<A key="s" href="/pattaya/sanctuary-of-truth-night/">Sanctuary of Truth</A>, "Tickets 17:30–19:30", "About two hours with the ride", "Dinner in Naklua"],
            [<A key="m" href="/pattaya/max-muay-thai-stadium/">Max Muay Thai</A>, "About 19:00; 19:45 at weekends", "The rest of the evening", "Tree Town"],
          ]}
        />
        <p>
          You can fit one anchor and one bar area into a night. Two shows in one evening is possible on paper, but it leaves no time for dinner.
        </p>
      </Section>

      <Section title="Cabaret shows">
        <p>
          Tiffany’s and Alcazar on Pattaya 2nd Road run several shows a night, each a little over an
          hour. Full comparison: <A href="/pattaya/cabaret-shows/">cabaret shows</A>.
        </p>
      </Section>

      <Section title="Muay Thai">
        <p>
          Max Muay Thai Stadium, on Sukhumvit Road next to King Power Pattaya, holds regular
          evening cards. The published visitor ticket is 1,500 THB. Times and seats:{" "}
          <A href="/pattaya/max-muay-thai-stadium/">Max Muay Thai ticket price</A>.
        </p>
      </Section>

      <Section title="Walking Street">
        <p>
          The neon strip with clubs and live music — best after 21:30. See the{" "}
          <A href="/pattaya/areas/walking-street/">Walking Street guide</A>.
        </p>
      </Section>

      <Section title="Tree Town & Soi Buakhao">
        <p>
          <A href="/pattaya/areas/tree-town/">Tree Town</A> is an open courtyard of bars, bands and
          food; <A href="/pattaya/areas/soi-buakhao/">Soi Buakhao</A> is the budget beer-bar and
          street-food strip. Good for a relaxed night or a cheap start.
        </p>
      </Section>

      <Section title="Night markets">
        <p>
          <A href="/pattaya/night-markets/">Thepprasit Night Market</A> is the large one: free
          entry, fullest Friday to Sunday, most dishes about 40–150 THB. Eat early — popular stalls
          sell out.
        </p>
      </Section>

      <BookingBox
        items={[
          { label: "Cabaret show tickets", link: "cabaretPattaya" },
          { label: "Muay Thai tickets", link: "muayThaiPattaya" },
        ]}
      />

      <Section title="When NOT to do jet-ski">
        <p>
          Main-beach jet-ski rentals have a long-running damage-claim scam. Avoid, or photograph
          everything if you still rent. Details: <A href="/scams/">scams</A>.
        </p>
      </Section>

      <Section title="Getting between them">
        <p>
          Both cabarets are on Second Road, on the baht bus loop, so a shared ride does it. Max Muay Thai and Thepprasit are inland, off the
          loop: use Grab or agree a price first. <A href="/pattaya/baht-bus/">Baht bus fares</A>.
        </p>
      </Section>

      <Section title="Simple sequences">
        <Bullets>
          <li>One night → cabaret early, then Walking Street.</li>
          <li>Two nights → show + Walking Street one night; Muay Thai + Tree Town the other.</li>
          <li>Budget → Soi Buakhao food, Tree Town bands.</li>
        </Bullets>
      </Section>

      <FaqList
        items={[
          { q: "What is there to do in Pattaya at night besides bars?", a: "Cabaret at Tiffany’s or Alcazar, Muay Thai at Max Muay Thai Stadium, the evening session at the Sanctuary of Truth, and Thepprasit Night Market from Friday to Sunday." },
          { q: "Can you see a cabaret and Walking Street in one night?", a: "Yes. Take a show at 18:00 to 20:00, eat, and reach Walking Street after 21:30, when it is busiest." },
          { q: "What can you do in Pattaya at night with children?", a: "An early cabaret or the Sanctuary of Truth’s evening session. Check each venue’s age and dress rules before you book." },
        ]}
      />

      <Related
        links={[
          { href: "/pattaya/sanctuary-of-truth-night/", label: "Sanctuary of Truth at night" },
          { href: "/pattaya/first-timer/", label: "First-timer" },
          { href: "/pattaya/bar-types/", label: "Bar types" },
          { href: "/pattaya/one-night-plan/", label: "One-night plans" },
        ]}
      />
    </PageShell>
  );
}
