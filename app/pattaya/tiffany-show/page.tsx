import { BookingBox } from "@/components/BookingBox";
import { FaqList } from "@/components/FaqList";
import { KnowBeforeYouGo } from "@/components/KnowBeforeYouGo";
import { PageShell } from "@/components/PageShell";
import { PriceTable } from "@/components/PriceTable";
import { A, Bullets, Related, Section, Sources } from "@/components/Prose";
import { StickyBookBar } from "@/components/StickyBookBar";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Tiffany’s Show Pattaya – Ticket Prices, Show Times & Seats",
  "Tiffany’s Show Pattaya in 2026: ticket prices from mezzanine to VIP Diamond, show times, which seat to book, dress code and how to get there.",
  "/pattaya/tiffany-show/",
);

export default function TiffanyShowPage() {
  return (
    <PageShell
      path="/pattaya/tiffany-show/"
      title="Tiffany’s Show Pattaya – Prices, Times & Seats"
      lead="Pattaya’s best-known cabaret: a 75-minute production on Pattaya 2nd Road with three shows a night. A bank’s promotion page lists regular prices of 1,200 to 2,800 THB; online sellers often charge less."
    >
      <KnowBeforeYouGo
        items={[
          { label: "Show times", value: "Usually 18:00, 19:30 and 21:00" },
          { label: "Length", value: "About 75 minutes" },
          { label: "Dress code", value: "Smart casual; beachwear and flip-flops are frowned on" },
          { label: "Cheapest seat", value: "Mezzanine" },
        ]}
      />

      <Section title="Ticket prices 2026">
        <PriceTable
          caption="Tiffany’s Show ticket prices 2026"
          headers={["Seat", "Price (THB)", "Worth it?"]}
          rows={[
            ["Mezzanine", "1,200", "View from above; the cheapest seat"],
            ["VIP Silver", "2,200", "Main floor, further back"],
            ["VIP Gold", "2,400", "Closer, better sightlines"],
            ["VIP Diamond", "2,800", "Front rows"],
          ]}
        />
        <p className="text-sm text-muted">
          These are the “regular prices” on a KTC bank promotion page, read on 26 December 2026;
          the promotion itself ended on 31 October 2026. The theatre’s own booking page shows
          prices only after you pick a date and show, and we did not go that far. Online sellers
          often charge less: on 25 December 2026 the cheapest ticket we found was about 1,000 THB.
        </p>
      </Section>

      <BookingBox title="Book Tiffany’s" items={[{ label: "Tiffany’s Show tickets", link: "cabaretPattaya" }]} />

      <Section title="Show times & practical">
        <Bullets>
          <li>Shows usually at 18:00, 19:30 and 21:00; box office opens mid-afternoon.</li>
          <li>About 75 minutes, no interval.</li>
          <li>Address: 464 Moo 9, Pattaya 2nd Road, North Pattaya.</li>
          <li>Smart casual recommended; beachwear and flip-flops are frowned on.</li>
          <li>Book 3–5 days ahead from November to February; walk-ins are usually fine March–October.</li>
        </Bullets>
      </Section>

      <Section title="Tiffany’s or Alcazar?">
        <p>
          Tiffany’s is the more polished production; <A href="/pattaya/alcazar-show/">Alcazar</A> is
          cheaper and more musical. Side-by-side: <A href="/pattaya/cabaret-shows/">cabaret show tickets</A>.
        </p>
      </Section>

      <Sources
        checked="26 December 2026"
        items={[
          { href: "https://www.ktc.co.th/en/promotion/travel/attractions/tiffany-show-pattaya", label: "KTC: Tiffany’s Show Pattaya promotion (bank page, not the theatre)", note: "Regular prices: Mezzanine 1,200, VIP Silver 2,200, VIP Gold 2,400, VIP Diamond 2,800 THB. Showtimes 6:00 PM, 7:30 PM and 9:00 PM, daily. The promotion ran to 31 October 2026." },
          { href: "https://www.tiffany-show.co.th/booking", label: "Tiffany’s Show: booking page", note: "Prices appear only after choosing a date and a show; not read." },
        ]}
      >
        <p>
          Not found on an official page: the show’s length and the dress code.
        </p>
      </Sources>

      <FaqList
        items={[
          { q: "How much is Tiffany’s Show in 2026?", a: "A bank promotion page lists regular prices of 1,200 THB for Mezzanine up to 2,800 THB for VIP Diamond. Online sellers often charge less; about 1,000 THB was the cheapest we found on 25 December 2026." },
          { q: "What time is Tiffany’s Show?", a: "Usually 18:00, 19:30 and 21:00 daily. Confirm when booking." },
          { q: "Which seat is best value?", a: "Mezzanine or VIP Standard. Diamond is only worth it if you want the front rows." },
        ]}
      />

      <Related
        links={[
          { href: "/pattaya/cabaret-shows/", label: "Cabaret show tickets compared" },
          { href: "/thailand/cabaret-seats/", label: "Is the VIP seat worth it?" },
          { href: "/pattaya/one-night-plan/", label: "One-night plans" },
          { href: "/pattaya/baht-bus/", label: "Baht bus" },
        ]}
      />
      <StickyBookBar link="cabaretPattaya" price="Online from about 1,000 THB" />
    </PageShell>
  );
}
