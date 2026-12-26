import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Sanctuary of Truth at Night: Evening Tickets, Times and Rules",
  "The evening session at Pattaya’s Sanctuary of Truth from its own site: when tickets are sold, the guided rounds by language, what it costs against the day ticket, and what to wear.",
  "/pattaya/sanctuary-of-truth-night/",
);

export default function SanctuaryOfTruthNightPage() {
  return (
    <PageShell
      path="/pattaya/sanctuary-of-truth-night/"
      title="Sanctuary of Truth at Night"
      opening="The Sanctuary of Truth sells a separate evening ticket. It costs 700 THB for an adult against 500 THB by day, is sold from 17:30 to 19:30, and lets you in from 18:20 and stay until 20:30. That is about two hours, not the two to four the venue suggests for a daytime visit, so arrive for the first guided round in your language rather than at the last minute."
    >
      <GuidePhoto {...photos.sanctuaryOfTruth} />

      <Section title="Day ticket and evening ticket">
        <PriceTable
          caption="Sanctuary of Truth admission, from the venue’s own site"
          headers={["", "Day", "Evening"]}
          rows={[
            ["Adult", "500 THB", "700 THB"],
            ["Child, 110–140 cm tall", "250 THB", "350 THB"],
            ["Under 110 cm", "Free", "Free"],
            ["Tickets sold", "8:00–17:00", "17:30–19:30"],
            ["Rounds", "8:20–18:00", "18:20–20:30"],
          ]}
        />
        <p className="text-sm text-muted">
          Read from the venue’s visitor page on 26 December 2026. Its home page gives the daytime
          hours as 8:00 to 18:00; the table uses the visitor page. It is open every day.
        </p>
      </Section>

      <Section title="Evening guided rounds">
        <PriceTable
          caption="Evening rounds by language, from the schedule on the venue’s home page"
          headers={["Language", "Start times"]}
          rows={[
            ["English", "18:30, 19:00, 19:30"],
            ["Thai", "18:30, 19:30"],
            ["Chinese (audio)", "18:20"],
            ["Russian (audio)", "18:40"],
          ]}
        />
        <p>
          The venue says a guided round takes 45 to 60 minutes. Take the 19:30 English round and
          you finish close to the 20:30 close, with little time to walk round on your own. The
          18:30 round leaves you about an hour afterwards.
        </p>
      </Section>

      <BookingBox
        title="See what tickets are on sale"
        items={[{ label: "Sanctuary of Truth tickets (choose “Night Session”)", link: "sanctuaryOfTruth" }]}
      />
      <p className="text-sm text-muted">
        That page sells day tickets and combination tickets as well. For the evening, pick the
        option marked Night Session, 18:20–20:30.
      </p>

      <Section title="Rules to know before you go">
        <Bullets>
          <li><strong>Hard hat:</strong> you must wear a safety helmet inside.</li>
          <li><strong>Dress:</strong> dress respectfully. Shawls and sarongs can be borrowed against a 200 THB deposit.</li>
          <li><strong>Not allowed:</strong> drones, food and drink, and pets.</li>
          <li><strong>Parking</strong> is free. The address is Soi Naklua 12, north of central Pattaya.</li>
        </Bullets>
        <p>
          The venue also lists elephant rides among the activities on its grounds. We do not
          cover animal rides or shows, and the evening ticket does not depend on them.
        </p>
      </Section>

      <Section title="Fitting it into a Pattaya evening">
        <p>
          You are not out until 20:30 and Naklua is a ride from the centre, so a 21:00 cabaret
          show the same night is very tight. Keep the show for another evening, or make this the
          one ticketed thing that night. Show times and seats:{" "}
          <A href="/pattaya/cabaret-shows/">Pattaya cabaret shows</A>. Naklua is a ride from the
          centre; fares and how the baht bus works are on{" "}
          <A href="/pattaya/getting-around/">getting around Pattaya at night</A> and{" "}
          <A href="/pattaya/baht-bus/">baht bus prices</A>.
        </p>
      </Section>

      <StayNearby label="Search Pattaya hotels" link="hotelPattaya">
        <p>
          Which part of town suits which kind of night:{" "}
          <A href="/pattaya/where-to-stay/">where to stay in Pattaya</A>.
        </p>
      </StayNearby>

      <Sources
        checked="26 December 2026"
        items={[
          {
            href: "https://sanctuaryoftruthmuseum.com/visit-us/",
            label: "Sanctuary of Truth: visit us (venue’s site)",
            note: "Day and evening prices, the child height bands, ticket-sale and round times, the helmet and dress rules, the deposit, what is not allowed, parking, the address, and how long a visit and a guided round take.",
          },
          {
            href: "https://sanctuaryoftruthmuseum.com/",
            label: "Sanctuary of Truth: home page",
            note: "The schedule of evening rounds by language, with entry from 18:20 to 19:30 and a stay until 20:30.",
          },
        ]}
      >
        <p>
          The evening schedule is published as an image, so recheck it before you go. The photo above shows carvings
          in the grounds by day, in 2024, not the evening session.
        </p>
      </Sources>

      <FaqList
        items={[
          {
            q: "Is the Sanctuary of Truth open at night?",
            a: "Yes. The venue sells an evening ticket from 17:30 to 19:30, with rounds from 18:20 and a stay until 20:30.",
          },
          {
            q: "How much is the Sanctuary of Truth in the evening?",
            a: "700 THB for an adult and 350 THB for a child 110–140 cm tall, against 500 and 250 THB by day. Children under 110 cm are free.",
          },
          {
            q: "What should I wear to the Sanctuary of Truth?",
            a: "Dress respectfully. Shawls and sarongs can be borrowed for a 200 THB deposit, and everyone wears a safety helmet inside.",
          },
          {
            q: "How long do I need in the evening?",
            a: "About two hours is all the evening session allows. A guided round takes 45 to 60 minutes of that.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/pattaya/night-activities/", label: "Pattaya night activities" },
          { href: "/pattaya/cabaret-shows/", label: "Cabaret show tickets" },
          { href: "/pattaya/getting-around/", label: "Getting around at night" },
          { href: "/pattaya/one-night-plan/", label: "One-night plans" },
        ]}
      />
    </PageShell>
  );
}
