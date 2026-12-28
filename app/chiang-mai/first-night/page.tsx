import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { Related, Section } from "@/components/Prose";
import { RouteSigns, type RouteStop } from "@/components/RouteSigns";
import { StickyBookBar } from "@/components/StickyBookBar";
import { affiliates } from "@/lib/affiliates";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

const PATH = "/chiang-mai/first-night/";
const CHECKED = "Prices checked 14 December 2026";

export const metadata = pageMeta(
  "Chiang Mai First Night: Tha Phae Gate, Night Market, River",
  "Your first night in Chiang Mai: 17:30 at Tha Phae Gate, then the night market, then dinner by the Ping River. About ฿400–800 on foot; guided from about US$21.",
  PATH,
);

const gate: RouteStop = {
  time: "17:30",
  name: "Tha Phae Gate",
  thai: "ประตูท่าแพ",
  body: "Meet at the old city gate while it is still light.",
  colour: "red",
};

const anthem: RouteStop = {
  time: "18:00",
  name: "Anthem: stand still",
  body: "The national anthem plays and the whole street stops. Stand still with everyone until it ends.",
  colour: "cream",
};

const river: RouteStop = {
  name: "Dinner by the Ping River",
  thai: "แม่น้ำปิง",
  body: "Finish at a riverside table.",
  colour: "green",
  photo: photos.cmNawaratBridge,
};

const versions = [
  {
    label: "Sunday",
    stops: [
      gate,
      anthem,
      {
        name: "Sunday Walking Street",
        thai: "ถนนคนเดินวันอาทิตย์",
        body: "The Sunday market starts at the gate and runs along Ratchadamnoen Road into the old city. Eat as you walk.",
        colour: "yellow",
        photo: photos.cmSundayMarket,
      } satisfies RouteStop,
      river,
    ],
  },
  {
    label: "Mon–Sat",
    stops: [
      gate,
      anthem,
      {
        name: "Night Bazaar",
        thai: "ไนท์บาซาร์",
        body: "Walk east to the Night Bazaar on Chang Klan Road, the market that runs every night.",
        colour: "yellow",
        photo: photos.cmNightBazaar,
      } satisfies RouteStop,
      river,
    ],
  },
];

export default function ChiangMaiFirstNightPage() {
  return (
    <PageShell
      path={PATH}
      title="Chiang Mai: your first night"
      showUpdated={false}
      opening="Be at Tha Phae Gate at 17:30, walk into the night market, and end with dinner by the Ping River. On foot it costs about ฿400–800 per person; a guided version starts from about US$21."
    >
      <p className="text-sm text-muted">{CHECKED}. They change — confirm before you pay.</p>

      <div>
        <a
          href={affiliates.gygChiangMaiNightTour}
          className="sign sign-red font-sign flex min-h-14 items-center justify-between gap-3 px-4 text-lg sm:text-xl"
          target="_blank"
          rel="sponsored nofollow noopener"
        >
          <span>Book the guided night</span>
          <span className="whitespace-nowrap tabular-nums">from about US$21</span>
        </a>
        <p className="mt-2 text-sm text-muted">
          GetYourGuide: Chiang Mai night tuk-tuk tour with street food and markets.{" "}
          <Link href="/affiliate-disclosure/" className="hover:text-accent">
            (affiliate link)
          </Link>
        </p>
      </div>

      <PriceTable
        caption="Chiang Mai first night at a glance"
        headers={["Tonight", "At a glance"]}
        rows={[
          ["Start", "Tha Phae Gate, 17:30"],
          ["Route", "Gate → night market → Ping River dinner"],
          ["On foot", "About ฿400–800 per person"],
          ["Guided", "From about US$21"],
          ["Sunday", "Sunday Walking Street"],
          ["Other nights", "Night Bazaar"],
        ]}
      />

      <Section title="The evening">
        <RouteSigns versions={versions} />
      </Section>

      <Section title="Two things that catch people out">
        <div className="space-y-4">
          <p className="sign sign-red px-4 py-3">
            <span className="font-sign block text-xl">Monday: no Sunday Walking Street</span>
            It only runs on Sunday. Any other night, follow the Night Bazaar version.
          </p>
          <p className="sign sign-cream px-4 py-3">
            <span className="font-sign block text-xl tabular-nums">18:00: everything stops</span>
            When the national anthem plays, stand still until it ends.
          </p>
        </div>
      </Section>

      <FaqList
        items={[
          {
            q: "What time should I start my first night in Chiang Mai?",
            a: "Be at Tha Phae Gate at 17:30. At 18:00 the national anthem plays and everyone stands still; after that, walk into the night market.",
          },
          {
            q: "How much does a first night in Chiang Mai cost?",
            a: "About ฿400–800 per person if you walk it yourself. A guided night tour starts from about US$21 (prices checked 14 December 2026).",
          },
          {
            q: "Is the Sunday Walking Street open every night?",
            a: "No. It only runs on Sunday, so there is no Sunday Walking Street on a Monday. Other nights, go to the Night Bazaar instead.",
          },
        ]}
      />

      <Related
        links={[
          { href: "/chiang-mai/getting-around-at-night/", label: "Getting around Chiang Mai at night" },
          { href: "/thailand/loy-krathong-yi-peng-2027/", label: "Loy Krathong and Yi Peng 2027" },
          { href: "/chiang-mai/airport-late-arrival/", label: "Landing at Chiang Mai airport late" },
          { href: "/chiang-mai/night-markets/", label: "All Chiang Mai night markets" },
          { href: "/chiang-mai/first-timer/", label: "Chiang Mai first-timer guide" },
          { href: "/chiang-mai/where-to-stay/", label: "Where to stay" },
        ]}
      />

      <StickyBookBar link="gygChiangMaiNightTour" price="Guided from about US$21" label="Book" />
    </PageShell>
  );
}
