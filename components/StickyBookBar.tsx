import { affiliates, hasAffiliate, type AffiliateKey } from "@/lib/affiliates";

type StickyBookBarProps = {
  link: AffiliateKey;
  /** Short price line taken from the page, e.g. "From about 800 THB". */
  price: string;
  label?: string;
};

/** Phone-only booking bar fixed to the bottom of ticketed pages. Hidden from md up. */
export function StickyBookBar({ link, price, label = "Check tickets" }: StickyBookBarProps) {
  const href = affiliates[link];
  if (!hasAffiliate(href)) return null;
  return (
    <div className="sticky-book-bar fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t-[3px] border-accent bg-[#0f0c0a]/95 px-4 py-2.5 backdrop-blur md:hidden">
      <p className="text-sm font-semibold tabular-nums text-foreground">{price}</p>
      <a
        href={href}
        className="sign sign-yellow font-sign flex min-h-11 items-center px-4 text-lg"
        target="_blank"
        rel="sponsored nofollow noopener"
      >
        {label}
      </a>
    </div>
  );
}
