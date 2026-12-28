import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Can You Post a Beer Photo in Thailand? The Alcohol Ad Law",
  "The UK and Canada both warn that posting pictures of alcohol from Thailand can be illegal. What the 2025 law says, who it targets, and how to share a night out without the risk.",
  "/thailand/beer-photo-law/",
);

export default function BeerPhotoPage() {
  return (
    <PageShell
      path="/thailand/beer-photo-law/"
      title="Can You Post a Photo of Your Beer in Thailand?"
      opening="Be careful with it. The UK government says posting images of people drinking can be illegal in Thailand, for the person who uploads and for the people in the picture. Canada says you could be fined or taken to court. The law is aimed at promotion, and since November 2025 it has a specific ban on influencers and well-known people promoting alcohol for commercial benefit by showing its name or logo. We could not confirm how it is applied to an ordinary holiday photo."
      lead="Taking the picture is not what the advice warns about. Posting it publicly is."
    >
      <Section title="What the law covers">
        <p>
          Thailand’s Alcoholic Beverage Control Act restricts how alcohol is advertised. An amended version came into force on 8 November 2025.
          Law firms that summarise it describe these parts:
        </p>
        <PriceTable
          caption="Advertising rules in the amended act, as summarised by law firms"
          headers={["Rule", "In plain words"]}
          rows={[
            ["Section 32/1", "No alcohol advertising, except factual or educational information under set conditions"],
            ["Section 32/2", "Celebrities, influencers and well-known people may not promote alcohol for commercial benefit by showing its name or logo"],
            ["Section 32/3", "No alcohol names or logos on other products where that could reasonably be seen as promoting alcohol"],
            ["Section 43/1", "Advertising violations: up to 6 months in prison, a fine of up to 100,000 THB, or both"],
          ]}
        />
      </Section>

      <Section title="Does that include a tourist’s post?">
        <p>
          This is the unclear part. The two governments above warn travellers in general terms. A Thai news report on an
          earlier draft said the change would let the public share pictures of drinks without punishment. The law firms’ summaries put
          the weight on advertising and on people with a following.
        </p>
        <p>
          Under the older version of the law, Thai media reported fines for ordinary-looking posts, including a man who said he was fined after
          writing a beer review on Facebook. We found no report of a tourist fined for one holiday picture, but not finding one is not proof that it is safe.
        </p>
      </Section>

      <Section title="A sensible way to share your night">
        <PriceTable
          caption="Our own judgement, not taken from the law or a source"
          headers={["Post", "Risk"]}
          rows={[
            ["The skyline, the band, the street, your dinner", "None that we know of"],
            ["Friends at a table, no bottles or labels in view", "Low"],
            ["A glass or bottle with the brand showing", "Higher"],
            ["A caption that praises the drink or tells people to buy it", "Highest"],
            ["Any alcohol post in return for free drinks or money", "Avoid it. It looks like paid promotion"],
          ]}
        />
        <Bullets>
          <li>Crop the label out, or photograph the view and not the table.</li>
          <li>Do not tag the drinks brand or the bar’s promotion.</li>
          <li>Ask before you post other people. The UK says they can be fined too.</li>
          <li>The simplest choice is to leave the alcohol out of the public post. We found nothing that says waiting until you are home changes the rule.</li>
        </Bullets>
      </Section>

      <Section title="If a bar offers you a deal for a post">
        <p>
          “Free drink for a story” can sound harmless. The influencer rule names well-known people and commercial benefit, and we cannot tell you where the line sits for a small account. Our advice is to say no and pay for the drink.
        </p>
      </Section>

      <Section title="Other alcohol rules that catch visitors">
        <Bullets>
          <li>Shops and bars have legal hours: see <A href="/thailand/bar-closing-times/">what time bars close</A>.</li>
          <li>Some holidays restrict sales: see <A href="/thailand/alcohol-ban-days-2027/">alcohol-ban days in 2027</A>.</li>
          <li>The drinking age is 20, and some doors ask for ID: see <A href="/thailand/nightlife-dress-code/">dress codes and ID</A>.</li>
        </Bullets>
      </Section>

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://www.gov.uk/foreign-travel-advice/thailand/safety-and-security", label: "UK government: Thailand, safety and security", note: "Posting images of people drinking can be illegal, for the uploader and the people shown." },
          { href: "https://travel.gc.ca/destinations/thailand", label: "Government of Canada: travel advice for Thailand", note: "You could be fined or taken to court for posting pictures that include alcohol." },
          { href: "https://www.rajahtannasia.com/viewpoints/regulatory-updates-on-alcohol-advertising-under-the-alcoholic-beverages-control-act-no-2-b-e-2568/", label: "Rajah & Tann: alcohol advertising under the amended act", note: "Sections 32/1 to 32/5." },
          { href: "https://fosrlaw.com/2025/thailand-alcohol-control-act-2025/", label: "FOSR Law: Alcohol Control Act 2025", note: "Penalties under section 43/1." },
          { href: "https://thethaiger.com/news/national/alcohol-act-revamp-thailand-raises-the-bar-on-booze-ads", label: "The Thaiger: report on an earlier draft", note: "The draft’s intention for public posts, and fines reported under the older law." },
        ]}
      >
        <p>We read summaries by law firms, not the Thai text. This is travel information, not legal advice.</p>
      </Sources>

      <FaqList
        items={[
          { q: "Is it illegal to post a beer photo in Thailand?", a: "It can be. The UK and Canadian governments both warn travellers about it. How the 2025 law is applied to an ordinary private post is not clear from the sources we read." },
          { q: "Can the people in the photo get in trouble?", a: "The UK says yes: both the person who uploads the image and the people in it could be fined or imprisoned." },
          { q: "What is the fine?", a: "Law-firm summaries of the 2025 act give up to 100,000 THB, up to 6 months in prison, or both, for advertising violations." },
          { q: "Can influencers promote bars in Thailand?", a: "They may not promote alcohol for commercial benefit by showing its name or logo. Get legal advice before taking paid work with a bar." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/bar-closing-times/", label: "What time bars close" },
          { href: "/thailand/alcohol-ban-days-2027/", label: "Alcohol-ban days 2027" },
          { href: "/thailand/vaping-law-tourists/", label: "Vaping law for tourists" },
          { href: "/thailand/nightlife-dress-code/", label: "Dress codes and ID" },
          { href: "/bangkok/rooftop-bars/", label: "Bangkok rooftop bars" },
          { href: "/safety/", label: "Night safety in Thailand" },
        ]}
      />
    </PageShell>
  );
}
