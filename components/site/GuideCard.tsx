import { GuideMedia, PhotoCredit } from "@/components/demo/GuideMedia";
import type { DemoGuide } from "@/lib/demo-guides";

export function GuideCard({ guide }: { guide: DemoGuide }) {
  return (
    <article>
      <a href={guide.href} className="group block">
        <div className="relative">
          <GuideMedia guide={guide} caption className="h-56" sizes="(max-width: 640px) 100vw, 33vw" />
          <span className="sign sign-cream font-sign absolute bottom-3 left-3 px-2 py-0.5 text-sm">
            {guide.category}
          </span>
        </div>
        <h3 className="mt-4 text-xl font-semibold leading-snug group-hover:text-accent">{guide.title}</h3>
        <p className="mt-1 text-sm text-muted">{guide.city}</p>
        {guide.description ? <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">{guide.description}</p> : null}
        <p className="font-sign mt-3 text-base text-accent">Open guide</p>
      </a>
      <PhotoCredit guide={guide} />
    </article>
  );
}
