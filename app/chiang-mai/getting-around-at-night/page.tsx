import { FaqList } from "@/components/FaqList";
import { BookingBox } from "@/components/BookingBox";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Getting Around Chiang Mai at Night: Red Trucks, Grab and Bolt",
  "There is no metro in Chiang Mai. What a red truck should cost, when Grab or Bolt is the better choice, and how to get home from Nimman, the Old City and the riverside.",
  "/chiang-mai/getting-around-at-night/",
);

export default function ChiangMaiNightTransportPage() {
  return (
    <PageShell
      path="/chiang-mai/getting-around-at-night/"
      title="Chiang Mai at Night: Red Truck, App or Walk?"
      opening="Early in the evening, a shared red truck is the cheap way across town: about 30 THB a person inside the city, and often 40 THB or more when a tourist asks. Late at night, use Grab or Bolt. Short rides in town are usually somewhere between 60 and 150 THB, the price is fixed before you get in, and you do not have to wait for a truck going your way."
      lead="Chiang Mai has no metro, so there is no last train to catch. The question is how long you want to stand on the kerb."
    >
      <Section title="Your options after dark">
        <PriceTable
          caption="Typical prices in the city, from guides checked in December 2026"
          headers={["Ride", "Typical price", "Best for"]}
          rows={[
            ["Shared red truck", "About 30 THB per person in the city; 40 THB or more is often asked", "Early evening, one to three people, main roads"],
            ["Red truck to yourself", "Agree it first; no standard fare", "A group, or no app"],
            ["Grab or Bolt car", "About 60–150 THB in town", "Late, in the rain, or a hotel down a small lane"],
            ["Tuk-tuk", "Agree it first; often 100 THB or more", "A short hop for fun"],
            ["Walking", "Free", "Inside the Old City, or within Nimman"],
          ]}
        />
        <p>
          We found no current official fare notice for the red trucks. The 30 THB figure comes from the sign on the trucks, which visitors
          report as a maximum per person inside the second ring road, and from Thai tourism information quoted in guides.
        </p>
      </Section>

      <Section title="How to use a red truck">
        <Bullets>
          <li>Red trucks, or <em>rot daeng</em>, have no fixed route. Wave one down on a main road.</li>
          <li>Say where you are going to the driver, and ask the price per person, before you climb in.</li>
          <li>If the driver shakes their head, it is not on the way. Wait for the next one.</li>
          <li>Ring the buzzer when you want to stop, then pay at the front window. Carry small notes.</li>
          <li>An empty truck late at night may quote you for the whole vehicle. Ask “shared or private?” so you know which price you heard.</li>
        </Bullets>
        <p>
          Trucks in other colours run to towns outside the city. They are not a way home from a bar.
        </p>
      </Section>

      <Section title="How to use the apps">
        <Bullets>
          <li>Install Grab and Bolt before you go out, and compare. Wikivoyage says Bolt is often 10 to 20 per cent cheaper for a car.</li>
          <li>App prices move with demand. If the first quote looks high, try the other app or wait a little.</li>
          <li>Walk to a clear pick-up point on a main road. It is easier for the driver to find you there than in a small lane.</li>
          <li>Check the plate number before you get in.</li>
        </Bullets>
      </Section>

      <Section title="Getting home, area by area">
        <Bullets>
          <li><strong>Old City:</strong> walk if your hotel is inside the moat. See <A href="/chiang-mai/old-city-nightlife/">Old City and riverside live music</A>.</li>
          <li><strong>Nimman:</strong> it is a 10 to 15 minute ride from the Old City, so book an app car. See <A href="/chiang-mai/nimman-nightlife/">Nimman bars and clubs</A>.</li>
          <li><strong>Riverside:</strong> if you are staying in the Old City or Nimman, plan on a car back. Open the app before you leave the table.</li>
          <li><strong>Night Bazaar and the walking streets:</strong> walk a few minutes away from the crowd first, then book. See <A href="/chiang-mai/night-markets/">the night markets</A>.</li>
          <li><strong>Airport:</strong> this has its own counters and prices. See <A href="/chiang-mai/airport-late-arrival/">late arrival at Chiang Mai airport</A>.</li>
        </Bullets>
      </Section>

      <Section title="What about a scooter?">
        <p>
          Not for a night out. You need a motorcycle licence, and the drink-driving limit can be as low as 20 mg. The details are in{" "}
          <A href="/thailand/scooter-drink-driving-law/">scooters, licences and drink-driving</A>.
        </p>
      </Section>

      <BookingBox
        items={[
          { label: "Hotels in Chiang Mai", link: "hotelChiangMai" },
          { label: "Thailand eSIM (for Grab and Bolt)", link: "esim" },
        ]}
      />

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://en.wikivoyage.org/wiki/Chiang_Mai", label: "Wikivoyage: Chiang Mai", note: "The 30 THB sign and its small print, higher tourist quotes, app and tuk-tuk prices. Edited by travellers." },
          { href: "https://www.visit-thailand.org/transport/songthaews-in-thailand", label: "Visit-Thailand.org (independent guide): songthaews", note: "How to ride, the usual 30 THB fare, and higher prices at night or when you are the only passenger." },
          { href: "https://chiangmaiambassador.com/modern-transport-guide", label: "Chiang Mai Ambassador: transport guide", note: "30–40 THB for shared rides, with most drivers now asking 40." },
          { href: "https://www.thailawonline.com/dui-laws-and-penalties-in-thailand/", label: "ThaiLawOnline: drink-driving law", note: "The 20 mg limit for a driver with no valid licence for that vehicle." },
          { href: "https://outthailand.com/guide/getting-around-chiang-mai/", label: "OutThailand: getting around Chiang Mai", note: "App price ranges, and why it prefers an app at night." },
        ]}
      >
        <p>Prices are from independent guides, not an official fare table, and they change. Agree or check the price before you ride.</p>
      </Sources>

      <FaqList
        items={[
          { q: "How much is a red truck in Chiang Mai?", a: "About 30 THB a person inside the city on a shared ride. Many tourists are asked for 40 THB or more, and a private ride costs more." },
          { q: "Do Grab and Bolt work in Chiang Mai at night?", a: "Yes, both operate in the city. Prices move with demand, so compare the two." },
          { q: "Is there a metro or night bus in Chiang Mai?", a: "There is no metro. We found no confirmed late-night city bus, so plan on an app car, a red truck or walking." },
          { q: "Can I walk from Nimman to the Old City at night?", a: "It is possible, but most visitors take a car. The ride is about 10 to 15 minutes." },
        ]}
      />

      <Related
        links={[
          { href: "/chiang-mai/first-night/", label: "Your first night (route)" },
          { href: "/chiang-mai/nimman-nightlife/", label: "Nimman bars & clubs" },
          { href: "/chiang-mai/old-city-nightlife/", label: "Old City live music" },
          { href: "/chiang-mai/where-to-stay/", label: "Where to stay for nightlife" },
          { href: "/chiang-mai/airport-late-arrival/", label: "Late arrival at the airport" },
          { href: "/chiang-mai/bangkok-to-chiang-mai-night-train/", label: "Night train from Bangkok" },
          { href: "/chiang-mai/songkran-2027/", label: "Songkran in Chiang Mai 2027" },
        ]}
      />
    </PageShell>
  );
}
