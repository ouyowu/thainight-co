import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "ICONSIAM at Night: Fountain Show Times and the Last Train Home",
  "ICONSIAM’s fountain show runs at 19:00, 20:00 and 21:00 every day. The mall closes at 22:00 and the last useful train leaves Charoen Nakhon at 23:33.",
  "/bangkok/iconsiam-evening/",
);

export default function IconsiamEveningPage() {
  return (
    <PageShell
      path="/bangkok/iconsiam-evening/"
      title="ICONSIAM at Night: Fountain Show Times and How to Get Home"
      opening="The fountain show at ICONSIAM runs every day at 19:00, 20:00 and 21:00, on the river side of the mall. The mall itself is open until 22:00. The last train that still connects to the rest of the BTS leaves Charoen Nakhon, the station at ICONSIAM, at about 23:33."
      lead="Aim for the 20:00 show. It leaves time for dinner before or after, and you are not racing the last train."
    >
      <Section title="An evening that fits">
        <PriceTable
          caption="An evening at ICONSIAM"
          headers={["Time", "What to do"]}
          rows={[
            ["18:00", "Arrive while there is still some light on the river, and eat"],
            ["19:45", "Walk out to River Park and find a place by the water"],
            ["20:00", "Fountain show"],
            ["21:00", "Second chance: the last show, if you missed the first two"],
            ["22:00", "The mall closes"],
            ["23:33", "Last train from Charoen Nakhon that connects to the rest of the BTS"],
          ]}
        />
        <p className="mt-3">
          The show times, the closing time and the train are published. The rest is our suggestion.
          ICONSIAM says the fountains stretch for more than 400 metres along the river, so you do not
          need to stand in the middle.
        </p>
      </Section>

      <Section title="Getting there">
        <Bullets>
          <li>
            <strong>Train:</strong> BTS to Krung Thon Buri, change to the Gold Line, get off at Charoen
            Nakhon. This is the one to use if you do not want to think about boats.
          </li>
          <li>
            <strong>Boat:</strong> several river hotels run their own to ICONSIAM. Which ones, and how
            often, is on <A href="/bangkok/riverside-hotels-boat-shuttle/">riverside hotels and their boats</A>.
            ICONSIAM also lists public boats and a paid shuttle, but its page gives no times for either.
          </li>
          <li>
            <strong>Car:</strong> parking is free for the first 2 hours, then 30 THB an hour up to the 6th
            and 60 THB an hour after that. Spend 1,000 THB and the first 6 hours are free.
          </li>
        </Bullets>
      </Section>

      <Section title="Getting home">
        <p>
          Do not plan on a boat after the last show unless your hotel has told you its last one. The one
          riverside hotel we found with a published timetable, Chatrium, has its last ICONSIAM stop at 21:15.
          The train is safer. A later one leaves Charoen Nakhon at 00:17, but it only goes as far as Krung
          Thon Buri. Other lines and stations are on <A href="/bangkok/last-train-getting-back/">the last-train page</A>.
        </p>
      </Section>

      <Section title="ICONSIAM or Asiatique?">
        <p>
          ICONSIAM gives you a free show, a big mall with air conditioning, and a train at the door. Asiatique
          is open-air, stays open until midnight, and has a Ferris wheel, a cabaret and a dinner cruise from its own pier. For rain or
          small children, ICONSIAM is easier. For a longer night out, read{" "}
          <A href="/bangkok/asiatique-evening/">an evening at Asiatique</A>.
        </p>
      </Section>

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://iconsiam.com/en/events-activities/the-iconic-multimedia-water-features", label: "ICONSIAM: The ICONIC Multimedia Water Features", note: "Daily at 19:00, 20:00 and 21:00; more than 400 metres." },
          { href: "https://iconsiam.com/en/getting-here", label: "ICONSIAM: Getting Here", note: "Opening hours, parking and the ways to arrive." },
          { href: "https://www.bts.co.th/traintime-frequency/", label: "BTS: train times and frequency", note: "Last trains from Charoen Nakhon, marked approximate. Read on 27 December 2026." },
          { href: "https://www.chatrium.com/chatriumbangkokriverside/facilities/shuttle-boat-service", label: "Chatrium Riverside: shuttle boat timetable", note: "Its ICONSIAM stops; updated 20 April 2026. Read on 27 December 2026." },
        ]}
      >
        <p>
          Not confirmed: whether
          the show runs in heavy rain or keeps these times on event nights such as the New Year countdown.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What time is the ICONSIAM fountain show?", a: "19:00, 20:00 and 21:00, every day, according to ICONSIAM." },
          { q: "What time does ICONSIAM close?", a: "22:00. It opens at 10:00, every day." },
          { q: "What is the last train from ICONSIAM?", a: "About 23:33 from Charoen Nakhon if you need to connect to the rest of the BTS. A 00:17 train goes only to Krung Thon Buri." },
        ]}
      />
      <Related
        links={[
          { href: "/bangkok/asiatique-evening/", label: "An evening at Asiatique" },
          { href: "/bangkok/riverside-hotels-boat-shuttle/", label: "Riverside hotels and their boats" },
          { href: "/bangkok/dinner-cruise/", label: "Dinner cruises" },
          { href: "/bangkok/chinese-new-year-2027-chinatown/", label: "Chinese New Year in Chinatown 2027" },
        ]}
      />
    </PageShell>
  );
}
