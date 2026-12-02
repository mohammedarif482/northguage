"use client";

import { ArrowDown } from "lucide-react";
import { MB_FEATURED } from "@/lib/content";

/** Asks the case studies section to open a client's tab (ClientWork listens). */
export const OPEN_CASE = "ng:open-case";

/** Hero strip: the one featured media buying case. */
export default function FeaturedCase() {
  const f = MB_FEATURED;
  return (
    <a
      href="#cases"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_CASE, { detail: f.client }))}
      className="group w-full max-w-4xl flex flex-col md:flex-row md:items-center gap-5 md:gap-6 rounded-card md:rounded-full bg-ng-charcoal text-ng-offwhite p-5 md:py-4 md:pl-8 md:pr-8 text-left shadow-tile hover:-translate-y-0.5 transition-transform"
    >
      <span className="flex flex-col items-start gap-2 md:gap-1.5 shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={f.logo.src} alt={f.client} width={f.logo.width} height={f.logo.height} className="h-9 w-auto brightness-0 invert" />
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-ng-offwhite/65 whitespace-nowrap">Featured case · {f.period}</span>
      </span>

      <span className="grid flex-1 grid-cols-3 gap-3 md:grid-cols-[repeat(3,auto)] md:justify-between md:gap-5 lg:gap-6 border-y border-ng-offwhite/15 py-4 md:border-y-0 md:border-x md:px-6 md:py-1">
        {f.stats.map((s) => (
          <span key={s.label} className="flex flex-col gap-1">
            <span className="text-[0.6875rem] font-bold uppercase leading-tight tracking-[0.08em] text-ng-offwhite/65 lg:whitespace-nowrap">{s.label}</span>
            <span className="font-display text-lg sm:text-xl font-extrabold leading-none tabular-nums text-ng-orange whitespace-nowrap">{s.after}</span>
            <span className="text-xs font-semibold tabular-nums text-ng-offwhite/65 whitespace-nowrap">from {s.before}</span>
          </span>
        ))}
      </span>

      <span className="inline-flex items-center gap-1.5 self-start md:self-auto text-xs font-bold uppercase tracking-wider text-ng-offwhite shrink-0 whitespace-nowrap">
        Read the case <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
      </span>
    </a>
  );
}
