import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok Cabaret Shows with Kids: What the Theatres Say",
  "Can children watch Calypso or Golden Dome? What each theatre’s own site says about ages, the earliest show times, seats for small children and photos afterwards.",
  "/bangkok/cabaret-with-kids/",
);

export default function CabaretWithKidsPage() {
  return (
    <PageShell
      path="/bangkok/cabaret-with-kids/"
      title="Bangkok Cabaret Shows with Kids"
      opening="Two Bangkok cabaret theatres, Calypso and Golden Dome, both say children are welcome. Calypso’s site says “all ages” and lets under-3s share a parent’s seat free. Golden Dome’s FAQ calls its show family-friendly and suitable for children with adult supervision. The practical question is bedtime: Golden Dome has a 17:00 show, Calypso’s first show is at 19:15, and each lasts about an hour."
    >
      <GuidePhoto {...photos.calypsoShow} />

      <Section title="What each theatre says">
        <PriceTable
          caption="Children at Calypso and Golden Dome, from the theatres’ own sites"
          headers={["", "Calypso", "Golden Dome"]}
          rows={[
            ["Age policy in its words", "“All ages”", "“Family-friendly show and suitable for children with adult supervision”"],
            ["Small children", "Under-3s share your seat free", "Not stated"],
            ["Earliest show", "19:15", "17:00"],
            ["Other shows", "21:00", "18:30 and 20:00"],
            ["Length", "One hour", "About one hour"],
            ["Photos with the cast after", "Free", "100 THB per performer"],
            ["Photos during the show", "Not stated", "Not allowed"],
          ]}
        />
        <p className="text-sm text-muted">
          Read on 26 December 2026. Neither site gives a child ticket price on the pages we
          could read, and neither describes the show’s content scene by scene.
        </p>
      </Section>

      <Section title="What the show is">
        <p>
          Both are staged revues with costumes, big numbers and comedy. Calypso
          describes its cast as Thailand’s transgender women and male performers. Golden Dome
          describes more than ten acts drawing on pop culture and on Thai, European and
          South-East Asian themes. Neither theatre publishes an age rating, so whether the humour
          and costumes suit your child is your call; the theatres’ own position is that children
          may attend.
        </p>
      </Section>

      <Section title="Choosing with children in mind">
        <Bullets>
          <li><strong>Young children and an early night:</strong> Golden Dome at 17:00 or 18:30 has you out by 18:00 or 19:30.</li>
          <li><strong>A toddler on your lap:</strong> Calypso states its rule: under-3s share your seat without a ticket.</li>
          <li><strong>You want more than a show:</strong> Calypso is inside Asiatique, with a Ferris wheel and a merry-go-round on the same site. It asks you to arrive 30 minutes early, when a free Thai classical dance is on.</li>
          <li><strong>Children who will want photos with the performers:</strong> free at Calypso; at Golden Dome, 100 THB for each performer, so agree a number before you join the line.</li>
          <li><strong>The late shows:</strong> Calypso’s 21:00 show ends at about 22:00. With children, that is the one to avoid.</li>
        </Bullets>
      </Section>

      <BookingBox
        title="See what tickets are on sale"
        items={[{ label: "Calypso Cabaret tickets", link: "cabaretBangkok" }]}
      />

      <Section title="Getting there with a family">
        <p>
          Calypso: BTS Saphan Taksin, exit 2, then the free Asiatique shuttle boat from Sathorn
          Pier, about 10 minutes. Golden Dome: MRT Sutthisan, exit 3, then a taxi or a 10–15
          minute walk; the theatre says there is free parking behind it. How the two compare for
          adults: <A href="/bangkok/calypso-vs-golden-dome/">Calypso vs Golden Dome</A>. Other
          things to do after dark that are not bars:{" "}
          <A href="/bangkok/night-activities/">Bangkok night activities</A>.
        </p>
      </Section>

      <Sources
        checked="26 December 2026"
        items={[
          {
            href: "https://calypsocabaret.com/",
            label: "Calypso Cabaret (operator’s site)",
            note: "“All ages”; under-3s share your seat free; shows at 7:15 PM and 9:00 PM, one hour; arrive 30 minutes early for a free Thai classical dance; free photos with the cast; how it describes its performers; directions.",
          },
          {
            href: "https://www.goldendomecabaret.com/faqs",
            label: "Golden Dome Cabaret Show: FAQs",
            note: "Family-friendly and suitable for children with adult supervision; about one hour; 100 THB per performer for photos; no photos or filming during the show; MRT Sutthisan exit 3; free parking.",
          },
          {
            href: "https://www.goldendomecabaret.com/",
            label: "Golden Dome Cabaret Show (operator’s site)",
            note: "Daily show times 17:00, 18:30 and 20:00; more than ten acts and what they draw on.",
          },
          {
            href: "https://www.asiatiquethailand.com/",
            label: "Asiatique The Riverfront (official site)",
            note: "The Ferris wheel and the merry-go-round on site.",
          },
        ]}
      >
        <p>
          Not found on the theatres’ pages: child ticket prices, an age rating, and Golden Dome’s
          rule for children on laps. Golden Dome’s site carries a 2020 copyright line, so confirm
          its show times with whoever sells you the ticket. We have no ticket link for Golden
          Dome.
        </p>
      </Sources>

      <FaqList
        items={[
          {
            q: "Can children watch Calypso Cabaret?",
            a: "Yes. The operator’s site says all ages are welcome and that under-3s share your seat free.",
          },
          {
            q: "Is Golden Dome Cabaret suitable for children?",
            a: "Its own FAQ says the show is family-friendly and suitable for children with adult supervision.",
          },
          {
            q: "Which Bangkok cabaret show has the earliest start?",
            a: "Golden Dome, at 17:00. Calypso’s first show is at 19:15.",
          },
          {
            q: "Do children need their own ticket?",
            a: "At Calypso, children under 3 share your seat free; we did not find a child price for older children on its site. Golden Dome’s pages do not state a rule.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/siam-niramit-alternatives/", label: "Siam Niramit has closed: Thai dance shows now" },
          { href: "/bangkok/calypso-vs-golden-dome/", label: "Calypso vs Golden Dome" },
          { href: "/bangkok/calypso-cabaret/", label: "Calypso Cabaret tickets" },
          { href: "/bangkok/asiatique-evening/", label: "An evening at Asiatique" },
          { href: "/bangkok/night-activities/", label: "Bangkok night activities" },
        ]}
      />
    </PageShell>
  );
}
