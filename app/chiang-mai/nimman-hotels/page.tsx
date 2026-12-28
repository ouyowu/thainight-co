import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Nimman Hotels in Chiang Mai: Four by Where They Sit",
  "Four hotels in and beside Chiang Mai’s Nimman area, compared by what each says on its own site: which road or soi it is on, its pool, and what it leaves out.",
  "/chiang-mai/nimman-hotels/",
);

export default function NimmanHotelsPage() {
  return (
    <PageShell
      path="/chiang-mai/nimman-hotels/"
      title="Nimman Hotels in Chiang Mai: Four by Where They Sit"
      opening="Nimman is small enough to walk, so the question is which part of it your hotel is on. U Nimman Chiang Mai is on Nimmanhaemin Road itself. Art Mai Gallery Hotel is at 21 Soi 3 and The Craft Nimman is on Soi 9, both in the side streets where the bars are. Eastin Tan is on the main Huay Kaew Road, which it describes as opposite the Nimman area."
      lead="Three of the four state a pool: on the roof at Art Mai, on the second floor at Eastin Tan, and with a bar at U Nimman. The Craft Nimman says it is within walking distance of Maya mall. None of the four says how far it is from any particular bar, so we do not either."
    >
      <GuidePhoto {...photos.nimmanRoad} />

      <Section title="What each hotel says about itself">
        <PriceTable
          caption="What each hotel says about itself"
          headers={["Hotel", "Where, in its own words", "Pool", "Other things it states", "What its page does not say"]}
          rows={[
            ["U Nimman Chiang Mai", "“on Nimmanhaemin Road, just minutes away from the city’s trendiest shopping, dining and nightlife district”", "“a swimming pool and bar”", "147 rooms and suites; a wine bar; check in whenever you arrive and keep the room for 24 hours; breakfast “whenever/wherever”", "Distances to anything by name"],
            ["Art Mai Gallery Hotel", "“21 Soi 3 Nimmanhaemin Road in Suthep”", "“a rooftop swimming pool”, with a pool bar that lists a happy hour from 4 to 6 pm", "Surr Bar on the 8th floor, 11 am to midnight; rooms featuring work by Thai artists", "Number of rooms"],
            ["The Craft Nimman", "“Located on Nimmanhaemin Road soi 9”", "Not mentioned", "22 rooms; “within a walking distance” of Maya mall; airport pick-up and drop-off service; Thai spa and massage", "Any pool"],
            ["Eastin Tan Hotel Chiang Mai", "“on the main Huay Kaew Road… opposite to… Nimmanhaemintra Road”", "“on the second floor”, with snacks and drinks", "“only 15 minutes to Chiang Mai International Airport”; fitness centre with steam and sauna", "How you cross to the Nimman side"],
          ]}
        />
      </Section>

      <Section title="How to read it">
        <Bullets>
          <li><strong>You arrive late or leave late:</strong> U Nimman’s check-in runs on a 24-hour clock from when you arrive, so a night flight does not cost you half a day of the room.</li>
          <li><strong>You want to be in the sois:</strong> Art Mai (Soi 3) and The Craft (Soi 9) give soi addresses. The sois are where <A href="/chiang-mai/nimman-nightlife/">Nimman’s cocktail bars</A> are.</li>
          <li><strong>You want a rooftop pool:</strong> Art Mai is the only one that states one.</li>
          <li><strong>You want the main road and a quick airport run:</strong> Eastin Tan, by its own account 15 minutes from the airport.</li>
        </Bullets>
      </Section>

      <Section title="Getting around from Nimman">
        <Bullets>
          <li>This site’s Chiang Mai pages put Nimman a 10 to 15 minute Grab from the Old City.</li>
          <li>Sunday Walking Street is inside the Old City, so that night needs a ride each way. Days and places are on <A href="/chiang-mai/night-markets/">the night markets page</A>.</li>
          <li>On a red songthaew, agree the fare before you sit down. We could not find a current official fare to quote.</li>
        </Bullets>
      </Section>

      <Section title="What we left out, and why">
        <Bullets>
          <li>Room prices. We did not check them.</li>
          <li>Walking times to named bars, clubs or Maya mall. No hotel here gives minutes or metres.</li>
          <li>How loud each street is at night. No hotel page says, and nobody here has slept in them.</li>
          <li>A ranking. Four hotels are here because their sites state where they are, not because they are the best four.</li>
        </Bullets>
      </Section>

      <StayNearby label="Search Chiang Mai hotels" link="hotelChiangMai">
        <p>
          The button opens a search of Chiang Mai hotels, not one of the hotels above. For the other
          areas, see <A href="/chiang-mai/where-to-stay/">where to stay in Chiang Mai</A>.
        </p>
      </StayNearby>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://www.uhotelsresorts.com/unimmanchiangmai/", label: "U Nimman Chiang Mai (hotel’s own site)", note: "“on Nimmanhaemin Road, just minutes away from the city’s trendiest shopping, dining and nightlife district”; “147 rooms and suites”; “a swimming pool and bar, a wine bar with library”; “check in at your convenience and stay in your room for 24 hours”; “complimentary breakfast whenever/wherever”" },
          { href: "https://www.artmaigalleryhotel.com/", label: "Art Mai Gallery Hotel (hotel’s own site)", note: "“The hotel is at 21 Soi 3 Nimmanhaemin Road in Suthep”; “Yes. The hotel has a rooftop swimming pool.”; the Surr Bar and Rooftop Pool Bar pages" },
          { href: "https://www.thecraftnimman.com/", label: "The Craft Nimman (hotel’s own site)", note: "“Located on Nimmanhaemin Road soi 9”; “airport pick up and drop off service as well as Thai Spa”; 22 rooms; Maya mall" },
          { href: "https://www.eastinhotelsresidences.com/eastintanchiangmai/", label: "Eastin Tan Hotel Chiang Mai (hotel’s own site)", note: "“Located on the main Huay Kaew Road… situated opposite to… Nimmanhaemintra Road”; “only 15 minutes to Chiang Mai International Airport”; “swimming pool is located on the second floor”" },
        ]}
      >
        <p>
          Every location here is the hotel’s own description. We did not measure anything on a map. The
          photo shows the Nimmanhaemin Road junction in December 2025, not one of the hotels.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Which of these is on Nimmanhaemin Road itself?", a: "U Nimman Chiang Mai says it is on Nimmanhaemin Road. Art Mai Gallery Hotel and The Craft Nimman give addresses on Soi 3 and Soi 9. Eastin Tan is on Huay Kaew Road, opposite the area." },
          { q: "Which has a rooftop pool?", a: "Art Mai Gallery Hotel states a rooftop swimming pool. Eastin Tan’s pool is on the second floor; U Nimman lists a pool and bar without saying where." },
          { q: "How far is Nimman from the airport?", a: "Eastin Tan says it is 15 minutes from Chiang Mai International Airport. The other three do not give a time; The Craft Nimman offers airport pick-up and drop-off." },
          { q: "Is Nimman walkable to the Old City at night?", a: "We have not walked it. This site’s pages put it a 10 to 15 minute ride away." },
        ]}
      />

      <Related
        links={[
          { href: "/chiang-mai/nimman-nightlife/", label: "Nimman bars and clubs" },
          { href: "/chiang-mai/where-to-stay/", label: "Where to stay in Chiang Mai" },
          { href: "/chiang-mai/boutique-hotels/", label: "Chiang Mai boutique hotels" },
          { href: "/chiang-mai/night-markets/", label: "Chiang Mai night markets" },
        ]}
      />
    </PageShell>
  );
}
