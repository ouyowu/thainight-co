import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, Down, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok in the Rainy Season: Evenings That Still Work",
  "How often it rains in Bangkok each month, when storms tend to hit, and what to do with a wet evening: covered plans, rooftop backups and flood checks.",
  "/bangkok/rainy-season-evenings/",
);

const months = [
  ["J", 23.6, 2.6], ["F", 21.4, 2.5], ["M", 51.0, 4.1], ["A", 93.3, 6.5], ["M", 216.8, 15.0], ["J", 198.5, 16.4],
  ["J", 189.7, 17.2], ["A", 227.1, 19.1], ["S", 335.9, 21.4], ["O", 288.7, 17.0], ["N", 44.6, 5.0], ["D", 11.6, 1.5],
] as const;

export default function RainySeasonEveningsPage() {
  return (
    <PageShell
      path="/bangkok/rainy-season-evenings/"
      title="Bangkok in the Rainy Season: Evenings That Still Work"
      opening="May to October is the wet half of the year in Bangkok, and September is the peak: about 21 rainy days and 336 mm on the Meteorological Department’s 1991–2020 averages. A rainy day rarely means a lost night. Plan something with a roof as your main booking, keep the rooftop or the open-air market as the extra, and look at the radar at about 15:00."
      lead="November to February is the safe season for open-air evenings: five rainy days a month at most, on average."
    >
      <Diagram
        title="Rain in Bangkok, month by month"
        desc="Average rainfall in millimetres and average rainy days, 1991 to 2020. January 24 mm, 3 days. February 21, 3. March 51, 4. April 93, 7. May 217, 15. June 199, 16. July 190, 17. August 227, 19. September 336, 21. October 289, 17. November 45, 5. December 12, 2."
        height={270}
        caption="Bars: average millimetres. Numbers under the months: average rainy days. Thai Meteorological Department, 1991–2020."
      >
        <T x={12} y={20} lines="Average rain, mm" bold ink="yellow" />
        <path d="M12 208H348" stroke="var(--line)" strokeWidth={1.5} />
        {months.map(([name, mm, days], i) => {
          const x = 14 + i * 28;
          const h = mm * 0.46;
          const wet = i >= 4 && i <= 9;
          return (
            <g key={i}>
              <rect x={x} y={208 - h} width={22} height={h} rx={3} fill={wet ? "var(--bottle)" : "var(--accent)"} />
              <T x={x + 11} y={202 - h} lines={String(Math.round(mm))} anchor="middle" />
              <T x={x + 11} y={225} lines={name} anchor="middle" bold />
              <T x={x + 11} y={245} lines={String(Math.round(days))} anchor="middle" ink="muted" />
            </g>
          );
        })}
        <T x={348} y={262} lines="rainy days" anchor="end" ink="muted" />
      </Diagram>

      <Section title="When in the day it rains">
        <p>
          There is no reliable hour. In 2019 a Meteorological Department official explained the pattern to Bangkok Post: when the winds are
          stronger the rain tends to arrive from about 15:00, and when they are weaker it comes in the evening. That is why a wet rush hour is
          common, and why a storm that breaks at 16:00 can leave you a dry night.
        </p>
        <PriceTable
          caption="Rain and thunderstorms in the wet months, 1991–2020 averages"
          headers={["Month", "Rainy days", "Thunderstorm days", "Rain"]}
          rows={[
            ["May", "15.0", "8.5", "216.8 mm"],
            ["June", "16.4", "8.3", "198.5 mm"],
            ["July", "17.2", "6.5", "189.7 mm"],
            ["August", "19.1", "6.6", "227.1 mm"],
            ["September", "21.4", "10.6", "335.9 mm"],
            ["October", "17.0", "9.3", "288.7 mm"],
          ]}
        />
        <p>
          July is the driest of the six by rainfall, even though it rains on 17 days. September and October have the most thunderstorm days,
          and those are the nights when an open-air terrace is most likely to close.
        </p>
      </Section>

      <Section title="What to do when it starts">
        <Diagram
          title="Rain at 18:00: what now?"
          desc="First question: is there thunder or lightning? If yes, stay off rooftops and go to a covered plan: a show, a mall or a stadium. If no, wait about an hour near a station, then ask again. Second question: is your street or the route home flooded? If yes, stay near the BTS or MRT and leave before the last train. If no, go ahead with the original plan."
          height={332}
          caption="Our own rule of thumb, not an official one."
        >
          <Box x={12} y={10} w={336} h={34} tone="yellow" />
          <T x={24} y={32} lines="1. Is there thunder or lightning?" size={15} bold ink="dark" />
          <T x={24} y={66} lines="Yes" bold ink="yellow" />
          <T x={70} y={66} lines={["No rooftops, no open boats. Switch", "to a show, a mall or a stadium."]} />
          <T x={24} y={110} lines="No" bold ink="yellow" />
          <T x={70} y={110} lines={["Wait an hour under a roof", "near a station, then ask question 2."]} />
          <Down x={40} y1={134} y2={166} />
          <Box x={12} y={170} w={336} h={34} tone="yellow" />
          <T x={24} y={192} lines="2. Is the road home flooded?" size={15} bold ink="dark" />
          <T x={24} y={226} lines="Yes" bold ink="yellow" />
          <T x={70} y={226} lines={["Stay close to the BTS or MRT, and", "leave before the last train."]} />
          <T x={24} y={270} lines="No" bold ink="yellow" />
          <T x={70} y={270} lines="Carry on with the first plan." />
          <Box x={12} y={288} w={336} h={34} />
          <T x={24} y={310} lines="Flood help, Bangkok city hall: call 1555" bold />
        </Diagram>
      </Section>

      <Section title="Evenings with a roof">
        <Bullets>
          <li><strong>A show.</strong> <A href="/bangkok/calypso-vs-golden-dome/">Calypso or Golden Dome</A>, or <A href="/bangkok/siam-niramit-alternatives/">Thai dance now that Siam Niramit has closed</A>.</li>
          <li><strong>Muay Thai.</strong> Both big stadiums are indoors. <A href="/bangkok/muay-thai-first-night/">Your first fight night</A>.</li>
          <li><strong>A mall with a food hall.</strong> <A href="/bangkok/iconsiam-evening/">ICONSIAM</A> on the river, or the malls by BTS Siam.</li>
          <li><strong>Live music.</strong> <A href="/bangkok/live-jazz-bars/">Jazz bars by night of the week</A>.</li>
        </Bullets>
        <p>
          Around Siam you can stay off the wet pavement. The Ratchaprasong Skywalk joins BTS Siam and Chit Lom, with links to CentralWorld and
          Gaysorn. A newer walkway, the Rajavithi Skywalk, was due to open its first phase in October 2026: about 1.3 km from Victory Monument, designed
          to be sheltered. We could not confirm that either is roofed all the way, so take an umbrella.
        </p>
      </Section>

      <Section title="Plans that rain can spoil">
        <PriceTable
          caption="Outdoor evening plans and what to ask before you pay"
          headers={["Plan", "The risk", "Ask or do this"]}
          rows={[
            ["Rooftop bar", "The open deck closes in a storm", "Ask if there is an indoor level, and if the minimum spend moves with you"],
            ["Dinner cruise", "The upper deck gets wet", "Ask for a seat on the covered deck and for the rain policy"],
            ["Night market", "Stalls pack up early", "Check the market’s page on the day; choose one by a station"],
            ["Motorbike taxi", "Slick roads, poor view", "Take the train or a car instead"],
          ]}
        />
        <p>
          More on each: <A href="/bangkok/rooftop-bars/">rooftop bars</A>, <A href="/bangkok/dinner-cruise/">dinner cruises</A>,{" "}
          <A href="/bangkok/night-markets/">night markets</A> and <A href="/bangkok/motorbike-taxi-at-night/">motorbike taxis at night</A>.
        </p>
      </Section>

      <Section title="Checking for floods">
        <Bullets>
          <li><strong>Bangkok city hall:</strong> hotline 1555, or 0 2248 5115 for the flood control centre. Problems can also be reported on LINE through @Traffyfondue.</li>
          <li><strong>Maps of flooded roads:</strong> The Nation points drivers to the Drainage Department’s map, Longdo Traffic and iTIC Live.</li>
          <li><strong>Forecast:</strong> the Meteorological Department’s call centre is 1182.</li>
          <li><strong>Car prices rise when it pours.</strong> If a train is still running, use it. <A href="/bangkok/last-train-getting-back/">Last BTS trains</A>.</li>
        </Bullets>
      </Section>

      <BookingBox items={[{ label: "Bangkok cabaret tickets", link: "cabaretBangkok" }, { label: "Muay Thai tickets in Bangkok", link: "muayThaiBangkok" }]} />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://ubonmet.tmd.go.th/files/MetInfo/climate_normal.pdf", label: "Thai Meteorological Department: climate averages 1991–2020 (PDF)", note: "Page 51, Bangkok Metropolis: rainfall, rainy days and thunderstorm days." },
          { href: "https://www.bangkokpost.com/thailand/general/1692596/evening-rush-hour-rain-in-bangkok-always", label: "Bangkok Post, 10 June 2019", note: "Why the rain comes in the afternoon or the evening." },
          { href: "https://www.nationthailand.com/news/general/40071378", label: "The Nation, 23 September 2026", note: "City hall’s flood numbers and LINE account." },
          { href: "https://www.nationthailand.com/news/general/40071599", label: "The Nation, September 2026", note: "The flood maps." },
          { href: "https://tmd.go.th/en/ClimateChart", label: "Thai Meteorological Department", note: "The 1182 call centre." },
          { href: "https://www.timeout.com/bangkok/attractions/ratchaprasong-skywalk", label: "Time Out Bangkok: Ratchaprasong Skywalk", note: "What it connects." },
          { href: "https://www.timeout.com/bangkok/news/rajavithi-skywalk-victory-monument-083126", label: "Time Out Bangkok, 31 August 2026", note: "The Rajavithi Skywalk and its first phase." },
        ]}
      >
        <p>
          Not confirmed: how much of either skywalk is roofed, whether the Rajavithi one opened on time, and any venue’s rain or refund policy. The averages describe thirty years, not
          the week you arrive.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What is the rainiest month in Bangkok?", a: "September, with an average of 335.9 mm and 21.4 rainy days in the Meteorological Department’s 1991–2020 figures. October is second by rainfall." },
          { q: "Does it rain all day in Bangkok in the rainy season?", a: "Not usually. Rain often comes from mid-afternoon or in the evening, depending on the wind. Long grey days happen, but they are not the rule." },
          { q: "Do Bangkok rooftop bars close when it rains?", a: "Open decks can close, above all in a thunderstorm. Ask before you go whether there is an indoor level and what happens to a minimum spend." },
          { q: "Which months are best for an outdoor evening in Bangkok?", a: "November to February. On average it rains on five days in November and on about two or three days in each of the other three months." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/sunset-times-rooftops/", label: "Sunset times and rooftop bars" },
          { href: "/bangkok/late-night-food/", label: "Food after midnight" },
          { href: "/bangkok/nightlife-without-alcohol/", label: "A night without alcohol" },
          { href: "/bangkok/getting-around/", label: "Getting around at night" },
        ]}
      />
    </PageShell>
  );
}
