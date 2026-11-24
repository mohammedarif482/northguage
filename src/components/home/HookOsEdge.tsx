"use client";

import { HOOK_OS_PROOF } from "@/lib/content";
import Fascinate from "../Fascinate";
import { Counter, Fill, FitButton, GhostButton, Hi } from "../ui";

export default function HookOsEdge() {
  return (
    <section id="hook-os" data-marker className="relative bg-ng-charcoal text-ng-offwhite py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <p className="font-serif italic text-xl sm:text-2xl text-ng-orange leading-none mb-4">Our edge · Built by an ISB-backed team</p>
            <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.92] text-4xl sm:text-6xl lg:text-7xl">
              Most agencies guess what will work. <Hi>We start from ads that already did.</Hi>
            </h2>
            <p className="mt-6 text-base sm:text-lg font-medium leading-relaxed text-ng-offwhite/75 max-w-2xl">
              Hook OS is the system we built to make ads at the speed they die. Every brief starts from a library of
              15,000+ winning ads, ads we&rsquo;ve run and ads we&rsquo;ve reverse-engineered, broken down into the hooks,
              angles and formats that made them work. FASCINATE turns that library into creative for your brand, tested
              every week.
            </p>
            {/* Filled = book, ghost = learn more (same rule as every other section). */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
              <FitButton tone="orange" where="hook_os_edge" />
              <GhostButton href="/hook-os" dark>
                See how Hook OS works
              </GhostButton>
            </div>
          </div>

          {/* Typographic: the number is the visual */}
          <div className="lg:col-span-5">
            <div className="font-display font-extrabold text-ng-orange leading-[0.85] tracking-tighter text-[clamp(4.5rem,11vw,10rem)] lg:text-[clamp(5rem,9vw,9.5rem)]">
              <Counter to={15000} />
            </div>
            <div className="mt-6 pt-5 border-t border-ng-offwhite/20 flex items-baseline justify-between gap-6">
              <p className="text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-ng-offwhite/80 max-w-[22rem] leading-snug">
                Winning ads with proven spend behind them
              </p>
              <span className="font-serif italic text-lg text-ng-offwhite/50 shrink-0">Since 2022</span>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <Fascinate dark line="Every ad we make is scored against all nine before it goes live." />
        </div>

        <dl className="mt-14 grid grid-cols-1 sm:grid-cols-3 border-t border-ng-offwhite/15">
          {[
            { v: HOOK_OS_PROOF.adsShipped, l: "ads shipped through Hook OS" },
            { v: HOOK_OS_PROOF.beatAveragePct, l: "of tested ads beat the account average" },
            { v: HOOK_OS_PROOF.daysBriefToLive, l: "days from brief to live" },
          ].map((s) => (
            <div key={s.l} className="pt-6 pb-2 sm:pr-6 sm:[&:not(:first-child)]:pl-6 sm:[&:not(:first-child)]:border-l border-ng-offwhite/15">
              <dd className="font-display font-extrabold text-5xl text-ng-offwhite leading-none">
                <Fill text={s.v} />
              </dd>
              <dt className="mt-2 text-sm font-semibold text-ng-offwhite/65">{s.l}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
