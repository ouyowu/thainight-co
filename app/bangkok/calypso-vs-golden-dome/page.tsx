import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Calypso vs Golden Dome: Which Bangkok Cabaret Show to Book",
  "Two Bangkok cabaret shows side by side from their own websites: show times, where they are, photos after the show, and which one fits your evening.",
  "/bangkok/calypso-vs-golden-dome/",
);

export default function CalypsoVsGoldenDomePage() {
  return (
    <PageShell
      path="/bangkok/calypso-vs-golden-dome/"
      title="Calypso vs Golden Dome: Which Bangkok Cabaret Show"
      opening="Pick by where your evening is. Calypso is on the river at Asiatique, with shows at 19:15 and 21:00, so it pairs with a night market and dinner by the water. Golden Dome is inland near MRT Sutthisan, with shows at 17:00, 18:30 and 20:00, so it suits an early show before dinner on the Ratchada side of town. Both run about an hour. One difference you will notice at the end: Calypso says photos with the cast are free, Golden Dome charges 100 THB per performer."
    >
      <GuidePhoto {...photos.calypsoShow} />

      <Section title="Side by side">
        <PriceTable
          caption="Calypso Cabaret and Golden Dome Cabaret Show, from each operator’s own site"
          headers={["", "Calypso", "Golden Dome"]}
          rows={[
            ["Running since", "1988", "1997"],
            ["Where", "Asiatique The Riverfront, Warehouse 3", "Ratchadaphisek Soi 18, near MRT Sutthisan"],
            ["Daily show times", "19:15 and 21:00", "17:00, 18:30 and 20:00"],
            ["Length", "One hour", "About one hour"],
            ["Seat prices on its site", "Standard 900, Premium 1,700, VIP 2,200 THB", "Not on the pages we could read"],
            ["Photos with performers after", "Free", "100 THB per performer, optional"],
            ["Photos during the show", "Not stated on the pages we read", "Not allowed"],
            ["Children", "All ages; under-3s share your seat free", "Family-friendly, with adult supervision"],
            ["Getting there", "BTS Saphan Taksin, then the free Asiatique shuttle boat from Sathorn Pier", "MRT Sutthisan exit 3, then a taxi or a 10–15 minute walk"],
            ["Refunds", "Not stated on the pages we read", "Tickets are non-refundable and cannot be exchanged"],
          ]}
        />
        <p className="text-sm text-muted">
          Read from the two operators’ sites on 26 December 2026. Golden Dome’s site carries a
          2020 copyright line and no prices, so confirm its show times with whoever sells you the
          ticket.
        </p>
      </Section>

      <Section title="Choose Calypso if">
        <Bullets>
          <li>You want the show to be part of a riverside evening. Asiatique has the night market, restaurants and the Ferris wheel around the theatre.</li>
          <li>You want a later start. The 21:00 show leaves time for dinner first.</li>
          <li>You want a seat choice: a shared table, a private table for two, or the front VIP seats.</li>
          <li>You would rather not pay for photos afterwards.</li>
        </Bullets>
        <p>
          Seat prices, the dinner option and how the shuttle boat works are on our{" "}
          <A href="/bangkok/calypso-cabaret/">Calypso Cabaret</A> page.
        </p>
      </Section>

      <Section title="Choose Golden Dome if">
        <Bullets>
          <li>You are staying on the MRT line, around Ratchada, Huai Khwang or Sukhumvit, and do not want the trip to the river.</li>
          <li>You want an early show. 17:00 or 18:30 leaves the rest of the night free.</li>
          <li>You are driving. The theatre says there is free parking behind it.</li>
        </Bullets>
        <p>
          Budget 100 THB for each performer you want a photo with, and do not film during the
          show: the theatre’s own FAQ says both.
        </p>
      </Section>

      <Section title="Fitting it into the night">
        <Bullets>
          <li><strong>Calypso, 19:15:</strong> the operator asks you to arrive 30 minutes early; a free Thai classical dance is on before the show. Eat at Asiatique afterwards.</li>
          <li><strong>Calypso, 21:00:</strong> dinner or the night market first. Check the last shuttle boat back before you sit down, or plan on a taxi.</li>
          <li><strong>Golden Dome, 18:30 or 20:00:</strong> you are out by about 19:30 or 21:00, with the MRT a short ride or walk away and the rest of the evening free.</li>
        </Bullets>
        <p>
          Asiatique against the other big market: <A href="/bangkok/jodd-fairs-vs-asiatique/">Jodd Fairs vs Asiatique</A>.
          Getting home: <A href="/bangkok/getting-around/">getting around at night</A>.
        </p>
      </Section>

      <BookingBox
        title="See what tickets are on sale"
        items={[{ label: "Calypso Cabaret tickets", link: "cabaretBangkok" }]}
      />

      <Sources
        checked="26 December 2026"
        items={[
          {
            href: "https://calypsocabaret.com/",
            label: "Calypso Cabaret (operator’s site)",
            note: "Since 1988; shows at 7:15 PM and 9:00 PM daily at Asiatique The Riverfront, Warehouse 3; one hour; the three seat prices; free photos with the cast; all ages; the shuttle boat from Sathorn Pier.",
          },
          {
            href: "https://www.goldendomecabaret.com/",
            label: "Golden Dome Cabaret Show (operator’s site)",
            note: "Running since 1997; daily show times 17:00, 18:30 and 20:00.",
          },
          {
            href: "https://www.goldendomecabaret.com/faqs",
            label: "Golden Dome Cabaret Show: FAQs",
            note: "About one hour; suitable for children with adult supervision; photo session 100 THB per performer; no filming or photos during the show; MRT Sutthisan exit 3; non-refundable tickets; free parking.",
          },
        ]}
      >
        <p>
          Not found on the operators’ pages: Golden Dome’s ticket prices, and Calypso’s rule on
          photos during the show. We have no booking link for Golden Dome, so none is shown.
        </p>
      </Sources>

      <FaqList
        items={[
          {
            q: "Which is better, Calypso or Golden Dome?",
            a: "They are similar one-hour cabaret shows. Calypso is at Asiatique on the river with shows at 19:15 and 21:00; Golden Dome is near MRT Sutthisan with shows at 17:00, 18:30 and 20:00. Choose by location and time.",
          },
          {
            q: "Are photos with the performers free?",
            a: "At Calypso, yes: the operator says photos with the cast after the show are always free. At Golden Dome the optional photo session costs 100 THB per performer.",
          },
          {
            q: "Can children watch?",
            a: "Calypso says all ages are welcome and under-3s share a seat free. Golden Dome describes its show as family-friendly and suitable for children with adult supervision.",
          },
          {
            q: "How long are the shows?",
            a: "About an hour each, by the operators’ own descriptions.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/siam-niramit-alternatives/", label: "Siam Niramit has closed: Thai dance shows now" },
          { href: "/bangkok/cabaret-with-kids/", label: "Cabaret shows with kids" },
          { href: "/bangkok/calypso-cabaret/", label: "Calypso Cabaret tickets" },
          { href: "/thailand/cabaret-seats/", label: "Cabaret seats: is VIP worth it?" },
          { href: "/pattaya/cabaret-shows/", label: "Pattaya cabaret shows" },
          { href: "/bangkok/night-activities/", label: "Bangkok night activities" },
        ]}
      />
    </PageShell>
  );
}
