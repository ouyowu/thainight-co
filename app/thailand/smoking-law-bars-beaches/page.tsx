import { Box, Diagram, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Smoking in Thailand: Bars, Night Markets and Beaches",
  "Where a cigarette can cost you 5,000 THB on a night out: bars, terraces, night markets, hotels and beaches, and why the beach rule is not clear any more.",
  "/thailand/smoking-law-bars-beaches/",
);

const places = [
  { name: "Inside a bar, club or restaurant", rule: "No", tone: "red" },
  { name: "Terrace of an air-conditioned bar", rule: "No", tone: "red" },
  { name: "Night market, inside or outside", rule: "No", tone: "red" },
  { name: "Hotel room, station, pier, taxi", rule: "No", tone: "red" },
  { name: "Beach", rule: "Ask", tone: "yellow" },
  { name: "Marked smoking area", rule: "Yes", tone: "green" },
] as const;

export default function SmokingLawPage() {
  return (
    <PageShell
      path="/thailand/smoking-law-bars-beaches/"
      title="Smoking in Thailand: Bars, Night Markets, Hotels and Beaches"
      opening="Cigarettes are legal in Thailand, but most places you go on a night out are smoke-free by law: bars, clubs, restaurants, hotels and markets, including open-air night markets. The fine is up to 5,000 THB. Smoke only where a sign marks a smoking area. On beaches, the 2023 national order appears to have expired. Bang Saen has its own rule, and other places may too. The safe answer is not to light up on the sand."
      lead="You will see people ignoring all of this. That does not help you if an officer picks you."
    >
      <Diagram
        title="Can you smoke here?"
        desc="No: inside a bar, club or restaurant; on the terrace of an air-conditioned bar; in a night market, inside or outside; in a hotel room, station, pier or taxi. Ask first: on a beach. Yes: in a marked smoking area."
        height={places.length * 46 + 16}
        caption="A summary of the rules below. Staff can show you the smoking area, but their permission does not change the law."
      >
        {places.map((place, i) => (
          <g key={place.name}>
            <Box x={12} y={12 + i * 46} w={56} h={34} tone={place.tone} />
            <T x={40} y={35 + i * 46} lines={place.rule} size={16} bold anchor="middle" ink={place.tone === "yellow" ? "dark" : "cream"} />
            <T x={82} y={34 + i * 46} lines={place.name} size={15} />
          </g>
        ))}
      </Diagram>

      <Section title="The rules, place by place">
        <PriceTable
          caption="Smoke-free places under the Tobacco Products Control Act 2017 and the 2018 health ministry notice"
          headers={["Place", "What the rule says"]}
          rows={[
            ["Bar, pub, club or restaurant with air-conditioning", "No smoking indoors or in its outdoor area"],
            ["Bar or restaurant without air-conditioning", "No smoking inside, or within 5 metres of doors, windows and air vents"],
            ["Markets", "No smoking in the inside and outside areas"],
            ["Hotels, resorts and homestays", "No smoking on the premises or within 5 metres of doors, windows and air vents; read as covering guest rooms"],
            ["Stations, piers and terminals", "No smoking inside, on platforms or within 5 metres of entrances"],
            ["Trains, buses, taxis and ferries", "No smoking"],
            ["Stadiums and sports grounds", "No smoking, stands included"],
            ["Public parks", "No smoking"],
          ]}
        />
        <p>
          This is how the Campaign for Tobacco-Free Kids’ legal database summarises the law. Practice is looser: many open-fronted bars put out
          ashtrays. An ashtray shows that the bar does not mind. It does not change the law.
        </p>
      </Section>

      <Section title="On a night out">
        <Bullets>
          <li><strong>Ask “smoking area, where?” before you light up.</strong> Clubs and rooftop bars often have a corner or a step outside.</li>
          <li><strong>Check that you can come back in.</strong> Some doors charge again or take your stamp off. Take your bag and your drink ticket.</li>
          <li><strong>No smoking area? Leave the premises.</strong> Then stay at least five metres from doors, windows and air vents, because the space around them counts too.</li>
          <li><strong>In a night market, walk out of it first.</strong> Open air makes no difference to the rule.</li>
          <li><strong>In your hotel, use the marked area.</strong> A cleaning charge can hurt more than the fine. Ask at check-in about a balcony; do not assume.</li>
          <li><strong>Carry the butt until you find a bin.</strong> Dropping it is a separate problem.</li>
        </Bullets>
      </Section>

      <Section title="Beaches: what we could and could not confirm">
        <p>
          Many guides still say that smoking on a Thai beach means a 100,000 THB fine or a year in prison. That comes from a national order
          covering 24 beaches, and the detail those guides leave out is that each version was written to last two years.
        </p>
        <PriceTable
          caption="The national beach orders"
          headers={["Order", "Started", "Written to last"]}
          rows={[
            ["1064/2560", "February 2018", "2 years"],
            ["864/2563", "13 August 2020 (signed 24 June)", "2 years"],
            ["A third order", "24 March 2023", "2 years, so until March 2025"],
          ]}
        />
        <p>
          In a column on 16 December 2026, the anti-smoking campaigner Dr Prakit Vathesatogkit wrote that he had just learned the third order had expired. He
          said Bang Saen’s town council had issued its own, from 5 June 2025 until 2028, and that he did not know whether other beaches had done the same.
          We found no newer national order either, which is not proof that none exists.
        </p>
        <Bullets>
          <li>The 2020 list included Patong, Bang Saen, Cha-am, Khao Takiab in Hua Hin, Bophut on Koh Samui and Khao Lak. Signs there may still be up.</li>
          <li>Bang Saen is the one to take most seriously. The same column says the town plans to spend 15 million THB on cameras that spot smokers and litter.</li>
          <li>Everywhere else, smoke only in a marked smoking area. If there is none, leave the beach first, and never leave a butt in the sand.</li>
        </Bullets>
      </Section>

      <Section title="Shisha and vapes are a different matter">
        <p>
          These are not covered by finding a smoking area. The Tourism Authority of Thailand told visitors in 2019 that shisha, electronic shisha and
          e-cigarettes are all illegal. You may still see a pipe on a bar table. We found no later official statement that allows it, so leave it alone. The penalties for
          vaping, which are higher, are on <A href="/thailand/vaping-law-tourists/">vaping in Thailand</A>.
        </p>
      </Section>

      <Section title="At the airport">
        <p>
          The same notice said that the big airports closed the smoking rooms inside their terminals in 2019. Plan to have your last cigarette outside,
          in the marked area, before security. If you are changing planes, assume there is nowhere to smoke.
        </p>
      </Section>

      <Section title="If you are fined">
        <Bullets>
          <li>Put it out and stay polite. Arguing about other smokers does not help.</li>
          <li>Ask to pay at the police station or office, and ask for a receipt. 5,000 THB is the maximum for smoking in a banned place, not a fixed price.</li>
          <li>If the story keeps changing or someone wants cash in the street, call the Tourist Police on 1155. More on <A href="/scams/">the scams page</A>.</li>
        </Bullets>
      </Section>

      <Sources
        checked="31 December 2026"
        items={[
          { href: "https://www.tobaccocontrollaws.org/legislation/thailand/smoke-free/sf-indoor-places", label: "Tobacco Control Laws: Thailand, indoor places", note: "Bars, restaurants, hotels, stations and transport; the five-metre rule." },
          { href: "https://www.tobaccocontrollaws.org/legislation/Thailand/smoke-free/sf-outdoor-places", label: "Tobacco Control Laws: Thailand, outdoor places", note: "Markets, parks and sports grounds." },
          { href: "https://www.gov.uk/foreign-travel-advice/thailand/safety-and-security", label: "UK government: Thailand travel advice", note: "A fine of up to 5,000 THB for smoking in public." },
          { href: "https://www.tatnews.org/2019/11/tat-highlights-anti-smoking-laws-in-thailand/", label: "Tourism Authority of Thailand, November 2019", note: "Shisha and e-cigarettes, airport smoking rooms, and the 5,000 THB fine." },
          { href: "https://www.thaipbs.or.th/news/content/267413", label: "Thai PBS: the 2017 beach order (in Thai)", note: "The two-year term." },
          { href: "https://www.brighttv.co.th/news/social/royal-gazette-litter", label: "Bright TV: the 2020 beach order (in Thai)", note: "The list of beaches, the penalty and the two-year term." },
          { href: "https://www.chiangmainews.co.th/news/4243185/", label: "Chiang Mai News, 16 December 2026 (in Thai)", note: "The 2023 order and its end, and Bang Saen’s own rule and cameras." },
        ]}
      >
        <p>
          Not confirmed: whether a new national beach order exists, which towns besides Bang Saen have their own, and how often tourists are fined. This is travel information, not legal advice.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Can you smoke in bars in Thailand?", a: "Not by law. Bars, pubs and clubs are smoke-free, and if the place is air-conditioned the ban covers its outdoor area too. Ask for the marked smoking area." },
          { q: "What is the fine for smoking in Thailand?", a: "Up to 5,000 THB for smoking in a banned place." },
          { q: "Can you smoke on the beach in Thailand?", a: "Best not to. The national order for 24 beaches appears to have expired in March 2025, but Bang Saen has its own rule until 2028 and other towns may too. Use a marked smoking area or leave the beach first." },
          { q: "Can you smoke at a night market?", a: "No. The ban on smoking in markets covers the inside and the outside areas." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/vaping-law-tourists/", label: "Vaping in Thailand" },
          { href: "/thailand/beer-photo-law/", label: "Can you post a beer photo?" },
          { href: "/thailand/bar-closing-times/", label: "What time bars close" },
          { href: "/thailand/nightlife-dress-code/", label: "Dress codes and ID at the door" },
        ]}
      />
    </PageShell>
  );
}
