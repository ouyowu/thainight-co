"use client";

import { useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useGuideFilter } from "@/components/demo/useGuideFilter";
import { GuideCard } from "@/components/site/GuideCard";
import { demoCategories, type DemoGuide } from "@/lib/demo-guides";

const iconCategories = ["Rooftops", "Shows", "Night markets", "Transport", "First-timer", "Safety", "Areas"] as const;
const FIRST = 12;

type HomeProps = { guides: DemoGuide[]; children: ReactNode };

export function HomeInteractive(props: HomeProps) {
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const city = params.get("city") ?? "All";
  const category = params.get("category") ?? "All";
  return <HomeFilter key={`${query}|${city}|${category}`} {...props} query={query} city={city} category={category} />;
}

/** Search, then `children` (what can be booked), then the cards. Without a query it is also the page's own HTML. */
export function HomeFilter({ guides, children, query = "", city = "All", category = "All" }: HomeProps & { query?: string; city?: string; category?: string }) {
  const filter = useGuideFilter(guides, { query, city, category });
  const [all, setAll] = useState(false);
  const cards = all ? filter.filtered : filter.filtered.slice(0, FIRST);
  const cities = [...new Set(guides.map((guide) => guide.city))];

  function pickCategory(category: string) {
    filter.setCategory(category);
    filter.setCity("All");
    document.getElementById("listings")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div>
        <form
          onSubmit={filter.applySearch}
          className="relative z-20 mx-auto -mt-16 grid max-w-5xl gap-3 bg-card p-4 sm:-mt-20 sm:grid-cols-[1fr_180px_180px_auto] sm:items-end sm:px-5"
        >
          <label className="block text-sm">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">What</span>
            <input
              value={filter.query}
              onChange={(event) => filter.setQuery(event.target.value)}
              placeholder="Rooftops, ferries, cabaret…"
              className="w-full border border-line bg-background px-3 py-3 text-base outline-none focus:border-accent"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">City</span>
            <select
              value={filter.city}
              onChange={(event) => filter.setCity(event.target.value)}
              className="w-full border border-line bg-background px-3 py-3 text-base outline-none focus:border-accent"
            >
              <option>All</option>
              {cities.map((city) => (
                <option key={city}>{city}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">Category</span>
            <select
              value={filter.category}
              onChange={(event) => filter.setCategory(event.target.value)}
              className="w-full border border-line bg-background px-3 py-3 text-base outline-none focus:border-accent"
            >
              <option>All</option>
              {demoCategories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="sign sign-yellow font-sign px-6 py-2 text-xl">
            Search
          </button>
          <p className="text-sm text-muted sm:col-span-4">Search opens a guide when there is one match. Otherwise the cards below update.</p>
        </form>

      <div className="relative z-20 mx-auto -mt-2 max-w-5xl bg-card px-2 py-4 sm:px-4">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {iconCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => pickCategory(category)}
              className="flex flex-col items-center gap-2 px-2 py-3 text-sm text-foreground hover:text-accent"
            >
              <CategoryIcon name={category} />
              <span>{category}</span>
            </button>
          ))}
        </div>
      </div>

      {children}

      <section id="listings" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-14 sm:px-6">
        <h2 className="font-sign text-center text-4xl sm:text-5xl">Guides to open</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-6 text-muted sm:text-base">
          {filter.filtered.length === guides.length
            ? `${guides.length} guides, each with the date it was last checked.`
            : `${filter.filtered.length} of ${guides.length} guides match.`}
        </p>
        {filter.filtered.length === 0 ? (
          <p className="mt-8 border border-line bg-card p-6 text-center text-sm leading-6">
            No guide matches that search. Try one word, or set City and Category back to All.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {cards.map((guide) => (
              <GuideCard key={guide.href} guide={guide} compact />
            ))}
          </div>
        )}
        {filter.filtered.length > cards.length ? (
          <p className="mt-8 text-center">
            <button type="button" onClick={() => setAll(true)} className="sign sign-yellow font-sign px-6 py-2 text-xl">
              Show all {filter.filtered.length}
            </button>
          </p>
        ) : null}
      </section>
    </div>
  );
}

function CategoryIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {name === "Rooftops" ? <path d="M6 20 L16 8 L26 20 M10 20 V26 H22 V20" /> : null}
      {name === "Shows" ? <path d="M8 22 L16 10 L24 22 M12 22 H20" /> : null}
      {name === "Night markets" ? <path d="M6 22 H26 M8 22 V12 H24 V22 M12 12 V22 M20 12 V22" /> : null}
      {name === "Transport" ? <path d="M7 20 H25 L23 14 H11 L7 20 Z M10 20 V23 M22 20 V23 M12 14 L14 10 H20 L22 14" /> : null}
      {name === "First-timer" ? <path d="M16 6 V18 M16 24 V25 M10 12 H22" /> : null}
      {name === "Safety" ? <path d="M16 6 L24 10 V16 C24 21 16 26 16 26 C16 26 8 21 8 16 V10 Z" /> : null}
      {name === "Areas" ? <path d="M16 6 C16 6 8 14 8 18 A8 8 0 0 0 24 18 C24 14 16 6 16 6 Z" /> : null}
    </svg>
  );
}
