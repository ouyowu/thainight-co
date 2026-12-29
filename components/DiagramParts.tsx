import { useId } from "react";
import { Box, T } from "@/components/Diagram";
import type { Point } from "@/lib/mapLines";

const STROKE = {
  water: { stroke: "#5b8fb0", strokeWidth: 5 },
  coast: { stroke: "#5b8fb0", strokeWidth: 2.5 },
  rail: { stroke: "var(--bottle)", strokeWidth: 3 },
  road: { stroke: "var(--muted)", strokeWidth: 2 },
  strip: { stroke: "var(--tarp)", strokeWidth: 5 },
} as const;

type MapSpot = {
  at: Point;
  label?: string | string[];
  /** Numbered yellow marker. Without it the spot is a small dot. */
  n?: number;
  dx?: number;
  dy?: number;
  anchor?: "start" | "middle" | "end";
};

/** A true-to-scale sketch map inside a <Diagram>: outlines, marked places and a scale bar. North is up. */
export function MapSketch({
  south,
  north,
  west,
  east,
  height,
  lines,
  spots,
  scaleKm,
  scaleAt = "left",
}: {
  south: number;
  north: number;
  west: number;
  east: number;
  height: number;
  lines: { points: Point[]; kind: keyof typeof STROKE; land?: boolean }[];
  spots: MapSpot[];
  scaleKm: number;
  scaleAt?: "left" | "right";
}) {
  const clip = useId();
  const kmPerDegree = 111.2;
  const squeeze = Math.cos((((south + north) / 2) * Math.PI) / 180);
  const perKm = Math.min(344 / ((east - west) * squeeze * kmPerDegree), height / ((north - south) * kmPerDegree));
  const x = (lon: number) => Number((180 + (lon - (west + east) / 2) * squeeze * kmPerDegree * perKm).toFixed(1));
  const y = (lat: number) => Number((8 + height / 2 - (lat - (south + north) / 2) * kmPerDegree * perKm).toFixed(1));
  const bar = scaleKm * perKm;
  const barX = scaleAt === "left" ? 18 : 342 - bar;
  return (
    <g>
      <clipPath id={clip}>
        <rect x={8} y={8} width={344} height={height} rx={6} />
      </clipPath>
      <rect x={8} y={8} width={344} height={height} rx={6} fill="var(--background)" stroke="var(--line)" strokeWidth={1.5} />
      <g clipPath={`url(#${clip})`} strokeLinejoin="round" strokeLinecap="round">
        {lines.map((line, i) => (
          <path
            key={i}
            d={`M${line.points.map(([lat, lon]) => `${x(lon)} ${y(lat)}`).join("L")}${line.land ? "Z" : ""}`}
            fill={line.land ? "var(--card)" : "none"}
            {...STROKE[line.kind]}
          />
        ))}
      </g>
      {spots.map((spot, i) => {
        const cx = x(spot.at[1]);
        const cy = y(spot.at[0]);
        const gap = spot.n ? 15 : 8;
        const anchor = spot.anchor ?? "start";
        const tx = cx + (spot.dx ?? (anchor === "end" ? -gap : anchor === "middle" ? 0 : gap));
        return (
          <g key={i}>
            {spot.n ? <Marker x={cx} y={cy} n={spot.n} /> : <circle cx={cx} cy={cy} r={3.5} fill="var(--foreground)" />}
            {spot.label ? (
              <g stroke="var(--background)" strokeWidth={4} strokeLinejoin="round" paintOrder="stroke">
                <T x={tx} y={cy + (spot.dy ?? 5)} lines={spot.label} anchor={anchor} />
              </g>
            ) : null}
          </g>
        );
      })}
      <path d={`M${barX} ${height - 6}v5h${bar.toFixed(1)}v-5`} stroke="var(--muted)" strokeWidth={1.5} fill="none" />
      <T x={barX + bar / 2} y={height - 10} lines={`${scaleKm} km`} ink="muted" anchor="middle" />
    </g>
  );
}

export function Marker({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={11} fill="var(--accent)" stroke="var(--background)" strokeWidth={1.5} />
      <T x={x} y={y + 5} lines={String(n)} size={14} bold ink="dark" anchor="middle" />
    </g>
  );
}

type Range = [number, number];
const baht = ([low, high]: Range) => `฿${low.toLocaleString("en-US")}–${high.toLocaleString("en-US")}`;

/** Two price bars per area, high season over low season. Each row is 62 units tall. */
export function PriceBars({ y, max, rows }: { y: number; max: number; rows: { name: string; feb: Range; jun: Range }[] }) {
  const at = (price: number) => 44 + (price / max) * 190;
  return (
    <g>
      {rows.map((row, i) => {
        const top = y + i * 62;
        return (
          <g key={row.name}>
            <Marker x={19} y={top + 8} n={i + 1} />
            <T x={38} y={top + 13} lines={row.name} size={14} bold />
            {([["Feb", row.feb, "var(--accent)"], ["Jun", row.jun, "var(--bottle)"]] as const).map(([label, range, fill], j) => (
              <g key={label}>
                <T x={8} y={top + 31 + j * 16} lines={label} ink="muted" />
                <path d={`M44 ${top + 27 + j * 16}H234`} stroke="var(--line)" strokeWidth={1.5} />
                <rect x={at(range[0])} y={top + 21 + j * 16} width={at(range[1]) - at(range[0])} height={11} rx={3} fill={fill} />
                <T x={352} y={top + 31 + j * 16} lines={baht(range)} anchor="end" />
              </g>
            ))}
          </g>
        );
      })}
    </g>
  );
}

/** Stations down a line, with the last departure each way. Each row is 32 units tall. */
export function LineTimes({
  y,
  up,
  down,
  stations,
}: {
  y: number;
  up: string[];
  down: string[];
  stations: { name: string; up: string; down: string; key?: boolean }[];
}) {
  const first = y + 52;
  return (
    <g>
      <T x={52} y={y + 14} lines={up} anchor="middle" ink="yellow" bold />
      <T x={308} y={y + 14} lines={down} anchor="middle" ink="yellow" bold />
      <path d={`M112 ${first}V${first + (stations.length - 1) * 32}`} stroke="var(--bottle)" strokeWidth={5} />
      {stations.map((station, i) => {
        const cy = first + i * 32;
        return (
          <g key={station.name}>
            <Box x={18} y={cy - 13} w={68} h={26} tone={station.key ? "yellow" : "plain"} />
            <T x={52} y={cy + 6} lines={station.up} size={16} bold anchor="middle" ink={station.key ? "dark" : "cream"} />
            <circle cx={112} cy={cy} r={6} fill="var(--foreground)" />
            <T x={126} y={cy + 5} lines={station.name} size={14} bold={station.key} />
            <Box x={274} y={cy - 13} w={68} h={26} tone={station.key ? "yellow" : "plain"} />
            <T x={308} y={cy + 6} lines={station.down} size={16} bold anchor="middle" ink={station.key ? "dark" : "cream"} />
          </g>
        );
      })}
    </g>
  );
}

export type EveningStep = { time: string; title: string; note?: string[]; tone?: "plain" | "yellow" | "red" | "green" };

const stepHeight = (step: EveningStep) => 34 + (step.note?.length ?? 0) * 17;

/** Height a list of steps needs, for <Diagram height>. */
export const eveningHeight = (steps: EveningStep[]) => 10 + steps.reduce((sum, step) => sum + stepHeight(step), 0);

/** An evening from top to bottom: a time, what happens, and a short note. */
export function Evening({ steps }: { steps: EveningStep[] }) {
  const tops = steps.map((_, i) => 10 + steps.slice(0, i).reduce((sum, step) => sum + stepHeight(step), 0));
  return (
    <g>
      <path d={`M39 ${tops[0] + 12}V${tops[tops.length - 1] + 12}`} stroke="var(--line)" strokeWidth={3} />
      {steps.map((step, i) => (
        <g key={step.time + step.title}>
          <Box x={8} y={tops[i]} w={62} h={24} tone={step.tone ?? "plain"} />
          <T x={39} y={tops[i] + 17} lines={step.time} size={14} bold anchor="middle" ink={step.tone === "yellow" ? "dark" : "cream"} />
          <T x={82} y={tops[i] + 17} lines={step.title} size={15} bold />
          {step.note ? <T x={82} y={tops[i] + 35} lines={step.note} ink="muted" /> : null}
        </g>
      ))}
    </g>
  );
}

export type HourRow = { name: string; from: number; to: number; label: string; tone?: "yellow" | "green" | "red" };

const BAR_FILL = { yellow: "var(--accent)", green: "var(--bottle)", red: "var(--tarp)" } as const;
const clock = (hour: number) => `${String(hour % 24).padStart(2, "0")}:00`;

/** Opening hours as bars on a shared clock. Hours run past 24 for after midnight. Each row is 42 units tall. */
export function HourBars({ from, to, step, rows }: { from: number; to: number; step: number; rows: HourRow[] }) {
  const at = (hour: number) => 28 + ((hour - from) / (to - from)) * 304;
  const bottom = 30 + rows.length * 42;
  const ticks = Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);
  return (
    <g>
      {ticks.map((hour) => (
        <g key={hour}>
          <T x={at(hour)} y={18} lines={clock(hour)} ink="muted" anchor="middle" />
          <path d={`M${at(hour)} 26V${bottom}`} stroke="var(--line)" strokeWidth={hour === 24 ? 3 : 1} />
        </g>
      ))}
      {rows.map((row, i) => (
        <g key={row.name}>
          <T x={28} y={44 + i * 42} lines={row.name} bold />
          <T x={332} y={44 + i * 42} lines={row.label} ink="muted" anchor="end" />
          <rect x={at(row.from)} y={51 + i * 42} width={at(row.to) - at(row.from)} height={13} rx={3} fill={BAR_FILL[row.tone ?? "green"]} />
        </g>
      ))}
    </g>
  );
}

/** Height HourBars needs, for <Diagram height>. */
export const hourBarsHeight = (rows: HourRow[]) => 40 + rows.length * 42;
