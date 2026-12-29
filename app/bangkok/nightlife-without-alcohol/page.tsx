import { BookingBox } from "@/components/BookingBox";
import { Diagram } from "@/components/Diagram";
import { Evening, eveningHeight, HourBars, hourBarsHeight, type EveningStep, type HourRow } from "@/components/DiagramParts";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok Nightlife Without Alcohol: Where to Go Sober",
  "A Bangkok night out without drinking: alcohol-free bars with their real closing times, late milk and toast, gaming until 2 am and shows with no bar tab.",
  "/bangkok/nightlife-without-alcohol/",
);

const hours: HourRow[] = [
  { name: "Around Here Sober & Social", from: 13, to: 21, label: "Wed–Sun, to 21:00" },
  { name: "AQUAYA.BAR", from: 13.5, to: 20.5, label: "Daily, to 20:30" },
  { name: "Stockholme BKK", from: 14, to: 22, label: "Not Tue, to 22:00" },
  { name: "Nueng Nom Nua", from: 16, to: 25, label: "Daily, to 01:00", tone: "yellow" },
  { name: "Bamboo E-sport Center", from: 14, to: 26, label: "Daily, to 02:00", tone: "yellow" },
];

const plan: EveningStep[] = [
  { time: "17:30", title: "An alcohol-free bar first", note: ["They close early, so this is", "the start of the night, not the end."], tone: "green" },
  { time: "19:30", title: "A show or a fight", note: ["Cabaret, Muay Thai or a river cruise."] },
  { time: "22:00", title: "Night market supper", note: ["Food first, no bar bill."] },
  { time: "23:30", title: "Milk and toast at Nueng Nom Nua", note: ["Open to 01:00 near Banthat Thong."], tone: "yellow" },
];

export default function NightlifeWithoutAlcoholPage() {
  return (
    <PageShell
      path="/bangkok/nightlife-without-alcohol/"
      title="Bangkok Nightlife Without Alcohol"
      opening="You can fill a Bangkok night without a drink, but the order matters. The dedicated alcohol-free bars close early: Around Here Sober & Social at 21:00 and Stockholme BKK at 22:00. After that, the places still busy are the milk-and-toast cafe Nueng Nom Nua, open to 01:00, and a gaming centre in Ekkamai that runs to 02:00. Put the sober bar first and the show second."
      lead="This is for people who do not drink, are taking a night off, or are out on a day when alcohol sales stop."
    >
      <Diagram
        title="How late the alcohol-free places stay open"
        desc="On a clock from 13:00 to 02:00. Around Here Sober and Social: Wednesday to Sunday, 13:00 to 21:00. AQUAYA.BAR: daily, 13:30 to 20:30. Stockholme BKK: every day except Tuesday, 14:00 to 22:00. Nueng Nom Nua: daily, 16:00 to 01:00. Bamboo E-sport Center: daily, 14:00 to 02:00."
        height={hourBarsHeight(hours)}
        caption="Hours as Time Out Bangkok lists them in 2026. Green closes before the bars get busy, yellow does not."
      >
        <HourBars from={13} to={26} step={3} rows={hours} />
      </Diagram>

      <Section title="Alcohol-free bars and tea rooms">
        <PriceTable
          caption="Alcohol-free places in Bangkok, listed by Time Out in 2026"
          headers={["Place", "What it is", "Where and when"]}
          rows={[
            ["Around Here Sober & Social", "Zero-proof cocktails; the winner of Time Out’s 2026 non-alcoholic venue award", "Sammakorn Village, Ramkhamhaeng 112. Wed–Sun 13:00–21:00"],
            ["Stockholme BKK", "An alcohol-free bar in the same eastern suburb", "Ramkhamhaeng 110/112. 14:00–22:00, closed Tuesday"],
            ["AQUAYA.BAR", "A four-seat tea room, so book", "Soi On Nut 74/1. Daily 13:30–20:30"],
            ["after.signal", "Six-seat tea tasting, formerly Kizuki", "Vedana Wellbeing, Thonglor. No hours listed"],
            ["Nueng Nom Nua", "Fresh milk, thick toast and a queue", "1471 Banthat Thong Road. Daily 16:00–01:00"],
          ]}
        />
        <p>
          The first two are a long way east of Sukhumvit. They are close to each other, so go to both or neither. In the centre, Nueng Nom Nua
          is the easy one, and it is also the latest.
        </p>
      </Section>

      <Section title="A night that works">
        <Diagram
          title="A Bangkok evening without alcohol"
          desc="17:30, start at an alcohol-free bar, because they close early. 19:30, a show or a fight: cabaret, Muay Thai or a river cruise. 22:00, supper at a night market. 23:30, milk and toast at Nueng Nom Nua, open to 01:00 near Banthat Thong."
          height={eveningHeight(plan)}
          caption="Our suggested order. If you start in the eastern suburbs, allow an extra hour for the ride in."
        >
          <Evening steps={plan} />
        </Diagram>
        <Bullets>
          <li><strong>Shows sell seats, not drinks.</strong> A <A href="/bangkok/calypso-cabaret/">cabaret ticket</A> or a <A href="/bangkok/muay-thai-first-night/">Muay Thai night</A> has a fixed price. Some cabaret tickets include a drink, so ask for a soft one.</li>
          <li><strong>Views without a bar.</strong> The <A href="/bangkok/mahanakhon-skywalk/">Mahanakhon SkyWalk</A> charges for the deck, not for a cocktail.</li>
          <li><strong>Markets by the river.</strong> <A href="/bangkok/asiatique-evening/">Asiatique</A> and <A href="/bangkok/iconsiam-evening/">ICONSIAM</A> are easy walks with food.</li>
          <li><strong>A run or a walk.</strong> Lumphini, Chatuchak and Benchasiri parks have opened from 04:30 to 22:00 since August 2022.</li>
        </Bullets>
      </Section>

      <Section title="After midnight">
        <Bullets>
          <li><strong>Pak Khlong Talat,</strong> the flower market, runs 24 hours. Time Out says 3 to 4 am is when it is in full flow.</li>
          <li><strong>Bamboo E-sport Center</strong> in Ekkamai has consoles and racing rigs until 02:00.</li>
          <li><strong>A proper meal.</strong> See <A href="/bangkok/late-night-food/">what is open after midnight</A>.</li>
        </Bullets>
      </Section>

      <Section title="Saying no at a normal bar">
        <Bullets>
          <li><strong>“Mai duem lao”</strong> (ไม่ดื่มเหล้า) means “I don’t drink alcohol”. Add “krap” if you are a man, “ka” if you are a woman.</li>
          <li><strong>Ask about a minimum spend.</strong> It applies whatever is in the glass. <A href="/thailand/corkage-minimum-spend/">What venues publish</A>.</li>
          <li><strong>Alcohol-ban days are easier than they look.</strong> Many of the plans above do not change. <A href="/thailand/alcohol-ban-days-2027/">Dates for 2027</A>.</li>
        </Bullets>
      </Section>

      <BookingBox items={[{ label: "Muay Thai tickets in Bangkok", link: "muayThaiBangkok" }, { label: "Chao Phraya dinner cruise", link: "dinnerCruise" }]} />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://www.timeout.com/bangkok/nightlife/best-non-alcoholic-venue", label: "Time Out Bangkok Nightlife Awards 2026: non-alcoholic venues", note: "Four of the five places, their addresses and hours." },
          { href: "https://www.timeout.com/bangkok/restaurants/stockholme-bkk", label: "Time Out Bangkok: Stockholme BKK", note: "Address, hours and the Tuesday closing." },
          { href: "https://www.timeout.com/bangkok/nightlife/the-best-things-to-do-in-bangkok-after-midnight", label: "Time Out Bangkok: after midnight", note: "The gaming centre’s hours and the flower market." },
          { href: "https://thestandard.co/?p=661203", label: "The Standard, 2022 (in Thai)", note: "The park hours. We found no later change." },
        ]}
      >
        <p>
          Not confirmed: opening hours from the venues themselves, the hours of after.signal, and current park hours. Small places change theirs
          often, so check their social pages on the day.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "Does Bangkok have alcohol-free bars?", a: "Yes, a few. Around Here Sober & Social and Stockholme BKK are both in the Ramkhamhaeng 110–112 area, and there are small tea bars in On Nut and Thonglor. Most close by 22:00." },
          { q: "What can you do in Bangkok at night without drinking?", a: "A cabaret, Muay Thai, a river cruise, a night market or an observation deck. After midnight there are 24-hour diners, a flower market and a gaming centre open to 02:00." },
          { q: "What is open late in Bangkok that is not a bar?", a: "Nueng Nom Nua serves milk and toast to 01:00, Bamboo E-sport Center is open to 02:00 and the Pak Khlong Talat flower market runs all night." },
          { q: "Can I go to a Bangkok rooftop bar and not drink?", a: "Usually, but you pay for something. Ask about the minimum spend and order a soft drink or mocktail. An observation deck may be better value." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/night-activities/", label: "Bangkok night activities" },
          { href: "/bangkok/night-markets/", label: "Bangkok night markets" },
          { href: "/bangkok/rainy-season-evenings/", label: "Evenings in the rainy season" },
          { href: "/thailand/vegetarian-halal-night-markets/", label: "Vegetarian and halal at night markets" },
        ]}
      />
    </PageShell>
  );
}
