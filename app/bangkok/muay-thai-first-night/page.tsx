import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Your First Muay Thai Night in Bangkok: What Happens",
  "A first Muay Thai evening at Rajadamnern Stadium, gate to last bout: when to arrive, what you will see, and the stadium’s rules on photos and children.",
  "/bangkok/muay-thai-first-night/",
);

export default function MuayThaiFirstNightPage() {
  return (
    <PageShell
      path="/bangkok/muay-thai-first-night/"
      title="Your First Muay Thai Night in Bangkok"
      opening="You do not need to know the sport. At Rajadamnern, the stadium that runs fights seven nights a week, the gates open at 17:00 or 18:00 depending on the night, each bout is three or five rounds, and the evening includes a ritual before every fight, a live band, a dome light show and a crowd that bets out loud. The stadium says visitors of all ages are welcome and that you may take photos and video for personal use."
    >
      <GuidePhoto {...photos.rajadamnernRing} />

      <Section title="Before you go">
        <Bullets>
          <li><strong>Pick the night.</strong> The stadium’s calendar shows cards of three-round bouts on some nights and traditional cards with five-round bouts on others, seven to nine bouts a night in the week we checked. Gate times by day are on our <A href="/bangkok/muay-thai/">Muay Thai tickets</A> page.</li>
          <li><strong>Pick the seat.</strong> The stadium names Club Class for first-timers. All six tiers: <A href="/bangkok/rajadamnern-seats/">Rajadamnern seats</A>.</li>
          <li><strong>Get the ticket.</strong> Book online and you receive a QR ticket, or buy at the stadium.</li>
          <li><strong>Plan the ride.</strong> No train stops at the door. The stadium’s directions are BTS Ratchathewi or Victory Monument, or MRT Sam Yot, then a taxi.</li>
        </Bullets>
      </Section>

      <Section title="The evening, in order">
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>Gates open, 17:00 or 18:00.</strong> The yellow front of the building is the photo the stadium itself suggests. Inside there is a merchandise store and, on display, what the stadium calls the world’s first Muay Thai championship belt.</li>
          <li><strong>Find your seat and eat.</strong> Food and drink can be had from your seat; the VIP tiers include snacks and drinks.</li>
          <li><strong>Each bout starts with the Wai Kru.</strong> The fighters perform a ritual before they fight, and a live band plays through the bout. The stadium lists both among the reasons people who do not follow the sport still come.</li>
          <li><strong>Watch the crowd.</strong> On traditional nights, locals bet openly in the stands. The stadium describes itself as one of the few places in Thailand where this is legal. You can watch without joining in.</li>
          <li><strong>The dome show.</strong> A projection across the stadium’s dome tells the history of the sport. The ticket page says the “immersive experience begins at 8.10 PM”.</li>
          <li><strong>Between bouts.</strong> The stadium runs fan-cam challenges and advertises photo opportunities with fighters.</li>
        </ol>
        <p className="text-sm text-muted">
          The stadium’s pages do not say when the last bout ends, so we give no finishing time.
          Decide how you are getting back before the main event rather than after it.
        </p>
      </Section>

      <Section title="What the stadium says you may do">
        <Bullets>
          <li><strong>Photos and video:</strong> allowed for personal use, including of the fights.</li>
          <li><strong>Children:</strong> “visitors of all ages” are welcome, in its words. Whether a fight night suits your child is your call; bouts are full-contact.</li>
          <li><strong>Not a fan of the sport:</strong> its own FAQ says many visitors come for the ritual, the music and the building.</li>
        </Bullets>
        <p>
          We did not find a dress code or a bag rule on the stadium’s pages. If you are coming
          straight from sightseeing, that is one to ask the ticket seller.
        </p>
      </Section>

      <BookingBox
        title="See what tickets are on sale"
        items={[{ label: "Rajadamnern Stadium tickets", link: "muayThaiBangkok" }]}
      />

      <Section title="After the fights">
        <p>
          If you want a drink afterwards, the old-town option is{" "}
          <A href="/bangkok/areas/khao-san/">Khao San Road</A>. For the ride home, meter rates and
          what to do when a driver refuses the meter are on{" "}
          <A href="/bangkok/taxi-fare/">Bangkok taxi fares</A>.
        </p>
      </Section>

      <Sources
        checked="26 December 2026"
        items={[
          {
            href: "https://rajadamnern.com/",
            label: "Rajadamnern Stadium (official site)",
            note: "Fights seven nights a week; the calendar with gate times, the number of bouts and three or five rounds per bout.",
          },
          {
            href: "https://rajadamnern.com/things-to-do/",
            label: "Rajadamnern Stadium: things to do",
            note: "Food and drink at your seat, the entrance as a photo spot, the dome show, legal public betting, the store, the championship belt, photo opportunities with fighters, the fan cam; all ages welcome; photos and video allowed for personal use.",
          },
          {
            href: "https://rajadamnern.com/tickets/",
            label: "Rajadamnern Stadium: tickets",
            note: "Buy online or at the stadium; QR ticket; “Immersive experience begins at 8.10 PM”.",
          },
          {
            href: "https://rajadamnern.com/how-to-get-here/",
            label: "Rajadamnern Stadium: how to get here",
            note: "Stations, then a taxi.",
          },
        ]}
      >
        <p>
          Not found on the stadium’s pages: when the night ends, a dress code, a bag rule, and
          ticket prices. The photo above is from 2007 and shows the ring as it was then.
        </p>
      </Sources>

      <FaqList
        items={[
          {
            q: "What time should I arrive for Muay Thai at Rajadamnern?",
            a: "Gates open at 17:00 or 18:00 depending on the night, by the stadium’s calendar. Its ticket page says the dome show begins at 8.10 PM.",
          },
          {
            q: "Can I take photos at a Muay Thai fight in Bangkok?",
            a: "At Rajadamnern, yes: the stadium says photos and videos for personal use are welcome, including of the fights.",
          },
          {
            q: "Can children go to Rajadamnern Stadium?",
            a: "The stadium says it welcomes visitors of all ages. Bouts are full-contact, so whether it suits a child is the parents’ decision.",
          },
          {
            q: "Do I have to bet at a Muay Thai fight?",
            a: "No. Betting happens among locals in the stands on traditional nights, and you can simply watch.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/lumpinee-one-friday-fights/", label: "ONE Friday Fights at Lumpinee" },
          { href: "/bangkok/rajadamnern-seats/", label: "Rajadamnern seats: which tier" },
          { href: "/bangkok/muay-thai/", label: "Muay Thai tickets in Bangkok" },
          { href: "/bangkok/areas/khao-san/", label: "Khao San Road" },
          { href: "/bangkok/first-timer/", label: "First-timer guide" },
        ]}
      />
    </PageShell>
  );
}
