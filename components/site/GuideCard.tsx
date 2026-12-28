import { GuideMedia, PhotoCredit } from "@/components/demo/GuideMedia";
import type { DemoGuide } from "@/lib/demo-guides";

/** `compact`: two or four to a row, for long lists. */
export function GuideCard({ guide, compact = false }: { guide: DemoGuide; compact?: boolean }) {
  return (
    <article>
      <a href={guide.href} className="group block">
        <div className="relative">
          <GuideMedia guide={guide} caption className={compact ? "h-36 sm:h-44" : "h-56"} sizes={compact ? "(max-width: 1024px) 50vw, 25vw" : "(max-width: 640px) 100vw, 33vw"} />
          <span className="sign sign-cream font-sign absolute bottom-3 left-3 px-2 py-0.5 text-sm">
            {guide.category}
          </span>
        </div>
        <h3 className={`${compact ? "mt-3 text-base sm:text-lg" : "mt-4 text-xl"} font-semibold leading-snug group-hover:text-accent`}>{guide.title}</h3>
        <p className="mt-1 text-sm text-muted">{guide.city}</p>
        {guide.description ? <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">{guide.description}</p> : null}
        <p className="font-sign mt-3 text-base text-accent">Open guide</p>
      </a>
      <PhotoCredit guide={guide} />
    </article>
  );
}
