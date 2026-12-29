import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Cash & Payments for Bangkok & Pattaya Nightlife",
  "Thai ATM fees for foreign cards in 2026 (250 or 350 THB at SCB), which visitors can pay by QR, where cards work, and how much cash to carry at night.",
  "/cash/",
);

export default function CashPage() {
  return (
    <PageShell path="/cash/" title="Cash & Payments for a Night Out">
      <p>
        Carry enough for the night you planned, plus a buffer. Leave the rest in the hotel safe.
        Hotel bars and rooftops take cards; street bars, markets and small bars are mostly cash.
      </p>

      <Section title="ATMs">
        <p>
          Thai ATMs charge foreign cards a flat fee for each withdrawal, and it went up in 2026. Siam Commercial Bank’s own fee sheet now says
          250 THB for Visa, UnionPay and JCB, and 350 THB for Mastercard. If you still read 220 THB somewhere, it is an old figure.
        </p>
        <PriceTable
          caption="What the SCB fee does to a withdrawal"
          headers={["You take out", "Visa, UnionPay, JCB: 250 THB", "Mastercard: 350 THB"]}
          rows={[
            ["2,000 THB", "12.5%", "17.5%"],
            ["5,000 THB", "5%", "7%"],
            ["10,000 THB", "2.5%", "3.5%"],
            ["20,000 THB", "1.25%", "1.75%"],
          ]}
        />
        <Bullets>
          <li><strong>Take out more, less often.</strong> The fee is the same for 2,000 THB as for 20,000 THB. Your own bank may add its own.</li>
          <li><strong>Carrying two cards?</strong> At SCB, use the Visa in the machine and keep the Mastercard for shops.</li>
          <li><strong>Read the screen.</strong> The fee is shown before you confirm, and other banks set their own. A travel site that tried three machines with a Mastercard in 2026 was shown 350 THB at all three.</li>
          <li>Decline the ATM’s own currency conversion — choose to be charged in baht.</li>
          <li>Use ATMs inside banks or malls rather than dark street machines.</li>
        </Bullets>
      </Section>

      <Section title="Cards and QR">
        <Bullets>
          <li>Rooftops, hotel bars and clubs generally accept Visa / Mastercard.</li>
          <li>Thai QR (PromptPay) is on most counters. Whether you can use it depends on where your bank or wallet is from.</li>
          <li>When paying by card, choose baht, not your home currency.</li>
        </Bullets>
      </Section>

      <Section title="Can you pay by QR?">
        <PriceTable
          caption="QR payment for visitors, by where the app is from"
          headers={["Your app is from", "Can it scan Thai QR?"]}
          rows={[
            ["China, Hong Kong, South Korea", "Yes, with supported apps, says the tourism authority"],
            ["Singapore, Malaysia, Indonesia, Vietnam, Laos, Cambodia", "Yes, with supported apps"],
            ["Europe, the Americas, Australia", "Not on that list. Plan on cards and cash"],
          ]}
        />
        <p>
          “Supported” is the word to check: open your banking app at home and look for payments in Thailand. Even then, keep cash for a stall
          whose code only takes Thai banks.
        </p>
      </Section>

      <Section title="What to use where">
        <PriceTable
          caption="Cash or card on a night out"
          headers={["Place", "Card", "Cash"]}
          rows={[
            ["Hotel bar, rooftop, big club", "Usually", "For a tip"],
            ["Small bar, beer bar", "Rarely", "Yes, in 100s"],
            ["Night market, street food", "No", "Yes, in 20s and 50s"],
            ["Bangkok MRT", "Contactless Visa, Mastercard or UnionPay", "For a ticket"],
            ["Baht bus, songthaew", "No", "Coins and 20s"],
            ["Grab", "Yes, in the app", "Also possible"],
          ]}
        />
      </Section>

      <Section title="How much to carry">
        <p>
          Size it from the <A href="/budgets/">budget bands</A>, then add a buffer for a late Grab
          or an extra round. Keep 100 and 50 baht notes for smaller bars and baht buses.
        </p>
      </Section>

      <BookingBox items={[{ label: "Thailand eSIM (for Grab and maps)", link: "esim" }]} />

      <Section title="Practical">
        <Bullets>
          <li>Don’t flash cash on the street or at the table. See <A href="/scams/">scams</A>.</li>
          <li>Pay round by round in smaller bars — fewer bill surprises.</li>
          <li>Photograph your card details? No. Keep a backup card in the hotel safe instead.</li>
        </Bullets>
      </Section>

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.scb.co.th/content/media/personal-banking/rates-fees/others/card-and-electronics-fees/2026/card-and-electronics-fees69-01.pdf", label: "Siam Commercial Bank: card and electronic fees, 2026 (PDF, in Thai)", note: "The 250 and 350 THB fees for foreign cards, in force since March 2026." },
          { href: "https://portail-asie.com/en/withdraw-money-in-thailand/", label: "Portail Asie, 14 June 2026", note: "Three machines showing 350 THB for a foreign Mastercard." },
          { href: "https://thailand.go.th/event-detail/-cross-border-qr-payment--", label: "Thailand.go.th, 27 June 2026", note: "The countries whose apps can pay by Thai QR." },
          { href: "https://www.timeout.com/bangkok/news/bangkok-mrt-112326", label: "Time Out Bangkok, 23 November 2026", note: "Cards accepted on the MRT." },
        ]}
      >
        <p>
          Not confirmed: current fees at other Thai banks. The pages for Kasikornbank and Krungsri would not open for us. Which places take cards
          is our general guidance, not a rule.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "How much is the ATM fee in Thailand for foreign cards?", a: "At Siam Commercial Bank, 250 THB per withdrawal for Visa, UnionPay and JCB and 350 THB for Mastercard, since March 2026. Other banks set their own fee and show it on the screen." },
          { q: "Can tourists pay by QR code in Thailand?", a: "Visitors with supported apps from China, Hong Kong, South Korea, Singapore, Malaysia, Indonesia, Vietnam, Laos and Cambodia can. For most others, cards and cash are the way." },
          { q: "Should I pay in baht or my own currency?", a: "In baht. If a machine or an ATM offers to convert the amount for you, decline it and let your own bank do it." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/esim-for-tourists/", label: "Tourist eSIM" },
          { href: "/thailand/tipping-bars-restaurants/", label: "Tipping and service charge" },
          { href: "/prices/", label: "Prices" },
          { href: "/bangkok/getting-around/", label: "Bangkok getting around" },
          { href: "/pattaya/getting-around/", label: "Pattaya getting around" },
        ]}
      />
    </PageShell>
  );
}
