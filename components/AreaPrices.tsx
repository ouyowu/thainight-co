import { Bullets, Sources } from "@/components/Prose";

/** How the area price ranges on the where-to-stay pages were read. Same method on all four pages. */
export function AreaPriceMethod({ warning }: { warning: string }) {
  return (
    <Bullets>
      <li>
        <strong>What we read.</strong> On 29 December 2026 we opened Agoda’s own area filter for each area, 3- and 4-star places only, for
        two adults and one night: Tuesday 9 February 2027 and Wednesday 9 June 2027.
      </li>
      <li>
        <strong>What the range means.</strong> The middle half of the 36 to 46 priced places on the first results page. A quarter were
        cheaper and a quarter dearer. Prices are before tax and fees.
      </li>
      <li>
        <strong>What it leaves out.</strong> Hostels, 5-star hotels, and every date but those two. Some star ratings come from the owner, and
        serviced apartments and guesthouses are in the mix.
      </li>
      <li>{warning}</li>
    </Bullets>
  );
}

export function AreaPriceSources({ city, href }: { city: string; href: string }) {
  return (
    <Sources
      checked="29 December 2026"
      items={[
        { href, label: `Agoda: ${city}`, note: "Search results by area for 9 February and 9 June 2027. Prices change by the hour, so yours will differ." },
        { href: "https://www.openstreetmap.org/copyright", label: "OpenStreetMap contributors", note: "Positions and outlines on the map, simplified by us." },
      ]}
    />
  );
}
