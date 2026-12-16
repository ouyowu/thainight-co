"use client";

import { useState } from "react";
import { GuidePhoto } from "@/components/GuidePhoto";
import type { Photo } from "@/lib/photos";

export type RouteStop = {
  /** Clock time, only where the page has a real one. */
  time?: string;
  name: string;
  /** Thai name as written on local signs. */
  thai?: string;
  body: string;
  colour: "red" | "yellow" | "green" | "cream";
  photo?: Photo;
};

type RouteSignsProps = {
  versions: { label: string; stops: RouteStop[] }[];
};

const signClass = {
  red: "sign-red",
  yellow: "sign-yellow",
  green: "sign-green",
  cream: "sign-cream",
} as const;

/** A route drawn as a row of light-box signs, one per stop, with a switch between versions (e.g. Sunday / other nights). */
export function RouteSigns({ versions }: RouteSignsProps) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist" aria-label="Which night" className="grid grid-cols-2 gap-3">
        {versions.map((version, index) => (
          <button
            key={version.label}
            type="button"
            role="tab"
            aria-selected={active === index}
            onClick={() => setActive(index)}
            className={
              active === index
                ? "sign sign-yellow font-sign min-h-12 text-lg"
                : "font-sign min-h-12 border-[3px] border-line bg-card text-lg text-muted"
            }
          >
            {version.label}
          </button>
        ))}
      </div>
      <ol className="mt-6 space-y-7" role="tabpanel">
        {versions[active].stops.map((stop) => (
          <li key={stop.name}>
            <div className={`sign ${signClass[stop.colour]} flex items-center justify-between gap-3 px-4 py-2.5`}>
              <span>
                <span className="font-sign block text-xl leading-tight sm:text-2xl">{stop.name}</span>
                {stop.thai ? (
                  <span lang="th" className="font-thai block text-sm leading-6">
                    {stop.thai}
                  </span>
                ) : null}
              </span>
              {stop.time ? <span className="font-sign text-3xl tabular-nums leading-none">{stop.time}</span> : null}
            </div>
            <p className="mt-3">{stop.body}</p>
            {stop.photo ? (
              <div className="mt-3">
                <GuidePhoto {...stop.photo} />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
