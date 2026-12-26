import { demoCities, demoGuides } from "@/lib/demo-guides";
import {
  bangkokAreas,
  bangkokGuides,
  chiangMaiGuides,
  generalGuides,
  pattayaAreas,
  pattayaGuides,
  phuketGuides,
} from "@/lib/guides";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/** Plain-text site summary for AI search tools (llmstxt.org format), built from the published guide list. */
export function GET() {
  const sections = demoCities.map((city) => {
    const lines = demoGuides
      .filter((guide) => guide.city === city)
      .map((guide) => `- [${guide.title}](${SITE_URL}${guide.href}): ${guide.description}`);
    return `## ${city}\n\n${lines.join("\n")}`;
  });

  // Guides outside the four city sections (e.g. Koh Samui) still need a line.
  const others = demoGuides
    .filter((guide) => !(demoCities as readonly string[]).includes(guide.city))
    .map((guide) => `- [${guide.title}](${SITE_URL}${guide.href}): ${guide.description}`);

  // Every other published guide, so the list covers the whole sitemap, not only the homepage cards.
  const fixed = ["/prices/", "/budgets/", "/scams/", "/safety/", "/affiliate-disclosure/"];
  const listed = new Set<string>([...demoGuides.map((guide) => guide.href), ...fixed]);
  const groups: [string, readonly { href: string; label: string }[]][] = [
    ["Bangkok", [...bangkokGuides, ...bangkokAreas]],
    ["Pattaya", [...pattayaGuides, ...pattayaAreas]],
    ["Phuket", phuketGuides],
    ["Chiang Mai", chiangMaiGuides],
    ["Thailand", generalGuides],
  ];
  const more = groups.flatMap(([city, guides]) =>
    guides
      .filter((guide) => !listed.has(guide.href))
      .map((guide) => `- [${city}: ${guide.label}](${SITE_URL}${guide.href})`),
  );

  const body = `# ${SITE_NAME}

> Practical nightlife guides for Bangkok, Pattaya, Phuket and Chiang Mai: areas, rooftop bars, Muay Thai, cabaret shows, night markets, taxi prices, budgets and scams. Each guide shows the date it was last updated. Thai Night does not cover adult-entertainment venues.

${sections.join("\n\n")}

## Thailand-wide

${others.length ? `${others.join("\n")}\n` : ""}- [All prices](${SITE_URL}/prices/): Drink, ticket and transport prices across the four cities.
- [Budgets](${SITE_URL}/budgets/): What a night out costs, from beer bars to shows.
- [Scams](${SITE_URL}/scams/): Common nightlife and transport scams and how to avoid them.
- [Safety](${SITE_URL}/safety/): Practical safety advice for nights out.
- [Affiliate disclosure](${SITE_URL}/affiliate-disclosure/): How booking links on this site earn a commission.
${more.length ? `\n## More guides\n\n${more.join("\n")}\n` : ""}`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
