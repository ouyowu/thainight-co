import { BookingBox } from "@/components/BookingBox";
import { Diagram, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok Motorbike Taxis at Night: Fares, Helmets, When to Say No",
  "The legal fare limit for a motorbike taxi in Bangkok, how it compares with a metered taxi, how to spot a registered rider, and when to take a car instead.",
  "/bangkok/motorbike-taxi-at-night/",
);

// [km, motorbike limit, metered taxi without traffic time]
const fares = [
  [2, 25, 42],
  [5, 40, 61],
  [10, 90, 94],
  [15, 140, 129],
] as const;

export default function MotorbikeTaxiPage() {
  return (
    <PageShell
      path="/bangkok/motorbike-taxi-at-night/"
      title="Bangkok Motorbike Taxis at Night: What to Pay and When to Skip It"
      opening="A motorbike taxi is good for one thing at night: the last kilometre from the train to a hotel down a long soi. The legal limit is 25 THB for the first 2 km, then 5 THB a kilometre up to 5 km. For a longer ride a metered taxi costs about the same and has doors. After drinking, take the car."
      lead="Agree the price before you get on. Wear the helmet, even for two minutes: a passenger without one can be fined too."
    >
      <Section title="Motorbike or metered taxi?">
        <Diagram
          title="Motorbike taxi limit compared with the taxi meter"
          desc="At 2 km the motorbike limit is 25 baht and the taxi meter about 42. At 5 km, 40 and 61. At 10 km, 90 and 94. At 15 km, 140 and 129."
          height={312}
          caption="Fares in THB. The motorbike figure is the legal maximum; the taxi figure is the meter for distance only, with no slow traffic."
        >
          <rect x={14} y={10} width={14} height={14} rx={3} fill="var(--accent)" />
          <T x={34} y={22} lines="Motorbike, legal limit" />
          <rect x={192} y={10} width={14} height={14} rx={3} fill="var(--muted)" />
          <T x={212} y={22} lines="Taxi meter, no traffic" />
          {fares.map(([km, bike, taxi], i) => {
            const y = 44 + i * 66;
            return (
              <g key={km}>
                <T x={58} y={y + 29} lines={`${km} km`} bold size={15} anchor="end" />
                <rect x={70} y={y} width={bike * 1.7} height={22} rx={4} fill="var(--accent)" />
                <T x={70 + bike * 1.7 + 6} y={y + 16} lines={String(bike)} bold />
                <rect x={70} y={y + 25} width={taxi * 1.7} height={22} rx={4} fill="var(--muted)" />
                <T x={70 + taxi * 1.7 + 6} y={y + 41} lines={String(taxi)} bold />
              </g>
            );
          })}
        </Diagram>
        <p>
          The gap closes by 10 km. For two people, the taxi is cheaper almost everywhere, because each of you needs your own motorbike.
          The motorbike wins when the road is jammed. Late at night it usually is not.
        </p>
      </Section>

      <Section title="The legal fare">
        <PriceTable
          caption="Maximum fares for public motorbike taxis under the Transport Ministry regulation"
          headers={["Distance", "Maximum"]}
          rows={[
            ["First 2 km", "25 THB"],
            ["From 2 to 5 km", "5 THB for each extra km"],
            ["From 5 to 15 km", "10 THB for each extra km"],
            ["Over 15 km", "Whatever you and the rider agree first"],
            ["Over 15 km, nothing agreed first", "10 THB per km from the start"],
          ]}
        />
        <p>
          The Thailand Consumers Council published this table in December 2023. We found no newer one. In March 2026 the Transport
          Ministry said it would ban fare increases for motorbike taxis. The stand should show its own fares on a board.
        </p>
        <p>App rides are priced by the app. You see the fare before you book, and it moves with demand.</p>
      </Section>

      <Section title="How to spot a registered rider">
        <Bullets>
          <li>A <strong>yellow number plate</strong> on the motorbike.</li>
          <li>A <strong>numbered vest</strong> with an ID card on it. The name on the card should be the person in front of you.</li>
          <li>A <strong>stand</strong>, often at the mouth of a soi or below a station, with a fare board.</li>
          <li>In an app, the plate on the screen matches the plate on the bike.</li>
        </Bullets>
        <p>
          Grab, Bolt and inDrive are among eight apps the Department of Land Transport works with. Since 1 October 2026 it has been checking
          more strictly that their riders hold a public licence.
        </p>
      </Section>

      <Section title="When to take a car instead">
        <Bullets>
          <li><strong>You have been drinking.</strong> You have to hold on, balance and lean with the bike. A car asks nothing of you.</li>
          <li><strong>No helmet for you.</strong> The law covers passengers, with a fine of up to 2,000 THB. Say no and use the next rider.</li>
          <li><strong>It is raining,</strong> or it has just stopped.</li>
          <li><strong>You have a suitcase</strong> or anything you cannot hold between you and the rider.</li>
          <li><strong>The rider smells of alcohol</strong> or wants to leave before you agree the price.</li>
        </Bullets>
        <p>
          Check your travel insurance too. Some policies treat riding on a motorbike differently, and we cannot say what yours does. Riding one
          yourself is another matter: see <A href="/thailand/scooter-drink-driving-law/">scooters, licences and drink-driving</A>.
        </p>
      </Section>

      <Section title="A ride in four steps">
        <ol className="list-decimal space-y-1 pl-5">
          <li>Show the rider the destination on your phone and ask “how much?”</li>
          <li>Agree the number, then ask for the helmet and close the strap.</li>
          <li>Hold the grab rail behind you. Keep your knees in and your bag in front.</li>
          <li>Get off on the left, away from the exhaust, and pay in small notes.</li>
        </ol>
        <p>
          If you are overcharged, note the plate and vest number and call the Department of Land Transport on 1584, open 24 hours. Charging
          over the limit carries a fine of up to 10,000 THB.
        </p>
      </Section>

      <BookingBox
        title="Before you go out"
        items={[
          { label: "Thailand eSIM (for Grab and Bolt)", link: "esim" },
          { label: "Sukhumvit hotels near a station", link: "hotelSukhumvit" },
        ]}
      />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.thebangkokinsight.com/news/politics-general/general/1233462/", label: "The Bangkok Insight, quoting the Thailand Consumers Council (12 December 2023, in Thai)", note: "The full fare table, the 10,000 THB fine for overcharging, and the 1584 hotline." },
          { href: "https://www.dailynews.co.th/news/735106/", label: "Daily News, quoting the Department of Land Transport (5 February 2022, in Thai)", note: "Yellow plate, vest with ID card, fare board at the stand, 1584 open 24 hours." },
          { href: "https://www.nationthailand.com/news/general/40063310", label: "The Nation (4 March 2026)", note: "The planned ban on fare increases for taxis, app riders and motorbike taxis." },
          { href: "https://www.nationthailand.com/news/policy/40071442", label: "The Nation (autumn 2026)", note: "Stricter checks on ride-hailing apps from 1 October 2026, and the eight apps." },
          { href: "https://www.nationthailand.com/news/policy/40050536", label: "The Nation (May 2025)", note: "The helmet rule for riders and passengers, and the fine of up to 2,000 THB." },
        ]}
      >
        <p>
          The chart is our own sum from these rates and the meter rates on <A href="/bangkok/taxi-fare/">Bangkok taxi fares</A>. We did not
          read the ministry’s regulation itself, and short local rides often have a fixed price below the limit.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "How much is a motorbike taxi in Bangkok?", a: "The legal maximum is 25 THB for the first 2 km and 5 THB for each kilometre from there to 5 km, so 40 THB for 5 km. App prices are set by the app." },
          { q: "Are motorbike taxis safe at night in Bangkok?", a: "They carry more risk than a car. If you do ride, take a registered rider, wear a helmet, and do not get on after drinking." },
          { q: "Do passengers have to wear a helmet in Thailand?", a: "Yes. The law covers riders and passengers, with a fine of up to 2,000 THB." },
          { q: "Can two people ride on one motorbike taxi?", a: "Plan on one passenger for each motorbike. For two people a metered taxi is usually cheaper as well as safer." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/taxi-fare/", label: "Taxi fares" },
          { href: "/bangkok/getting-around/", label: "Getting around at night" },
          { href: "/bangkok/last-train-getting-back/", label: "Last BTS train" },
          { href: "/bangkok/khao-san-getting-home/", label: "Getting home from Khao San Road" },
          { href: "/thailand/scooter-drink-driving-law/", label: "Scooters and drink-driving" },
        ]}
      />
    </PageShell>
  );
}
