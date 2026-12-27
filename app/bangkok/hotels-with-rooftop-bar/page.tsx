import { FaqList } from "@/components/FaqList";
import { GuidePhoto } from "@/components/GuidePhoto";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { StayNearby } from "@/components/StayNearby";
import { Bullets, Related, Section, Sources } from "@/components/Prose";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Bangkok Hotels With Their Own Rooftop Bar",
  "Five Bangkok hotels with a rooftop bar upstairs, with the floor, opening hours and dress code as each hotel states them. Checked 26 Dec 2026.",
  "/bangkok/hotels-with-rooftop-bar/",
);

export default function HotelsWithRooftopBarPage() {
  return (
    <PageShell
      path="/bangkok/hotels-with-rooftop-bar/"
      title="Bangkok Hotels With Their Own Rooftop Bar"
      opening="If you want the rooftop drink without a ride home afterwards, stay in the building. Five Bangkok hotels publish enough about their own rooftop bars to plan around: lebua at State Tower (Sky Bar, 64th floor), Banyan Tree Bangkok (Vertigo and Moon Bar, 61st floor), Sofitel Bangkok Sukhumvit (Belga, 32nd floor), Novotel Bangkok Sukhumvit 20 (Sky On 20, 26th floor) and Bangkok Marriott Hotel Sukhumvit (Octave, open until 2 am)."
      lead="Staying there does not get you past the door rules. Three of the five state a dress code, and lebua says its rules apply to hotel guests too. Only lebua publishes a child policy: Sky Bar is for ages 7 and up with an adult."
    >
      <GuidePhoto {...photos.lebuaDome} />

      <Section title="The five, as the hotels describe them">
        <PriceTable
          caption="The five, as the hotels describe them"
          headers={["Hotel", "Rooftop", "Where", "Hours the hotel gives", "Dress code", "Children"]}
          rows={[
            ["lebua at State Tower", "Sky Bar", "64th floor, 1055 Silom Road, Bangrak; “247 metres above Bangkok”", "Not stated on the page we read", "Smart casual. Not permitted: athletic wear, swimwear, sleeveless shirts for men, flip-flops, beach slippers", "Aged 7 and above, with an adult. Several other lebua bars are 20+"],
            ["Banyan Tree Bangkok", "Vertigo, with Moon Bar beside it", "61st floor, 21/100 South Sathon Road", "Dinner 6:00 pm to 10:30 pm; drinks and snacks 11:00 pm to 1:00 am (as read on 26 December; not re-verified)", "Smart casual", "Not stated"],
            ["Sofitel Bangkok Sukhumvit", "Belga Rooftop Bar & Brasserie", "32nd floor of the hotel", "“Every days from 5 PM – 1 AM”", "“Casual (Kindly refrain from wearing singlets and flip flops.)”", "Not stated"],
            ["Novotel Bangkok Sukhumvit 20", "Sky On 20", "26th floor", "“Open every day: from 17.00-01.00 hrs.” DJ on Fridays and Saturdays from 8 pm to 11 pm", "Not stated", "Not stated"],
            ["Bangkok Marriott Hotel Sukhumvit", "Octave Rooftop Lounge & Bar", "“in the heart of Thonglor”", "Every day, 5:00 PM to 2:00 AM", "Not stated on the page we read", "Not stated"],
          ]}
        />
        <p>The table runs from the highest floor down. It is not a ranking.</p>
      </Section>

      <Section title="What staying upstairs changes, and what it does not">
        <Bullets>
          <li>You skip the late ride. Four of the five publish a closing time of 1 am or later, so the way home is a lift, not a taxi.</li>
          <li>You do not skip the rules. lebua says its dress codes and policies “apply to all guests, including children”.</li>
          <li>You may still need a booking. lebua takes a deposit that comes off the bill, with free changes up to 72 hours before; on New Year’s Eve, Christmas Eve and Valentine’s Day the deposit is 100% and non-refundable.</li>
          <li>Bags stay in the room. lebua does not allow backpacks, shopping bags or suitcases in its venues and has no luggage storage. Easy if you are a guest, a problem if you are not.</li>
        </Bullets>
      </Section>

      <Section title="Which one for which night">
        <p>This part is our reading of the facts in the table.</p>
        <Bullets>
          <li><strong>The famous view, once:</strong> lebua. It is the one with the most rules written down, so read them before you pack.</li>
          <li><strong>Dinner first, drink after:</strong> Banyan Tree. Its own hours split the evening into dinner until 10:30 pm and drinks from 11 pm.</li>
          <li><strong>Sukhumvit, dressed down:</strong> Sofitel’s Belga asks only that you skip singlets and flip-flops, and Novotel’s Sky On 20 states no dress code and has a happy hour from 17.00 to 19.00.</li>
          <li><strong>The latest close:</strong> the Marriott. Octave’s stated closing time, 2 am, is the latest of the five.</li>
        </Bullets>
      </Section>

      <Section title="Before you book the room">
        <Bullets>
          <li>Open the hotel’s own page for the bar the week you travel. Hours and policies change.</li>
          <li>Rain and wind can close an open-air deck. None of the five pages we read says what happens to a booking when that happens; ask.</li>
          <li>We do not list room prices here. They move with the date, and we did not check them.</li>
        </Bullets>
      </Section>

      <StayNearby label="Search Bangkok hotels" link="hotelBangkok">
        <p>The button opens a search of Bangkok hotels, not one of the hotels above; we did not check their individual listings.</p>
      </StayNearby>

      <Sources
        checked="26 December 2026"
        items={[
          { href: "https://lebua.com/restaurants/sky/", label: "lebua: Sky Bar", note: "“Set 247 metres above Bangkok on the 64th floor of The Dome at lebua”; “64th Floor, State Tower Bangkok, 1055 Silom Road, Bangrak”" },
          { href: "https://www.banyantree.com/thailand/bangkok/dining/vertigo", label: "Banyan Tree Bangkok: Vertigo", note: "Read on 26 December 2026: Vertigo is on the 61st floor, with Moon Bar beside it; smart casual; dinner 6:00 pm to 10:30 pm, drinks and snacks 11:00 pm to 1:00 am. Not verified again on 27 December 2026: the page refused our request, so confirm the hours with the hotel." },
          { href: "https://www.sofitel-bangkok-sukhumvit.com/restaurants-bars/rooftop-bar-bangkok/", label: "Sofitel Bangkok Sukhumvit: Belga Rooftop Bar", note: "“On the 32nd Floor of the hotel”; “Every days from 5 PM – 1 AM”; “Casual (Kindly refrain from wearing singlets and flip flops.)”" },
          { href: "https://www.novotelbangkoksukhumvit20.com/bangkok-restaurants/sky-on-20/", label: "Novotel Bangkok Sukhumvit 20: Sky On 20", note: "“its very own sky bar located on the 26th floor, with a DJ every Friday and Saturday from 8 pm until 11 pm”; “Open every day: from 17.00-01.00 hrs.”; “HAPPY HOUR MENU 17.00-19.00 HRS”" },
          { href: "https://www.marriott.com/en-us/hotels/bkkms-bangkok-marriott-hotel-sukhumvit/dining/", label: "Bangkok Marriott Hotel Sukhumvit: dining", note: "“Octave Rooftop Lounge & Bar… in the heart of Thonglor”; “Everyday 5:00 PM-2:00 AM”" },
        ]}
      />

      <FaqList
        items={[
          { q: "Do hotel guests get in without following the dress code?", a: "At lebua, no: the hotel says the dress code applies to all guests. The other four pages do not say either way." },
          { q: "Can I take children?", a: "At Sky Bar, from age 7 with an adult; lebua lists several of its other bars as adults only (20+). The other four hotels do not state a policy on the pages we read, so ask before you go." },
          { q: "Which closes latest?", a: "By the hours each hotel publishes: Octave at 2:00 AM, then Vertigo's drinks service, Belga and Sky On 20 at 1 am. lebua's page did not give a closing time." },
          { q: "Which is the highest?", a: "By the floor each hotel states: Sky Bar on the 64th, Vertigo on the 61st, Belga on the 32nd, Sky On 20 on the 26th. Marriott's page does not give Octave's floor." },
        ]}
      />

      <Related
        links={[
          { href: "/bangkok/rooftop-bars/", label: "Rooftop bars" },
          { href: "/bangkok/sky-bar/", label: "Sky Bar dress code" },
          { href: "/bangkok/hotels-nana-asok/", label: "Sukhumvit hotels for nightlife" },
          { href: "/bangkok/where-to-stay/", label: "Where to stay in Bangkok" },
        ]}
      />
    </PageShell>
  );
}
