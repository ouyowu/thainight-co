import type { ReactNode } from "react";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Section } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Thailand Visitor Guides",
  "Every Thailand-wide guide on one page: bar closing times, alcohol-ban days, the laws that catch visitors, money and tipping, last ferries, and festivals.",
  "/thailand/",
);

type Guide = { href: string; label: string; answer: ReactNode };

function GuideList({ guides }: { guides: Guide[] }) {
  return (
    <Bullets>
      {guides.map((guide) => (
        <li key={guide.href}>
          <A href={guide.href}>{guide.label}</A>{guide.label.endsWith("?") ? "" : "."} {guide.answer}
        </li>
      ))}
    </Bullets>
  );
}

const rules: Guide[] = [
  { href: "/thailand/bar-closing-times/", label: "What time bars close", answer: "4 am at most in the big nightlife areas, 2 am elsewhere, and midnight for alcohol in shops and ordinary restaurants." },
  { href: "/thailand/alcohol-ban-days-2027/", label: "Alcohol ban days 2027", answer: "21 February, 20 May, 18 July and the day after are among them, with exemptions." },
  { href: "/thailand/alcohol-ban-days-2026/", label: "Alcohol ban days 2026", answer: "The dates for the year now ending." },
  { href: "/thailand/beer-photo-law/", label: "Can you post a beer photo?", answer: "Taking it is not the problem. Posting it may be." },
  { href: "/thailand/vaping-law-tourists/", label: "Vaping", answer: "Illegal, for tourists too." },
  { href: "/thailand/smoking-law-bars-beaches/", label: "Smoking", answer: "Banned in bars and night markets. Beaches are less clear." },
  { href: "/thailand/scooter-drink-driving-law/", label: "Scooters and drink-driving", answer: "A car licence alone does not cover a scooter." },
];

const door: Guide[] = [
  { href: "/thailand/nightlife-dress-code/", label: "Dress codes and ID at the door", answer: "Flip-flops, sleeveless tops on men and sportswear are what get people stopped." },
  { href: "/thailand/carry-passport-night-out/", label: "Passport on a night out", answer: "When a copy is enough, and which clubs want the original." },
  { href: "/thailand/corkage-minimum-spend/", label: "Corkage, minimum spend and ++", answer: "“++” adds 17.7% to the printed price." },
  { href: "/thailand/tipping-bars-restaurants/", label: "Tipping and service charge", answer: "Optional, and not needed when 10% is on the bill." },
  { href: "/thailand/cabaret-seats/", label: "Cabaret seats: is VIP worth it?", answer: "Usually the middle tier is." },
  { href: "/thailand/vegetarian-halal-night-markets/", label: "Vegetarian and halal at night markets", answer: "The Thai words that rule out fish sauce." },
  { href: "/cash/", label: "Cash and payments", answer: "ATM fees, cards and QR." },
];

const arrive: Guide[] = [
  { href: "/thailand/arrival-card-tdac/", label: "Arrival card (TDAC)", answer: "Required, online, and free. Avoid sites that charge." },
  { href: "/thailand/esim-for-tourists/", label: "eSIM for tourists", answer: "Install it before you fly, so Grab works when you land." },
];

const wrong: Guide[] = [
  { href: "/thailand/emergency-numbers-at-night/", label: "Emergency numbers at night", answer: "1669 for an ambulance, 1155 for the Tourist Police in English." },
  { href: "/thailand/methanol-drink-spiking/", label: "Methanol and spiked drinks", answer: "Blurred vision after drinking means hospital, straight away." },
  { href: "/thailand/lost-passport/", label: "Lost passport", answer: "Police report, embassy, then Immigration, in that order." },
  { href: "/safety/", label: "Safety", answer: "What to carry and how to get home." },
  { href: "/scams/", label: "Scams", answer: "Bar bills, taxis, jet-skis." },
];

const festivals: Guide[] = [
  { href: "/bangkok/songkran/", label: "Songkran in Bangkok 2027", answer: "13–15 April." },
  { href: "/chiang-mai/songkran-2027/", label: "Songkran in Chiang Mai 2027", answer: "Where the water is, and where it moves after dark." },
  { href: "/pattaya/songkran-wan-lai-2027/", label: "Songkran in Pattaya 2027", answer: "The big day comes later, around 19 April." },
  { href: "/thailand/loy-krathong-yi-peng-2027/", label: "Loy Krathong and Yi Peng 2027", answer: "Saturday 13 November by the Thai lunar calendar." },
  { href: "/koh-phangan/full-moon-party-dates-2027/", label: "Full Moon Party dates 2027", answer: "All twelve, four of them moved." },
  { href: "/koh-phangan/half-moon-festival/", label: "Half Moon Festival", answer: "A ticketed party in Ban Tai, on other nights." },
];

const islands: Guide[] = [
  { href: "/thailand/koh-samet-last-ferry/", label: "Last ferry to Koh Samet", answer: "Plan for 17:00, not 18:00." },
  { href: "/thailand/koh-chang-last-ferry/", label: "Last ferry to Koh Chang", answer: "18:30, from one pier only." },
  { href: "/koh-samui/last-ferry-to-samui/", label: "Last ferry to Koh Samui", answer: "19:00 from Donsak with Raja Ferry." },
  { href: "/koh-samui/bangkok-to-samui-overnight-train/", label: "Bangkok to Koh Samui overnight", answer: "Train at 19:50, on the island at 11:45." },
  { href: "/thailand/bangkok-to-koh-tao-overnight/", label: "Bangkok to Koh Tao overnight", answer: "Train or bus to Chumphon, ashore at 08:45." },
  { href: "/koh-phangan/full-moon-party-ferries/", label: "Ferries to the Full Moon Party", answer: "From Samui, Donsak, Surat Thani and Chumphon." },
  { href: "/koh-phangan/full-moon-party-safety-costs/", label: "Full Moon Party: safety and costs", answer: "What two governments warn about." },
  { href: "/koh-phangan/haad-rin-hotels/", label: "Haad Rin hotels", answer: "How far each one is from the party beach." },
];

const towns: Guide[] = [
  { href: "/koh-samui/where-to-stay/", label: "Koh Samui: where to stay", answer: "Which beach matches the night you want." },
  { href: "/koh-samui/chaweng-nightlife/", label: "Chaweng nightlife", answer: "Beach clubs, bars and Muay Thai." },
  { href: "/koh-samui/chaweng-hotels/", label: "Chaweng hotels", answer: "Six on the beach, and how loud." },
  { href: "/koh-samui/bophut-fishermans-village-hotels/", label: "Fisherman’s Village hotels, Bophut", answer: "Which are really in the village." },
  { href: "/hua-hin/night-markets-evening/", label: "Hua Hin at night", answer: "Cicada Market, hotel bars and the airport bus." },
  { href: "/hua-hin/bangkok-to-hua-hin-train/", label: "Bangkok to Hua Hin by train", answer: "And why a day trip ends early." },
  { href: "/chiang-rai/night-bazaar-clock-tower/", label: "Chiang Rai at night", answer: "Night Bazaar, clock tower and walking streets." },
];

export default function ThailandPage() {
  return (
    <PageShell
      path="/thailand/"
      title="Thailand Visitor Guides"
      lead="The rules, money and travel questions that are the same in every Thai city. Each link below comes with the short answer, so you may not need to open it."
    >
      <Section title="Before your first night out">
        <PriceTable
          caption="Five things to sort out, and when"
          headers={["When", "Do this", "Guide"]}
          rows={[
            ["Up to 3 days before landing", "Fill in the free arrival card", <A key="a" href="/thailand/arrival-card-tdac/">TDAC</A>],
            ["Before you fly", "Install an eSIM; leave the vape at home", <A key="b" href="/thailand/esim-for-tourists/">eSIM</A>],
            ["When you pick dates", "Check for alcohol-ban days", <A key="c" href="/thailand/alcohol-ban-days-2027/">2027 dates</A>],
            ["Before you go out", "Copy your passport page; check the dress code", <A key="d" href="/thailand/nightlife-dress-code/">At the door</A>],
            ["At the first ATM", "Take out more, less often, in baht", <A key="e" href="/cash/">Cash</A>],
          ]}
        />
      </Section>

      <Section title="Rules that catch visitors">
        <GuideList guides={rules} />
      </Section>
      <Section title="At the door, at the table, on the bill">
        <GuideList guides={door} />
      </Section>
      <Section title="Arriving">
        <GuideList guides={arrive} />
      </Section>
      <Section title="If something goes wrong">
        <GuideList guides={wrong} />
      </Section>
      <Section title="Festivals and party dates">
        <GuideList guides={festivals} />
      </Section>
      <Section title="Islands and last ferries">
        <GuideList guides={islands} />
      </Section>
      <Section title="Smaller nightlife towns">
        <GuideList guides={towns} />
        <p>
          The four big cities have their own pages: <A href="/bangkok/">Bangkok</A>, <A href="/pattaya/">Pattaya</A>,{" "}
          <A href="/phuket/">Phuket</A> and <A href="/chiang-mai/">Chiang Mai</A>.
        </p>
      </Section>

      <FaqList
        items={[
          { q: "What is the legal drinking age in Thailand?", a: "20. Clubs check, and some accept only an original photo ID, not a copy or a phone picture." },
          { q: "What time do bars close in Thailand?", a: "Licensed venues in Bangkok, Phuket, Pattaya, Chiang Mai and Koh Samui may open until 4 am. Many close earlier, and elsewhere the limit is 2 am." },
          { q: "Which number do I call in an emergency in Thailand?", a: "1669 for an ambulance, 191 for the police and 1155 for the Tourist Police, who can help in English." },
        ]}
      />
    </PageShell>
  );
}
