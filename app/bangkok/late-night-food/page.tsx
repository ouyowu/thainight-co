import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, T } from "@/components/Diagram";
import { HourBars, hourBarsHeight, type HourRow } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Late-Night Food in Bangkok: What Is Open After Midnight",
  "Where to eat in Bangkok after midnight, by area and closing time: 24-hour kitchens in Silom, Samyan and Thonglor, and Thai-Chinese diners open past 3 am.",
  "/bangkok/late-night-food/",
);

const hours: HourRow[] = [
  { name: "Thipsamai, Pratu Phi", from: 20, to: 24, label: "to 00:00, not Tue", tone: "red" },
  { name: "Nueng Nom Nua, Banthat Thong", from: 20, to: 25, label: "to 01:00" },
  { name: "Saengchai, Sukhumvit 32", from: 20, to: 27, label: "to 03:00" },
  { name: "55 Pochana, Thonglor", from: 20, to: 27.5, label: "to 03:30" },
  { name: "Song Phed Phalo, Lat Phrao", from: 20, to: 29, label: "to 05:00" },
  { name: "Silom and Samyan kitchens", from: 20, to: 30, label: "24 hours", tone: "yellow" },
];

const areas = [
  { from: "Silom, Patpong", to: "25 Degrees or Namnam", when: "24 hours" },
  { from: "Banthat Thong, Siam", to: "A Ramen, Samyan Mitrtown", when: "24 hours" },
  { from: "Nana, Asok, Phrom Phong", to: "Saengchai Phochana", when: "to 03:00" },
  { from: "Thonglor, Ekkamai", to: "55 Pochana or Quickie", when: "03:30 / 24 h" },
  { from: "Old Town, Khao San", to: "Thipsamai, before midnight", when: "to 00:00" },
];

export default function LateNightFoodPage() {
  return (
    <PageShell
      path="/bangkok/late-night-food/"
      title="Late-Night Food in Bangkok: What Is Open After Midnight"
      opening="After midnight in Bangkok, the safest bets are the 24-hour kitchens: 25 Degrees and Namnam in Silom, A Ramen at Samyan Mitrtown, and Quickie in Thonglor. For Thai-Chinese food, Saengchai Phochana near Sukhumvit Soi 32 is listed open to 03:00, 55 Pochana in Thonglor to 03:30, and Song Phed Phalo in Lat Phrao to 05:00. Famous old-town names stop earlier: Thipsamai closes at midnight."
      lead="Pick by where your night ends, not by which place is best. A cross-town taxi at 2 am costs more than the noodles."
    >
      <Diagram
        title="Bangkok kitchens after 20:00"
        desc="On a clock from 20:00 to 06:00. Thipsamai at Pratu Phi: to midnight, closed Tuesday. Nueng Nom Nua, Banthat Thong: to 01:00. Saengchai Phochana, near Sukhumvit Soi 32: to 03:00. 55 Pochana, Thonglor: to 03:30. Song Phed Phalo, Lat Phrao: to 05:00. The Silom and Samyan 24-hour kitchens: all night."
        height={hourBarsHeight(hours)}
        caption="Thipsamai’s hours are its own. The rest are as Time Out Bangkok lists them."
      >
        <HourBars from={20} to={30} step={2} rows={hours} />
      </Diagram>

      <Section title="Where your night ends, and where to eat">
        <Diagram
          title="Nearest late kitchen by area"
          desc="From Silom or Patpong: 25 Degrees or Namnam, 24 hours. From Banthat Thong or Siam: A Ramen at Samyan Mitrtown, 24 hours. From Nana, Asok or Phrom Phong: Saengchai Phochana, to 03:00. From Thonglor or Ekkamai: 55 Pochana to 03:30, or Quickie, 24 hours. From the Old Town or Khao San: Thipsamai, before midnight."
          height={296}
          caption="One short ride each. The Old Town is the weak spot after midnight."
        >
          {areas.map((row, i) => (
            <g key={row.from}>
              <Box x={12} y={10 + i * 57} w={336} h={50} tone={i === 4 ? "red" : "plain"} />
              <T x={24} y={30 + i * 57} lines={row.from} ink={i === 4 ? "cream" : "muted"} />
              <T x={24} y={50 + i * 57} lines={row.to} size={15} bold />
              <T x={336} y={30 + i * 57} lines={row.when} anchor="end" bold ink={i === 4 ? "cream" : "yellow"} />
            </g>
          ))}
        </Diagram>
        <PriceTable
          caption="Addresses and hours, read on 29 December 2026"
          headers={["Place", "What to order", "Address", "Open"]}
          rows={[
            ["25 Degrees", "Burgers", "Pullman Bangkok Hotel G, 188 Silom Rd", "24 hours"],
            ["Namnam Pasta and Tapas", "Fresh pasta", "Silom Edge, 2 Silom Rd", "24 hours"],
            ["A Ramen", "Ramen you customise", "Samyan Mitrtown 1/F, Rama IV Rd", "24 hours"],
            ["Malai Restaurant", "Rice soup and side dishes", "Malaysia Hotel, Soi Ngam Duphli", "24 hours"],
            ["Quickie", "Burgers, fried chicken", "Eight Thonglor, Soi Thong Lo", "24 hours"],
            ["Took Lae Dee", "Fried rice, breakfasts", "Foodland Lat Phrao, 2675 Lat Phrao Rd", "24 hours"],
            ["Song Phed Phalo", "Stewed duck", "82 Lad Prao Wanghin Rd", "10:00–05:00"],
            ["55 Pochana", "Thai-Chinese stir-fries", "Sukhumvit Rd, Thonglor", "18:30–03:30"],
            ["Saengchai Phochana", "Rice porridge and wok dishes", "762/5–7 Sukhumvit Rd, near Soi 32", "18:00–03:00"],
            ["Thipsamai", "Pad thai", "Pratu Phi branch, Old Town", "9:00–24:00, closed Tue"],
          ]}
        />
        <p>
          The Namnam, A Ramen, Malai and Quickie entries come from a list dated April 2025. The others were listed in 2026. Call before a long
          ride for the older ones.
        </p>
      </Section>

      <Section title="Before you order">
        <Bullets>
          <li><strong>A restaurant’s bar shuts first.</strong> Without an entertainment licence it must stop selling alcohol at midnight, even if the kitchen runs all night. <A href="/thailand/bar-closing-times/">The closing rules</A>.</li>
          <li><strong>The trains have stopped.</strong> Most last departures are around midnight, so plan a car. <A href="/bangkok/last-train-getting-back/">Last BTS by station</A> and <A href="/bangkok/taxi-fare/">taxi fares</A>.</li>
          <li><strong>Night markets are not a 2 am plan.</strong> Get there before 22:00 and use the list above later. <A href="/bangkok/night-markets/">Market hours</A>.</li>
          <li><strong>Carry small notes.</strong> The old diners may not take a foreign card. <A href="/cash/">Cash and cards</A>.</li>
        </Bullets>
      </Section>

      <Section title="No meat, no pork, or no alcohol">
        <p>
          Kitchens that share a wok are hard for strict vegetarians and for halal eaters at 2 am. The words to use are on{" "}
          <A href="/thailand/vegetarian-halal-night-markets/">vegetarian and halal at night markets</A>. For a late place with no alcohol, Nueng
          Nom Nua serves milk and toast to 01:00: <A href="/bangkok/nightlife-without-alcohol/">more like it</A>.
        </p>
      </Section>

      <BookingBox items={[{ label: "Bangkok hotels", link: "hotelBangkok" }]} />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.timeout.com/bangkok/nightlife/best-late-night-eats", label: "Time Out Bangkok: best late-night eats, 2026", note: "25 Degrees, Song Phed Phalo, Took Lae Dee and Saengchai Phochana." },
          { href: "https://www.timeout.com/bangkok/restaurants/24-hour-restaurants-in-bangkok", label: "Time Out Bangkok: 24-hour restaurants, 29 April 2025", note: "Namnam, A Ramen, Malai and Quickie." },
          { href: "https://www.timeout.com/bangkok/nightlife/the-best-things-to-do-in-bangkok-after-midnight", label: "Time Out Bangkok: after midnight, 2026", note: "55 Pochana’s hours and phone number, 02 391 2021." },
          { href: "https://www.timeout.com/bangkok/nightlife/best-non-alcoholic-venue", label: "Time Out Bangkok: non-alcoholic venues, 2026", note: "Nueng Nom Nua’s address and hours." },
          { href: "https://thipsamai.com/", label: "Thipsamai", note: "The Pratu Phi branch’s hours and Tuesday closing." },
        ]}
      >
        <p>
          Not confirmed: hours from the venues themselves, apart from Thipsamai, and holiday hours around New Year. We looked for the hours of
          other Foodland branches and could not open the company’s page.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Can you get food in Bangkok at 3 am?", a: "Yes. 25 Degrees and Namnam in Silom, A Ramen at Samyan Mitrtown and Quickie in Thonglor are listed as open 24 hours. Song Phed Phalo in Lat Phrao is listed to 05:00." },
          { q: "What is open late near Sukhumvit?", a: "Saengchai Phochana near Soi 32 is listed to 03:00 and 55 Pochana in Thonglor to 03:30. Quickie at Eight Thonglor is listed as 24 hours." },
          { q: "What time does Thipsamai close?", a: "The Pratu Phi branch gives its hours as 9:00 to midnight, closed on Tuesday." },
          { q: "Do restaurants in Bangkok serve beer after midnight?", a: "Only if they hold an entertainment licence. Shops and ordinary restaurants must stop selling alcohol at midnight, even when the kitchen stays open." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/night-markets/", label: "Bangkok night markets" },
          { href: "/bangkok/areas/", label: "Bangkok nightlife areas" },
          { href: "/thailand/tipping-bars-restaurants/", label: "Tipping and service charge" },
          { href: "/bangkok/one-night-plan/", label: "One-night plans" },
        ]}
      />
    </PageShell>
  );
}
