import type { ReactNode } from "react";
import Link from "next/link";

/** Small building blocks so guide pages stay readable as content, not markup. */

export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-accent hover:underline">
      {children}
    </Link>
  );
}

export function Section({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 id={id} className="font-sign border-l-4 border-accent pl-3 text-2xl leading-tight text-foreground">
        {title}
      </h2>
      <div className="mt-2 space-y-3">{children}</div>
    </section>
  );
}

export function Bullets({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-1 pl-5">{children}</ul>;
}

export type GuideLink = { href: string; label: string };

/** Inline "Related: a, b, c" line. */
export function Related({ links }: { links: GuideLink[] }) {
  return (
    <p>
      Related:{" "}
      {links.map((link, i) => (
        <span key={link.href}>
          {i > 0 ? ", " : null}
          <A href={link.href}>{link.label}</A>
        </span>
      ))}
    </p>
  );
}

/** Vertical list of guide links. */
export function LinkList({ links }: { links: readonly GuideLink[] }) {
  return (
    <ul className="space-y-1">
      {links.map((link) => (
        <li key={link.href}>
          <A href={link.href}>{link.label}</A>
        </li>
      ))}
    </ul>
  );
}

/** Where a page's prices and rules were read, with the date they were read. */
export function Sources({
  checked,
  items,
  children,
}: {
  checked: string;
  items: { href: string; label: string; note: string }[];
  children?: ReactNode;
}) {
  return (
    <Section title="Sources">
      <p>Each link was opened on {checked}. The note says what was read from it.</p>
      <ul className="list-disc space-y-2 pl-5">
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">
              {item.label}
            </a>
            . {item.note}
          </li>
        ))}
      </ul>
      {children}
    </Section>
  );
}

/** Shown near price tables so readers know how fresh the numbers are. */
export function CheckedNote({
  what = "Prices",
  month = "October 2026",
}: {
  what?: string;
  month?: string;
}) {
  return (
    <p className="text-sm text-muted">
      {what} checked {month} against operator pages, booking platforms and recent visitor
      reports. They change — confirm before you pay.
    </p>
  );
}
