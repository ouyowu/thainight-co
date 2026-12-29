import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Vegetarian and Halal at Thai Night Markets: What to Ask",
  "Eating vegetarian, vegan or halal at a Thai night market: what jay and mangsawirat really exclude, Thai phrases to show, and Bangkok’s halal-heavy market.",
  "/thailand/vegetarian-halal-night-markets/",
);

const rules = [
  { food: "Meat, fish, seafood", jay: "No", veg: "No" },
  { food: "Fish sauce, shrimp paste", jay: "No", veg: "Ask" },
  { food: "Eggs", jay: "No", veg: "Often yes" },
  { food: "Milk, butter", jay: "No", veg: "Often yes" },
  { food: "Garlic, onion, chives", jay: "No", veg: "Yes" },
];

const phrases = [
  { thai: "กินเจ", say: "gin jay", means: "I eat jay (no animal products)" },
  { thai: "ไม่ใส่เนื้อสัตว์", say: "mai sai nuea sat", means: "no meat in it" },
  { thai: "ไม่ใส่น้ำปลา", say: "mai sai nam pla", means: "no fish sauce" },
  { thai: "ไม่ใส่กะปิ", say: "mai sai kapi", means: "no shrimp paste" },
  { thai: "ไม่กินหมู", say: "mai gin moo", means: "I don’t eat pork" },
  { thai: "ฮาลาลไหม", say: "halal mai?", means: "is it halal?" },
];

const cell = (value: string) => (value === "No" ? "red" : value === "Yes" ? "green" : "plain");

export default function VegetarianHalalNightMarketsPage() {
  return (
    <PageShell
      path="/thailand/vegetarian-halal-night-markets/"
      title="Vegetarian and Halal Food at Thai Night Markets"
      opening="At a Thai night market, ask for “jay” if you are vegan and “mangsawirat” if you are vegetarian. Jay leaves out all animal products, including eggs and dairy, and also garlic and onion. Mangsawirat can still contain egg and milk. For halal, look for the certification mark on the stall, or go where halal stalls are the core of the market: in Bangkok that is Ramkhamhaeng Night Market."
      lead="The hard part is what you cannot see. Fish sauce, shrimp paste and a shared wok matter more than the name of the dish."
    >
      <Diagram
        title="Jay or mangsawirat: what each one leaves out"
        desc="Meat, fish and seafood: not in jay, not in mangsawirat. Fish sauce and shrimp paste: not in jay; in mangsawirat, ask. Eggs: not in jay; often allowed in mangsawirat. Milk and butter: not in jay; often allowed in mangsawirat. Garlic, onion and chives: not in jay; allowed in mangsawirat."
        height={272}
        caption="Red is out, green is in. “Ask” is our caution: cooks do not all treat seasoning the same way."
      >
        <T x={12} y={20} lines="Is it allowed?" ink="muted" />
        <T x={219} y={20} lines="Jay เจ" size={14} bold anchor="middle" ink="yellow" />
        <T x={305} y={14} lines={["Mangsawirat", "มังสวิรัติ"]} bold anchor="middle" ink="yellow" />
        {rules.map((row, i) => (
          <g key={row.food}>
            <T x={12} y={64 + i * 46} lines={row.food} />
            <Box x={182} y={42 + i * 46} w={74} h={36} tone={cell(row.jay)} />
            <T x={219} y={65 + i * 46} lines={row.jay} anchor="middle" bold />
            <Box x={262} y={42 + i * 46} w={86} h={36} tone={cell(row.veg)} />
            <T x={305} y={65 + i * 46} lines={row.veg} anchor="middle" bold />
          </g>
        ))}
      </Diagram>

      <Section title="Phrases to show the stall">
        <Diagram
          title="Six Thai phrases for a food stall"
          desc="Gin jay: I eat jay, no animal products. Mai sai nuea sat: no meat in it. Mai sai nam pla: no fish sauce. Mai sai kapi: no shrimp paste. Mai gin moo: I don’t eat pork. Halal mai: is it halal?"
          height={334}
          caption="Save the picture and point. Add “krap” if you are a man, “ka” if you are a woman."
        >
          {phrases.map((row, i) => (
            <g key={row.say}>
              <Box x={12} y={8 + i * 54} w={336} h={48} />
              <T x={24} y={39 + i * 54} lines={row.thai} size={18} bold ink="yellow" />
              <T x={146} y={28 + i * 54} lines={row.say} size={14} bold />
              <T x={146} y={46 + i * 54} lines={row.means} ink="muted" />
            </g>
          ))}
        </Diagram>
      </Section>

      <Section title="Vegetarian and vegan: what goes wrong">
        <Bullets>
          <li><strong>“No meat” is not “no fish sauce”.</strong> Many stalls season everything with it. Use the phrase above.</li>
          <li><strong>Som tam</strong> often has dried shrimp and fish sauce, and sometimes fermented fish. Ask for none before the pounding starts.</li>
          <li><strong>Curries</strong> are cooked in advance, and curry paste often contains shrimp paste. It cannot be taken out later.</li>
          <li><strong>One wok, one grill.</strong> If that is a problem for you, choose fruit, roti, mango sticky rice or a stall that cooks only jay food.</li>
          <li><strong>Eat garlic?</strong> Then jay is stricter than you need, but it is the word that rules out fish sauce, eggs and milk at once.</li>
        </Bullets>
        <p>
          The easy season is the nine-day Vegetarian Festival in the ninth lunar month, usually in September or October, when jay food is
          everywhere. We have seen 30 September to 8 October given for 2027, but no official notice yet.
        </p>
      </Section>

      <Section title="Halal: how to tell">
        <Bullets>
          <li><strong>Look for the mark.</strong> Halal certification in Thailand is run by the Central Islamic Council of Thailand. Its document list shows permits to use the mark that last two or three years.</li>
          <li><strong>The mark is changing.</strong> The council lists a 2026 announcement about changes to the certification mark. We could not open the text or see the new design, so an unfamiliar version is not proof of a fake.</li>
          <li><strong>A Muslim cook without a certificate is common</strong> at markets. Ask, and decide for yourself.</li>
          <li><strong>“No pork” is not halal.</strong> It says nothing about the meat, the oil or the cooking wine.</li>
        </Bullets>
        <p>
          <strong>Ramkhamhaeng Night Market</strong> in Bang Kapi, Bangkok, is the market to start with. A 2026 guide describes halal stalls as
          its backbone, next to clothing and groceries, with some non-halal vendors among them. It is laid out in an L, so walk both arms. Most
          vendors want cash, and no opening hours are published, so go in the early evening.
        </p>
      </Section>

      <Section title="Which market to choose">
        <PriceTable
          caption="Night markets for vegetarian and halal eaters"
          headers={["You eat", "Try", "Why"]}
          rows={[
            ["Halal", "Ramkhamhaeng Night Market, Bangkok", "Halal stalls at its core; ask at the others"],
            ["Vegetarian with egg and milk", "Any large market with sweets and drinks", "Fruit, roti and desserts are easy to find"],
            ["Vegan", "A market near your hotel, with the phrase card", "Few stalls cook only jay food; ask one that cooks to order"],
            ["A mixed group", "A food hall such as the one at ICONSIAM", "Many kitchens under one roof, so everyone finds something"],
          ]}
        />
        <p>
          Hours and stations: <A href="/bangkok/night-markets/">Bangkok</A>, <A href="/pattaya/night-markets/">Pattaya</A>,{" "}
          <A href="/chiang-mai/night-markets/">Chiang Mai</A>, <A href="/phuket/night-markets/">Phuket</A> and{" "}
          <A href="/hua-hin/night-markets-evening/">Hua Hin</A>. For the food hall, see <A href="/bangkok/iconsiam-evening/">ICONSIAM in the evening</A>.
        </p>
      </Section>

      <BookingBox items={[{ label: "Thailand eSIM (for maps and translation)", link: "esim" }]} />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.pptvhd36.com/health/food/1904", label: "PPTV Health (in Thai)", note: "What jay and mangsawirat exclude, including eggs, dairy and the pungent vegetables." },
          { href: "https://www.halal.or.th/en/document/domestic", label: "Central Islamic Council of Thailand: documents", note: "The list of announcements: the 2026 change to the mark, and two- and three-year permits. Titles only." },
          { href: "https://www.visitthailandtoday.com/markets-shopping/bangkok/ramkhamhaeng-night-market", label: "Visit Thailand Today: Ramkhamhaeng Night Market, September 2026", note: "Halal stalls, layout, cash and the missing hours. An independent guide, not the market." },
        ]}
      >
        <p>
          Not confirmed: which stalls at Jodd Fairs, Asiatique or any other market are certified, the new halal mark, and official 2027 festival
          dates. The notes on som tam, curry paste and the phrases are general knowledge of Thai cooking and language, not from these pages.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What does jay mean on Thai food?", a: "Jay (เจ) food has no animal products at all, including eggs and dairy, and no garlic, onion or other pungent vegetables. It is the closest word to vegan." },
          { q: "Is Thai street food vegetarian?", a: "Not by default. Fish sauce and shrimp paste are in many dishes that look vegetarian. Say “mai sai nam pla” for no fish sauce, or “gin jay” for no animal products." },
          { q: "Where can I find halal street food in Bangkok?", a: "Ramkhamhaeng Night Market in Bang Kapi is known for it, with halal stalls at its core. Some non-halal vendors trade there too, so ask or look for the mark." },
          { q: "When is the Vegetarian Festival in 2027?", a: "30 September to 8 October has been given, but we have not seen an official notice. It follows the ninth lunar month." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/late-night-food/", label: "Bangkok food after midnight" },
          { href: "/bangkok/nightlife-without-alcohol/", label: "A Bangkok night without alcohol" },
          { href: "/bangkok/jodd-fairs-vs-asiatique/", label: "Jodd Fairs vs Asiatique" },
          { href: "/cash/", label: "Cash and payments" },
        ]}
      />
    </PageShell>
  );
}
