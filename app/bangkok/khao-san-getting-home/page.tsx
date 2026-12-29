import { BookingBox } from "@/components/BookingBox";
import { Diagram, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Khao San Road to Sukhumvit at Night: Last MRT and Taxi",
  "Khao San Road has no train station. The last MRT from Sam Yot to Sukhumvit is at 23:26. When to leave, where to walk, and what a taxi should cost after that.",
  "/bangkok/khao-san-getting-home/",
);

const stops: [string, string, string?][] = [
  ["Sam Yot", "23:26"],
  ["Wat Mangkon", "23:28", "Chinatown"],
  ["Hua Lamphong", "23:30"],
  ["Si Lom", "23:34", "BTS Sala Daeng"],
  ["Sukhumvit", "23:42", "BTS Asok"],
  ["Phra Ram 9", "23:45", "RCA side"],
  ["Chatuchak Park", "00:01", "BTS Mo Chit"],
];

export default function KhaoSanGettingHomePage() {
  return (
    <PageShell
      path="/bangkok/khao-san-getting-home/"
      title="Getting Home From Khao San Road at Night"
      opening="The last MRT from Sam Yot, the nearest station most people use, leaves at 23:26 towards Chinatown, Si Lom and Sukhumvit. The walk there takes 15 to 25 minutes, so leave Khao San Road by about 22:45. After that, take a metered taxi or a Grab. It is about 9 to 10 km to Asok, or roughly 95 THB on the meter before slow traffic."
      lead="Khao San gets busy after 22:00, so most people who stay for the good part will go home by car. Decide which one you are before you order the next round."
    >
      <Diagram
        title="The last train from Sam Yot towards Sukhumvit"
        desc="Leave Khao San Road by 22:45 and walk 15 to 25 minutes to Sam Yot. The last train leaves Sam Yot at 23:26, Wat Mangkon at 23:28, Hua Lamphong at 23:30, Si Lom at 23:34, Sukhumvit at 23:42, Phra Ram 9 at 23:45 and Chatuchak Park at 00:01."
        height={400}
        caption="The last train on this side of the Blue Line, stop by stop. Not every station is shown, and it is not to scale."
      >
        <circle cx={90} cy={28} r={8} fill="var(--tarp)" />
        <T x={112} y={25} lines="Khao San Road" bold size={15} />
        <T x={112} y={43} lines="Leave by 22:45" ink="yellow" />
        <T x={70} y={33} lines="22:45" anchor="end" ink="muted" />
        <path d="M90 38V84" stroke="var(--muted)" strokeWidth={3} strokeDasharray="4 6" />
        <T x={112} y={70} lines="Walk 15 to 25 minutes" ink="muted" />
        <path d="M90 96V384" stroke="var(--accent)" strokeWidth={6} />
        {stops.map(([name, time, near], i) => (
          <g key={name}>
            <circle cx={90} cy={96 + i * 46} r={8} fill="var(--card)" stroke="var(--accent)" strokeWidth={4} />
            <T x={70} y={101 + i * 46} lines={time} anchor="end" bold />
            <T x={112} y={101 + i * 46} lines={name} bold size={15} />
            {near ? <T x={350} y={101 + i * 46} lines={near} anchor="end" ink="muted" /> : null}
          </g>
        ))}
      </Diagram>

      <Section title="If you leave in time for the train">
        <Bullets>
          <li>Walk to <strong>MRT Sam Yot</strong>. Guides give anything from 15 to 25 minutes. A short taxi or tuk-tuk saves the walk.</li>
          <li>Take the train towards <strong>Hua Lamphong, Sukhumvit and Tao Poon</strong>. The other direction goes to Thonburi and Lak Song, where the last train is later, at 00:14.</li>
          <li><strong>Changing to the BTS at Asok:</strong> the last MRT reaches Sukhumvit at 23:42. The last full-line BTS trains from Asok are at 23:53 northbound and 00:09 southbound. That is enough, if you do not stop.</li>
          <li><strong>Changing at Si Lom:</strong> you are there at 23:34, and trains from BTS Sala Daeng run until about midnight.</li>
        </Bullets>
        <p>
          All the station times are on <A href="/bangkok/mrt-last-train/">the last MRT train</A> and{" "}
          <A href="/bangkok/last-train-getting-back/">the last BTS train</A>.
        </p>
      </Section>

      <Section title="If you stay later: the taxi">
        <PriceTable
          caption="Khao San Road to central Sukhumvit by road"
          headers={["", "About", "Where the figure comes from"]}
          rows={[
            ["Distance to Asok", "9–10 km", "Khao San guide"],
            ["Time at night", "20–35 minutes", "Same guide, for off-peak hours"],
            ["Meter, distance only", "About 95 THB for 10 km", "Official rates, on our taxi page"],
            ["Meter, as guides see it", "120–220 THB", "Same guide, including traffic"],
            ["Grab", "180–320 THB", "Same guide; the price moves with demand"],
          ]}
        />
        <Bullets>
          <li>Walk off the strip first. Ratchadamnoen Klang Road is the wide avenue at the end, and moving taxis pass there.</li>
          <li>Flag a moving car with a red light in the windscreen. The parked ones near the bars are the ones most likely to name a flat price.</li>
          <li>Ask for the meter before you sit down. If the answer is “400 baht”, close the door and wait for the next.</li>
          <li>For an app, set the pin on the main road. Cars cannot get down Khao San Road when it is full.</li>
        </Bullets>
        <p>Rates and what to do about a refused meter: <A href="/bangkok/taxi-fare/">Bangkok taxi fares</A>.</p>
      </Section>

      <Section title="What does not work late">
        <Bullets>
          <li><strong>River boats.</strong> The commuter boats finish in the early evening. See <A href="/bangkok/river-boats-last-boat/">the last river boat</A>.</li>
          <li><strong>The S1 airport bus.</strong> The airport lists it only from 06:00 to 20:00. For a night flight, take a car.</li>
          <li><strong>A tuk-tuk across town.</strong> Fine for the ride to Sam Yot. For Sukhumvit it usually costs more than the meter, so agree the price first.</li>
          <li><strong>A night bus.</strong> We found no route from here to Sukhumvit with confirmed late hours, so we do not suggest one.</li>
        </Bullets>
      </Section>

      <Section title="Or sleep nearby">
        <p>
          If Khao San is the main plan for the night, one night in the old town saves the trip.{" "}
          <A href="/bangkok/khao-san-hotels/">Khao San Road hotels</A> lists five by distance from the street. Prices for the night itself are on{" "}
          <A href="/bangkok/areas/khao-san/">Khao San Road nightlife</A>.
        </p>
      </Section>

      <BookingBox
        title="Before you go"
        items={[
          { label: "Bangkok hotels", link: "hotelBangkok" },
          { label: "Thailand eSIM (for Grab and Bolt)", link: "esim" },
        ]}
      />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://metro.bemplc.co.th/Fare-Calculation?lang=en", label: "MRT operator: first and last trains", note: "Sam Yot 23:26 towards Sukhumvit and 00:14 towards Lak Song, and the time at each later stop." },
          { href: "https://www.khaosanroad.com/articles/how-far-is-khao-san-road-from-sukhumvit", label: "KhaosanRoad.com: how far is Khao San Road from Sukhumvit", note: "Distance, road times, taxi and Grab ranges, and a 15 to 20 minute walk from Sam Yot. March 2026." },
          { href: "https://thaiest.com/thailand/bangkok/khao-san-road", label: "Thaiest: Khao San Road", note: "Sam Yot and Sanam Chai as the nearest stations, about 20 minutes on foot." },
          { href: "https://suvarnabhumi.airportthai.co.th/service/airport-guide/detail/Transportation_BKK", label: "Suvarnabhumi Airport: transport", note: "S1 bus hours, 06:00 to 20:00." },
          { href: "https://en.wikivoyage.org/wiki/Bangkok/Khao_San_Road", label: "Wikivoyage: Khao San Road", note: "Flat-price quotes from waiting taxis. Edited by travellers." },
        ]}
      >
        <p>
          The train times were read on an ordinary weekday. On 31 December 2026 the MRT runs later; see{" "}
          <A href="/bangkok/new-years-eve/">New Year’s Eve</A>. During Songkran the roads here close, so check{" "}
          <A href="/bangkok/songkran/">the Songkran page</A>.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What is the nearest MRT station to Khao San Road?", a: "Sam Yot, on the Blue Line. Guides give a walk of 15 to 25 minutes. Sanam Chai is the other close station." },
          { q: "What time is the last MRT from Khao San Road to Sukhumvit?", a: "23:26 from Sam Yot. Leave Khao San Road by about 22:45 to walk there without running." },
          { q: "How much is a taxi from Khao San Road to Sukhumvit?", a: "The distance part of the meter is about 95 THB for 10 km. With traffic, guides give 120 to 220 THB. Refuse a flat price well above that." },
          { q: "Is there a BTS station at Khao San Road?", a: "No. There is no BTS or MRT station on the street or beside it." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/areas/khao-san/", label: "Khao San Road nightlife" },
          { href: "/bangkok/mrt-last-train/", label: "Last MRT train" },
          { href: "/bangkok/motorbike-taxi-at-night/", label: "Motorbike taxis at night" },
          { href: "/bangkok/taxi-fare/", label: "Taxi fares" },
          { href: "/bangkok/khao-san-hotels/", label: "Khao San Road hotels" },
        ]}
      />
    </PageShell>
  );
}
