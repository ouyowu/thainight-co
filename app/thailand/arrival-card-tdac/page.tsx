import { FaqList } from "@/components/FaqList";
import { BookingBox } from "@/components/BookingBox";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Thailand Arrival Card (TDAC): It Is Free. Avoid the Paid Sites",
  "Every foreign visitor must fill in the Thailand Digital Arrival Card online before landing. It is free, and you can do it within 3 days of arrival. How to spot the sites that charge.",
  "/thailand/arrival-card-tdac/",
);

export default function ArrivalCardPage() {
  return (
    <PageShell
      path="/thailand/arrival-card-tdac/"
      title="Thailand Digital Arrival Card: Free, Online, and Easy to Get Wrong"
      opening="Every foreign visitor has to complete the Thailand Digital Arrival Card, or TDAC, online before arriving by air, land or sea. It costs nothing. The only official site is tdac.immigration.go.th, and you can register within the 3 days before you arrive. If a site asks you to pay for it, you are on the wrong site."
      lead="This matters most if you land late. Sorting out a form on airport Wi-Fi at 23:00 is a poor start to a first night in Bangkok."
    >
      <Section title="The short version">
        <PriceTable
          caption="Thailand Digital Arrival Card at a glance"
          headers={["Question", "Answer"]}
          rows={[
            ["Who needs one", "All foreign nationals entering Thailand"],
            ["Which arrivals", "Air, land and sea"],
            ["When", "Within the 3 days before you arrive"],
            ["Price", "Free"],
            ["Official address", "tdac.immigration.go.th"],
            ["In force since", "1 May 2025"],
          ]}
        />
        <p>
          The card is not a visa. It does not replace one, and it does not extend how long you may stay.
        </p>
      </Section>

      <Section title="How people end up paying">
        <p>
          In March 2026 Thailand’s Immigration Bureau said that at least one in ten foreign arrivals had registered through an unofficial
          website, and that those sites charged 20 to 90 US dollars. The bureau’s spokesman said registration is completely free, and that any
          site asking for payment has no link to the government.
        </p>
        <p>
          Some of these are companies that sell form-filling as a service. Others are harder to identify. Officials warned that personal details typed into such sites could be misused.
        </p>
      </Section>

      <Section title="How to check the site before you type">
        <Bullets>
          <li>Type the address yourself. Do not pick the first search result, which may be an advert.</li>
          <li>The address must end in <strong>immigration.go.th</strong>. A name with “tdac” in it that ends in .com, .info or .org is not the government.</li>
          <li>You can also start from the Immigration Bureau’s own site, www.immigration.go.th, and follow its link.</li>
          <li>The official page states that no fees are required. Close any page that shows a price, a “priority” option or a card form.</li>
        </Bullets>
      </Section>

      <Section title="When to do it">
        <p>
          The UK and Irish governments both say the window is the 3 days before you arrive. Immigration officials have asked travellers to do it
          about three days ahead, so that the confirmation email arrives in time. Put together, the best moment is as soon as the window opens.
        </p>
        <Bullets>
          <li>Have your passport, flight number and the address of your first hotel in front of you.</li>
          <li>Check the passport number twice.</li>
          <li>Save the confirmation email somewhere you can open without a connection.</li>
          <li>Leaving Thailand and coming back? The rule is about entering the country, so check the official site before each return and expect to fill it in again.</li>
        </Bullets>
      </Section>

      <Section title="If you already paid a site">
        <Bullets>
          <li>Check whether you received a real confirmation. If you are not sure, register again on the official site. It is free.</li>
          <li>Ask your card company about disputing the charge, and watch the card for other payments.</li>
          <li>Be careful with later emails that ask for more documents or offer a visa.</li>
        </Bullets>
      </Section>

      <Section title="Landing late?">
        <p>
          Do the card before you board. After that, the thing to plan is the ride: see{" "}
          <A href="/bangkok/airport-after-midnight/">landing in Bangkok after midnight</A>,{" "}
          <A href="/phuket/airport-to-patong-taxi-price/">Phuket airport to Patong</A> or{" "}
          <A href="/chiang-mai/airport-late-arrival/">a late arrival in Chiang Mai</A>.
        </p>
      </Section>

      <BookingBox items={[{ label: "Thailand eSIM, to be online when you land", link: "esim" }]} />

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://tdac.immigration.go.th/arrival-card/", label: "Thailand Immigration Bureau: official TDAC site", note: "The official form. Its title states that no fees are required." },
          { href: "https://www.gov.uk/foreign-travel-advice/thailand/entry-requirements", label: "UK government: Thailand entry requirements", note: "All foreign nationals, by air, land or sea, since 1 May 2025; register within 3 days before arrival." },
          { href: "https://www.ireland.ie/en/dfa/overseas-travel/advice/thailand/", label: "Irish government: Thailand travel advice", note: "The same 3-day window." },
          { href: "https://www.business-standard.com/immigration/thailand-warns-travellers-tdac-free-fake-sites-charge-up-to-90-126033000417_1.html", label: "Business Standard, March 2026: warning about paid sites", note: "At least 10 per cent of arrivals; charges of $20 to $90; the spokesman’s statement that it is free." },
        ]}
      >
        <p>Entry rules change. Read your own government’s page in the week you fly.</p>
      </Sources>

      <FaqList
        items={[
          { q: "Is the Thailand Digital Arrival Card free?", a: "Yes. The Immigration Bureau says registration is completely free. A site that asks for payment is not the government." },
          { q: "What is the official TDAC website?", a: "tdac.immigration.go.th. The address must end in immigration.go.th." },
          { q: "How early can I fill in the TDAC?", a: "Within the 3 days before you arrive in Thailand." },
          { q: "Is the TDAC a visa?", a: "No. It is an arrival form. Whether you need a visa depends on your passport and how long you stay." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/airport-after-midnight/", label: "Landing in Bangkok after midnight" },
          { href: "/bangkok/first-timer/", label: "Bangkok for first-timers" },
          { href: "/thailand/esim-for-tourists/", label: "eSIM for tourists" },
          { href: "/thailand/carry-passport-night-out/", label: "Passport on a night out" },
          { href: "/cash/", label: "Cash and cards" },
          { href: "/scams/", label: "Scams to know" },
          { href: "/thailand/lost-passport/", label: "Lost passport: what to do" },
        ]}
      />
    </PageShell>
  );
}
