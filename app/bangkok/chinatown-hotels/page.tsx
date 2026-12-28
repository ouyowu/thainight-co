import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok Chinatown Hotels: Five in Yaowarat, and the Last MRT",
  "Five hotels in Bangkok’s Chinatown compared by what each says on its own site: the walk to MRT Wat Mangkon, bars and rooftops with their hours, and the last MRT train back from a night elsewhere.",
  "/bangkok/chinatown-hotels/",
);

export default function ChinatownHotelsPage() {
  return (
    <PageShell
      path="/bangkok/chinatown-hotels/"
      title="Bangkok Chinatown Hotels: Five in Yaowarat, and the 23:28 Last Train"
      opening="Stay in Chinatown and the street food on Yaowarat Road is your evening; you walk home. Shanghai Mansion is on Yaowarat Road itself, with a jazz terrace facing it until 11 PM. Grand China, at the Ratchawong corner, has bars on its 17th and 23rd floors open to midnight and puts MRT Wat Mangkon five minutes away. W22 by Burasari is the budget choice, a short walk from two MRT stations and from the Soi Nana bars. ASAI Bangkok Chinatown is on Charoen Krung Road with a bar open to midnight at weekends."
      lead="The clock to know is the MRT’s. The last Blue Line train from Wat Mangkon towards Hua Lamphong, Silom and Sukhumvit leaves at 23:28. Coming back to Chinatown from a night in those areas, the last trains run a little later; times are in the table below."
    >
      <GuidePhoto {...photos.yaowaratNight} />

      <Section title="What each hotel says about itself">
        <PriceTable
          caption="Five Chinatown hotels, each in its own words"
          headers={["Hotel", "Address it gives", "MRT, in its own words", "Bar or rooftop, with hours", "Worth knowing"]}
          rows={[
            ["Shanghai Mansion Bangkok", "479-481 Yaowaraj Road", "MRT Wat Mangkon “a stone’s throw away”; “a short walk”", "Shanghai Terrace, a jazz lounge on “an open air terrace with a front row view of the energetic Yaowarat Road”, open 6:30 PM to 11:00 PM; its dining page lists the live band Thursday to Sunday", "States no pool or rooftop"],
            ["Grand China Bangkok", "215 Yaowarat Road, at the Ratchawong intersection", "“5 Min to MRT Wat Mangkon Station”", "A rooftop bar on the 17th floor, every day 12.00 to midnight; River View Bar on the 23rd floor and a revolving restaurant on the 25th, both 3:00 PM to midnight", "146 rooms; a pool on the 23rd floor"],
            ["W22 by Burasari", "422 Mittphan Road", "“Short Walk from MRT Hua Lamphong and MRT Wat Mangkon”", "None stated", "Calls itself a 3-star budget hotel, “within walking distance to Soi Nana”"],
            ["ASAI Bangkok Chinatown", "531 Charoen Krung Road", "Not stated on the pages read", "JAM JAM Eatery & Bar: Sunday to Thursday to 23:00, Friday and Saturday to midnight; happy hour daily 15:00 to 20:00", "Run by Dusit"],
            ["Ba Hao Residence", "8 Soi Nana (Chinatown), Maitrichit Road", "Not stated", "Ba Hao bar on the ground floor: Friday and Saturday 17:00 to 01:00, other nights to midnight", "Two rooms above the bar; site footer dated 2017"],
          ]}
        />
        <p className="mt-3">
          The Soi Nana in these addresses is the one in Chinatown, off Maitrichit Road, not the Nana
          on Sukhumvit. Shanghai Mansion’s own advice for when the food stalls
          pack up is to “sneak over to Soi Nana”.
        </p>
      </Section>

      <Section title="How to read it">
        <Bullets>
          <li><strong>You want the street below your window:</strong> Shanghai Mansion. It has a terrace over Yaowarat Road, with live jazz listed Thursday to Sunday.</li>
          <li><strong>You want a view and a late drink without leaving the building:</strong> Grand China. Three venues above the 17th floor, all open to midnight.</li>
          <li><strong>You are here for the Soi Nana bars:</strong> W22, which says they are within walking distance, or Ba Hao Residence, which is two rooms on top of one of them. Expect the bar below to run until 01:00 at weekends.</li>
          <li><strong>You want a pool:</strong> Grand China states one, on the 23rd floor, open 8:00 AM to 6:00 PM. The others state none.</li>
        </Bullets>
      </Section>

      <Section title="The last MRT train">
        <PriceTable
          caption="Blue Line last trains, from the MRT operator’s timetable for 27 December 2026"
          headers={["Station", "Towards Hua Lamphong, Silom, Sukhumvit", "Towards Lak Song"]}
          rows={[
            ["Wat Mangkon", "23:28", "00:12"],
            ["Hua Lamphong", "23:30", "00:10"],
          ]}
        />
        <Bullets>
          <li>Leaving Chinatown for Sukhumvit or Silom late in the evening: be on the platform at Wat Mangkon before 23:28. The operator asks you to arrive at least 5 minutes early.</li>
          <li>Coming home to Chinatown from those areas, your train is the one running towards Lak Song, which passes Hua Lamphong at 00:10 and Wat Mangkon at 00:12 on its last run. Check the departure from your own station.</li>
          <li>BTS times and what to do after the trains stop are on <A href="/bangkok/last-train-getting-back/">the last-train page</A>.</li>
        </Bullets>
      </Section>

      <Section title="What we left out, and why">
        <Bullets>
          <li>Room prices. We did not check them.</li>
          <li>Walking distances in metres. Grand China’s own pages give both “800 M.” and “5 Min” to Wat Mangkon; the others give no figure.</li>
          <li>Hotel Royal Bangkok and The Quarter Hualamphong: their sites would not open.</li>
          <li>A ranking. Nobody here has slept in these hotels.</li>
        </Bullets>
      </Section>

      <StayNearby label="Search Bangkok hotels" link="hotelBangkok">
        <p>
          The button opens a search of Bangkok hotels, not one of the five. Other areas are compared
          on <A href="/bangkok/where-to-stay/">where to stay in Bangkok</A>.
        </p>
      </StayNearby>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://www.shanghaimansion.com/", label: "Shanghai Mansion Bangkok (home, dining and contact pages)", note: "“MORE ACCESSIBLE THAN EVER WITH THE NEW MRT STATION WAT MANGKON A STONE’S THROW AWAY”; “an open air terrace with a front row view of the energetic Yaowarat Road”; “Open: 6:30 PM. to 11:00 PM.”; live jazz “every Thu – Sun”, though its home page says nightly; “sneak over to Soi Nana”." },
          { href: "https://www.grandchina.com/restaurant-bar/", label: "Grand China Bangkok (home, restaurant and bar, facilities and contact pages)", note: "“The Rooftop Bar is on the 17th floor”; “Everyday from 12.00 – Midnight”; “The Sky Bar is on the 23rd floor”; “Everyday, 3:00 PM – Midnight”; “5 Min to MRT Wat Mangkon Station”; “MRT Wat Mangkon Station 800 M.”; 146 rooms; the pool and its hours." },
          { href: "https://www.w22hotel.com/", label: "W22 by Burasari", note: "“Short Walk from MRT Hua Lamphong and MRT Wat Mangkon”; “within walking distance to Soi Nana, Bangkok’s hippest nightlife area”; the address." },
          { href: "https://www.dusit.com/asai-bangkok-chinatown/dining/", label: "ASAI Bangkok Chinatown: dining and contact pages", note: "“Sunday to Thursday: 06:30 – 23:00 (Last order at 22:00)”; “Friday to Saturday: 06:30 – Midnight (Last order at 22:30)”; the happy hour; the address." },
          { href: "https://www.ba-hao.com/", label: "Ba Hao (home and room pages; footer 2017)", note: "“Open Fri-Sat 17:00-01:00”; Sunday to Thursday to 24:00; the address; the two rooms above the bar." },
          { href: "https://metro.bemplc.co.th/Fare-Calculation?lang=en", label: "MRT (BEM): first and last trains, dated 27-12-2026", note: "“BL29 Wat Mangkon 05:58 00:12 05:55 23:28”; “BL28 Hua Lamphong 05:56 00:10 05:57 23:30”; “Please arrive at least 5 minutes in advance.”" },
        ]}
      >
        <p>
          Which column of the MRT table is which direction is our reading of the table: the times
          run in station order. The photo shows Yaowarat Road in 2018.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Which Chinatown hotel is on Yaowarat Road?", a: "Shanghai Mansion gives its address as 479-481 Yaowarat Road, and Grand China as 215 Yaowarat Road at the Ratchawong intersection." },
          { q: "Which Chinatown hotel has a rooftop bar?", a: "Grand China Bangkok: a rooftop bar on the 17th floor open from noon to midnight, and a bar on the 23rd floor open from 3 PM to midnight." },
          { q: "What time is the last MRT from Chinatown?", a: "From Wat Mangkon, 23:28 towards Hua Lamphong, Silom and Sukhumvit, and 00:12 towards Lak Song, on the operator’s timetable for 27 December 2026." },
          { q: "Is Soi Nana in Chinatown the same as Nana on Sukhumvit?", a: "No. The Chinatown Soi Nana is off Maitrichit Road; W22 calls it a nightlife area. W22 and Ba Hao Residence are the hotels here that mention it." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/design-week-2027/", label: "Bangkok Design Week 2027" },
          { href: "/bangkok/mrt-last-train/", label: "Last MRT train by station" },
          { href: "/bangkok/where-to-stay/", label: "Where to stay in Bangkok" },
          { href: "/bangkok/night-markets/", label: "Bangkok night markets" },
          { href: "/bangkok/last-train-getting-back/", label: "Last train and getting back" },
          { href: "/bangkok/hotels-with-rooftop-bar/", label: "Hotels with their own rooftop bar" },
          { href: "/bangkok/live-jazz-bars/", label: "Live jazz bars by night of the week" },
        ]}
      />
    </PageShell>
  );
}
