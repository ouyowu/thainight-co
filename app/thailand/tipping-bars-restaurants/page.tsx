import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, Down, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Tipping in Thailand: Bars, Restaurants and Service Charge",
  "Do you tip in Thailand? Not if 10% service charge is on the bill. What the consumer board says about the charge, when to refuse it, and what people leave.",
  "/thailand/tipping-bars-restaurants/",
);

const bill = [
  ["Food and drinks", "1,000"],
  ["Service charge 10%", "100"],
  ["VAT 7%", "77"],
] as const;

export default function TippingPage() {
  return (
    <PageShell
      path="/thailand/tipping-bars-restaurants/"
      title="Tipping in Thailand: Bars, Restaurants and the 10% Service Charge"
      opening="Tipping in Thailand is optional. If the bill already shows a service charge, usually 10%, you have paid for service and need not add more. If it does not, people round up or leave a little change. Thailand’s consumer board says a tip is voluntary, and that a service charge must be displayed before you order. If it was not, you can refuse to pay it."
      lead="Read the bill first. The two things look alike, and only one of them is your choice."
    >
      <Diagram
        title="A bill with service charge, line by line"
        desc="Food and drinks 1,000 baht. Service charge 10 percent, 100 baht. VAT 7 percent on the total, 77 baht. Total 1,177 baht. The service charge line is the service. A tip on top is optional."
        height={222}
        caption="An example, not a real venue. VAT is worked out on the price plus the service charge."
      >
        <Box x={12} y={10} w={336} h={158} />
        {bill.map(([label, value], i) => (
          <g key={label}>
            {i === 1 ? <Box x={20} y={48} w={320} h={32} tone="yellow" /> : null}
            <T x={30} y={36 + i * 34} lines={label} size={15} bold={i === 1} ink={i === 1 ? "dark" : "cream"} />
            <T x={330} y={36 + i * 34} lines={value} size={15} anchor="end" bold={i === 1} ink={i === 1 ? "dark" : "cream"} />
          </g>
        ))}
        <path d="M30 122H330" stroke="var(--muted)" strokeWidth={1.5} strokeDasharray="4 4" />
        <T x={30} y={150} lines="You pay" size={17} bold />
        <T x={330} y={150} lines="1,177 THB" size={17} bold anchor="end" />
        <T x={12} y={192} lines="The yellow line is the service." bold ink="yellow" />
        <T x={12} y={211} lines="Anything you add after it is a tip, and optional." ink="muted" />
      </Diagram>

      <Section title="Should you tip? Two questions">
        <Diagram
          title="Tip or not"
          desc="Question one: is there a service charge on the bill? If yes, no tip is needed; leave the coins if you like. If no, go to question two: was the service good? If yes, round up, or leave 20 to 50 baht. If no, leave nothing; nobody will chase you."
          height={262}
          caption="The 20 to 50 THB figure is custom, not a rule. There is no official amount."
        >
          <Box x={12} y={10} w={336} h={36} tone="yellow" />
          <T x={24} y={33} lines="1. Service charge on the bill?" size={15} bold ink="dark" />
          <Down x={40} y1={50} y2={112} />
          <T x={54} y={86} lines="No" bold ink="yellow" />
          <Box x={120} y={58} w={228} h={46} tone="green" />
          <T x={132} y={77} lines={["Yes: no tip needed.", "Leave the coins if you like."]} />
          <Box x={12} y={116} w={336} h={36} tone="yellow" />
          <T x={24} y={139} lines="2. Was the service good?" size={15} bold ink="dark" />
          <Box x={12} y={164} w={162} h={86} tone="green" />
          <T x={24} y={186} lines="Yes" bold />
          <T x={24} y={206} lines={["Round up, or leave", "20 to 50 THB."]} />
          <Box x={186} y={164} w={162} h={86} />
          <T x={198} y={186} lines="No" bold />
          <T x={198} y={206} lines={["Leave nothing.", "It is not an insult."]} />
        </Diagram>
      </Section>

      <Section title="What the consumer board says about service charge">
        <p>
          In October 2022, after complaints, the Office of the Consumer Protection Board set out how it reads the rules. We found no later
          change.
        </p>
        <Bullets>
          <li><strong>It is not a tip.</strong> The charge is set by the restaurant. A tip is a gift and nobody can require it.</li>
          <li><strong>It should normally be no more than 10%.</strong> The board’s spokesman said some places were charging 15 to 20%.</li>
          <li><strong>It must be shown clearly with the prices,</strong> under the price-display rules, so you know before you order. A sign at the front or a line on the menu does that.</li>
          <li><strong>If it was not shown, you may refuse it.</strong> The consumer board’s hotline is 1166.</li>
        </Bullets>
        <p>
          Not every restaurant charges it. Thairath reported in May 2024 that the Bonchon chain had dropped its 10%. Street food, food courts and
          market stalls do not normally add one.
        </p>
      </Section>

      <Section title="Place by place">
        <PriceTable
          caption="Tipping by situation. Amounts are custom, not rules"
          headers={["Where", "What to do"]}
          rows={[
            ["Rooftop or hotel bar, prices marked ++", "Nothing more. The 10% is already coming"],
            ["Restaurant without a service charge", "Leave the change, or up to about 50 THB"],
            ["Ordinary bar", "Leave the change, or 20–50 THB if you liked it"],
            ["Street food and market stalls", "Nothing. Pay the price shown"],
            ["Metered taxi", "Round up to the next 10 or 20 THB if you wish"],
            ["Grab", "Not necessary, says Grab. You can tip in the app if you paid with GrabPay"],
            ["Photo with cabaret performers", "This is a price, not a tip. Agree on it first"],
          ]}
        />
        <Bullets>
          <li>“++” after a price means service charge and VAT are extra. <A href="/thailand/corkage-minimum-spend/">What it adds, with real menus</A>.</li>
          <li>Cabaret photo money has its own trap. <A href="/pattaya/alcazar-show/">How it works at Alcazar</A>.</li>
          <li>If a bill has lines you do not recognise, ask before you pay. <A href="/scams/">Common bar bill tricks</A>.</li>
        </Bullets>
      </Section>

      <Section title="How to hand it over">
        <Bullets>
          <li><strong>Cash is best.</strong> A tip added to a card payment may not reach the person who served you, and we found no rule that says it must.</li>
          <li><strong>Keep 20s and 50s.</strong> They are what you need for tips, songthaews and stalls. <A href="/cash/">Cash for a night out</A>.</li>
          <li><strong>Do not feel pushed.</strong> A bill folder left open with your change in it is a hint, not a demand.</li>
        </Bullets>
      </Section>

      <BookingBox items={[{ label: "Thailand eSIM (for Grab and maps)", link: "esim" }]} />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.bangkokpost.com/business/2407096/restaurants-cautioned-over-10-service-charge", label: "Bangkok Post, 5 October 2022", note: "The consumer board on the 10% norm, clear display, refusing the charge, and hotline 1166." },
          { href: "https://www.thebangkokinsight.com/news/business/961486/", label: "The Bangkok Insight, 5 October 2022 (in Thai)", note: "The board’s six points, including that a tip is voluntary and the price-display notice behind the rule." },
          { href: "https://www.pptvhd36.com/wealth/economic/181785", label: "PPTV (in Thai)", note: "The same guidance on the 10% level." },
          { href: "https://www.thairath.co.th/money/business_marketing/trends/2789708", label: "Thairath Money, 31 May 2024 (in Thai)", note: "Bonchon ending its service charge." },
          { href: "https://en.wikivoyage.org/wiki/Thailand#Tipping", label: "Wikivoyage: tipping in Thailand", note: "Custom: rounding up taxi fares, leaving change, no more than 50 THB, and no tip where a service charge applies. A volunteer-written guide." },
          { href: "https://www.grab.com/th/en/how-to-tip-your-grab-driver/", label: "Grab Thailand: how to tip your driver", note: "Tipping is not necessary; in-app tips are for rides paid with GrabPay." },
        ]}
      >
        <p>
          Not confirmed: any official figure for how much to tip. We found none, so the amounts here are custom. We also could
          not confirm what share of a service charge goes to staff at any given venue.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Do you tip in Thailand?", a: "It is optional. If a service charge is on the bill, no tip is needed. If not, rounding up or leaving 20 to 50 THB is common." },
          { q: "Is service charge the same as a tip in Thailand?", a: "No. Service charge is set by the venue, usually 10%, and is part of the bill. A tip is voluntary." },
          { q: "Can I refuse a service charge in Thailand?", a: "Yes, if it was not clearly displayed. The consumer board said so in 2022. If it was on the menu or at the entrance, you have to pay it." },
          { q: "How much should I tip a Grab driver in Thailand?", a: "Grab says tipping is not necessary. If you want to, use the app after a ride paid with GrabPay, or round up in cash." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/corkage-minimum-spend/", label: "Corkage, minimum spend and ++" },
          { href: "/bangkok/prices/", label: "Bangkok prices" },
          { href: "/pattaya/prices/", label: "Pattaya prices" },
          { href: "/bangkok/late-night-food/", label: "Bangkok food after midnight" },
        ]}
      />
    </PageShell>
  );
}
