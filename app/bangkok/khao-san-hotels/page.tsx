import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Khao San Road Hotels: How Far From the Noise Do You Sleep?",
  "Five hotels around Khao San Road. Four say how far they are from the strip, from on it to ten minutes away; the fifth is on the river and gives no distance.",
  "/bangkok/khao-san-hotels/",
);

export default function KhaoSanHotelsPage() {
  return (
    <PageShell
      path="/bangkok/khao-san-hotels/"
      title="Khao San Road Hotels: How Far From the Noise Do You Sleep?"
      opening="Around Khao San the choice is distance from the strip, because the street peaks after 22:00 and stays loud. Buddy Lodge is on Khao San Road itself, at number 265. Rambuttri Village Inn puts itself “a few minutes walk” away, Villa De Khaosan about five minutes, and Casa Nithra “just 10 minutes”, on Samsen Road, which it sells as a place to sleep “away from the busy crowds”. Riva Surya is the river option, on the bank of the Chao Phraya."
      lead="All five list a pool, three of them on the roof. None of the five states how well its rooms are soundproofed, so read recent reviews for noise before you book the ones nearest the road."
    >
      <GuidePhoto {...photos.khaoSanSigns} />

      <Section title="Five hotels: four by stated distance, then the river one">
        <PriceTable
          caption="Five hotels: four by stated distance, then the river one"
          headers={["Hotel", "Where, in its own words", "Pool and bar", "How it describes itself", "What its page does not say"]}
          rows={[
            ["Buddy Lodge", "“265 Khaosan Road”; “in the absolute heart of Bangkok’s Khao San Road area”", "“small but refreshing rooftop swimming pool with a bar”", "“mid-range tourist hotel”; “Manage your expectations for luxury; it’s comfortable and functional”", "Anything about noise"],
            ["Rambuttri Village Inn", "“a few minutes walk from the world famous Khao San Road”", "Swimming pool", "“resort style guesthouse at budget price”", "Street address on the page we read; which way the rooms face"],
            ["Villa De Khaosan", "At the corner of Khao San Road and Ratchadamnoen Road, about five minutes’ walk from the strip (as read on 26 December; not re-verified)", "A rooftop pool and bar with a view towards the Grand Palace", "Describes itself as a boutique hotel", "A street number; anything about noise"],
            ["Casa Nithra Bangkok", "“176 Samsen Road”; “just 10 minutes from Khaosan Road”", "“a serene roof-top swimming pool”", "“a home of good sleep”; “away from the busy crowds”", "Whether the 10 minutes is on foot"],
            ["Riva Surya Bangkok", "“along the banks of the Chao Phraya River”", "Riverside swimming pool and a riverside bar", "“boutique hotel”, 68 rooms, river-view balconies", "Distance to Khao San Road"],
          ]}
        />
        <p>Riva Surya is last because its page gives no distance to Khao San Road, not because it is known to be the furthest.</p>
      </Section>

      <Section title="How to read it">
        <Bullets>
          <li><strong>You want to fall out of the bar into bed:</strong> Buddy Lodge. It is the only one with a Khao San Road address, and its own page is frank that it is functional, not luxurious.</li>
          <li><strong>You want the street at night and sleep afterwards:</strong> Villa De Khaosan or Rambuttri Village Inn, both a few minutes off the strip by their own account.</li>
          <li><strong>Sleep comes first:</strong> Casa Nithra, which builds its pitch around being away from the crowds, or Riva Surya on the river.</li>
          <li><strong>A rooftop pool matters:</strong> Buddy Lodge, Villa De Khaosan and Casa Nithra all state one.</li>
        </Bullets>
      </Section>

      <Section title="Getting around from here">
        <Bullets>
          <li>There is no BTS or MRT station on Khao San Road. Riva Surya says it is “well connected via Chao Phraya Express boats, MRT and Skytrain” without giving distances; Casa Nithra mentions shuttle services to nearby attractions.</li>
          <li>For Sukhumvit nightlife you will need a taxi or an app ride both ways. The last BTS trains leave around midnight; see <A href="/bangkok/last-train-getting-back/">the last-train page</A>.</li>
          <li>Rajadamnern Stadium is a short ride from here; see <A href="/bangkok/muay-thai/">the Muay Thai page</A>.</li>
        </Bullets>
      </Section>

      <Section title="What we left out, and why">
        <Bullets>
          <li>Room prices. We did not check them.</li>
          <li>A verdict on noise. Only a stay would tell you, and we have not stayed.</li>
          <li>A ranking. The first four are in order of the distance each states; Riva Surya states none and is listed last.</li>
        </Bullets>
      </Section>

      <StayNearby label="Search Bangkok hotels" link="hotelBangkok">
        <p>The button opens a search of Bangkok hotels, not one of the hotels above; we did not check their individual listings.</p>
      </StayNearby>

      <Sources
        checked="26 December 2026"
        items={[
          { href: "https://buddylodge.com/", label: "Buddy Lodge (hotel’s own site)", note: "“265 Khaosan Road, Taladyod, Pranakorn Bangkok 10200”; “a well-established, mid-range tourist hotel located in the absolute heart of Bangkok's Khao San Road area”; “small but refreshing rooftop swimming pool with a bar”; “Manage your expectations for luxury; it's comfortable and functional.”" },
          { href: "https://www.rambuttrivillage.com/", label: "Rambuttri Village Inn (hotel’s own site)", note: "“Ideally located a few minutes walk from the world famous Khao San Road”; “resort style guesthouse at budget price”; “swimming pool”" },
          { href: "https://www.villadekhaosan.com/", label: "Villa De Khaosan (hotel’s own site)", note: "Read on 26 December 2026: about five minutes from Khao San Road, at the corner with Ratchadamnoen Road; a rooftop pool and bar facing the Grand Palace. Not verified again on 27 December 2026: the site answered with a security check instead of the page." },
          { href: "https://www.casanithra.com/main/", label: "Casa Nithra (hotel’s own site)", note: "“Located just 10 minutes from Khaosan Road.”; “176 SAMSEN ROAD”; “a serene roof-top swimming pool and shuttle services to the nearby tourist attractions”; “away from the busy crowds”" },
          { href: "https://www.rivasuryabangkok.com/en/", label: "Riva Surya (hotel’s own site)", note: "“along the banks of the Chao Phraya River”; “68 beautifully designed rooms… a riverside swimming pool”; “a beautiful riverside bar”; “well connected via Chao Phraya Express boats, MRT and Skytrain”" },
        ]}
      />

      <FaqList
        items={[
          { q: "Which hotel is actually on Khao San Road?", a: "Of these five, Buddy Lodge: its address is 265 Khaosan Road." },
          { q: "Which is the quietest?", a: "We cannot say from experience. Casa Nithra says it is ten minutes away and “away from the busy crowds”. Riva Surya is on the river bank and does not say how far it is from Khao San Road." },
          { q: "Is there a BTS station near Khao San Road?", a: "No station is on the road, and none of these hotels states a walking time to one." },
          { q: "Do these hotels have pools?", a: "All five list one: rooftop pools at Buddy Lodge, Villa De Khaosan and Casa Nithra, a riverside pool at Riva Surya, and a swimming pool at Rambuttri Village Inn, which does not say where it is." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/chinatown-hotels/", label: "Chinatown hotels" },
          { href: "/bangkok/areas/khao-san/", label: "Khao San Road at night" },
          { href: "/bangkok/muay-thai/", label: "Muay Thai tickets" },
          { href: "/bangkok/where-to-stay/", label: "Where to stay in Bangkok" },
          { href: "/bangkok/last-train-getting-back/", label: "Last train and getting back" },
          { href: "/bangkok/khao-san-getting-home/", label: "Khao San Road: getting home at night" },
        ]}
      />
    </PageShell>
  );
}
