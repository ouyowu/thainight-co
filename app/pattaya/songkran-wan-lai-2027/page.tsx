import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Songkran in Pattaya 2027: Wan Lai Dates and Beach Road Closure",
  "Pattaya’s biggest water day comes after Songkran. Wan Lai has been on 19 April, with Naklua on the 18th. What to expect in 2027, when Beach Road closes, and how to get out.",
  "/pattaya/songkran-wan-lai-2027/",
);

export default function WanLaiPage() {
  return (
    <PageShell
      path="/pattaya/songkran-wan-lai-2027/"
      title="Songkran in Pattaya 2027: Wan Lai, and the Day Beach Road Closes"
      opening="Pattaya’s biggest water fight is not on Songkran itself. It is Wan Lai, which was held on 19 April in 2023, 2025 and 2026, with Naklua’s own Wan Lai the day before. In 2027 those dates are Sunday 18 April and Monday 19 April. The city has not published its 2027 programme yet."
      lead="The national holiday is 13 to 15 April. So you can spend Songkran in Bangkok or Chiang Mai and still reach Pattaya for the finish. If you came for a quiet beach, this is the week to avoid."
    >
      <Section title="The dates to plan around">
        <PriceTable
          caption="Songkran in and around Pattaya"
          headers={["Date in 2027", "What", "How sure"]}
          rows={[
            ["Tue 13 – Thu 15 April", "Songkran, national holiday", "On the 2027 bank-holiday calendar"],
            ["Fri 16 – Sat 17 April", "Wan Lai Bang Saen, up the coast", "16–17 April in 2026; 2027 not announced"],
            ["Sun 18 April", "Wan Lai Naklua, north Pattaya", "18 April in 2025 and 2026; 2027 not announced"],
            ["Mon 19 April", "Wan Lai Pattaya, Beach Road", "19 April in 2023, 2025 and 2026; 2027 not announced"],
          ]}
        />
        <p>
          In 2026 Pattaya Beach also had concert stages from 17 to 19 April. The police plan put five stages and event zones along the road.
        </p>
      </Section>

      <Section title="When Beach Road closes">
        <p>It has closed on Wan Lai every year we checked, and in 2026 it closed three hours earlier than in 2025.</p>
        <PriceTable
          caption="Beach Road on 19 April"
          headers={["Year", "Closed", "Which part"]}
          rows={[
            ["2023", "14:30–20:30", "Central to South Road, and Walking Street"],
            ["2025", "15:00–midnight", "Tops Supermarket to Soi 13/4"],
            ["2026", "12:00–midnight", "Dolphin Roundabout to Wat Chai Mongkol, over 3 km"],
          ]}
        />
        <p>
          In 2026 the small streets between Beach Road and Second Road, from Soi 1 to Soi 13/4, were shut as well and kept for emergency vehicles.
          If your hotel is on one of them, arrive before noon or expect to walk the last part with your bag, in the water.
        </p>
      </Section>

      <Section title="Water hours and rules">
        <Bullets>
          <li>In 2026 police asked people to stop throwing water by 20:00 on 13–16 April, and by midnight on 17–19 April.</li>
          <li>In 2025 the city banned high-pressure water guns, and guns made from PVC pipe. In 2026 it again asked people not to use high-pressure ones.</li>
          <li>The traffic police said water trucks were banned from Beach Road, Second Road, Third Road, Sukhumvit and Thepprasit. Another guide listed a water-truck lane on Sukhumvit, so expect to see some there.</li>
          <li>Our advice is not to ride a motorbike that day. A wet road and a bucket of water in the face are a bad mix.</li>
        </Bullets>
        <p>
          Carry a copy of your passport in a sealed bag, not the original. See{" "}
          <A href="/thailand/carry-passport-night-out/">passport on a night out</A>.
        </p>
      </Section>

      <Section title="Where to stay">
        <Bullets>
          <li><strong>On Beach Road, centre or south,</strong> if you want to be in it. You walk out of the door into the water, and you will not sleep early.</li>
          <li><strong>Jomtien or Pratumnak,</strong> if you want one day of it and a quiet bed. Plan to walk part of the way back.</li>
          <li><strong>Not Naklua on the 18th,</strong> unless Wan Lai Naklua is the reason. In 2025 roads there became one-way from 14:30 to 21:30.</li>
        </Bullets>
        <p>
          The areas are compared on <A href="/pattaya/where-to-stay/">where to stay in Pattaya</A>. Book a rate you can cancel until the city confirms the dates.
        </p>
      </Section>

      <Section title="Getting out">
        <Bullets>
          <li><strong>Leave on the 20th, not the night of the 19th.</strong> In 2026 Beach Road and the side streets up to Soi 13/4 were shut to cars until midnight.</li>
          <li>If you must leave on the 19th, go in the morning. The coach terminal is on North Road, away from the closed stretch, but the traffic around it is not.</li>
          <li>Do not count on a baht bus along Beach Road while it is closed to traffic. The usual routes are on <A href="/pattaya/baht-bus/">baht buses</A>.</li>
          <li>Do not book a show or a dinner across town for that evening.</li>
        </Bullets>
        <p>
          Last coaches on an ordinary night are on <A href="/pattaya/last-bus-to-bangkok/">last bus to Bangkok</A>.
        </p>
      </Section>

      <BookingBox
        title="Hold a room early"
        items={[
          { label: "Beach Road hotels", link: "hotelBeachRoad" },
          { label: "All Pattaya hotels", link: "hotelPattaya" },
        ]}
      />

      <Sources
        checked="28 December 2026"
        items={[
          { href: "https://www.set.or.th/en/about/event-calendar/holiday?year=2027", label: "Stock Exchange of Thailand: 2027 holidays", note: "Songkran on 13, 14 and 15 April 2027. Read for our Bangkok Songkran page in October 2026." },
          { href: "https://www.nationthailand.com/life/travel/40048456", label: "The Nation, 7 April 2025: Wan Lai traffic and safety", note: "The 15:00 to midnight closure and the ban on high-pressure water guns." },
          { href: "https://www.pattayamail.com/?p=543330", label: "Pattaya Mail, 11 April 2026: the city’s Songkran schedule", note: "Wan Lai Naklua on 18 April and Wan Lai Pattaya on 19 April; beach events 17–19 April." },
          { href: "https://www.pattayamail.com/?p=542984", label: "Pattaya Mail, 10 April 2026: traffic plan", note: "The 2026 closure hours, closed side streets, water-truck ban and water hours, from the traffic police." },
          { href: "https://www.pattayamail.com/?p=496557", label: "Pattaya Mail, 6 April 2025: the 2025 festival", note: "Dates, one-way system in Naklua, the 15:00 closure and the water-gun rule." },
          { href: "https://www.pattayamail.com/?p=429066", label: "Pattaya Mail, 12 April 2023: road closures", note: "The 2023 closure." },
          { href: "https://thethaiger.com/travel/pattaya-travel/pattaya-wan-lai-songkran-2026", label: "Thaiger, 16 April 2026: Wan Lai schedule", note: "From the Tourism Authority’s Pattaya office. Bang Saen dates and the lane plan on Sukhumvit." },
        ]}
      >
        <p>Not confirmed: every 2027 date and closure on this page except the national holiday. Check for the city’s announcement in early April 2027.</p>
      </Sources>

      <FaqList
        items={[
          { q: "When is Wan Lai Pattaya 2027?", a: "It is expected on Monday 19 April 2027, because it was on 19 April in 2023, 2025 and 2026. The city has not announced it yet." },
          { q: "Is Songkran in Pattaya on 13 April?", a: "It starts then, as everywhere in Thailand, but the biggest day in Pattaya is Wan Lai, several days later." },
          { q: "What time does Beach Road close for Wan Lai?", a: "In 2026 it closed from noon to midnight on 19 April. In 2025 it closed from 15:00." },
          { q: "Are bars open during Songkran in Pattaya?", a: "Songkran is not one of the national alcohol-ban days. Opening times that week are up to each bar." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/songkran/", label: "Songkran in Bangkok 2027" },
          { href: "/pattaya/where-to-stay/", label: "Where to stay in Pattaya" },
          { href: "/pattaya/last-bus-to-bangkok/", label: "Last bus to Bangkok" },
          { href: "/pattaya/baht-bus/", label: "Baht buses" },
          { href: "/pattaya/areas/walking-street/", label: "Walking Street" },
          { href: "/thailand/alcohol-ban-days-2027/", label: "Alcohol-ban days 2027" },
          { href: "/chiang-mai/songkran-2027/", label: "Songkran in Chiang Mai 2027" },
        ]}
      />
    </PageShell>
  );
}
