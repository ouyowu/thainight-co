import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Khantoke Dinner Show in Chiang Mai: Prices and How the Evening Runs",
  "The four ticket levels at Old Chiang Mai Cultural Center, from its own booking page: what each costs for adults and children, the timetable from 18:30 to 20:30, and who each suits.",
  "/chiang-mai/khantoke-dinner/",
);

export default function KhantokeDinnerPage() {
  return (
    <PageShell
      path="/chiang-mai/khantoke-dinner/"
      title="Khantoke Dinner Show in Chiang Mai"
      opening="A khantoke dinner is a northern Thai meal served on a low round tray, with a dance performance the same evening. At Old Chiang Mai Cultural Center it runs every evening from 18:30 to 20:30 and costs 690 to 1,290 THB for an adult with dinner, or 490 THB to watch the show without eating. It is an early night: you are out by 20:30, with the night markets still ahead of you."
    >
      <Section title="Prices">
        <PriceTable
          caption="Old Chiang Mai Cultural Center, from its booking page"
          headers={["Ticket", "Adult (THB)", "Child (THB)"]}
          rows={[
            ["Khantoke Legacy Premium set (15 dishes, front rows)", "1,290", "645"],
            ["Khantoke Dinner Heritage", "890", "445"],
            ["Khantoke Dinner Classic", "690", "345"],
            ["Classic, vegetarian or halal", "740", "Not listed"],
            ["Show only, no dinner", "490", "245"],
          ]}
        />
        <p className="text-sm text-muted">
          Read from the venue’s booking page on 26 December 2026. For the Premium set the child
          price is by height, 91 to 135 cm, measured at the door; taller children pay the adult
          price. We did not read the child rule for the other tickets.
        </p>
      </Section>

      <Section title="How the evening runs">
        <PriceTable
          caption="Timetable on the Premium and Heritage ticket pages"
          headers={["Time", "What happens"]}
          rows={[
            ["18:30", "Arrive"],
            ["18:35", "Dinner is served"],
            ["19:10", "The performance starts"],
            ["20:30", "Ends"],
          ]}
        />
        <p>
          Dinner is served at 18:35 and the performance starts at 19:10, so being on time
          matters more than at a restaurant. The venue’s pages do not say whether food is still
          served once the show has started.
        </p>
      </Section>

      <Section title="Which ticket">
        <Bullets>
          <li><strong>Vegetarian or halal:</strong> the Classic vegetarian or halal ticket at 740 THB. The venue says the Heritage dinner is not suitable for halal, vegetarian or vegan diets and its dishes cannot be swapped.</li>
          <li><strong>You want to sit at the front:</strong> the Premium set. Book at least a day ahead, and for at least two people; both are the venue’s conditions.</li>
          <li><strong>You have already eaten, or want it cheap:</strong> show only, 490 THB.</li>
          <li><strong>Most visitors:</strong> the choice is between Classic and Heritage, 200 THB apart. We did not read the Classic menu, so we cannot tell you what the extra buys.</li>
        </Bullets>
        <p>
          Drinks are extra on the Premium set: bottled water, cocktails and soft drinks are
          charged, while its menu lists coffee, tea or a herbal drink.
        </p>
      </Section>

      <BookingBox
        title="See what tickets are on sale"
        items={[{ label: "Khantoke dinner at Old Chiang Mai Cultural Center", link: "khantokeChiangMai" }]}
      />
      <p className="text-sm text-muted">
        Two differences from booking with the venue, both stated on that ticket page: children
        90 cm and taller pay the adult price there, and it does not take halal bookings. With
        children, or for the halal dinner, book with the venue directly.
      </p>

      <Section title="After 20:30">
        <p>
          The show ends early enough for a second stop. Which market runs on which night:{" "}
          <A href="/chiang-mai/night-markets/">Chiang Mai night markets</A>. For a drink and live
          music instead: <A href="/chiang-mai/old-city-nightlife/">Old City and riverside</A> or{" "}
          <A href="/chiang-mai/nimman-nightlife/">Nimman</A>.
        </p>
      </Section>

      <StayNearby label="Search Chiang Mai hotels" link="hotelChiangMai">
        <p>
          Where to base yourself for evenings out:{" "}
          <A href="/chiang-mai/where-to-stay/">where to stay in Chiang Mai</A>.
        </p>
      </StayNearby>

      <Sources
        checked="26 December 2026"
        items={[
          {
            href: "https://www.oldchiangmai.com/",
            label: "Old Chiang Mai Cultural Center (venue’s site, which opens its booking page)",
            note: "The five tickets and their adult and child prices; open every evening; the 18:30 to 20:30 timetable; the Premium set’s conditions and child height rule; the Heritage dinner’s diet note.",
          },
        ]}
      >
        <p>
          Not read on the venue’s pages: the Classic menu, the address, hotel pick-up and a dress
          code. This page has no photo because we found none of this venue with a licence we can
          use. Khum Khantoke is a different venue and is not covered here.
        </p>
      </Sources>

      <FaqList
        items={[
          {
            q: "How much is a khantoke dinner in Chiang Mai?",
            a: "At Old Chiang Mai Cultural Center, 690 THB for the Classic dinner, 890 THB for Heritage and 1,290 THB for the Premium set, per adult. Watching the show without dinner is 490 THB.",
          },
          {
            q: "What time does the khantoke dinner show start?",
            a: "Arrive at 18:30. Dinner is served at 18:35, the performance starts at 19:10 and it ends at 20:30.",
          },
          {
            q: "Is there a vegetarian or halal khantoke dinner?",
            a: "Yes. The venue lists a Classic vegetarian or halal ticket at 740 THB. It says its Heritage dinner is not suitable for those diets.",
          },
          {
            q: "How are children charged?",
            a: "Child tickets are half the adult price. For the Premium set the venue goes by height, 91 to 135 cm, measured at the door.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/siam-niramit-alternatives/", label: "Siam Niramit has closed: Thai dance shows now" },
          { href: "/chiang-mai/night-markets/", label: "Chiang Mai night markets" },
          { href: "/chiang-mai/first-night/", label: "Your first night in Chiang Mai" },
          { href: "/chiang-mai/old-city-nightlife/", label: "Old City and riverside" },
          { href: "/chiang-mai/dinner-cruise/", label: "Ping River dinner cruise" },
          { href: "/chiang-mai/", label: "Chiang Mai nightlife" },
        ]}
      />
    </PageShell>
  );
}
