"use client";

import { useEffect, useRef } from "react";
import { MAIN_CASES } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import SwipeHint from "../SwipeHint";
import { Fill, SectionHead } from "../ui";

const stickers = ["bg-ng-orange text-ng-offwhite shadow-none", "bg-ng-sun text-ng-charcoal shadow-none", "bg-ng-lilac text-ng-charcoal shadow-none"];

export default function ProofCases() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-case]",
        { y: 80, rotation: (i) => [-3, 3, -2][i] ?? 0, opacity: 0 },
        { y: 0, rotation: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: grid, start: "top 80%" } }
      );
    }, grid);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" data-marker className="relative bg-ng-offwhite py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHead
          eyebrow="Proof, in P&L format"
          title={
            <>
              Results, reported in full. Including the difficult months.
            </>
          }
          body="Every case shows the same five numbers over the same 12 months: spend, revenue, new customers, cost per new customer, and what went wrong on the way."
          className="mb-12 sm:mb-16"
        />

        <SwipeHint className="lg:hidden mb-3" />
        <div
          ref={gridRef}
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-6 px-6 sm:-mx-10 sm:px-10 gap-4 pb-6 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:mx-0 lg:px-0"
        >
          {MAIN_CASES.map((c, i) => (
            <article
              key={c.category}
              data-case
              className="shrink-0 w-[86%] sm:w-[60%] lg:w-auto snap-start rounded-card bg-ng-offwhite border border-ng-charcoal/10 p-7 sm:p-8 flex flex-col shadow-card"
            >
              <span className={`ng-sticker self-start ${stickers[i]}`}>{c.category}</span>
              <h3 className="mt-5 text-2xl font-extrabold">
                <Fill text={c.client} />
              </h3>
              <dl className="mt-5 divide-y divide-ng-charcoal/10 border-y border-ng-charcoal/10">
                {c.rows.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-sm font-semibold text-ng-charcoal/70">{k}</dt>
                    <dd className="font-display font-extrabold text-2xl text-ng-orange tabular-nums">
                      <Fill text={v} />
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 space-y-4 text-sm leading-relaxed">
                <p>
                  <span className="block text-xs font-bold uppercase tracking-[0.18em] text-ng-charcoal/55 mb-1">What went wrong</span>
                  <Fill text={c.wrong} />
                </p>
                <p>
                  <span className="block text-xs font-bold uppercase tracking-[0.18em] text-ng-orange-ink mb-1">What we changed</span>
                  <Fill text={c.changed} />
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
