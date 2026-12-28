import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Thailand Emergency Numbers: Who to Call at Night",
  "1669 for an ambulance, 191 for the police, 199 for fire, 1155 for the Tourist Police. Which one to call, what to say, and what to do without a Thai SIM.",
  "/thailand/emergency-numbers-at-night/",
);

const calls: { ask: string[]; number: string; who: string; tone: "red" | "yellow" | "green" }[] = [
  { ask: ["Someone is hurt, or", "will not wake up"], number: "1669", who: "Ambulance", tone: "red" },
  { ask: ["A crime or a fight", "is happening now"], number: "191", who: "Police", tone: "red" },
  { ask: ["Fire or smoke"], number: "199", who: "Fire", tone: "red" },
  { ask: ["Theft, a bad bill, or you", "need an interpreter"], number: "1155", who: "Tourist Police", tone: "yellow" },
  { ask: ["A taxi overcharged you", "or refused the meter"], number: "1584", who: "Land Transport", tone: "green" },
];

export default function EmergencyNumbersPage() {
  return (
    <PageShell
      path="/thailand/emergency-numbers-at-night/"
      title="Thailand Emergency Numbers: Who to Call at Night"
      opening="Call 1669 for an ambulance, 191 for the police and 199 for a fire. For anything where you need help in English, call the Tourist Police on 1155. The line is open 24 hours, works in eight languages and can interpret for you. If someone’s life is in danger, call 1669 first."
      lead="Save them before you go out. A bar at 01:00, with one bar of signal, is a poor place to search."
    >
      <Diagram
        title="Which emergency number to call in Thailand"
        desc="Someone is hurt or will not wake up: 1669, ambulance. A crime or a fight is happening now: 191, police. Fire or smoke: 199, fire service. Theft, a disputed bill or you need an interpreter: 1155, Tourist Police. A taxi overcharged you or refused the meter: 1584, Department of Land Transport."
        height={362}
        caption="Take a screenshot of this one and keep it on your phone."
      >
        <T x={12} y={22} lines="What is wrong?" bold size={15} />
        <T x={348} y={22} lines="Call" bold size={15} anchor="end" />
        {calls.map((call, i) => {
          const y = 36 + i * 65;
          const dark = call.tone === "yellow";
          return (
            <g key={call.number}>
              <Box x={8} y={y} w={206} h={54} />
              <T x={18} y={y + (call.ask.length === 1 ? 31 : 23)} lines={call.ask} size={14} />
              <path d={`M218 ${y + 27}H232M227 ${y + 22}L232 ${y + 27}L227 ${y + 32}`} stroke="var(--muted)" strokeWidth={2} fill="none" />
              <Box x={236} y={y} w={116} h={54} tone={call.tone} />
              <T x={294} y={y + 28} lines={call.number} bold size={24} anchor="middle" ink={dark ? "dark" : "cream"} />
              <T x={294} y={y + 46} lines={call.who} size={13} anchor="middle" ink={dark ? "dark" : "cream"} />
            </g>
          );
        })}
      </Diagram>

      <Section title="What to say">
        <p>Speak slowly and give these in order. If the call drops, they already have the part that matters.</p>
        <ol className="list-decimal space-y-1 pl-5">
          <li><strong>Where you are.</strong> The bar or hotel name, the road, and the soi number. Hand the phone to a member of staff if you are not sure.</li>
          <li><strong>What happened.</strong> “Motorbike accident.” “He is not breathing well.” “Someone took my bag.”</li>
          <li><strong>How many people,</strong> and whether they are awake.</li>
          <li><strong>Your phone number,</strong> and the name of someone who will wait at the road.</li>
        </ol>
        <p>
          Send one person out to the main road. Many bars are down a lane or up a flight of stairs that a crew cannot see from the street.
        </p>
      </Section>

      <Section title="If you have no Thai SIM">
        <Bullets>
          <li>Many tourist eSIMs carry data only, with no phone number. You can open a map but you cannot dial 1669 from that line.</li>
          <li>Ask the bar, a hotel lobby or a convenience store to call. This is often fastest anyway, because they can give the address in Thai.</li>
          <li>The UK government says the Tourist Police have an app, Thailand Tourist Police, for visitors who do not have a Thai SIM. Install and open it before the night, not during it.</li>
          <li>Your home SIM may still make calls while roaming. Check before you travel.</li>
        </Bullets>
      </Section>

      <Section title="The other useful numbers">
        <PriceTable
          caption="Other Thai hotlines worth saving"
          headers={["Number", "Who", "When"]}
          rows={[
            ["1441", "Anti Online Scam Operation Center", "A fake hotel or ticket booking. Press 1 to ask for the account to be frozen"],
            ["1646", "Erawan Medical Center, Bangkok", "Listed by the government for medical rescue in the capital"],
            ["1193", "Highway Police", "A breakdown or crash on a main road between provinces"],
            ["1197", "Bangkok traffic information", "Road closures on event nights"],
            ["1599", "Royal Thai Police", "General questions, or a complaint about an officer"],
            ["1672", "Tourism Authority of Thailand", "Travel information, not emergencies"],
          ]}
        />
      </Section>

      <Section title="Three common night problems">
        <Bullets>
          <li><strong>A drink made someone ill.</strong> Trouble seeing, confusion or a bad headache hours later needs a hospital, not sleep. See <A href="/thailand/methanol-drink-spiking/">methanol and spiked drinks</A>.</li>
          <li><strong>The bill is wrong.</strong> Ask for it item by item, stay calm, and call 1155 from the table. More on <A href="/scams/">common scams</A>.</li>
          <li><strong>The passport is gone.</strong> You need a police report first. The steps are on <A href="/thailand/lost-passport/">lost passport in Thailand</A>.</li>
        </Bullets>
        <p>
          Then call your travel insurer. Most have a 24-hour line, and some want to hear from you before a hospital admits you. Save that
          number with the others.
        </p>
      </Section>

      <BookingBox title="Stay online" items={[{ label: "Thailand eSIM: check if it includes calls", link: "esim" }]} />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.gov.uk/foreign-travel-advice/thailand/getting-help", label: "GOV.UK: getting help in Thailand", note: "191, 1669, 199 and 1155, and the Tourist Police app for visitors without a Thai SIM." },
          { href: "https://www.nationthailand.com/news/general/40074929", label: "The Nation, quoting the Royal Thai Police (22 December 2026)", note: "What 191, 1669, 1155, 1441, 1193, 1197 and 1599 are for; 1155 is open all day in eight languages with interpreting; 1669 is free." },
          { href: "https://www.thailand.go.th/issue-focus-detail/009_152", label: "Thailand.go.th: important phone numbers", note: "1584, 1646 and 1672. Last updated in July 2023." },
        ]}
      >
        <p>
          The GOV.UK page also lists 191 as a single number for ambulance, fire and police. The Thailand.go.th page prints 1155 against
          “fire”, which no other source here supports; we use 199. We have not tested response times.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What is the emergency number in Thailand?", a: "191 for the police and 1669 for an ambulance. For help in English, call the Tourist Police on 1155." },
          { q: "Do the Tourist Police speak English?", a: "Yes. The police say the 1155 line is open around the clock in eight languages and can help with interpreting." },
          { q: "Is an ambulance free in Thailand?", a: "The call to 1669 is free. Hospital treatment is not free for visitors, so have your insurance details ready." },
          { q: "Can I call 1155 without a Thai SIM?", a: "Not from a data-only eSIM. Ask staff to call, or use the Tourist Police app, which is meant for visitors without a Thai SIM." },
        ]}
      />

      <Related
        links={[
          { href: "/safety/", label: "Nightlife safety" },
          { href: "/scams/", label: "Common scams" },
          { href: "/thailand/lost-passport/", label: "Lost passport" },
          { href: "/thailand/methanol-drink-spiking/", label: "Methanol and spiked drinks" },
          { href: "/thailand/esim-for-tourists/", label: "Tourist eSIM" },
        ]}
      />
    </PageShell>
  );
}
