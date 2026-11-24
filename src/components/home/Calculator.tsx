"use client";

import { useRef, useState } from "react";
import { useRegion, type Region } from "@/lib/region";
import { track } from "@/lib/track";
import { FitButton, SectionHead } from "../ui";

const DEFAULTS: Record<Region, { aov: number; cogs: number; ship: number; fee: number; ret: number; spend: number; rev: number; spendChips: number[]; revChips: number[] }> = {
  in: { aov: 1600, cogs: 650, ship: 90, fee: 2, ret: 20, spend: 1000000, rev: 3000000, spendChips: [500000, 1000000, 2000000, 5000000], revChips: [1500000, 3000000, 6000000, 15000000] },
  gl: { aov: 60, cogs: 15, ship: 7, fee: 3, ret: 8, spend: 100000, rev: 300000, spendChips: [50000, 100000, 250000, 500000], revChips: [150000, 300000, 750000, 1500000] },
};

function fmt(v: number, region: Region) {
  const neg = v < 0;
  v = Math.abs(v);
  let s: string;
  const trim = (n: number, d: number) => n.toFixed(d).replace(/\.?0+$/, "");
  if (region === "in") {
    if (v >= 1e7) s = `₹${trim(v / 1e7, 2)} Cr`;
    else if (v >= 1e5) s = `₹${trim(v / 1e5, 2)} L`;
    else s = `₹${Math.round(v).toLocaleString("en-IN")}`;
  } else {
    if (v >= 1e6) s = `$${trim(v / 1e6, 2)}M`;
    else if (v >= 1e4) s = `$${trim(v / 1e3, 1)}k`;
    else s = `$${Math.round(v).toLocaleString("en-US")}`;
  }
  return (neg ? "−" : "") + s;
}

type Key = "aov" | "cogs" | "ship" | "fee" | "ret" | "spend" | "rev";

function Calc({ region }: { region: Region }) {
  const d = DEFAULTS[region];
  const [v, setV] = useState<Record<Key, string>>({
    aov: String(d.aov),
    cogs: String(d.cogs),
    ship: String(d.ship),
    fee: String(d.fee),
    ret: String(d.ret),
    spend: String(d.spend),
    rev: String(d.rev),
  });
  const tracked = useRef(false);
  const PCT: Key[] = ["fee", "ret"];
  const errorOf = (k: Key): string | null => {
    const raw = v[k].trim();
    if (raw === "") return "Enter a number";
    const x = Number(raw);
    if (!isFinite(x)) return "Enter a number";
    if (x < 0) return "Can’t be negative";
    if (PCT.includes(k) && x > 100) return "Enter a percentage from 0 to 100";
    return null;
  };
  const invalid = (Object.keys(v) as Key[]).some((k) => errorOf(k));
  const n = (k: Key) => (errorOf(k) ? 0 : Number(v[k]));
  const set = (k: Key, val: string) => {
    setV((p) => ({ ...p, [k]: val }));
    if (!tracked.current) {
      tracked.current = true;
      track("calculator_used", { region });
    }
  };

  // Formulas from the build spec. Paid orders bring revenue; returned or RTO orders bring none but still cost shipping.
  const aov = n("aov");
  const ret = Math.min(n("ret"), 99) / 100;
  const fee = n("fee") / 100;
  const spend = n("spend");
  const rev = n("rev");
  const kept = aov * (1 - ret);
  const perOrder = kept - n("cogs") * (1 - ret) - n("ship") - kept * fee;
  const mPct = aov > 0 ? perOrder / aov : 0;
  const be = perOrder > 0 ? aov / perOrder : Infinity;
  const now = spend > 0 ? rev / spend : 0;
  const profit = rev * mPct - spend;
  const bad = profit < 0;
  const cur = region === "gl" ? "$" : "₹";

  let verdict: string;
  if (invalid) verdict = "Fix the highlighted field to see your numbers.";
  else if (!isFinite(be)) verdict = "This product loses money before any ads run. Fix price, product cost or returns first.";
  else if (spend <= 0) verdict = "Add your monthly ad spend to see where you stand.";
  else if (now >= be)
    verdict = `You are ${(now - be).toFixed(2)}x above break-even. Every extra ${cur}1 of ad spend at this ROAS keeps about ${cur}${(now * mPct - 1).toFixed(2)}.`;
  else verdict = `You are ${(be - now).toFixed(2)}x below break-even: losing ${fmt(-profit, region)} a month on ads.`;


  const inputCls = (bad: boolean) =>
    `w-full py-3 rounded-lg border bg-white text-sm font-semibold tabular-nums ${
      bad ? "border-ng-error ring-2 ring-ng-error/20" : "border-ng-charcoal/20 focus:border-ng-orange"
    }`;

  /** Number input with a currency prefix or % suffix, and an inline error. */
  const numInput = (k: Key, label: string, opts: { unit: "money" | "pct"; ariaLabel?: string; hint?: string }) => {
    const err = errorOf(k);
    const errId = `calc-${region}-${k}-err`;
    const hintId = `calc-${region}-${k}-hint`;
    return (
      <>
        <span className="relative block">
          {opts.unit === "money" && (
            <span aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-ng-charcoal/55">
              {cur}
            </span>
          )}
          <input
            type="number"
            inputMode="decimal"
            min={0}
            max={opts.unit === "pct" ? 100 : undefined}
            aria-label={opts.ariaLabel}
            aria-invalid={!!err}
            aria-describedby={err ? errId : opts.hint ? hintId : undefined}
            value={v[k]}
            onChange={(e) => set(k, e.target.value)}
            className={`${inputCls(!!err)} ${opts.unit === "money" ? "pl-8 pr-4" : "pl-4 pr-9"}`}
          />
          {opts.unit === "pct" && (
            <span aria-hidden="true" className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-ng-charcoal/55">
              %
            </span>
          )}
        </span>
        {err ? (
          <span id={errId} className="block text-xs font-semibold text-ng-error mt-1">
            {err}
          </span>
        ) : (
          opts.hint && (
            <span id={hintId} className="block text-xs text-ng-charcoal/65 mt-1">
              {opts.hint}
            </span>
          )
        )}
      </>
    );
  };

  const field = (k: Key, label: string, unit: "money" | "pct", hint: string) => (
    <label className="block">
      <span className="block text-xs font-bold uppercase tracking-wider text-ng-charcoal/70 mb-1.5">{label}</span>
      {numInput(k, label, { unit, hint })}
    </label>
  );

  const chips = (k: "spend" | "rev", list: number[], label: string) => (
    <div>
      <span className="block text-xs font-bold uppercase tracking-wider text-ng-charcoal/70 mb-2">{label}</span>
      <div className="flex flex-wrap gap-2 mb-2">
        {list.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={n(k) === c}
            onClick={() => set(k, String(c))}
            className={`min-h-11 px-4 rounded-full text-xs font-bold border transition-colors ${
              n(k) === c ? "bg-ng-charcoal text-ng-offwhite border-ng-charcoal" : "bg-white border-ng-charcoal/15 hover:border-ng-charcoal/35"
            }`}
          >
            {fmt(c, region)}
          </button>
        ))}
      </div>
      {numInput(k, label, { unit: "money", ariaLabel: `${label}, custom amount` })}
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 rounded-card bg-ng-offwhite border border-ng-charcoal/10 p-6 sm:p-8 space-y-6">
        {chips("spend", d.spendChips, "Monthly ad spend")}
        {chips("rev", d.revChips, "Monthly website revenue")}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
          {field("aov", "Average order value", "money", "Per order")}
          {field("cogs", "Product cost per order", "money", "Per order")}
          {field("ship", "Shipping per order", "money", "Per order")}
          {field("fee", "Payment fees", "pct", "Of order value")}
          {field("ret", region === "in" ? "Returns + RTO" : "Returns", "pct", "Of orders")}
        </div>
      </div>

      <div className="lg:col-span-5 rounded-card bg-ng-charcoal text-ng-offwhite p-6 sm:p-8 flex flex-col" aria-live="polite">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-ng-offwhite/65">What your ads leave in the bank each month</span>
        <output className={`mt-3 font-display font-extrabold text-6xl sm:text-7xl tracking-tight leading-none tabular-nums ${invalid ? "text-ng-offwhite/40" : bad ? "text-ng-loss" : "text-ng-orange"}`}>
          {invalid ? "—" : fmt(profit, region)}
        </output>
        <dl className="mt-8 grid grid-cols-3 gap-3 border-y border-ng-offwhite/12 py-5">
          {[
            ["Break-even ROAS", invalid ? "–" : isFinite(be) ? `${be.toFixed(2)}x` : "Loss"],
            ["Your ROAS now", !invalid && spend > 0 ? `${now.toFixed(2)}x` : "–"],
            ["Margin before ads", invalid ? "–" : `${(mPct * 100).toFixed(1)}%`],
          ].map(([k, val]) => (
            <div key={k}>
              <dt className="text-xs font-bold uppercase tracking-wider text-ng-offwhite/55">{k}</dt>
              <dd className="mt-1 text-2xl font-extrabold tabular-nums">{val}</dd>
            </div>
          ))}
        </dl>
        <p className={`mt-5 text-base font-bold leading-snug ${bad ? "text-ng-loss" : ""}`}>{verdict}</p>
        <p className="mt-4 text-xs text-ng-offwhite/60 leading-relaxed">
          Your ROAS here is all website revenue over all ad spend, so it is what your bank account sees, not what Meta reports.
        </p>
        <div className="mt-auto pt-6">
          <FitButton tone="orange" where="calculator" />
        </div>
      </div>
    </div>
  );
}

export default function Calculator() {
  const region = useRegion();
  return (
    <section id="calculator" data-marker className="relative bg-ng-offwhite py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHead
          eyebrow="Free tool"
          title={
            <>
              Are your ads actually making money?
            </>
          }
          body="Put in one hero product and your real monthly numbers. You get your break-even ROAS, your ROAS now, and what your ads leave in the bank each month."
          className="mb-12 sm:mb-14"
        />
        {/* Chips and defaults reset when the region changes */}
        <Calc key={region} region={region} />
      </div>
    </section>
  );
}
