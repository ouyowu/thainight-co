import { PageShell } from "@/components/PageShell";
import { LinkList, Section } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Thailand Visitor Guides",
  "Thailand notes for a night out: alcohol-ban dates, a tourist eSIM, Songkran 2027, and where to stay on Koh Samui.",
  "/thailand/",
);

export default function ThailandPage() {
  return (
    <PageShell
      path="/thailand/"
      title="Thailand Visitor Guides"
      lead="Country notes for a night out: days when alcohol sales stop, a tourist eSIM, the Songkran 2027 holiday, and which Koh Samui beach matches the night you want."
    >
      <Section title="Guides">
        <LinkList
          links={[
            { href: "/thailand/alcohol-ban-days-2026/", label: "Alcohol ban days 2026" },
            { href: "/thailand/bar-closing-times/", label: "What time bars close" },
            { href: "/thailand/nightlife-dress-code/", label: "Dress codes and ID at the door" },
            { href: "/thailand/corkage-minimum-spend/", label: "Corkage, minimum spend and ++" },
            { href: "/bangkok/songkran/", label: "Songkran nightlife 2027" },
            { href: "/koh-samui/where-to-stay/", label: "Koh Samui where to stay" },
            { href: "/koh-samui/chaweng-nightlife/", label: "Chaweng nightlife, Koh Samui" },
            { href: "/koh-samui/chaweng-hotels/", label: "Chaweng hotels, Koh Samui" },
            { href: "/koh-samui/bophut-fishermans-village-hotels/", label: "Fisherman’s Village hotels, Bophut" },
            { href: "/koh-phangan/full-moon-party-ferries/", label: "Full Moon Party: ferries to Koh Phangan" },
            { href: "/koh-phangan/full-moon-party-safety-costs/", label: "Full Moon Party: safety and costs" },
            { href: "/koh-phangan/haad-rin-hotels/", label: "Haad Rin hotels for the Full Moon Party" },
            { href: "/koh-phangan/half-moon-festival/", label: "Half Moon Festival, Koh Phangan" },
            { href: "/hua-hin/night-markets-evening/", label: "Hua Hin at night" },
            { href: "/chiang-rai/night-bazaar-clock-tower/", label: "Chiang Rai at night" },
            { href: "/thailand/esim-for-tourists/", label: "eSIM for tourists" },
            { href: "/cash/", label: "Cash and payments" },
            { href: "/safety/", label: "Safety" },
          ]}
        />
      </Section>
    </PageShell>
  );
}
