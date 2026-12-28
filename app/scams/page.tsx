import type { ReactNode } from "react";
import { Box, Diagram, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { A, Bullets, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Nightlife Scams in Bangkok & Pattaya",
  "Common nightlife scams and how to avoid them: tout shows, padded bills, taxi and tuk-tuk overcharges, fake tickets, jet-ski damage claims and more.",
  "/scams/",
);

const scams: { key: string; title: ReactNode; body: ReactNode; rule: ReactNode }[] = [
  {
    key: "cheap-show",
    title: (
      <>
        “Cheap show” tout trap (<A href="/bangkok/areas/patpong/">Patpong</A>, side sois in Pattaya)
      </>
    ),
    body: "Someone offers a cheap or free show upstairs. Inside, the drinks bill becomes thousands of baht and the door is blocked.",
    rule: "Never follow street touts upstairs or down side alleys.",
  },
  {
    key: "padded-bill",
    title: "Padded bar bill",
    body: "Extra drinks or inflated prices appear on the final bill.",
    rule: (
      <>
        Check the menu, pay round by round, keep the bill tab in view, and{" "}
        <A href="/prices/">check typical prices</A>.
      </>
    ),
  },
  {
    key: "taxi",
    title: "Taxi / tuk-tuk overcharge",
    body: "Meter “broken”, a fixed high price, or a tuk-tuk detour to a gem shop or tailor.",
    rule: (
      <>
        Use Grab or Bolt, or insist on the meter. See{" "}
        <A href="/bangkok/taxi-fare/">Bangkok taxi fares</A>. Ignore “the temple is closed today”. Report a driver on 1584, the Department of Land Transport line, open 24 hours.
      </>
    ),
  },
  {
    key: "fake-tickets",
    title: "Fake or inflated tickets",
    body: "Street sellers near stadiums and show venues sell overpriced or fake seats.",
    rule: (
      <>
        Buy at the official box office or a known booking platform. For stadium cards, see{" "}
        <A href="/bangkok/muay-thai/">Muay Thai tickets</A>.
      </>
    ),
  },
  {
    key: "jet-ski",
    title: "Jet-ski damage claim (Pattaya beach)",
    body: "The operator claims pre-existing damage after you return the jet-ski and demands cash.",
    rule: "Avoid main-beach jet-ski rentals, or photograph and film everything beforehand. Do not hand over your passport as a guarantee: the UK government warns that companies may hold on to it against claimed damage.",
  },
  {
    key: "spiking",
    title: "Drink spiking",
    body: "Rare, but reported in crowded bars and clubs.",
    rule: "Watch your drink being made, don’t leave it unattended, and leave with friends if you feel unwell.",
  },
  {
    key: "snatching",
    title: "Phone and bag snatching",
    body: "Motorbike snatches and pickpocketing in crowds and at the end of the night.",
    rule: "Phone in a front pocket, bag on the wall side, valuables in the hotel safe.",
  },
];

const lines: { hear: string[]; act: string[] }[] = [
  { hear: ["“Cheap show,", "come upstairs”"], act: ["Keep walking.", "Never go up."] },
  { hear: ["“Temple is closed,", "I know a gem shop”"], act: ["Go and look at", "the gate yourself."] },
  { hear: ["“Meter is broken”"], act: ["Get out. Next taxi,", "or use an app."] },
  { hear: ["“Leave your passport", "for the jet-ski”"], act: ["Never hand it over.", "Film the jet-ski first."] },
  { hear: ["“Pay it all at", "the end”"], act: ["Pay each round.", "Keep the slips."] },
];

export default function ScamsPage() {
  return (
    <PageShell
      path="/scams/"
      title="Common Nightlife Scams in Bangkok & Pattaya"
      lead="The common nightlife scams in Bangkok and Pattaya are 'cheap show' tout traps, padded bar bills, taxi and tuk-tuk overcharges, fake tickets, Pattaya jet-ski damage claims, drink spiking and phone snatching. Never follow touts upstairs, pay round by round, use Grab or Bolt, and call Tourist Police on 1155."
    >
      <Diagram
        title="What you hear, and what to do"
        desc="Cheap show, come upstairs: keep walking and never go up. Temple is closed, I know a gem shop: go and look at the gate yourself. Meter is broken: get out and take the next taxi or use an app. Leave your passport for the jet-ski: never hand it over, and film the jet-ski first. Pay it all at the end: pay each round and keep the slips. Trouble with a bill or a theft: call Tourist Police on 1155, 24 hours. Trouble with a taxi: call 1584, 24 hours."
        height={446}
        caption="Take a screenshot of this one. Phone numbers read 29 December 2026."
      >
        <T x={12} y={22} lines="You hear" bold size={15} />
        <T x={192} y={22} lines="You do" bold size={15} />
        {lines.map((line, i) => {
          const y = 34 + i * 62;
          return (
            <g key={line.hear[0]}>
              <Box x={8} y={y} w={160} h={52} tone="red" />
              <T x={16} y={y + (line.hear.length === 1 ? 31 : 22)} lines={line.hear} size={14} />
              <path d={`M171 ${y + 26}h11m-5 -5l5 5l-5 5`} stroke="var(--muted)" strokeWidth={2} fill="none" />
              <Box x={186} y={y} w={166} h={52} />
              <T x={194} y={y + 22} lines={line.act} size={14} />
            </g>
          );
        })}
        <Box x={8} y={352} w={168} h={84} tone="yellow" />
        <T x={92} y={384} lines="1155" size={26} bold anchor="middle" ink="dark" />
        <T x={92} y={405} lines={["Tourist Police: a bill,", "a theft, a threat"]} size={14} anchor="middle" ink="dark" />
        <Box x={184} y={352} w={168} h={84} tone="green" />
        <T x={268} y={384} lines="1584" size={26} bold anchor="middle" />
        <T x={268} y={405} lines={["Land Transport:", "a taxi or its meter"]} size={14} anchor="middle" />
      </Diagram>

      <ol className="list-decimal space-y-5 pl-5">
        {scams.map((scam) => (
          <li key={scam.key}>
            <h2 className="text-base font-semibold text-foreground">{scam.title}</h2>
            <p className="mt-1">{scam.body}</p>
            <p className="mt-1">
              <strong>Rule:</strong> {scam.rule}
            </p>
          </li>
        ))}
      </ol>

      <Section title="General safety habits">
        <Bullets>
          <li>Don’t flash large amounts of cash</li>
          <li>Tell someone roughly where you’re going if you’re alone</li>
          <li>Tourist Police: 1155, 24 hours, in eight languages</li>
        </Bullets>
        <p>
          More: <A href="/safety/">safety tips</A> · <A href="/cash/">cash & payments</A>.
        </p>
      </Section>

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.gov.uk/foreign-travel-advice/thailand/safety-and-security", label: "UK government: Thailand, safety and security", note: "Never hand over a passport as a guarantee for a motorbike or jet-ski; do not leave drinks unattended; bag-snatching from motorbikes." },
          { href: "https://travel.gc.ca/destinations/thailand", label: "Government of Canada: Thailand", note: "Gem and jewellery scams; disputes with taxi and tuk-tuk drivers; spiked food and drinks." },
          { href: "https://www.nationthailand.com/news/general/40072609", label: "The Nation, October 2026", note: "Tourist Police 1155, around the clock, in eight languages." },
          { href: "https://www.pattayamail.com/thailandnews/rangsit-taxi-mafia-faces-tougher-action-over-illegal-parking-and-fare-abuse-564077", label: "Pattaya Mail", note: "1584, around the clock, for drivers who refuse the meter or threaten passengers." },
        ]}
      />

      <FaqList
        items={[
          {
            q: "Is Bangkok nightlife safe for tourists?",
            a: "Mostly, if you avoid the common traps. Never follow street touts upstairs, check the bill round by round, and use Grab or Bolt. Tourist Police is 1155 (English-speaking).",
          },
          {
            q: "What is the Tourist Police number in Thailand?",
            a: "1155, and English is spoken.",
          },
          {
            q: "How do I avoid a padded bar bill?",
            a: "Check the menu, pay round by round, and keep the bill tab in view.",
          },
          {
            q: "What should I do if a taxi driver won't use the meter?",
            a: "Use Grab or Bolt, or insist on the meter. You can report the driver on 1584, the Department of Land Transport line, 24 hours a day.",
          },
          {
            q: "Is drink spiking common in Thai bars?",
            a: "It is rare but reported in crowded bars and clubs. Watch your drink being made, don't leave it unattended, and leave with friends if you feel unwell.",
          },
        ]}
      />
    </PageShell>
  );
}
