import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Last Ferry to Koh Samui From Donsak: Times and Fares",
  "Raja Ferry’s last boat from Donsak to Koh Samui is 19:00, 200 THB. Seatran gives two times. When your flight must land, and what to do if you miss it.",
  "/koh-samui/last-ferry-to-samui/",
);

export default function LastFerryToSamuiPage() {
  return (
    <PageShell
      path="/koh-samui/last-ferry-to-samui/"
      title="The Last Ferry to Koh Samui From Donsak"
      opening="The last ferry you can plan on is Raja Ferry’s 19:00 from Donsak, which reaches Lipa Noi on Koh Samui at 20:30 and costs 200 THB. Raja sails every hour from 04:00. If you miss the 19:00, no ferry company we checked publishes a later one, so you sleep on the mainland and take the 04:00 or 05:00."
      lead="Coming from Surat Thani airport, aim to land by about 16:00. The pier is roughly 95 km away, and the boat does not wait for a delayed flight."
    >
      <Section title="Last boats, both ways">
        <PriceTable
          caption="Donsak and Koh Samui, from the operators’ own sites unless noted"
          headers={["Operator", "Last to Samui", "Last from Samui"]}
          rows={[
            ["Raja Ferry", "19:00, arrives 20:30", "19:00, arrives 20:30"],
            ["Seatran Ferry", "18:00 or 19:00", "18:00 or 19:00"],
            ["Lomprayah", "15:00 (booking site)", "Not confirmed"],
          ]}
        />
        <p>
          Raja’s timetable has been in force since 23 October 2026: one boat an hour, on the hour, 04:00 to 19:00 in both
          directions. Seatran’s own page contradicts itself. One paragraph says hourly boats run 05:00 to 18:00, and the
          route section further down says 05:00 to 19:00. Until it tells you otherwise, treat 18:00 as Seatran’s last.
          Lomprayah’s 15:00 comes from a ferry booking site, not from Lomprayah.
        </p>
      </Section>

      <Section title="What it costs and where it lands">
        <Bullets>
          <li><strong>Foot passenger:</strong> 200 THB on Raja and 200 THB on Seatran.</li>
          <li><strong>With a motorbike:</strong> 260 THB on Seatran. <strong>With a car or pickup:</strong> 640 THB.</li>
          <li><strong>Crossing:</strong> about 1 hour 30 minutes on both.</li>
          <li><strong>Raja lands at Lipa Noi,</strong> on the west coast. Chaweng and Lamai are on the other side of the island, so you still need a ride.</li>
        </Bullets>
        <p>
          Arrange that ride before you sail. At 20:30 everybody walks off the same boat looking for the same few cars.
          We have not confirmed a night fare from the pier to Chaweng, so ask your hotel for a price and
          a driver’s number.
        </p>
      </Section>

      <Section title="When does your flight have to land?">
        <p>
          Guides put Surat Thani airport to Donsak at 93 to 100 km, and the drive at anything from 1 hour 20 minutes to 2 hours.
          Work backwards with the slow number:
        </p>
        <Bullets>
          <li>19:00 last Raja boat. Be at the pier by 18:30 to buy a ticket.</li>
          <li>2 hours on the road means leaving the airport by 16:30.</li>
          <li>30 minutes for bags and finding the car means landing by 16:00.</li>
          <li>For Seatran’s safer 18:00, make that 15:00.</li>
        </Bullets>
        <p>
          Raja also sells the bus and boat together from Surat Thani airport for 540 THB. The one on its front page
          leaves at 09:00 and arrives at 12:30, so it is a morning plan. From Nakhon Si Thammarat airport it is 07:30, arriving 11:30, also 540
          THB. If your flight lands after 16:00, a direct flight to Samui, or a flight the next morning, is the better
          buy.
        </p>
      </Section>

      <Section title="Busy days">
        <Bullets>
          <li>Raja says it adds a boat when one is full during its rush hours, 05:00 to 06:00 and 12:00 to 16:00. The 19:00 is not in those hours.</li>
          <li>It also says it may add sailings in high season, 30 December to 30 April, as needed. It gives no times.</li>
          <li>Seatran says it adds boats every half hour at festivals or when there are many vehicles.</li>
          <li>With a car around New Year or Songkran, do not aim for the last boat. Aim for two hours earlier.</li>
        </Bullets>
      </Section>

      <Section title="If you miss it">
        <Bullets>
          <li><strong>Check both piers.</strong> Raja and Seatran leave from different piers in Donsak. If you miss Seatran at 18:00, Raja’s 19:00 may still work. Phone first: Raja is 077 372 800.</li>
          <li><strong>Sleep near the pier, or in Surat Thani town.</strong> Donsak is small, so book before you drive there in the dark.</li>
          <li><strong>Take the first boat.</strong> Raja’s 04:00 arrives at 05:30 and the 05:00 at 06:30. The 07:00, arriving 08:30, is kinder if your room is not ready anyway.</li>
          <li><strong>Tell the hotel.</strong> A no-show on the first night can cancel the whole booking.</li>
        </Bullets>
        <p>
          Be careful with anyone at the pier who offers a private boat at night. We found no operator that
          publishes one, and a dark crossing in a small boat is not worth one night’s hotel.
        </p>
      </Section>

      <Section title="Leaving Samui in the evening">
        <p>
          The 19:00 from Lipa Noi lands at Donsak at 20:30. With two hours of road after it, you reach Surat Thani at
          about 22:30. That can work for a hotel in town, not for a flight. For a morning flight, Raja lists a 04:00 boat
          with a bus that reaches Surat Thani airport at 10:00, 540 THB, so do not book anything that departs before noon.
        </p>
        <p>
          Going on to Koh Phangan instead? Those boats and the last one back are on{" "}
          <A href="/koh-phangan/full-moon-party-ferries/">Full Moon Party ferries</A>.
        </p>
      </Section>

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://www.rajaferryport.com/sailing-schedule", label: "Raja Ferry: timetable", note: "Donsak–Koh Samui hourly 04:00–19:00 from 23 October 2026; 1 hour 30 minutes; rush hours and high-season boats." },
          { href: "https://www.rajaferryport.com/", label: "Raja Ferry: routes and prices", note: "200 THB Donsak–Samui; 540 THB with the airport bus from Surat Thani or Nakhon Si Thammarat." },
          { href: "https://www.seatranferry.com/info/seatran_ferry", label: "Seatran Ferry: route and fares (in Thai)", note: "Gives both 05:00–18:00 and 05:00–19:00; passenger 200 THB, motorbike 260 THB, car 640 THB." },
          { href: "https://www.ferryscanner.com/en/ferry-routes/ferry-lomprayah-pier-don-sak-koh-samui-all-ports-piers", label: "Ferryscanner: Lomprayah pier, Donsak to Samui", note: "First boat 11:00, last 15:00. A booking site, last updated September 2026." },
        ]}
      >
        <p>
          Not confirmed: which of Seatran’s two times is right, Lomprayah’s current timetable, seats on any date, and
          taxi prices from the piers. Boats can also be cancelled in rough weather.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What time is the last ferry to Koh Samui?", a: "19:00 from Donsak with Raja Ferry, arriving at Lipa Noi at 20:30." },
          { q: "How much is the ferry from Donsak to Koh Samui?", a: "200 THB for a foot passenger on Raja Ferry or Seatran Ferry. A car is 640 THB on Seatran." },
          { q: "Is there a night ferry to Koh Samui?", a: "We found none published by Raja or Seatran after 19:00. Raja starts again at 04:00." },
          { q: "Can I land in Surat Thani at 17:00 and still reach Samui?", a: "Do not plan on it. The drive to Donsak can take two hours, which gets you there as the last boat leaves." },
        ]}
      />
      <Related
        links={[
          { href: "/koh-samui/bangkok-to-samui-overnight-train/", label: "Bangkok to Koh Samui overnight" },
          { href: "/thailand/koh-chang-last-ferry/", label: "Last ferry to Koh Chang" },
          { href: "/koh-samui/chaweng-nightlife/", label: "Chaweng nightlife" },
          { href: "/koh-samui/where-to-stay/", label: "Where to stay on Koh Samui" },
          { href: "/koh-phangan/full-moon-party-ferries/", label: "Full Moon Party ferries" },
        ]}
      />
    </PageShell>
  );
}
