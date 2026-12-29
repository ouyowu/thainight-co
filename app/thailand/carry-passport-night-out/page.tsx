import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Do You Need Your Passport on a Night Out in Thailand?",
  "What the UK and Canadian governments tell their citizens about carrying a passport in Thailand, what a copy is good for, and a simple plan for a night out.",
  "/thailand/carry-passport-night-out/",
);

export default function CarryPassportPage() {
  return (
    <PageShell
      path="/thailand/carry-passport-night-out/"
      title="Do You Need Your Passport on a Night Out in Thailand?"
      opening="You do not have to carry the original everywhere, but you do have to be able to show ID. The UK government tells its citizens that Thai police may ask to check a passport, that someone without it could be asked to produce it at a police station within 24 hours, and that a copy of the photo page is usually enough. Canada’s advice is stricter: carry identification at all times, carry a photocopy of the photo page and your visa or entry stamp, and expect that police may still ask for the original."
      lead="So for a night out: take a clear copy of the photo page and of the page with your entry stamp, keep photos of both on your phone, and leave the original locked at the hotel unless a venue has told you it needs it."
    >
      <GuidePhoto {...photos.khaoSan} />

      <Section title="What the two governments say">
        <PriceTable
          caption="Official travel advice on carrying a passport in Thailand"
          headers={["Government", "Their wording"]}
          rows={[
            [
              "United Kingdom",
              "“Police may ask to check your passport. If you do not have it with you, you could be asked to produce it within 24 hours at a police station. Usually, a copy of the photo page of your passport will be sufficient.”",
            ],
            [
              "Canada",
              "“You must carry identification at all times. Carry a photocopy of your passport bio-data page and Thai visa or entry stamp. Police may still require that you produce the original document. If you fail to do so, you could be detained.”",
            ],
          ]}
        />
        <p>
          Both agree on the practical point: a copy is what you carry, and the original has to be
          reachable. They differ on how much risk is left. The UK says a copy is “usually” enough.
          Canada warns that you could be detained if you cannot produce the original when asked.
        </p>
        <p>
          These are two governments advising their own citizens. Neither page is Thai law, and we
          did not read the Thai statute.
        </p>
      </Section>

      <Section title="What to copy">
        <Bullets>
          <li>The photo page.</li>
          <li>The page with your Thai visa or entry stamp. Canada’s advice names this page; the photo page alone does not show how you entered.</li>
          <li>A photo of both on your phone as a backup, in case the paper copy gets wet or lost.</li>
        </Bullets>
      </Section>

      <Section title="When you will want the original">
        <Bullets>
          <li>Checking in to a hotel.</li>
          <li>At a bank or a currency exchange counter that asks for it.</li>
          <li>If the police ask for it after seeing your copy. Keep it somewhere you can reach within a day, which is the window the UK advice describes.</li>
        </Bullets>
      </Section>

      <Section title="One thing not to do">
        <p>
          Do not hand your passport over as a deposit. The UK advice says: “Do not hand your
          passport over as a guarantee, for example to motorcycle or jet-ski rental businesses.
          Companies may hold on to passports against claimed damage.” If a rental shop insists, use
          another shop. More on that kind of trouble: <A href="/scams/">scams</A>.
        </p>
      </Section>

      <Section title="A simple plan for the night">
        <ol className="list-decimal space-y-1 pl-5">
          <li>Before you go out: paper copy of the two pages in your wallet, photos of them on your phone, original in the room safe.</li>
          <li>At a club door: show the copy. If the venue wants more, a second photo ID with your date of birth helps.</li>
          <li>If police ask: show the copy, stay polite, and offer to bring the original.</li>
          <li>If you lose the original: get a police report and contact your embassy. Your hotel can help with both.</li>
        </ol>
        <p>
          Door policies are set by each venue and we have not checked them one by one. If a
          particular club matters to your night, ask it before you go. Wider advice for the night
          is on the <A href="/safety/">safety</A> page.
        </p>
      </Section>

      <BookingBox
        title="Stay online"
        items={[{ label: "Thailand eSIM, for the photos and your embassy’s number", link: "esim" }]}
      />

      <Sources
        checked="26 December 2026"
        items={[
          {
            href: "https://www.gov.uk/foreign-travel-advice/thailand/safety-and-security",
            label: "GOV.UK: foreign travel advice, Thailand, safety and security",
            note: "The “Personal ID” paragraph, and the warning not to hand a passport over as a guarantee.",
          },
          {
            href: "https://travel.gc.ca/destinations/thailand",
            label: "Government of Canada: travel advice for Thailand",
            note: "The “Identification” paragraph. The page says it was last updated on 9 December 2026.",
          },
        ]}
      >
        <p>
          Not found on an official page: a stated fine for not carrying a passport, and whether
          clubs accept a copy at the door.
        </p>
      </Sources>

      <FaqList
        items={[
          {
            q: "Is a photo of my passport on my phone enough in Thailand?",
            a: "Neither government says so. The UK advice says a copy of the photo page is usually sufficient; Canada says to carry a photocopy. Carry paper and keep the phone photo as a backup.",
          },
          {
            q: "Can I be fined for not having my passport on me in Thailand?",
            a: "We did not find an official page that states a fine. The UK advice describes being asked to produce the passport at a police station within 24 hours; Canada says you could be detained if you cannot produce the original.",
          },
          {
            q: "Should I carry my original passport on a night out?",
            a: "It is a trade-off the official pages do not settle. Carrying it removes the risk Canada describes and adds the risk of losing it. If you do carry it, keep it in a zipped inner pocket.",
          },
          {
            q: "Do clubs in Thailand accept a passport copy at the door?",
            a: "Door policies are set by each venue and we have not checked them. Ask the venue before you go if it matters.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/vaping-law-tourists/", label: "Vaping law for tourists" },
          { href: "/safety/", label: "Nightlife safety" },
          { href: "/scams/", label: "Scams" },
          { href: "/bangkok/faq/", label: "Bangkok FAQ" },
          { href: "/thailand/esim-for-tourists/", label: "Tourist eSIM" },
          { href: "/thailand/lost-passport/", label: "Lost passport: what to do" },
        ]}
      />
    </PageShell>
  );
}
