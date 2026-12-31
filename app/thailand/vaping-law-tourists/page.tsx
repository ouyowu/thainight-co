import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Can You Vape in Thailand? The Law and Fines for Tourists",
  "No. Vapes, pods, e-liquid and heat-not-burn devices are illegal in Thailand, for tourists too. The fines the UK government quotes and handling a stop.",
  "/thailand/vaping-law-tourists/",
);

export default function VapingLawPage() {
  return (
    <PageShell
      path="/thailand/vaping-law-tourists/"
      title="Can You Vape in Thailand? What the Law Means for a Tourist"
      opening="No. It is illegal to possess or use a vape in Thailand, and tourists are not exempt. The UK government tells its citizens that this covers any vape, e-cigarette, pod, e-liquid or heat-not-burn device, and that fines are typically 5,000 to 30,000 THB, with confiscation, detention and court also possible. Leave it at home."
      lead="You will see people vaping outside bars, and you may be offered one. Neither makes it legal. The person holding it is the one who has the problem."
    >
      <Section title="What is banned">
        <PriceTable
          caption="From UK government travel advice and Thailand’s tourism authority"
          headers={["Item", "Allowed?"]}
          rows={[
            ["Vape or e-cigarette, any size", "No"],
            ["Disposable vape or pod", "No"],
            ["E-liquid, with the device or without", "No"],
            ["Heat-not-burn device, such as heated tobacco sticks", "No"],
            ["Having one in your bag and not using it", "No. Possession is enough"],
          ]}
        />
        <p>
          The Tourism Authority of Thailand gives the same message: do not bring e-cigarettes or the liquid. It says the ban
          applies to foreigners and Thais, and that breaking it can mean arrest, jail or a fine of several times the item’s value.
        </p>
      </Section>

      <Section title="What can happen">
        <Bullets>
          <li>The device is taken away.</li>
          <li>A fine. The UK says typically 5,000 to 30,000 THB.</li>
          <li>Detention and a court case. You may have to stay in Thailand until it is finished, which can cost you the flight home.</li>
        </Bullets>
        <p>
          Some articles warn of five or ten years in prison. Those figures are usually about importing, selling or customs offences. We did not read the Thai statutes, so
          we do not tell you what a judge would decide in your case.
        </p>
      </Section>

      <Section title="If you already have one with you">
        <Bullets>
          <li><strong>Still at home:</strong> take it out of your bag, along with spare pods and liquid. Check the coat and the wash bag too.</li>
          <li><strong>Flying in from a country where it is legal:</strong> do not carry it through. The ban has no exception for personal use.</li>
          <li><strong>In transit through Bangkok:</strong> we found no official text that says a transit passenger is safe. Ask your airline and assume the answer is no.</li>
          <li><strong>Already in Thailand:</strong> do not carry it on a night out, and do not try to post it home.</li>
        </Bullets>
      </Section>

      <Section title="If police stop you">
        <Bullets>
          <li>Stay calm and polite, and do not hand over money in the street.</li>
          <li>Ask to deal with it at the police station and ask for a receipt for any fine.</li>
          <li>The Tourist Police number is 1155. If you are detained, ask to contact your embassy.</li>
          <li>Have a copy of your passport. See <A href="/thailand/carry-passport-night-out/">do you need your passport on a night out</A>.</li>
        </Bullets>
        <p>
          Someone who demands cash to make it go away may not be an officer at all. The{" "}
          <A href="/scams/">scams page</A> covers that.
        </p>
      </Section>

      <Section title="What about ordinary cigarettes?">
        <p>
          Cigarettes are legal, but where you light one matters. The UK’s advice is that smoking in public places is illegal, with a fine of up
          to 5,000 THB. Look for the marked smoking area outside a bar or club and ask the staff. Do not smoke on a beach unless a sign shows a
          smoking area. Place by place: <A href="/thailand/smoking-law-bars-beaches/">smoking in bars, markets and on beaches</A>.
        </p>
      </Section>

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://www.gov.uk/foreign-travel-advice/thailand/safety-and-security", label: "UK government: Thailand travel advice, safety and security", note: "What is banned, fines of typically 5,000–30,000 THB, possible detention and court, no exception for tourists; up to 5,000 THB for smoking in public." },
          { href: "https://www.tatnews.org/2017/09/electronic-cigarettes-are-illegal-in-thailand/", label: "Tourism Authority of Thailand: electronic cigarettes are illegal", note: "The ban dates from 2014, applies to foreigners and Thais, and covers the liquid." },
        ]}
      >
        <p>This is travel information, not legal advice. Laws change, so read your own government’s page in the week you fly.</p>
      </Sources>

      <FaqList
        items={[
          { q: "Can tourists vape in Thailand?", a: "No. Possessing or using a vape is illegal, with no exception for tourists or for personal use." },
          { q: "What is the fine for vaping in Thailand?", a: "The UK government says typically 5,000 to 30,000 THB, and that confiscation, detention and court proceedings are also possible." },
          { q: "Can I bring a vape in my luggage if I do not use it?", a: "No. Possession itself is illegal, and that includes pods and e-liquid." },
          { q: "Are heated tobacco devices allowed?", a: "No. The UK’s advice names heat-not-burn devices together with vapes." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/beer-photo-law/", label: "Can you post a beer photo?" },
          { href: "/thailand/methanol-drink-spiking/", label: "Methanol and spiked drinks" },
          { href: "/safety/", label: "Night safety in Thailand" },
          { href: "/scams/", label: "Scams to know" },
          { href: "/thailand/carry-passport-night-out/", label: "Passport on a night out" },
          { href: "/thailand/bar-closing-times/", label: "What time bars close" },
          { href: "/thailand/alcohol-ban-days-2027/", label: "Alcohol-ban days 2027" },
          { href: "/thailand/nightlife-dress-code/", label: "Dress codes and ID" },
        ]}
      />
    </PageShell>
  );
}
