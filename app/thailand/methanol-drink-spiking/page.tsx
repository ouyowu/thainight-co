import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Methanol and Spiked Drinks in Thailand: Signs and What to Do",
  "The UK reports deaths from methanol in Thailand. What to drink and what to skip, the warning signs up to 48 hours later, and what to do if you think a drink was spiked.",
  "/thailand/methanol-drink-spiking/",
);

export default function DrinkSafetyPage() {
  return (
    <PageShell
      path="/thailand/methanol-drink-spiking/"
      title="Methanol and Spiked Drinks: What to Skip, What to Watch For"
      opening="The UK government says there have been deaths and serious illness in Thailand from drinks containing methanol, and that you cannot detect it by taste or smell. To lower the risk, choose branded beer, cider, wine or ready-mixed drinks in sealed bottles or cans. Skip free shots, buckets and unlabelled spirits. If a hangover comes with blurred vision, go to a hospital straight away. The ambulance number is 1669."
      lead="We found no official count of how often this happens to tourists, so we do not guess. The precautions are easy, and methanol can cause blindness or death."
    >
      <Section title="What to order">
        <PriceTable
          caption="Lower-risk and higher-risk drinks, following UK advice"
          headers={["Lower risk", "Higher risk"]}
          rows={[
            ["Branded beer or cider, opened in front of you", "Free shots and free cocktails"],
            ["Wine or ready-mixed drinks in sealed bottles and cans", "Buckets, jugs, shots and cocktails made with spirits"],
            ["Drinks from licensed bars, hotels and shops", "Homemade or street-side alcohol"],
            ["—", "Unlabelled bottles, or a famous brand at a strangely low price"],
          ]}
        />
        <p>
          The danger is in spirits, because methanol is sometimes mixed illegally with real alcohol. No list removes the risk completely. A sealed, branded drink reduces it.
        </p>
      </Section>

      <Section title="Signs of methanol poisoning">
        <PriceTable
          caption="UK Travel Aware: what to watch for"
          headers={["When", "Signs"]}
          rows={[
            ["Early", "Vomiting, poor judgement, loss of balance, drowsiness"],
            ["12 to 48 hours after drinking", "Stomach pain, dizziness, fast breathing or breathlessness, blurred vision or blindness, fits, coma"],
          ]}
        />
        <p>
          At first it looks like being drunk, and then like a bad hangover. <strong>Changes in eyesight are the distinctive warning.</strong> Blurred vision,
          pain from bright light, tunnel vision or a snowy picture like an old television all mean hospital, now.
        </p>
      </Section>

      <Section title="If you think it is methanol">
        <Bullets>
          <li>Go to the nearest hospital or call 1669. Do not go to bed to sleep it off.</li>
          <li>Say the word “methanol”, and say what was drunk, where and when.</li>
          <li>UK advice is that treatment works best within 10 to 30 hours of drinking, so do not wait to see if it improves.</li>
          <li>Tell everyone who drank the same thing, even if they feel fine.</li>
          <li>Do not leave a sick friend alone in a hotel room.</li>
        </Bullets>
      </Section>

      <Section title="Spiked drinks">
        <p>
          Spiking is a different problem: somebody adds a drug, or more alcohol, to your drink. The UK says it happens in tourist areas around
          Thailand, to men and to women. Warning signs include feeling unusually drunk, sleepy, confused or unwell, especially after only a little alcohol.
        </p>
        <Bullets>
          <li>Watch your drink being made, and keep it in your hand.</li>
          <li>Do not accept a drink from someone you have just met. Leave one that has been out of your sight.</li>
          <li>If you feel wrong, tell a friend at once and get to a safe place together. If you are alone, ask the staff at a hotel or a busy venue for help.</li>
          <li>Check your bank and card accounts afterwards, and call your bank if anything is wrong. The UK says some victims later found payments they had not authorised.</li>
        </Bullets>
      </Section>

      <Section title="Before you go out">
        <Bullets>
          <li>Save your hotel’s address in Thai on your phone.</li>
          <li>Agree with your friends that nobody goes home alone.</li>
          <li>Know your ride: see <A href="/bangkok/last-train-getting-back/">getting back in Bangkok</A>.</li>
          <li>Check that your travel insurance pays for hospital care. Ireland’s advice is that private hospitals in Thailand are excellent but can be expensive.</li>
        </Bullets>
      </Section>

      <Section title="Numbers to save">
        <PriceTable
          caption="Emergency numbers in Thailand"
          headers={["Who", "Number"]}
          rows={[
            ["Ambulance", "1669"],
            ["Police", "191"],
            ["Tourist Police", "1155"],
          ]}
        />
      </Section>

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://www.gov.uk/foreign-travel-advice/thailand/safety-and-security", label: "UK government: Thailand, safety and security", note: "Deaths and serious illness from methanol in Thailand; spiking in tourist areas, with male and female victims." },
          { href: "https://travelaware.campaign.gov.uk/spiking-and-methanol-poisoning/", label: "UK Travel Aware: spiking and methanol poisoning", note: "Signs and timing, which drinks to choose or avoid, treatment window, what to do." },
          { href: "https://www.gov.uk/foreign-travel-advice/thailand/getting-help", label: "UK government: getting help in Thailand", note: "Emergency numbers." },
          { href: "https://www.ireland.ie/en/dfa/overseas-travel/advice/thailand/", label: "Irish government: Thailand travel advice", note: "Drugged drinks in tourist areas; private hospitals and insurance." },
        ]}
      >
        <p>This page repeats government advice. It is not medical advice. If you are worried, call 1669 or go to a hospital.</p>
      </Sources>

      <FaqList
        items={[
          { q: "Is methanol poisoning a risk in Thailand?", a: "The UK government says there have been deaths and cases of serious illness in Thailand. It gives no figure for how common it is." },
          { q: "Can you taste methanol in a drink?", a: "No. The UK’s advice is that it cannot be identified by taste or smell." },
          { q: "How long after drinking do symptoms appear?", a: "Early signs look like being drunk. The serious ones, including blurred vision, can come 12 to 48 hours after drinking." },
          { q: "Are bucket drinks safe?", a: "UK advice is to be careful with buckets, because they are spirit-based and you often cannot see what goes in. A sealed beer is the safer choice." },
        ]}
      />

      <Related
        links={[
          { href: "/safety/", label: "Night safety in Thailand" },
          { href: "/scams/", label: "Scams to know" },
          { href: "/koh-phangan/full-moon-party-safety-costs/", label: "Full Moon Party safety" },
          { href: "/phuket/bangla-road/", label: "Bangla Road" },
          { href: "/bangkok/khao-san-hotels/", label: "Khao San hotels" },
          { href: "/thailand/scooter-drink-driving-law/", label: "Scooters and drink-driving" },
          { href: "/thailand/emergency-numbers-at-night/", label: "Emergency numbers: who to call at night" },
        ]}
      />
    </PageShell>
  );
}
