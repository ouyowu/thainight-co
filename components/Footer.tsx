import Link from "next/link";

const cities = [
  { href: "/bangkok/", label: "Bangkok" },
  { href: "/pattaya/", label: "Pattaya" },
  { href: "/phuket/", label: "Phuket" },
  { href: "/chiang-mai/", label: "Chiang Mai" },
];

const guides = [
  { href: "/prices/", label: "Prices" },
  { href: "/budgets/", label: "Budgets" },
  { href: "/cash/", label: "Cash" },
  { href: "/thailand/esim-for-tourists/", label: "Tourist eSIM" },
  { href: "/thailand/alcohol-ban-days-2026/", label: "Alcohol ban days" },
  { href: "/safety/", label: "Safety" },
  { href: "/scams/", label: "Scams" },
];

const legal = [
  { href: "/about/", label: "About" },
  { href: "/disclaimer/", label: "Disclaimer" },
  { href: "/affiliate-disclosure/", label: "Affiliate disclosure" },
  { href: "/bangkok/hotels-nana-asok/", label: "Where to stay" },
  { href: "/bangkok/tonight/", label: "Tonight Bangkok" },
  { href: "/pattaya/tonight/", label: "Tonight Pattaya" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-accent bg-[#120f0d] text-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="sign sign-yellow font-sign inline-block px-2.5 py-1 text-xl leading-none">Thai Night</p>
          <p className="mt-4 text-sm leading-7">
            Practical nightlife guides for Bangkok, Pattaya, Phuket and Chiang Mai.
          </p>
        </div>
        <LinkColumn title="Cities" links={cities} />
        <LinkColumn title="Guides" links={guides} />
        <LinkColumn title="About" links={legal} />
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm leading-6 text-muted sm:px-6">
          © Thai Night. Legal drinking age in Thailand is 20. Information is for general guidance only and may change.
          Confirm prices and conditions locally. We are not responsible for third-party venues or services.
        </p>
      </div>
    </footer>
  );
}

function LinkColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="font-sign mb-4 border-b border-line pb-2 text-lg text-foreground">{title}</h2>
      <ul className="space-y-2 text-sm">
        {links.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="hover:text-accent">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
