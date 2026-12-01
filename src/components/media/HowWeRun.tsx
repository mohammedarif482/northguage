"use client";

import { useState } from "react";
import { findVisible } from "@/lib/dom";
import { SectionHead } from "../ui";

/** How we work in each category. Process only: no brands, figures, outcomes or quotes belong here. */
const CATEGORIES = [
  {
    id: "supplements",
    tab: "Supplements",
    phases: [
      ["Foundation", "We fix tracking first, then cut the campaigns that are losing money."],
      ["Prove", "We test angles and creatives on small budgets until the winners are clear."],
      ["Scale", "We move budget behind proven winners and check efficiency at every step."],
      ["Expand", "We open new audiences, formats and offers beyond the core buyer."],
    ],
  },
  {
    id: "skincare",
    tab: "Skincare",
    phases: [
      ["Foundation", "We give every campaign one clear job: acquire, retarget or test."],
      ["Prove", "We build a weekly creative pipeline to find the hooks that turn scrollers into buyers."],
      ["Scale", "We raise budgets in steps, and only while cost per purchase holds."],
      ["Expand", "We work on turning first-time buyers into repeat customers."],
    ],
  },
  {
    id: "jewellery",
    tab: "Jewellery",
    phases: [
      ["Foundation", "We reset the account so budget goes to campaigns built to sell."],
      ["Prove", "We look for the designs and stories that make people buy straight from a scroll."],
      ["Scale", "We put more money behind bestsellers, watching the cost of each sale."],
      ["Expand", "We build campaigns around gifting and occasions to reach buyers beyond self-purchase."],
    ],
  },
];

export default function HowWeRun() {
  const [active, setActive] = useState(0);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : CATEGORIES.length - 1)) % CATEGORIES.length;
    setActive(next);
    findVisible(`#run-tab-${CATEGORIES[next].id}`)?.focus();
  };

  return (
    <section id="how-we-run" data-marker="By category" className="relative bg-ng-offwhite py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHead
          eyebrow="How we run it"
          title="Same four phases. Different work in each category."
          body="What each phase of the growth plan looks like for the kind of product you sell."
          className="mb-10 sm:mb-14"
        />
        <div role="tablist" aria-label="How we run each category" className="flex flex-wrap gap-2 mb-8" onKeyDown={onKey}>
          {CATEGORIES.map((c, i) => (
            <button
              key={c.id}
              id={`run-tab-${c.id}`}
              role="tab"
              type="button"
              aria-selected={active === i}
              aria-controls={`run-panel-${c.id}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className={`min-h-11 px-5 rounded-full text-xs font-bold uppercase tracking-wider border transition-colors ${
                active === i ? "bg-ng-charcoal text-ng-offwhite border-ng-charcoal" : "bg-white border-ng-charcoal/15 hover:border-ng-charcoal/35"
              }`}
            >
              {c.tab}
            </button>
          ))}
        </div>
        {CATEGORIES.map((c, i) => (
          <div key={c.id} id={`run-panel-${c.id}`} role="tabpanel" aria-labelledby={`run-tab-${c.id}`} tabIndex={0} hidden={active !== i} className="rounded-card bg-ng-cream p-5 sm:p-8">
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {c.phases.map(([name, line], j) => (
                <li key={name} className="rounded-2xl bg-ng-offwhite p-6 sm:p-8">
                  <span className="font-serif italic text-2xl leading-none text-ng-orange-ink">0{j + 1}</span>
                  <h3 className="mt-3 font-display font-extrabold uppercase text-2xl sm:text-3xl tracking-tight leading-none">{name}</h3>
                  <p className="mt-3 text-base sm:text-lg leading-relaxed text-ng-charcoal/80">{line}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
