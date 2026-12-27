import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Chaweng Hotels for Nightlife: Six on the Beach, From Party Resort to Quiet End",
  "Six Chaweng Beach hotels compared by what each says on its own site: how close to the bars, how loud, how far from Samui airport, and what the transfer costs.",
  "/koh-samui/chaweng-hotels/",
);

export default function ChawengHotelsPage() {
  return (
    <PageShell
      path="/koh-samui/chaweng-hotels/"
      title="Chaweng Hotels for Nightlife: Six on the Beach, From Party Resort to Quiet End"
      opening="All six of these hotels are on Chaweng Beach; what separates them is how much of the night comes with the room. ARKbar Beach Resort sits above its own beach club, is adults only, and tells you which rooms are closest to the music. OZO Chaweng Samui says it is near the nightlife “yet tranquil enough for pure relaxation”. Amari Koh Samui is on what it calls the peaceful northern end. Chaweng Regent is a short walk from the entertainment spots. Centara Reserve and The Library say least about what is outside the gate."
      lead="The four that give a figure put Samui airport 10 to 15 minutes away, so the choice is about noise, not travel."
    >
      <GuidePhoto {...photos.chawengBeachDusk} />

      <Section title="What each hotel says about itself">
        <PriceTable
          caption="Six Chaweng Beach hotels, each in its own words"
          headers={["Hotel", "Position on Chaweng", "The night outside", "Airport", "Transfer", "Worth knowing"]}
          rows={[
            ["ARKbar Beach Resort", "“Your room sits above the beach club.”", "“Chaweng’s bars and shopping sit 50 metres away.” It warns: “The resort sits with the beach club, so it is lively.”", "Five kilometres, around ten minutes by car", "On request, paid", "Adults only, 18 and over; 187 rooms; two pools; breakfast not included"],
            ["OZO Chaweng Samui", "“We’re right on Chaweng Beach.”", "“centrally located near nightlife and restaurants, yet tranquil enough for pure relaxation”; a short walk to central Chaweng", "A 15-minute hop", "On request, for a fee", "Beachfront pool and beach bar; check-in from 3:00 PM"],
            ["Amari Koh Samui", "“on the peaceful northern end of Chaweng Beach”", "Not described", "About 5 kilometres, a 10-minute drive", "Available at an additional charge", "Three outdoor pools"],
            ["Chaweng Regent Beach Resort", "155/4 Chaweng Beach", "“just a short walk away from the many entertainment spots, restaurants, and shopping centers”", "A fifteen-minute drive", "THB 500 per van each way for 2 people, THB 100 per extra person", "Site footer dated 2023, so confirm the transfer price"],
            ["Centara Reserve Samui", "38/2 Moo 3, Chaweng Beach", "Not described; a beach bar and kitchen on site", "Not on the page read", "A free return transfer was part of a festive offer for stays of 5 nights or more; that offer closed to new bookings on 26 December 2026", "—"],
            ["The Library", "14/1 Moo 2, Chaweng Beach", "Not described; a beachfront restaurant, The Page", "Not on the pages read", "Not stated", "Known for its red swimming pool"],
          ]}
        />
      </Section>

      <Section title="Choosing by how you want the night to end">
        <Bullets>
          <li><strong>The party is the point:</strong> ARKbar. The fire show, pool party and beach party on <A href="/koh-samui/chaweng-nightlife/">the Chaweng nightlife page</A> are downstairs, and resort guests get the beach loungers without the 300 THB minimum spend. If you still want sleep, the hotel itself says Premier Deluxe Pool View rooms are closest to the music and Deluxe garden rooms are in the quieter corner.</li>
          <li><strong>Close, with a door you can shut:</strong> OZO or Chaweng Regent. Both put the bars within a short walk, and neither claims to be part of them.</li>
          <li><strong>Chaweng by day, quiet by night:</strong> Amari, on the northern end. It is the only one that uses the word peaceful about its location.</li>
          <li><strong>The hotel is the evening:</strong> Centara Reserve or The Library. Their pages talk about their own bars and restaurants, not the street.</li>
        </Bullets>
      </Section>

      <Section title="From the airport">
        <Bullets>
          <li>The four hotels that give a figure all say 10 to 15 minutes by car.</li>
          <li>Only Chaweng Regent prints a transfer price, THB 500 per van for two, on a site last dated 2023.</li>
          <li>Centara Reserve’s free transfer belonged to an offer for stays of five nights or more, bookable until 26 December 2026. Ask whether it continues.</li>
          <li>We found no official taxi or songthaew fare for Samui to compare these with.</li>
        </Bullets>
      </Section>

      <Section title="What we left out, and why">
        <Bullets>
          <li>Room prices. ARKbar’s own page shows two different starting rates, which is reason enough not to quote one.</li>
          <li>Walking times to named bars. No hotel gives any beyond “50 metres” and “a short walk”.</li>
          <li>Lub d and Baan Samui: their sites would not open.</li>
          <li>A ranking. Nobody here has slept in these hotels.</li>
        </Bullets>
      </Section>

      <StayNearby label="Search Koh Samui hotels" link="hotelKohSamui">
        <p>
          The button searches the whole island, not one of the six. Bophut and Lamai are compared on{" "}
          <A href="/koh-samui/where-to-stay/">where to stay on Koh Samui</A>.
        </p>
      </StayNearby>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://www.ark-bar.com/resort/", label: "ARKbar Beach Resort", note: "“187 rooms. Two pools. Fire show every night. 10 minutes from Samui Airport.”; “Your room sits above the beach club.”; “Chaweng’s bars and shopping sit 50 metres away.”; adults only; the two room types and the noise; transfer as a paid extra." },
          { href: "https://www.ozohotels.com/chaweng-samui", label: "OZO Chaweng Samui", note: "“We’re right on Chaweng Beach.”; “Just a 15-minute hop from Samui International Airport and a short walk to central Chaweng”; “centrally located near nightlife and restaurants, yet tranquil enough for pure relaxation”." },
          { href: "https://www.amari.com/koh-samui", label: "Amari Koh Samui", note: "“a prime beachfront location on the peaceful northern end of Chaweng Beach”; “approximately 5 kilometers (about a 10-minute drive) from Samui International Airport”; three pools; transfers at an additional charge." },
          { href: "https://chawengregent.com/", label: "Chaweng Regent Beach Resort (footer 2023)", note: "“a fifteen-minute drive from Samui International Airport”; a short walk from the entertainment spots; “THB 500 per van per way for 2 persons, additional person charge THB 100”." },
          { href: "https://www.centarahotelsresorts.com/centarareserve/crs", label: "Centara Reserve Samui", note: "The address; Salt Society Beach Bar & Kitchen; “qualifying stays of 5 consecutive nights or more” for the transfer, in the terms of an offer booked 3 to 26 December 2026." },
          { href: "https://www.thelibrarysamui.com/facilities", label: "The Library (facilities, dining and contact pages)", note: "“The Library’s signature red swimming pool”; The Page on the beachfront; the address." },
          { href: "https://www.ark-bar.com/about-us/faqs/", label: "ARKbar: FAQs", note: "Beach loungers: 300 THB minimum spend, “Hotel guests enjoy this for free.”; breakfast not included." },
        ]}
      >
        <p>The photo shows the sea off Chaweng Beach in 2016, not any of the hotels.</p>
      </Sources>

      <FaqList
        items={[
          { q: "Which Chaweng hotel is closest to the nightlife?", a: "ARKbar Beach Resort: its rooms are above its own beach club, and it puts Chaweng’s bars 50 metres away. It is adults only." },
          { q: "Which Chaweng hotel is quiet?", a: "Amari Koh Samui describes its location as the peaceful northern end of Chaweng Beach. Inside ARKbar, the hotel says its Deluxe garden rooms are in the quieter corner." },
          { q: "How far is Chaweng from Samui airport?", a: "About 5 km. ARKbar and Amari say around ten minutes by car; OZO and Chaweng Regent say fifteen." },
          { q: "Do Chaweng hotels include an airport transfer?", a: "Usually not. ARKbar, OZO and Amari offer one for a fee. Chaweng Regent lists THB 500 per van for two people. Centara Reserve included one in an offer for stays of five nights or more that closed on 26 December 2026." },
        ]}
      />

      <Related
        links={[
          { href: "/koh-samui/chaweng-nightlife/", label: "Chaweng nightlife by the clock" },
          { href: "/koh-samui/bophut-fishermans-village-hotels/", label: "Bophut and Fisherman’s Village hotels" },
          { href: "/koh-samui/where-to-stay/", label: "Koh Samui where to stay" },
          { href: "/koh-phangan/haad-rin-hotels/", label: "Haad Rin hotels for the Full Moon Party" },
        ]}
      />
    </PageShell>
  );
}
