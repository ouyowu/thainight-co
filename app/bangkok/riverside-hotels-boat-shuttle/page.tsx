import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok Riverside Hotels: Which Ones Run a Boat to the BTS",
  "What four Bangkok riverside hotels say about their shuttle boats: where each goes, how often, and what none of them publishes, the time of the last boat.",
  "/bangkok/riverside-hotels-boat-shuttle/",
);

export default function RiversideHotelsBoatShuttlePage() {
  return (
    <PageShell
      path="/bangkok/riverside-hotels-boat-shuttle/"
      title="Bangkok Riverside Hotels: Which Ones Run a Boat to the BTS"
      opening="A river hotel trades a train station at the door for a boat. What matters at night is where that boat goes and when it stops. Royal Orchid Sheraton Riverside says its free shuttle boat runs to the BTS at Saphan Taksin and to ICONSIAM. Mandarin Oriental runs a free boat to ICONSIAM every 30 minutes, and a boat to Sathorn Pier only on request. Chatrium Bangkok Riverside says it has “a private boat shuttle to BTS” without naming the station. Millennium Hilton’s location page does not mention a boat at all, but puts the hotel 0.20 km from ICONSIAM."
      lead="None of the four publishes the time of its last boat on the pages read. Ask the hotel before you book if you plan to come back late, because after the last boat the way home is a taxi."
    >
      <GuidePhoto {...photos.chaoPhrayaNight} />

      <p>
        The trains have a clock even if the boats do not. From Saphan Taksin the last BTS train towards
        the city centre leaves at about 23:46, with one more at 00:01. From Charoen Nakhon, the Gold Line
        station at ICONSIAM, you need the 23:33 train to connect to the rest of the BTS.
      </p>

      <Section title="What each hotel says about its boat">
        <PriceTable
          caption="What each hotel says about its boat"
          headers={["Hotel", "Address it gives", "Boat, in its own words", "How often", "Last boat"]}
          rows={[
            ["Royal Orchid Sheraton Riverside Hotel Bangkok", "2 Charoen Krung Road Soi 30", "Free shuttle boat to “Taksin skytrain (BTS) station” and ICONSIAM; “a total of ten-minute ride journey”", "Not stated", "Not stated"],
            ["Mandarin Oriental, Bangkok", "48 Oriental Avenue", "Free shuttle boat between the hotel and ICONSIAM. A one-way boat to Sathorn Pier is “upon request”", "Every 30 minutes for ICONSIAM", "Not stated"],
            ["Chatrium Bangkok Riverside", "Not on the page read", "“a private boat shuttle to BTS”", "Not stated", "Not stated"],
            ["Millennium Hilton Bangkok", "Not on the page read", "The location page does not mention a boat", "—", "—"],
          ]}
        />
        <p className="mt-3">
          Chatrium’s group FAQ adds that shuttle arrangements differ from hotel to hotel and should be
          confirmed with the property.
        </p>
      </Section>

      <Section title="Sathorn Pier or ICONSIAM">
        <p>These are two different places to be dropped, and both connect to the BTS.</p>
        <Bullets>
          <li><strong>Sathorn Pier</strong> is the boat stop for BTS Saphan Taksin. Asiatique’s own directions say to take the BTS to Saphan Taksin, leave by Exit 2 and board at Sathorn Pier.</li>
          <li><strong>ICONSIAM</strong> is at Charoen Nakhon station on the Gold Line, which ICONSIAM’s site says you join by changing at BTS Krung Thon Buri, Exit 3. The mall is open every day from 10:00 AM to 10:00 PM.</li>
        </Bullets>
        <PriceTable
          caption="Last trains as BTS publishes them, all approximate"
          headers={["From", "Towards", "Last train", "One later train"]}
          rows={[
            ["Saphan Taksin", "National Stadium (city centre)", "23:46", "00:01"],
            ["Saphan Taksin", "Bang Wa", "00:14", "00:27"],
            ["Charoen Nakhon (ICONSIAM)", "Krung Thon Buri, connecting to the rest of the BTS", "23:33", "00:17 reaches Krung Thon Buri only"],
          ]}
        />
        <p className="mt-3">
          More stations and the airport link are on{" "}
          <A href="/bangkok/last-train-getting-back/">the last-train page</A>.
        </p>
      </Section>

      <Section title="Which hotels ICONSIAM lists for boats">
        <p>
          ICONSIAM’s “Hotel Service Boat” section names The Siam Hotel, Royal Orchid Sheraton, The
          Peninsula Bangkok, Mandarin Oriental, Baan Chao Praya and Banyan Tree Residences. It gives no
          times. Millennium Hilton and Chatrium are not on that list, which is not the same as having no
          boat.
        </p>
        <p className="mt-3">
          Only Royal Orchid Sheraton Riverside states a regular boat to the Saphan Taksin side; Mandarin
          Oriental’s is on request.
        </p>
      </Section>

      <Section title="Distances Millennium Hilton gives">
        <p>
          Its location page lists: ICONSIAM 0.20 km, Wat Arun 4 km, Asiatique 6.10 km, the Grand Palace
          7.30 km. It also says there is no airport shuttle. Not mentioning a boat on that page does not
          mean there is none; ask.
        </p>
      </Section>

      <Section title="Three more on the river, with less to go on">
        <p>Their pages describe the setting but say nothing usable about boats.</p>
        <PriceTable
          caption="Three more riverside hotels"
          headers={["Hotel", "Address it gives", "What its page says", "What it does not say"]}
          rows={[
            ["Shangri-La Bangkok", "89 Soi Wat Suan Plu, New Road, Bangrak", "“located by the Chao Phraya River”; about 40 minutes by road from both airports", "Any boat, pier or station distance"],
            ["The Peninsula Bangkok", "333 Charoennakorn Road, Klongsan", "“panoramic Chao Phraya River views”; 39 km and 45 minutes from Suvarnabhumi", "Its own page does not mention a boat, but ICONSIAM’s list of hotel service boats includes it"],
            ["Riva Surya Bangkok", "Not on the page read", "“along the banks of the Chao Phraya River”; 68 rooms; “well connected via Chao Phraya Express boats, MRT and Skytrain”", "Distances or times"],
          ]}
        />
      </Section>

      <Section title="Planning a night from a river hotel">
        <Bullets>
          <li><strong>Ask two questions before booking:</strong> where does the boat go, and what time is the last one in each direction?</li>
          <li><strong>Dinner cruise night:</strong> most cruises on <A href="/bangkok/dinner-cruise/">the dinner cruise page</A> leave from Asiatique, ICONSIAM or River City between 18:00 and 20:00. A hotel with a boat to ICONSIAM makes that easy.</li>
          <li><strong>Sukhumvit night:</strong> you need a BTS connection. Sathorn Pier puts you at Saphan Taksin; ICONSIAM puts you at Charoen Nakhon on the Gold Line. Coming back, the trains above are the deadline, and no hotel here publishes a last boat, so have a taxi in mind.</li>
          <li><strong>Sky Bar:</strong> it is on Silom Road. See <A href="/bangkok/sky-bar/">the Sky Bar page</A> for its rules, and <A href="/bangkok/silom-sathorn-hotels/">Silom and Sathorn hotels</A> if you would rather sleep on that side.</li>
        </Bullets>
      </Section>

      <Section title="What we left out, and why">
        <Bullets>
          <li>Room prices and which rooms face the river. We did not check.</li>
          <li>Last-boat times. We could not find any.</li>
          <li>A ranking. The four are here because their sites say something concrete about getting across the river.</li>
        </Bullets>
      </Section>

      <BookingBox title="Compare dinner cruises" items={[{ label: "Dinner cruises on Klook", link: "dinnerCruise" }]} />

      <StayNearby label="Search Bangkok hotels" link="hotelBangkok">
        <p>The button opens a search of Bangkok hotels, not one of the hotels above; we did not check their individual listings.</p>
      </StayNearby>

      <Sources
        checked="27 December 2026"
        items={[
          { href: "https://www.marriott.com/en-us/hotels/bkksi-royal-orchid-sheraton-riverside-hotel-bangkok/overview/", label: "Royal Orchid Sheraton Riverside Hotel Bangkok (hotel’s own page)", note: "Free shuttle boat to “Taksin skytrain (BTS) station” and ICONSIAM; “a total of ten-minute ride journey”; the address." },
          { href: "https://www.mandarinoriental.com/en/bangkok/chao-phraya-river", label: "Mandarin Oriental, Bangkok (questions at the foot of the page)", note: "Boat to ICONSIAM every 30 minutes; a one-way boat to Sathorn Pier “upon request”; the address." },
          { href: "https://www.chatrium.com/chatriumbangkokriverside", label: "Chatrium Bangkok Riverside (hotel’s own page)", note: "“a private boat shuttle to BTS”." },
          { href: "https://www.chatrium.com/faq", label: "Chatrium Hospitality: FAQ", note: "“Schedules, routes and availability vary by property. Please check your chosen hotel's transportation information or contact the property for current details.”" },
          { href: "https://www.hilton.com/en/hotels/bkkhitw-millennium-hilton-bangkok/hotel-location/", label: "Millennium Hilton Bangkok: location", note: "The four distances; no airport shuttle; no mention of a boat on this page." },
          { href: "https://www.shangri-la.com/bangkok/shangrila/about/", label: "Shangri-La Bangkok: about", note: "“located by the Chao Phraya River”; “89 Soi Wat Suan Plu, New Road, Bangrak”." },
          { href: "https://www.peninsula.com/en/bangkok/5-star-luxury-hotel-riverside", label: "The Peninsula Bangkok", note: "“333 Charoennakorn Road, Klongsan”; “39 km (24 miles), 45 minutes from Suvarnabhumi Airport”." },
          { href: "https://www.rivasuryabangkok.com/en/", label: "Riva Surya Bangkok", note: "“along the banks of the Chao Phraya River”; “well connected via Chao Phraya Express boats, MRT and Skytrain”." },
          { href: "https://www.asiatiquethailand.com/contact-us", label: "Asiatique The Riverfront: contact and directions", note: "“BTS (SAPHAN TAKSIN STATION)… Exit 2 and take the Free Shuttle Boat at Sathorn Pier.”" },
          { href: "https://iconsiam.com/en/getting-here", label: "ICONSIAM: getting here", note: "“Everyday 10:00 AM - 10.00 PM”; “Charoennakorn Station (Sky Train Gold Line)”; the change at BTS Krung Thon Buri, Exit 3; the Hotel Service Boat list, which gives no times." },
          { href: "https://www.bts.co.th/traintime-frequency/", label: "BTS: train times and frequency", note: "Last trains from Saphan Taksin and Charoen Nakhon, all marked approximate." },
        ]}
      >
        <p>
          ICONSIAM’s site spells the Gold Line station “Charoennakorn”; BTS spells it “Charoen Nakhon”,
          which is the spelling used here. The photo is from 2020.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Which riverside hotel has a boat to the BTS?", a: "Royal Orchid Sheraton states a free shuttle boat to the BTS at Saphan Taksin. Chatrium Bangkok Riverside says it has a private boat shuttle “to BTS” without naming the station. Mandarin Oriental offers a boat to Sathorn Pier on request." },
          { q: "How late do the hotel boats run?", a: "We could not find a last-boat time for any of them. Ask the hotel." },
          { q: "Is a boat to ICONSIAM the same as a boat to the BTS?", a: "Not the same stop, but both reach the BTS. Sathorn Pier is the pier for BTS Saphan Taksin. ICONSIAM is at Charoen Nakhon on the Gold Line, one change at Krung Thon Buri from the main BTS lines." },
          { q: "Does Millennium Hilton have a shuttle boat?", a: "Its location page does not mention one. That is all we can say; ask the hotel." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/where-to-stay/", label: "Where to stay in Bangkok" },
          { href: "/bangkok/dinner-cruise/", label: "Dinner cruise prices" },
          { href: "/bangkok/last-train-getting-back/", label: "Last train and getting back" },
          { href: "/bangkok/luxury-hotels/", label: "Bangkok luxury hotels" },
        ]}
      />
    </PageShell>
  );
}
