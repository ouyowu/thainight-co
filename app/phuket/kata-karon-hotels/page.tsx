import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Kata or Karon? Four Phuket Hotels and How Far Each Says It Is From Patong",
  "Four hotels on Karon and Kata Noi compared by what each says on its own site: minutes to Patong, minutes to the airport, and what stays open on the property after dark.",
  "/phuket/kata-karon-hotels/",
);

export default function KataKaronHotelsPage() {
  return (
    <PageShell
      path="/phuket/kata-karon-hotels/"
      title="Kata or Karon? Four Phuket Hotels and How Far Each Says It Is From Patong"
      opening="For nights out the difference between Karon and Kata is how long the ride to Patong takes. Paradox Resort, in Karon, says Patong is 10 to 15 minutes by car. The Shore at Katathani, on Kata Noi further south, says about 20 minutes, and tells its own guests plainly that “Kata Noi suits couples who want a quieter beach, while Patong suits those who want nightlife”. Neither beach has a bar street of its own in what these hotels publish; the late hours are on the property, and the latest we found is midnight."
      lead="Pick Karon if you expect to go to Bangla Road more than once. Pick Kata Noi if you mostly will not."
    >
      <GuidePhoto {...photos.karonBeach} />

      <Section title="What each hotel says about itself">
        <PriceTable
          caption="Four Karon and Kata hotels, each in its own words"
          headers={["Hotel", "Beach", "Patong", "Airport", "After dark on site"]}
          rows={[
            ["Paradox Resort Phuket", "Karon; “steps from Karon Beach”, in 22 acres of gardens", "“10–15 minutes by car”", "“60–90 minutes”", "MINT, a beachfront bar it recommends for sunset; no hours stated"],
            ["Pullman Phuket Karon Beach Resort", "“On Karon Beach”, at 333 Patak Road, in 75 acres of gardens", "Not stated", "“About 50 minutes by car”", "Five swimming pools; bar hours not on the page read"],
            ["Centara Grand Beach Resort Phuket", "Karon; the nearest beach is 100 m away and the centre of Karon Beach 1.1 km", "Not stated", "Not stated", "Three restaurants, including COAST Beach Club & Bistro; no hours on the page read"],
            ["The Shore at Katathani", "“on the far end of Kata Noi Beach”", "“approximately 20 minutes south of Patong Beach”", "50 minutes", "Orora Beachfront Restaurant & Bar, 18:00 to 24:00; Param Para, 18:30 to 24:00; The Nest Beach Club, drinks 11:00 to 19:00"],
          ]}
        />
        <p className="mt-3">
          The Shore is adults only and all pool villas. It is also the only one of the four that
          prints closing times for its bars.
        </p>
      </Section>

      <Section title="How to read it">
        <Bullets>
          <li><strong>You want Bangla Road within reach:</strong> Paradox, the only hotel here that gives a Patong time under a quarter of an hour.</li>
          <li><strong>You want the resort to be the evening:</strong> The Shore. Two venues open until midnight, and the hotel itself tells you the beach is the quiet choice.</li>
          <li><strong>You are with children:</strong> Pullman, with five pools and a kids’ club, or Centara Grand. The Shore does not take them.</li>
          <li><strong>The airport run matters:</strong> the three that state a time say 50 minutes or more, and Paradox allows up to 90. Do not book a dawn flight from here lightly.</li>
        </Bullets>
      </Section>

      <Section title="Evenings outside the hotel">
        <Bullets>
          <li>This site’s Phuket pages describe Kata and Karon as low-key, with beach bars and pubs that go quiet by about 23:00.</li>
          <li>Kata Night Market and the Karon Temple Market are on <A href="/phuket/night-markets/">the Phuket night markets page</A>, with their days.</li>
          <li>For Patong: what Bangla Road is like is on <A href="/phuket/bangla-road/">the Bangla Road page</A>, and how to price the ride back is on <A href="/phuket/getting-around/">getting around Phuket</A>. None of these hotels states a shuttle to Patong.</li>
        </Bullets>
      </Section>

      <Section title="What we left out, and why">
        <Bullets>
          <li>Room prices. We did not check them.</li>
          <li>Kata Beach itself. Kata Rocks’ site gave us an address and nothing more, and Beyond Kata and Sugar Marina would not open, so there is no hotel on the main Kata beach in the table.</li>
          <li>Hilton, Le Méridien and Mövenpick in Karon: their sites would not open.</li>
          <li>A ranking. Nobody here has slept in these hotels.</li>
        </Bullets>
      </Section>

      <StayNearby label="Search Phuket hotels" link="hotelPhuket">
        <p>
          The button opens a search of Phuket hotels, not one of the four. All the areas are compared
          on <A href="/phuket/where-to-stay/">where to stay in Phuket</A>.
        </p>
      </StayNearby>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://www.paradoxhotels.com/phuket", label: "Paradox Resort Phuket (home and dining pages)", note: "“Patong’s vibrant energy is 10–15 minutes by car, while the heritage charm of Phuket Old Town is about 30–40 minutes away.”; “Phuket International Airport is conveniently reached in 60–90 minutes.”; “steps from Karon Beach”." },
          { href: "https://www.pullmanphuketkaron.com/", label: "Pullman Phuket Karon Beach Resort", note: "“On Karon Beach on Phuket’s west coast, at 333 Patak Road, set within 75 acres of tropical gardens”; “About 50 minutes by car.”; five swimming pools and a kids club." },
          { href: "https://www.centarahotelsresorts.com/centaragrand/cpbr", label: "Centara Grand Beach Resort Phuket", note: "“The nearest beach is 100 m”; “1.1 km from the center of Karon Beach”; the three restaurants." },
          { href: "https://www.theshorephuket.com/location/index.php", label: "The Shore at Katathani: location and FAQ pages", note: "“rests on the far end of Kata Noi Beach, approximately 20 minutes south of Patong Beach, and 50 minutes from Phuket International Airport”; “Kata Noi suits couples who want a quieter beach, while Patong suits those who want nightlife.”; the venue hours." },
        ]}
      >
        <p>The photo shows Karon Beach in 2015, not any of the hotels.</p>
      </Sources>

      <FaqList
        items={[
          { q: "Is Kata or Karon closer to Patong?", a: "Karon. Paradox Resort in Karon says Patong is 10 to 15 minutes by car; The Shore at Katathani on Kata Noi says approximately 20 minutes." },
          { q: "Is there nightlife in Kata and Karon?", a: "It is low-key. The latest hours these hotels publish are midnight, at The Shore’s restaurant and bar. For bar streets and clubs you go to Patong." },
          { q: "How far are Kata and Karon from Phuket airport?", a: "About 50 minutes by car according to Pullman Karon and The Shore; Paradox Resort says 60 to 90 minutes." },
          { q: "Which of these hotels is adults only?", a: "The Shore at Katathani, on Kata Noi Beach." },
        ]}
      />

      <Related
        links={[
          { href: "/phuket/where-to-stay/", label: "Where to stay in Phuket" },
          { href: "/phuket/bang-tao-hotels/", label: "Bang Tao hotels" },
          { href: "/phuket/bangla-road/", label: "Bangla Road" },
          { href: "/phuket/night-markets/", label: "Phuket night markets" },
        ]}
      />
    </PageShell>
  );
}
