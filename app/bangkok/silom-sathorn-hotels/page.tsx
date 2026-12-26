import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Silom and Sathorn Hotels for a Night Out: Five Compared",
  "Five Silom and Sathorn hotels compared by what each says on its own site: the nearest station, what is upstairs at night, and what it does not tell you.",
  "/bangkok/silom-sathorn-hotels/",
);

export default function SilomSathornHotelsPage() {
  return (
    <PageShell
      path="/bangkok/silom-sathorn-hotels/"
      title="Silom and Sathorn Hotels for a Night Out: Five Compared"
      opening="For a night around Silom and the Sathorn sky bars, the useful differences between hotels are which station they sit by and what is in the building after dark. Pullman Bangkok Hotel G says it is a 5-minute walk from BTS Chong Nonsi and has a 24-hour burger bar on the ground floor. SO/ Bangkok is 3 minutes from MRT Lumphini but 15 from BTS Sala Daeng. Mode Sathorn is by BTS Surasak with a bar on the 38th floor. lebua and Banyan Tree are the two with the famous rooftops, Sky Bar on the 64th floor and Vertigo on the 61st."
      lead="None of the five publishes a walking time to Patpong, so we do not give one."
    >
      <GuidePhoto {...photos.silomRoad} />

      <Section title="What each hotel says about itself">
        <PriceTable
          caption="What each hotel says about itself"
          headers={["Hotel", "Address it gives", "Station, in its own words", "Upstairs at night", "What its page does not say"]}
          rows={[
            ["Pullman Bangkok Hotel G", "188 Silom Road, Bangrak", "“just a 5-minute walk from Chong Nonsi BTS station”; also names MRT Silom", "Scarlett Wine Bar & Restaurant on the 37th floor; 25 Degrees, “our 24-hour burger bar”, on the ground floor", "Opening hours of Scarlett"],
            ["SO/ Bangkok", "2 North Sathorn Road, Bangrak, opposite Lumpini Park", "“BTS Skytrain, Sala Daeng -15min walk”; “MRT Subway, Lumphini – 3 min walk”", "A rooftop the site calls Wild Iris", "Floor and hours of the rooftop"],
            ["Mode Sathorn Hotel", "144 North Sathorn Road, Silom, Bangrak", "“near Bangkoks’ BTS Surasak Station”", "“the rooftop bar at the 38th floor”", "Walking time to the station; the bar’s name and hours"],
            ["lebua at State Tower", "1055 Silom Road, Bangrak", "Not stated on the page we read", "Sky Bar, 64th floor, “247 metres above Bangkok”", "Nearest station; Sky Bar’s hours"],
            ["Banyan Tree Bangkok", "21/100 South Sathon Road", "Not stated on the page we read", "Vertigo and Moon Bar, 61st floor; drinks and snacks 11:00 pm to 1:00 am", "Nearest station"],
          ]}
        />
      </Section>

      <Section title="How to read the table">
        <Bullets>
          <li><strong>Train first:</strong> the Pullman is the only one that gives a short walk to a BTS station. SO/ Bangkok is really an MRT hotel; its own site puts the BTS 15 minutes away on foot.</li>
          <li><strong>Food after midnight:</strong> only the Pullman tells you there is something open all night in the building.</li>
          <li><strong>The big-name rooftop without a ride:</strong> lebua or Banyan Tree. Both have door rules; lebua’s are written out in detail and apply to hotel guests too. See the rooftop hotels page for the full rules.</li>
          <li><strong>A view near your room, less ceremony:</strong> Mode Sathorn and the Pullman both put a bar in the high 30s.</li>
        </Bullets>
      </Section>

      <Section title="Things nearby that have official hours">
        <Bullets>
          <li>Mahanakhon SkyWalk: the Pullman says it is “only a 2-minute walk from the hotel”. The SkyWalk’s own site gives “Open Daily 10.00 AM - Midnight, Last Access 11.00 PM”, with adult tickets at THB 1,000 from 10 AM to 3.30 PM and THB 1,200 from 3.30 PM to 7 PM.</li>
          <li>Lumpini Park: SO/ Bangkok says it is “opposite Lumpini Park”.</li>
        </Bullets>
      </Section>

      <Section title="What we left out, and why">
        <Bullets>
          <li>Room prices. They move with the date and we did not check them.</li>
          <li>Walking times to Patpong night market. No hotel here states one, and we have not walked it.</li>
          <li>A ranking. The table is in no order of quality.</li>
        </Bullets>
      </Section>

      <StayNearby label="Search Bangkok hotels" link="hotelBangkok">
        <p>The button opens a search of Bangkok hotels, not one of the hotels above; we did not check their individual listings.</p>
      </StayNearby>

      <Sources
        checked="26 December 2026"
        items={[
          { href: "https://www.pullmanbangkokhotelg.com/", label: "Pullman Bangkok Hotel G (hotel’s own site)", note: "“just a 5-minute walk from Chong Nonsi BTS station”; “25 Degrees Bangkok, our 24-hour burger bar”; “Scarlett Wine Bar & Restaurant on the 37th floor”; “the Mahanakhon Skywalk is only a 2-minute walk from the hotel”; “188 Silom Road, Bangrak”" },
          { href: "https://www.pullmanbangkokhotelg.com/official-site/location/", label: "Pullman Bangkok Hotel G: location", note: "“BTS Skytrain (Chong Nonsi) and underground MRT rail system (Silom)”" },
          { href: "https://so-hotels.com/en/bangkok/", label: "SO/ Bangkok (hotel’s own site)", note: "“BTS Skytrain, Sala Daeng -15min walk”; “MRT Subway, Lumphini – 3 min walk”; “Wild Iris rooftop energy with luminous skyline views”; “opposite Lumpini Park”" },
          { href: "https://www.modesathorn.com/", label: "Mode Sathorn Hotel (hotel’s own site)", note: "“incredible views from the rooftop bar at the 38th floor”; “near Bangkoks’ BTS Surasak Station”; “144 North Sathorn Road, Silom, Bangrak”" },
          { href: "https://lebua.com/restaurants/sky/", label: "lebua: Sky Bar", note: "Sky Bar on the 64th floor, 247 metres above Bangkok; the address." },
          { href: "https://www.banyantree.com/thailand/bangkok/dining/vertigo", label: "Banyan Tree Bangkok: Vertigo", note: "Vertigo and Moon Bar on the 61st floor; opening times; the address." },
          { href: "https://kingpowermahanakhon.co.th/experience/mahanakhon-skywalk", label: "King Power Mahanakhon: Mahanakhon SkyWalk", note: "Opening hours and ticket prices." },
        ]}
      />

      <FaqList
        items={[
          { q: "Which of these is closest to a BTS station?", a: "By the hotels' own words, Pullman Bangkok Hotel G: a 5-minute walk from Chong Nonsi. Mode Sathorn says it is near Surasak without giving a time. SO/ Bangkok gives 15 minutes to Sala Daeng." },
          { q: "Which has a rooftop bar in the building?", a: "All five describe one: Scarlett (37th floor) at the Pullman, a rooftop at SO/ Bangkok, a 38th-floor bar at Mode Sathorn, Sky Bar (64th) at lebua and Vertigo with Moon Bar (61st) at Banyan Tree." },
          { q: "Is anything open in these hotels after the bars close?", a: "The Pullman lists a 24-hour burger bar on its ground floor. The other four pages do not mention all-night food." },
          { q: "How late do trains run from here?", a: "BTS stations are open until 01:00 and last trains leave around midnight; see the last-train page for times by station. We have no official last-train time for the MRT." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/areas/patpong/", label: "Patpong and Silom" },
          { href: "/bangkok/sky-bar/", label: "Sky Bar" },
          { href: "/bangkok/hotels-with-rooftop-bar/", label: "Hotels with their own rooftop bar" },
          { href: "/bangkok/mahanakhon-skywalk/", label: "Mahanakhon SkyWalk tickets" },
          { href: "/bangkok/last-train-getting-back/", label: "Last train and getting back" },
        ]}
      />
    </PageShell>
  );
}
