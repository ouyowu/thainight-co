import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Chinese New Year 2027 in Bangkok’s Chinatown: Date and Last MRT",
  "Chinese New Year is Saturday 6 February 2027. What is known about Yaowarat so far, which evening to go, and why your last MRT home may be 23:28.",
  "/bangkok/chinese-new-year-2027-chinatown/",
);

export default function ChineseNewYearChinatown2027Page() {
  return (
    <PageShell
      path="/bangkok/chinese-new-year-2027-chinatown/"
      title="Chinese New Year 2027 in Bangkok’s Chinatown"
      opening="Chinese New Year falls on Saturday 6 February 2027. As of 28 December 2026 we found no published programme for Yaowarat Road, so there is no confirmed stage show or road closure yet. Go by MRT to Wat Mangkon, and be on the platform before 23:28 if you are heading back to Silom or Sukhumvit."
      lead="Last year is a warning not to book around a rumour: the 2026 street celebration was called off two weeks before it was due, but the lights stayed on for weeks."
    >
      <Section title="What is known, and what is not">
        <PriceTable
          caption="Chinese New Year 2027 on Yaowarat, as of 28 December 2026"
          headers={["Question", "Answer"]}
          rows={[
            ["The day itself", "Saturday 6 February 2027"],
            ["New Year’s Eve", "Friday 5 February, when many families eat together at home"],
            ["Stage programme on Yaowarat", "Not published"],
            ["Road closure", "Not published"],
            ["Decorative lights", "Not published for 2027; in 2026 they were on every evening until 1 March"],
            ["Is it a public holiday?", "Not a national one. Some family-run shops close anyway"],
          ]}
        />
        <p>
          In 2026 the organising committee cancelled the celebrations planned for 17 and 18 February, because they fell in
          the mourning period for Queen Sirikit. The announcement was dated 3 February. The Tourism Authority still lit
          the road from Odeon Circle to Chaloem Buri, from 18:00 to 23:00.
        </p>
        <p>
          So wait for the first week of February before you count on a show. The lights and the food are the safer reason to go, and
          neither depends on a stage.
        </p>
      </Section>
      <Section title="Which evening to go">
        <Bullets>
          <li><strong>Friday 5 February.</strong> Families buy offerings and food during the day. Some small kitchens shut early for their own dinner.</li>
          <li><strong>Saturday 6 February.</strong> The day itself, and a weekend. Expect the biggest crowd of the three, and red shirts everywhere.</li>
          <li><strong>Sunday 7 February.</strong> Still festive, with work the next day for most of the city. A good choice if you want to eat without queueing as long.</li>
        </Bullets>
        <p>
          That ranking is our reading of the calendar, not a published forecast. If you only want photos of the lights,
          pick a weekday evening in the week after.
        </p>
        <p>
          On any of them, arrive around 17:00. You get daylight at the temples, a table before the dinner rush, and the
          signs on Yaowarat coming on while you eat.
        </p>
      </Section>
      <Section title="The last train depends on your direction">
        <p>
          The final departures from Wat Mangkon are 44 minutes apart, and the earlier one is the one most visitors need.
        </p>
        <PriceTable
          caption="Last MRT Blue Line trains from Wat Mangkon"
          headers={["Going to", "Last train", "Be at the station by"]}
          rows={[
            ["Hua Lamphong, Silom, Sukhumvit", "23:28", "23:00"],
            ["Tha Phra and Lak Song", "00:12", "23:45"],
          ]}
        />
        <p>
          The operator asks for five minutes. On a festival night we would allow almost half an hour, since the station
          may hold people at the entrance when platforms fill up. If trains run later for the event, the MRT will
          announce it; do not assume it.
        </p>
        <p>
          Two backups help. Walk to Hua Lamphong station, where the same last train stops two minutes later, at 23:30.
          Or walk away from Yaowarat before you open a taxi app: a driver cannot reach you on a closed road, and the pin
          will land in the crowd. See <A href="/bangkok/last-train-getting-back/">last trains and getting back</A> for
          the other lines.
        </p>
      </Section>
      <Section title="A plan for the evening">
        <Bullets>
          <li>16:45: MRT to Wat Mangkon. Take the exit for the temple if you want to see it first; keep shoulders and knees covered.</li>
          <li>17:30: eat early, in a side street rather than on the main road.</li>
          <li>19:00: walk Yaowarat with the traffic, not against it. Agree on a meeting point with your group, because the phone signal can drop in a crowd.</li>
          <li>21:00: dessert or a drink, then start moving toward the station.</li>
          <li>22:30: leave, if your train is the 23:28.</li>
        </Bullets>
        <p>
          Carry cash in small notes; many stalls do not take foreign cards. Leave the big bag and the pushchair at the
          hotel. If you would like to walk home instead of racing the train, the{" "}
          <A href="/bangkok/chinatown-hotels/">Chinatown hotels</A> page compares five places near Yaowarat. Rooms for
          that weekend are worth booking before the programme comes out.
        </p>
      </Section>
      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://thailand.prd.go.th/en/content/category/detail/id/43/cid/52/iid/472479", label: "Government Public Relations Department: 2026 celebrations cancelled", note: "Dated 3 February 2026." },
          { href: "https://thailand.prd.go.th/en/content/category/detail/id/52/iid/476147", label: "Government Public Relations Department: Yaowarat lights 2026", note: "Dated 13 February 2026." },
          { href: "https://metro.bemplc.co.th/Fare-Calculation?lang=en", label: "MRT (BEM): first and last trains", note: "Wat Mangkon and Hua Lamphong, table dated 27 December 2026." },
          { href: "https://www.timeanddate.com/holidays/china/chinese-new-year", label: "timeanddate.com: Chinese New Year", note: "Date for 2027." },
        ]}
      >
        <p>Not confirmed: the 2027 programme, any road closure, later trains for the event, and which restaurants will close.</p>
      </Sources>
      <FaqList
        items={[
          { q: "When is Chinese New Year 2027 in Bangkok?", a: "Saturday 6 February 2027. New Year’s Eve is Friday 5 February." },
          { q: "Is there a festival on Yaowarat Road in 2027?", a: "No programme had been published by 28 December 2026. The 2026 event was cancelled, though the lights were still switched on." },
          { q: "What time is the last MRT from Chinatown?", a: "23:28 from Wat Mangkon toward Hua Lamphong, Silom and Sukhumvit, and 00:12 toward Tha Phra and Lak Song." },
        ]}
      />
      <Related
        links={[
          { href: "/bangkok/chinatown-hotels/", label: "Hotels in Chinatown" },
          { href: "/bangkok/last-train-getting-back/", label: "Last trains in Bangkok" },
          { href: "/bangkok/night-markets/", label: "Bangkok night markets" },
        ]}
      />
    </PageShell>
  );
}
