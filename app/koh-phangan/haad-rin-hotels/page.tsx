import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Where to Stay for the Full Moon Party: Five Haad Rin Hotels by Distance to the Sand",
  "Five hotels in Haad Rin, Koh Phangan, compared by what each says on its own site: how far it is from the Full Moon Party beach, its pool, and whether it collects you from the pier.",
  "/koh-phangan/haad-rin-hotels/",
);

export default function HaadRinHotelsPage() {
  return (
    <PageShell
      path="/koh-phangan/haad-rin-hotels/"
      title="Where to Stay for the Full Moon Party: Five Haad Rin Hotels by Distance to the Sand"
      opening="Staying in Haad Rin means walking home from the Full Moon Party, and the choice is between sleeping on the party beach and sleeping a few minutes from it. Tommy Resort and Phangan Bayshore are on Haad Rin beach itself, and Tommy says it hosts a sound stage every full moon. Sunrise Resort says it is within 50 metres of the beach, and that its beach restaurant becomes a club on party night. Cocohut is on Leela Beach, five minutes’ walk away, and describes itself as peaceful and secluded. Palita Lodge is on Haad Rin beach, 1 km from the pier."
      lead="None of the five states a minimum number of nights for full moon dates on its own site. That does not mean there is none: ask when you book."
    >
      <GuidePhoto {...photos.haadRinAerial} />

      <Section title="What each hotel says about itself">
        <PriceTable
          caption="Five Haad Rin hotels, each in its own words"
          headers={["Hotel", "Where it says it is", "On party night", "Pool", "Getting from the pier", "How current its site looks"]}
          rows={[
            ["Tommy Resort", "“Nestled on the iconic Haad Rin beach”; a short walk from Haad Rin pier", "“we host the best Sound Stage on the beach every Full Moon party”", "Large outdoor salt-water pool with a children’s section", "Pick-up and drop-off at both Thong Sala and Haad Rin piers", "Footer dated 2026"],
            ["Sunrise Resort", "“within 50 metres from Haad Rin”", "Its beach restaurant “turns into the lively club/bar during the night of the Full Moon Party”", "Beachfront swimming pool", "5 minutes’ drive to Haad Rin pier, 30 to Thong Sala; a chargeable shuttle on request", "Undated; mentions a 2017 renovation"],
            ["Phangan Bayshore Resort", "141 Moo 6, Haad Rin; calls Haad Rin beach its home", "Not stated", "“expansive swimming pool”", "Not stated", "Footer dated 2025"],
            ["Palita Lodge", "“on Haad Rin Beach, 1 km from Haad Rin Pier”", "Not stated", "Swimming pool; rooms with private balconies", "5 minutes by car from Haad Rin pier; it lists paid transfers from both piers", "Footer dated 2014"],
            ["Cocohut Beach Resort", "“located on Leela Beach … just 5 minutes’ walk from Haad Rin Beach”", "Not stated; it describes a “peaceful, secluded setting”", "Two bars, by the pool and the beach", "Free pick-up from Haad Rin pier; a shuttle for every boat arrival", "Undated"],
          ]}
        />
      </Section>

      <Section title="How to choose">
        <Bullets>
          <li><strong>You want to be in it:</strong> Tommy Resort or Sunrise Resort. Both say, in their own words, that part of the party happens on their frontage. Do not expect to sleep before it ends.</li>
          <li><strong>You want to walk to it and walk away from it:</strong> Cocohut, on the next beach. It is the only one of the five that uses the word secluded.</li>
          <li><strong>You are arriving with luggage at Thong Sala:</strong> Tommy Resort says it collects from both piers. Sunrise will arrange a shuttle for a charge. Cocohut’s free pick-up is from Haad Rin pier, not Thong Sala.</li>
          <li><strong>You want the most recent information:</strong> Tommy Resort’s site is the only one dated this year. Palita Lodge’s is from 2014, so treat its transfer prices (100 THB a person from Haad Rin pier, 500 THB for one or two people from Thong Sala) as history until the hotel confirms them.</li>
        </Bullets>
      </Section>

      <Section title="The two piers">
        <p>
          Scheduled ferries from Koh Samui and the mainland land at Thong Sala, which Sunrise Resort
          puts 30 minutes’ drive from Haad Rin. Haad Rin has its own pier, which Sunrise and Palita put five
          minutes’ drive away; Palita’s old page describes a boat to it from Bangrak on Samui. Which boats run when is on{" "}
          <A href="/koh-phangan/full-moon-party-ferries/">the ferries page</A>.
        </p>
        <p className="mt-3">
          In the photo above, the long white beach on the right is the party beach. The pier side of
          the village is on the left.
        </p>
      </Section>

      <Section title="What to ask before you book for a full moon date">
        <Bullets>
          <li>Is there a minimum stay over the full moon, and which nights must it include?</li>
          <li>Does the rate you were quoted apply on the party date? Cocohut’s offers page says of one promotional rate that it “may not be used on the full moon party date”.</li>
          <li>Which side of the property is the room on, and how late does the music run there?</li>
          <li>Can they collect you from Thong Sala, and for how much?</li>
        </Bullets>
      </Section>

      <Section title="What we left out, and why">
        <Bullets>
          <li>Room prices. We did not check them.</li>
          <li>Minimum-stay rules. No hotel here prints one on its own site, and we do not repeat what booking sites say.</li>
          <li>Other Haad Rin hotels. Several sites would not open; these five are here because theirs did.</li>
        </Bullets>
      </Section>

      <StayNearby label="Search Koh Phangan hotels" link="hotelKohPhangan">
        <p>
          The button opens a search of the whole island, not one of the hotels above. Before you
          commit to sleeping on the party beach, read{" "}
          <A href="/koh-phangan/full-moon-party-safety-costs/">Full Moon Party safety and costs</A>.
        </p>
      </StayNearby>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://tommyresort.net/", label: "Tommy Resort (home, about and services pages)", note: "“Nestled on the iconic Haad Rin beach, Tommy Resort has been welcoming travelers from around the world for over four decades.”; “we host the best Sound Stage on the beach every Full Moon party”; “pickup and drop-off services at both Thongsala and Haad Rin piers”; “Swimming Pool (100% Salt Pool)”." },
          { href: "https://www.sunrisephangan.com/", label: "Sunrise Resort (home, facilities and contact pages)", note: "“within 50 metres from Haad Rin”; “a 5-minute drive to Haad rin pier and a 30 minutes drive to Thong Sala pier”; the restaurant “which turns into the lively club/bar during the night of the Full Moon Party”; “A chargeable shuttle service can be arranged upon request.”" },
          { href: "https://www.phanganbayshore.com/", label: "Phangan Bayshore Resort", note: "“Resort Address: 141 Moo 6, Haad Rin, Baan Tai, Koh Phangan”; “Haad Rin Beach, home to the iconic Phangan Bayshore Resort”; the pool." },
          { href: "https://www.palitalodge.com/", label: "Palita Lodge (home and how-to-get-there pages; footer 2014)", note: "“Palita Lodge is located on Haad Rin Beach, 1 km from Haad Rin Pier, only 5 minutes from Haad Rin Pier by car.”; the pool and balconies; the transfer prices." },
          { href: "https://www.cocohutkohphangan.com/", label: "Cocohut Beach Resort (home, location and offers pages)", note: "“located on Leela Beach, Koh Phangan, offers a private beach, comfortable rooms, and a peaceful, secluded setting, just 5 minutes’ walk from Haad Rin Beach”; “a free pick-up from Haad Rin Pier”; “The rate may not be used on the full moon party date.”" },
          { href: "https://www.haadrinqueen.com/", label: "Haad Rin Queen", note: "The Koh Samui to Koh Phangan boat and its piers." },
        ]}
      >
        <p>
          Every location is the hotel’s own description; we measured nothing. The aerial photo is from
          2010, and its caption on Wikimedia Commons identifies the right-hand beach as the party
          beach.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Which hotels are on the Full Moon Party beach?", a: "Tommy Resort and Phangan Bayshore Resort place themselves on Haad Rin beach, and Palita Lodge says the same. Sunrise Resort says it is within 50 metres of it." },
          { q: "Where can I stay near the party but away from the noise?", a: "Of these five, Cocohut Beach Resort on Leela Beach is the one that describes itself as peaceful and secluded, five minutes’ walk from Haad Rin beach. We have not slept there." },
          { q: "Do Haad Rin hotels require a minimum stay at full moon?", a: "None of the five states one on its own website. Ask the hotel directly before booking party dates." },
          { q: "How do I get from the ferry to Haad Rin?", a: "Ferries land at Thong Sala, about 30 minutes’ drive away. Tommy Resort collects from both piers; otherwise take a shared taxi and agree the fare first." },
        ]}
      />

      <Related
        links={[
          { href: "/koh-phangan/full-moon-party-ferries/", label: "Ferries to Koh Phangan" },
          { href: "/koh-phangan/full-moon-party-safety-costs/", label: "Full Moon Party: safety and costs" },
          { href: "/koh-phangan/half-moon-festival/", label: "Half Moon Festival" },
          { href: "/koh-samui/where-to-stay/", label: "Koh Samui where to stay" },
        ]}
      />
    </PageShell>
  );
}
