import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Riding a Scooter in Thailand: Licence, Helmet, Drink-Driving",
  "A car licence alone is not enough for a rental scooter in Thailand. What licence you need, the maximum fines, the drink-driving limit of 50 mg or 20 mg, and what it does to your insurance.",
  "/thailand/scooter-drink-driving-law/",
);

export default function ScooterLawPage() {
  return (
    <PageShell
      path="/thailand/scooter-drink-driving-law/"
      title="Scooters on a Night Out: Licence, Helmet and the Drink-Driving Limit"
      opening="To ride a scooter legally in Thailand you need either a Thai motorcycle licence, or your own licence with an international driving permit that has a motorcycle endorsement. A car licence alone does not meet that. Drink-driving starts at 50 mg of alcohol per 100 ml of blood, but only 20 mg if you have no valid licence for that vehicle, which is the position many tourists on rented scooters are in. The penalty is up to a year in prison, a fine of 5,000 to 20,000 THB, or both."
      lead="So the practical rule is short: if you are going to drink, do not take the scooter out at all. Leave it at the hotel and book a ride."
    >
      <Section title="The rules and the maximum fines">
        <PriceTable
          caption="Maximum penalties for the offences tourists meet most"
          headers={["Offence", "Penalty"]}
          rows={[
            ["No helmet, rider or passenger", "Up to 2,000 THB"],
            ["No valid licence for the vehicle", "Up to 1,000 THB, up to a month in jail, or both"],
            ["Speeding, red light, phone in hand", "Up to 4,000 THB each"],
            ["Drink-driving, first offence", "5,000–20,000 THB, up to a year in prison, or both"],
          ]}
        />
        <p>
          These are upper limits. The ticket you are given at the roadside can be lower, which is why different guides quote different numbers.
          A Thai law firm that reads the statute adds that for drink-driving the court must also suspend or revoke the licence, and that the
          penalties rise steeply if somebody is hurt.
        </p>
      </Section>

      <Section title="Which licence do you need?">
        <Bullets>
          <li>Canada tells its citizens that riding without a Thai motorcycle licence, or an international permit with a motorcycle endorsement, is illegal.</li>
          <li>The UK says to carry both your licence and the 1968 version of the international driving permit. You cannot buy that permit once you have left the UK.</li>
          <li>Some countries issue a different version of the permit, and guides disagree about which ones Thailand accepts. Ask the office that issues yours before you fly.</li>
          <li>A rental shop that hands you the keys without asking has not made it legal.</li>
        </Bullets>
      </Section>

      <Section title="The drink-driving limit">
        <PriceTable
          caption="Alcohol per 100 ml of blood"
          headers={["Who", "Limit"]}
          rows={[
            ["Most licensed drivers", "50 mg"],
            ["Under 20, or on a probationary licence", "20 mg"],
            ["No valid licence for that vehicle", "20 mg"],
          ]}
        />
        <p>
          Do not try to work out how many beers that is. It depends on your body, the pour and the hour. Refusing the breath test does not help
          either: police can hold you while the test is arranged.
        </p>
      </Section>

      <Section title="The insurance problem is bigger than the fine">
        <p>
          The UK warns that riding without a valid licence could invalidate your travel insurance and leave you unable to claim after an accident. It adds
          that many insurers expect you to hold the licence you would need for the same bike at home, and that rental scooters in tourist areas are
          often unregistered. Ireland strongly recommends against renting one.
        </p>
        <p>
          Do not leave your passport as a deposit. The UK, Ireland and Canada all warn about rental shops keeping passports when they claim the vehicle is damaged.
        </p>
      </Section>

      <Section title="New Year and Songkran">
        <p>
          Checks are heaviest around these two holidays. For this New Year the main period is 29 December 2026 to 4 January 2027. In
          the same week a year earlier, police reported 17,550 checkpoints and 18,098 drink-driving cases across the country. Police have also ordered that every driver in a crash is tested for alcohol.
        </p>
      </Section>

      <Section title="If you are stopped">
        <Bullets>
          <li>Pull over, take off the helmet and be polite.</li>
          <li>Show your licence, permit and a copy of your passport. See <A href="/thailand/carry-passport-night-out/">what to carry on a night out</A>.</li>
          <li>Ask for a written ticket. Offer to pay at the police station, and keep the receipt.</li>
          <li>The Tourist Police number is 1155. For an ambulance call 1669.</li>
        </Bullets>
      </Section>

      <Section title="How to get home instead">
        <Bullets>
          <li><strong>Bangkok:</strong> <A href="/bangkok/last-train-getting-back/">last trains and the ride after them</A>.</li>
          <li><strong>Pattaya:</strong> <A href="/pattaya/baht-bus/">the baht bus</A>, or an app car.</li>
          <li><strong>Phuket:</strong> <A href="/phuket/smart-bus-last-bus/">the last Smart Bus</A> runs late from Patong to Karon and Kata.</li>
          <li><strong>Chiang Mai:</strong> <A href="/chiang-mai/getting-around-at-night/">red trucks and apps at night</A>.</li>
        </Bullets>
      </Section>

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://www.gov.uk/foreign-travel-advice/thailand/safety-and-security", label: "UK government: Thailand, safety and security", note: "Helmet law; licence, permit and insurance advice; passports as deposits; unregistered rental bikes." },
          { href: "https://www.gov.uk/driving-abroad/international-driving-permit", label: "UK government: which driving permit you need", note: "Lists the 1968 permit for Thailand." },
          { href: "https://travel.gc.ca/destinations/thailand", label: "Government of Canada: travel advice for Thailand", note: "A motorcycle endorsement is required; helmets are mandatory for passengers too." },
          { href: "https://www.ireland.ie/en/dfa/overseas-travel/advice/thailand/", label: "Irish government: Thailand travel advice", note: "Recommends against renting a scooter or motorcycle." },
          { href: "https://www.thailawonline.com/dui-laws-and-penalties-in-thailand/", label: "ThaiLawOnline: drink-driving law and penalties", note: "The 50 mg and 20 mg limits and who they apply to; first-offence penalties; refusing a test." },
          { href: "https://thethaiger.com/news/national/seven-dangerous-days-thailand-new-year-2027-road-safety", label: "The Thaiger, December 2026: New Year road campaign", note: "Dates, last year’s checkpoint and drink-driving totals, and maximum fines." },
          { href: "https://www.byklo.rent/en/blog/thailand-motorbike-police-checkpoint-fines/", label: "Byklo: checkpoint fines by statute", note: "Why quoted fines differ; the licence penalty; where fines are paid." },
        ]}
      >
        <p>This is travel information, not legal advice.</p>
      </Sources>

      <FaqList
        items={[
          { q: "Can I ride a scooter in Thailand with a car licence?", a: "No. You need a motorcycle entitlement and an international permit that shows it, or a Thai motorcycle licence." },
          { q: "What is the drink-driving limit in Thailand?", a: "50 mg of alcohol per 100 ml of blood for most drivers. It is 20 mg if you are under 20, on a probationary licence, or have no valid licence for that vehicle." },
          { q: "What is the fine for no helmet in Thailand?", a: "Up to 2,000 THB. A roadside ticket can be lower." },
          { q: "Will my travel insurance cover a scooter crash?", a: "Often not, if you did not hold the right licence. Read your policy before you rent." },
        ]}
      />

      <Related
        links={[
          { href: "/safety/", label: "Night safety in Thailand" },
          { href: "/pattaya/getting-around/", label: "Getting around Pattaya" },
          { href: "/phuket/getting-around/", label: "Getting around Phuket" },
          { href: "/chiang-mai/getting-around-at-night/", label: "Getting around Chiang Mai at night" },
          { href: "/bangkok/last-train-getting-back/", label: "Bangkok: last trains" },
          { href: "/thailand/bar-closing-times/", label: "What time bars close" },
          { href: "/bangkok/motorbike-taxi-at-night/", label: "Motorbike taxis at night" },
        ]}
      />
    </PageShell>
  );
}
