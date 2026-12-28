import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Full Moon Party: Safety Warnings, Entry Fee and Costs",
  "What the UK and Canadian governments say about Koh Phangan’s Full Moon Party, where the 24-hour hospital is, and the costs that can be sourced: ferries, tickets for other parties, and the entry fee nobody publishes.",
  "/koh-phangan/full-moon-party-safety-costs/",
);

export default function FullMoonPartySafetyCostsPage() {
  return (
    <PageShell
      path="/koh-phangan/full-moon-party-safety-costs/"
      title="Full Moon Party Safety and Costs: What Governments Warn About and What You Will Pay"
      opening="Two governments name the Full Moon Party in their Thailand advice. The UK says attacks are most common during full moon parties and near bars late at night, and warns about spiked drinks and methanol. Canada says robberies and assaults occur at these events and that passport thefts and losses are common. The nearest hospital, Phangan International Hospital in Ban Tai, states that it is open 24 hours."
      lead="On cost, the fixed parts are the boat, about 350 THB from Koh Samui, and your bed. The entry fee is the part nobody publishes: the last figure from a newspaper is 100 THB, from 2014."
    >
      <GuidePhoto {...photos.fullMoonPartyBeach} />

      <Section title="What the two governments say">
        <PriceTable
          caption="Government travel advice that names full moon parties"
          headers={["Risk", "United Kingdom (updated 22 December 2026)", "Canada (updated 9 December 2026)"]}
          rows={[
            ["Assault", "Attacks “are most common during full moon parties or similar events”, and near bars late at night", "“Robberies and assaults (including sexual assaults) can occur during these events.”"],
            ["Drinks", "Drink spiking “does happen in tourist areas around Thailand, with male and female victims”; drinks in bars “are often stronger than those in the UK”", "“Never leave food or drinks unattended or in the care of strangers.”"],
            ["Methanol", "“Even small amounts of methanol can kill.” It reports deaths in Thailand", "—"],
            ["Passport", "Do not hand it over as a guarantee to a motorcycle or jet-ski rental business", "“Passport thefts and losses are common.”"],
            ["Getting home", "“Pre-arrange your transport home so you do not have to accept lifts in unlicensed vehicles.”", "—"],
            ["Drugs", "Possessing small quantities “can lead to heavy fines or imprisonment”", "—"],
            ["The sea", "—", "Deaths from contact with poisonous jellyfish have occurred off Koh Pha Ngan, among other places"],
          ]}
        />
        <p className="mt-3">
          Canada’s overall level for Thailand is “Exercise a high degree of caution”, and Australia’s is
          the same. Australia’s page, updated 4 December 2026, does not name full moon parties, but it
          warns of drink spiking and methanol and says to stay with people you trust at bars and in
          taxis. The US advisory would not open for us.
        </p>
      </Section>

      <Section title="Turning that into a plan">
        <Bullets>
          <li><strong>Before you go out:</strong> decide how you are getting back and with whom. If you are sleeping in Haad Rin, that is a walk; anywhere else on the island, arrange the ride in advance, as the UK advises.</li>
          <li><strong>Passport:</strong> the original is the thing most often lost. Whether to carry it at all is covered on <A href="/thailand/carry-passport-night-out/">the passport page</A>; never leave it as a deposit for a scooter.</li>
          <li><strong>Drinks:</strong> buy your own, watch them being opened or poured, and do not put one down. Both governments say the same thing in different words.</li>
          <li><strong>Valuables:</strong> the organiser of Jungle Experience, another Koh Phangan party, tells its guests to leave bank cards and unnecessary valuables locked at their accommodation. Take cash for the night and one card at most.</li>
          <li><strong>The sea:</strong> a night swim after drinking is a bad idea on any beach; Canada’s note on jellyfish around Koh Pha Ngan is one more reason.</li>
          <li><strong>Scooters:</strong> a helmet is required by law, the UK points out.</li>
        </Bullets>
      </Section>

      <Section title="If something goes wrong">
        <Bullets>
          <li><strong>Hospital:</strong> Phangan International Hospital, part of the Bangkok Hospital group, at 1/17 Moo 1 Baan Tai. It states “Open 24 hours” and gives the number 077-429-559. Haad Rin hotels give their addresses in the same subdistrict, Baan Tai.</li>
          <li><strong>Police on the night:</strong> in May 2023 Bangkok Post reported police, immigration officers and local officials deployed at the beach from about 8 pm for a party of about 20,000 people.</li>
          <li><strong>A place to lie down:</strong> in 2014 The Nation reported a sleep area set up on the beach for partygoers. We could not confirm it still exists.</li>
        </Bullets>
        <p className="mt-3">General emergency numbers and insurance notes are on <A href="/safety/">the safety page</A>.</p>
      </Section>

      <Section title="What it costs: the parts with a source">
        <PriceTable
          caption="Full Moon Party costs that can be sourced"
          headers={["Item", "Figure", "Source and date"]}
          rows={[
            ["Ferry, Koh Samui to Koh Phangan", "350 THB each way on most sailings; 250 THB on one midday boat", "Lomprayah’s booking search, for January 2027"],
            ["Ferry, Donsak to Koh Phangan", "270 THB by car ferry; 550 THB by Lomprayah", "Raja Ferry and Lomprayah"],
            ["Entry fee at Haad Rin", "100 THB in 2014; no current official figure", "Bangkok Post, October 2014"],
            ["Jungle Experience, the night before", "1,000 THB online, 1,200 THB at the gate, one drink included", "Organiser’s page for its November 2026 event"],
            ["Half Moon Festival night party", "3,500 THB with 4 drinks; cheaper two weeks ahead, the organiser says", "Organiser’s ticket page"],
            ["Shared taxi, Thong Sala to Haad Rin", "No official fare", "—"],
          ]}
        />
        <Bullets>
          <li>In 2014 Bangkok Post reported that the fee was collected by the Haad Rin business association and went towards cleaning the beach and roads. We cannot tell you today’s fee. Treat any figure you read online, including that one, as unconfirmed, and carry small notes.</li>
          <li>We did not survey room prices. Hotels on the beach are compared on <A href="/koh-phangan/haad-rin-hotels/">the Haad Rin hotels page</A>.</li>
          <li>Drink prices on the beach are not published anywhere official. Bring cash; see <A href="/cash/">cash and payments</A>.</li>
        </Bullets>
      </Section>

      <Section title="Rules that apply on the night">
        <Bullets>
          <li>The legal drinking age is 20.</li>
          <li>Shops may sell alcohol from 11:00 to midnight. Koh Phangan is not one of the areas named in the 4 am rule for licensed venues; the detail is on <A href="/thailand/bar-closing-times/">the closing times page</A>.</li>
          <li>We found no official list of party rules, such as bans on glass, from a government or organiser source.</li>
        </Bullets>
      </Section>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://www.gov.uk/foreign-travel-advice/thailand/safety-and-security", label: "UK government travel advice: Thailand, safety and security (updated 22 December 2026)", note: "Every UK quotation in the table; the helmet law." },
          { href: "https://travel.gc.ca/destinations/thailand", label: "Government of Canada travel advice: Thailand (updated 9 December 2026)", note: "“Be careful at night in entertainment areas”, naming Koh Pha Ngan and full moon parties; the other Canadian quotations." },
          { href: "https://www.smartraveller.gov.au/destinations/asia/thailand", label: "Australian government travel advice: Thailand (updated 4 December 2026)", note: "The overall level; “Don't leave food or drinks unattended.”; the methanol warning." },
          { href: "https://www.bangkokhospital.com/en/samui/branch/phangan-international-hospital", label: "Bangkok Hospital Samui: Phangan International Hospital", note: "“1/17 Moo 1 Baan Tai, Koh Phangan”; “Open 24 hours”; the telephone number." },
          { href: "https://www.bangkokpost.com/thailand/general/2564109/full-moon-party-draws-20-000-tourists-to-koh-phangan", label: "Bangkok Post (5 May 2023)", note: "About 20,000 people; officers deployed at Rin Beach around 8 pm." },
          { href: "https://www.bangkokpost.com/thailand/special-reports/437180/on-koh-phangan-the-party-continues", label: "Bangkok Post (12 October 2014)", note: "A 100-baht entry fee and what it paid for." },
          { href: "https://www.nationthailand.com/thai-destination/30242879", label: "The Nation (9 September 2014)", note: "“A sleep area has also been set up on the beach”." },
          { href: "https://www.lomprayah.com/time-table", label: "Lomprayah: booking search", note: "Adult one-way fares for 21 January 2027." },
          { href: "https://www.rajaferryport.com/fare?route=donsak-koh-phangan", label: "Raja Ferry: fares, Donsak to Koh Phangan", note: "Adult 270.00 baht." },
          { href: "https://jungle-experience.com/jungle-experience-festival-23rd-november-2026/", label: "Jungle Experience: 23 November 2026 event", note: "Ticket prices; “Please leave bank cards and unnecessary valuables securely locked at your accommodation.”" },
          { href: "https://www.halfmoonfestival.com/halfmoon-festival-ticketdetails", label: "Half Moon Festival: ticket details", note: "“Entrance Price: 3500฿” for the night party." },
        ]}
      >
        <p>
          The plan in the second section is our reading of the advisories, not their wording. The
          photo is from March 2015.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Is the Full Moon Party safe?", a: "The UK and Canadian governments both single it out in their Thailand advice: for assaults, spiked drinks and lost or stolen passports. Arrange your way home beforehand and keep hold of your own drink." },
          { q: "How much is entry to the Full Moon Party?", a: "No official current figure is published. The last one reported by a newspaper was 100 THB, in 2014. Carry small notes in case one is charged." },
          { q: "Is there a hospital near the Full Moon Party?", a: "Phangan International Hospital in Baan Tai states that it is open 24 hours." },
          { q: "How old do you have to be?", a: "The legal drinking age in Thailand is 20. We found no published age rule for the beach itself; ticketed parties on the island, such as the Half Moon Festival, set 20." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/methanol-drink-spiking/", label: "Methanol and spiked drinks" },
          { href: "/koh-phangan/full-moon-party-ferries/", label: "Ferries to Koh Phangan" },
          { href: "/koh-phangan/haad-rin-hotels/", label: "Hotels in Haad Rin" },
          { href: "/safety/", label: "Safety" },
          { href: "/scams/", label: "Scams" },
        ]}
      />
    </PageShell>
  );
}
