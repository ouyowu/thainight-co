import { BookingBox } from "@/components/BookingBox";
import { Box, Diagram, Down, T } from "@/components/Diagram";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Lost Passport in Thailand: What to Do Tonight and Tomorrow",
  "Lost your passport on a night out in Thailand? The order that works: police report, embassy, then a new arrival stamp from Immigration before you fly.",
  "/thailand/lost-passport/",
);

const steps: { when: string; title: string; note: string[]; tone: "plain" | "yellow" }[] = [
  { when: "Tonight", title: "Look, then lock", note: ["Call the last bar and the driver.", "Block any lost cards."], tone: "plain" },
  { when: "Tonight or morning", title: "Police report", note: ["Nearest station. Ask for a copy.", "Need English? Call 1155."], tone: "plain" },
  { when: "Next working day", title: "Your embassy", note: ["Report copy, photos, passport copy.", "New or emergency passport."], tone: "plain" },
  { when: "Same visit", title: "Embassy letter", note: ["Ask for a letter to the", "Immigration Bureau."], tone: "yellow" },
  { when: "Before you fly", title: "New arrival stamp", note: ["Immigration Division 1 puts your", "entry in the new passport."], tone: "yellow" },
];

export default function LostPassportPage() {
  return (
    <PageShell
      path="/thailand/lost-passport/"
      title="Lost Passport in Thailand: What to Do, in Order"
      opening="Get a police report first, then go to your embassy, then to Immigration. The Thai government says to report the loss at a local police station before you ask the embassy for a new passport. The step that is easy to forget is the last one: the new passport needs a new arrival stamp, and for that you need a letter from the embassy."
      lead="You cannot finish this at 02:00, so do not panic-buy a new flight. Tonight, look properly, lock your cards and write down what you remember."
    >
      <Diagram
        title="Five steps after losing a passport in Thailand"
        desc="One, tonight: call the last bar and the driver and block any lost cards. Two, tonight or in the morning: get a police report at the nearest station and ask for a copy; call 1155 for English. Three, next working day: go to your embassy with the report copy, photos and a passport copy for a new or emergency passport. Four, on the same visit: ask the embassy for a letter to the Immigration Bureau. Five, before you fly: Immigration Division 1 puts a new arrival stamp in the new passport."
        height={476}
        caption="The two yellow steps come after the new passport, and are easy to forget."
      >
        {steps.map((step, i) => {
          const y = 8 + i * 94;
          const ink = step.tone === "yellow" ? "dark" : "cream";
          return (
            <g key={step.title}>
              <Box x={8} y={y} w={344} h={76} tone={step.tone} />
              <circle cx={36} cy={y + 38} r={16} fill={step.tone === "yellow" ? "var(--accent-ink)" : "var(--accent)"} />
              <T x={36} y={y + 44} lines={String(i + 1)} bold size={17} anchor="middle" ink={step.tone === "yellow" ? "yellow" : "dark"} />
              <T x={66} y={y + 21} lines={step.title} bold size={15} ink={ink} />
              <T x={342} y={y + 21} lines={step.when} size={12} anchor="end" ink={step.tone === "yellow" ? "dark" : "muted"} />
              <T x={66} y={y + 42} lines={step.note} size={13} ink={ink} />
              {i < steps.length - 1 ? <Down x={36} y1={y + 78} y2={y + 92} /> : null}
            </g>
          );
        })}
      </Diagram>

      <Section title="Tonight">
        <Bullets>
          <li>Go back over the evening. Call the last bar, and look in the app for the driver’s contact or the lost-item form.</li>
          <li>Ask the hotel to check the safe, the desk and yesterday’s laundry. They may also have a copy of your passport from check-in, which will help tomorrow.</li>
          <li>Block bank cards if the wallet went too.</li>
          <li>If it was stolen, or you feel unsafe, call the Tourist Police on 1155. They are open all night. Other numbers are on <A href="/thailand/emergency-numbers-at-night/">who to call at night</A>.</li>
          <li>Check the date of your next flight, and tell your insurer. Some policies set a time limit for reporting a loss.</li>
        </Bullets>
      </Section>

      <Section title="The police report">
        <p>
          Any local station can take it. Say where and when you last had the passport. Bring the number if you have it, and a copy or a phone
          photo. Before you leave, check the spelling of your name and the passport number, because the embassy and Immigration
          will both read this paper. Ask for a copy you can keep.
        </p>
      </Section>

      <Section title="The embassy">
        <p>The Thai government lists two papers for this step: a copy of the police report, and a copy of the old passport if you have one. Your embassy will have its own list on top.</p>
        <Bullets>
          <li><strong>British:</strong> apply online for an emergency travel document if you need to travel within six weeks. It usually covers one single or return journey. You do not cancel the old passport first; that is part of the application.</li>
          <li><strong>American:</strong> the embassy in Bangkok asks for forms DS-11 and DS-64, in person. It lists appointments from Monday to Thursday. With travel in less than two weeks, you can ask for a temporary emergency passport.</li>
          <li><strong>Everyone else:</strong> look for “lost passport” on your own embassy’s site. Embassies close on their own holidays and on Thai ones.</li>
        </Bullets>
        <p>
          Before you accept an emergency passport, check that the countries on your route take it, including where you change planes. The US
          embassy warns that not every country does.
        </p>
      </Section>

      <Section title="Immigration: the new arrival stamp">
        <p>
          Your entry stamp went with the old passport. The Thai government’s instructions are to take the embassy’s letter, the new passport
          and the police report to Immigration Division 1. Officers look up your entry and put the arrival stamp in the new passport.
        </p>
        <Bullets>
          <li>Know your arrival date and flight number. They ask for both.</li>
          <li>The office’s phone number on that page is +66 2141 9889. Call before you go, to check the counter, the hours and whether you must come to Bangkok.</li>
          <li>Leave a working day for this. Do not plan it for the morning of your flight.</li>
        </Bullets>
      </Section>

      <Section title="If you find it again">
        <p>
          Do not use a passport you have already reported. The US embassy says a passport reported lost or stolen must be replaced even if it
          turns up, and that Thailand will not let you in with one. Ask your own embassy what to do with it.
        </p>
      </Section>

      <Section title="Make the next time easier">
        <p>
          Keep a photo of the photo page and of the entry stamp, somewhere you can reach without your phone, such as your email. Whether to
          carry the original at all is on <A href="/thailand/carry-passport-night-out/">do you need your passport on a night out</A>.
        </p>
      </Section>

      <BookingBox
        title="If you have to stay longer"
        items={[
          { label: "Bangkok hotels", link: "hotelBangkok" },
          { label: "Thailand eSIM", link: "esim" },
        ]}
      />

      <Sources
        checked="29 December 2026"
        items={[
          { href: "https://thailand.go.th/event-detail/001-01-019", label: "Thailand.go.th: if foreigners lose their passports in Thailand", note: "Police report before the embassy, the embassy letter, and the new arrival stamp at Immigration Division 1. Last updated in July 2023." },
          { href: "https://www.gov.uk/travel-urgently-from-abroad-without-uk-passport", label: "GOV.UK: travel urgently without your UK passport", note: "The six-week rule and what an emergency travel document covers." },
          { href: "https://www.gov.uk/report-a-lost-or-stolen-passport", label: "GOV.UK: cancel a lost or stolen passport", note: "No need to cancel first if you apply for an emergency document." },
          { href: "https://th.usembassy.gov/passports/", label: "US Embassy Bangkok: passports", note: "Forms, appointment days, emergency passports, and passports found again." },
          { href: "https://www.nationthailand.com/news/general/40074929", label: "The Nation (22 December 2026)", note: "1155 open around the clock, with interpreting." },
        ]}
      >
        <p>
          Not confirmed: how long each step takes, whether offices outside Bangkok can add the stamp, and what airlines accept for a
          domestic flight without a passport. Ask Immigration and the airline.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "What do I do first if I lose my passport in Thailand?", a: "Report it at a local police station and get a copy of the report. The Thai government says to do this before you apply to your embassy." },
          { q: "Can I leave Thailand with an emergency passport?", a: "You also need your entry on record in it. Ask the embassy for a letter to Immigration, and get the new arrival stamp before you go to the airport." },
          { q: "Can I get a police report in English?", a: "We could not confirm that every station writes one in English. Call the Tourist Police on 1155 for language help." },
          { q: "Can I use my passport if I find it after reporting it lost?", a: "Do not travel on it. The US embassy says a reported passport must be replaced even if you find it. Ask your own embassy." },
        ]}
      />

      <Related
        links={[
          { href: "/thailand/carry-passport-night-out/", label: "Passport on a night out" },
          { href: "/thailand/emergency-numbers-at-night/", label: "Who to call at night" },
          { href: "/thailand/arrival-card-tdac/", label: "Arrival card (TDAC)" },
          { href: "/safety/", label: "Nightlife safety" },
          { href: "/scams/", label: "Scams" },
        ]}
      />
    </PageShell>
  );
}
