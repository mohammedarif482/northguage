import { ArrowRightLeft, CalendarClock, KeyRound, LineChart, UserRound } from "lucide-react";
import { STATS } from "@/lib/content";
import { Fill } from "../ui";

const METRICS = [
  { v: STATS.brandsGrown, l: "D2C and B2B brands grown" },
  { v: STATS.adSpend, l: "in ad spend managed" },
  { v: STATS.agenciesReplaced, l: "brands that moved their account to us" },
];

const CONTRACT = [
  { icon: KeyRound, text: "Your ad accounts stay in your name" },
  { icon: UserRound, text: "One named growth lead, accountable to you" },
  { icon: CalendarClock, text: "6 months to prove it, then 30 days' notice" },
  { icon: ArrowRightLeft, text: "Ad spend goes straight to Meta and Google, never through us" },
  { icon: LineChart, text: "Weekly P&L review with the founders" },
];

/** Home: the numbers, then what's written into every contract. Its own section, not a plain row under the hero. */
export function Metrics() {
  return (
    <section id="numbers" data-marker className="relative bg-ng-charcoal text-ng-offwhite py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <span className="font-serif italic text-xl sm:text-2xl text-ng-orange">The numbers</span>

        <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {METRICS.map((m) => (
            <div key={m.l} className="rounded-card bg-ng-offwhite/[0.06] border border-ng-offwhite/10 p-7 sm:p-8">
              <dd className="font-display font-extrabold text-6xl lg:text-7xl text-ng-orange tracking-tight leading-none whitespace-nowrap">
                <Fill text={m.v} />
              </dd>
              <dt className="mt-4 text-base sm:text-lg font-semibold text-ng-offwhite/80 leading-snug">{m.l}</dt>
            </div>
          ))}
        </dl>

        <h2 className="mt-16 sm:mt-20 font-display font-extrabold uppercase text-3xl sm:text-5xl tracking-tight leading-[0.92]">
          Written into every contract
        </h2>
        <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {CONTRACT.map(({ icon: Icon, text }) => (
            <li key={text} className="flex lg:flex-col items-start gap-4 rounded-2xl bg-ng-offwhite/[0.06] border border-ng-offwhite/10 p-5">
              <span className="w-10 h-10 shrink-0 rounded-full bg-ng-orange text-ng-offwhite flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <span className="text-base font-bold leading-snug">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Home: ISB backing as its own section rather than a pill. */
export function IsbBacking() {
  return (
    <section id="isb" className="relative bg-ng-orange text-ng-offwhite py-20 sm:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
        <div className="lg:col-span-7">
          <span className="font-serif italic text-xl sm:text-2xl">Our backing</span>
          <h2 className="mt-3 font-display font-extrabold uppercase text-5xl sm:text-7xl tracking-tight leading-[0.88]">
            Backed and funded by ISB.
          </h2>
        </div>
        <p className="lg:col-span-5 text-lg sm:text-xl font-medium leading-relaxed text-ng-offwhite/90">
          NorthGauge is backed and funded by the Indian School of Business (ISB) through its I-Venture Immersive
          programme.
        </p>
      </div>
    </section>
  );
}
