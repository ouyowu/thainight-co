import { useId, type ReactNode } from "react";

/**
 * Our own drawings: maps, timelines and flow charts. Drawn 360 units wide so the text
 * stays readable on a phone. `desc` must carry the same facts as the picture.
 */
export function Diagram({
  title,
  desc,
  height,
  caption,
  children,
}: {
  title: string;
  desc: string;
  height: number;
  caption: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <figure className="rounded-lg border border-line bg-card py-2 sm:p-4">
      <svg
        viewBox={`0 0 360 ${height}`}
        role="img"
        aria-labelledby={`${id}-t ${id}-d`}
        className="mx-auto block h-auto w-full max-w-[540px]"
        fontFamily="var(--font-sans)"
      >
        <title id={`${id}-t`}>{title}</title>
        <desc id={`${id}-d`}>{desc}</desc>
        {children}
      </svg>
      <figcaption className="mt-2 px-3 text-xs sm:px-1 text-muted">{caption} Drawing: Thai Night.</figcaption>
    </figure>
  );
}

const INK = {
  cream: "var(--foreground)",
  muted: "var(--muted)",
  yellow: "var(--accent)",
  dark: "var(--accent-ink)",
} as const;

/** Text, one array item per line. */
export function T({
  x,
  y,
  lines,
  size = 13,
  bold,
  ink = "cream",
  anchor = "start",
}: {
  x: number;
  y: number;
  lines: string | string[];
  size?: number;
  bold?: boolean;
  ink?: keyof typeof INK;
  anchor?: "start" | "middle" | "end";
}) {
  const list = Array.isArray(lines) ? lines : [lines];
  return (
    <text x={x} y={y} fontSize={size} fontWeight={bold ? 700 : 400} fill={INK[ink]} textAnchor={anchor}>
      {list.map((line, i) => (
        <tspan key={line} x={x} dy={i === 0 ? 0 : size * 1.3}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

const FILL = {
  plain: { fill: "var(--background)", stroke: "var(--line)" },
  yellow: { fill: "var(--accent)", stroke: "var(--accent)" },
  red: { fill: "var(--tarp)", stroke: "var(--tarp)" },
  green: { fill: "var(--bottle)", stroke: "var(--bottle)" },
} as const;

export function Box({
  x,
  y,
  w,
  h,
  tone = "plain",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: keyof typeof FILL;
}) {
  return <rect x={x} y={y} width={w} height={h} rx={6} strokeWidth={1.5} {...FILL[tone]} />;
}

/** Straight downward arrow. */
export function Down({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  return (
    <g stroke="var(--muted)" strokeWidth={2} fill="none">
      <path d={`M${x} ${y1}V${y2 - 1}`} />
      <path d={`M${x - 5} ${y2 - 7}L${x} ${y2 - 1}L${x + 5} ${y2 - 7}`} />
    </g>
  );
}
