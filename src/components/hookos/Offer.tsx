"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Minus } from "lucide-react";
import { CREATIVE_COUNT, HOOK_OS_WORK, SHOW_SAMPLES } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import AdLightbox from "../AdLightbox";
import Media from "../Media";
import { Fill, FitButton, Polaroid, R, SectionHead } from "../ui";

/* ---------------- What ships every month ---------------- */

const plans: {
  name: string;
  featured?: boolean;
  tag: string;
  count: string;
  included: ReactNode[];
  excluded: string[];
}[] = [
  {
    name: "Hook OS",
    tag: "Works alongside your media buyer",
    count: CREATIVE_COUNT.hookOs,
    included: [
      "Static and edited ad variants",
      "UGC and creator video ads",
      <>
        Reels<span className="r-usd"> and TikToks</span> that double as ad tests
      </>,
      "Creative strategist and weekly scorecard",
    ],
    excluded: ["Media buying", "Retention flows and checkout testing"],
  },
  {
    name: "Hook OS + full engagement",
    featured: true,
    tag: "Creative, buying and retention on one P&L",
    count: CREATIVE_COUNT.full,
    included: [
      "Everything in Hook OS",
      <>
        Media buying on Meta, Google, <R india="quick commerce" global="TikTok" /> and DSP
      </>,
      <R key="flows" india="Email and WhatsApp flows" global="Email, SMS and WhatsApp flows" />,
      "Landing page and checkout testing",
      "Named Growth Lead and a monthly P&L report",
      "Shoot days for bigger engagements",
    ],
    excluded: [],
  },
];

export function WhatShips() {
  return (
    <section id="ships" data-marker className="relative bg-ng-offwhite py-24 sm:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <SectionHead
          eyebrow="What ships every month"
          title={
            <>
              Volume you can hold us to.
            </>
          }
          body="Fewer than 8 to 12 new variants a month throttles any account spending serious money. So the count is written into your contract."
          className="mb-12 sm:mb-16"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-start">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`relative rounded-card p-7 sm:p-10 ${
                p.featured ? "bg-ng-charcoal text-ng-offwhite shadow-raised md:-mt-4" : "bg-ng-cream text-ng-charcoal"
              }`}
            >
              {p.featured && <span className="ng-sticker absolute -top-4 right-6 rotate-3 bg-ng-orange text-ng-offwhite">Most brands start here</span>}
              <span className={`text-xs font-bold uppercase tracking-[0.18em] ${p.featured ? "text-ng-orange" : "text-ng-charcoal/60"}`}>{p.tag}</span>
              <h3 className="mt-2 font-display font-extrabold uppercase text-4xl sm:text-5xl tracking-tight leading-[0.92]">{p.name}</h3>
              <div
                className={`mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-dashed px-4 py-2.5 font-extrabold text-sm ${
                  p.featured ? "border-ng-orange text-ng-offwhite" : "border-ng-charcoal/40"
                }`}
              >
                {SHOW_SAMPLES ? <>Creative count: <Fill text={p.count} /> a month, in writing</> : "Monthly creative count agreed in writing"}
              </div>
              <ul className="mt-7 space-y-3">
                {p.included.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base font-semibold leading-snug">
                    <Check className="w-4 h-4 mt-0.5 text-ng-orange shrink-0" strokeWidth={3} />
                    <span>{item}</span>
                  </li>
                ))}
                {p.excluded.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base font-medium leading-snug opacity-55">
                    <Minus className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={3} />
                    <span>
                      <span className="sr-only">Not included: </span>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <FitButton where="what_ships" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- The work (creative grid) ---------------- */

export function WorkGrid() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-work]", {
        y: 80,
        rotation: (i) => (i % 2 ? 6 : -6),
        opacity: 0,
        duration: 0.9,
        ease: "back.out(1.4)",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 80%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);
  const tones = ["orange", "cream", "charcoal", "sun", "lilac", "cream"] as const;
  const [openAd, setOpenAd] = useState<number | null>(null);
  return (
    <section id="work" data-marker className="relative bg-ng-cream py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHead
          eyebrow="The work"
          title={
            <>
              Made by Hook OS. Bought with real money.
            </>
          }
          body="Every ad here ran with real budget behind it. Each one started as a hypothesis and a number to beat."
          className="mb-12 sm:mb-16"
        />
        {/* Phones: one swipeable row (mixed reel/square heights leave gaps in a 2-column grid). Tablet up: grid. */}
        <div
          ref={ref}
          className="flex items-end gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 no-scrollbar -mx-6 px-6 pt-4 pb-6 sm:mx-0 sm:px-0 sm:pt-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-3 lg:grid-cols-6 sm:gap-4"
        >
          {HOOK_OS_WORK.map((w, i) => (
            <div
              key={i}
              data-work
              className={`shrink-0 snap-start sm:w-auto ${w.aspect === "9/16" ? "w-[44vw]" : "w-[62vw]"}`}
              style={{ rotate: `${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg` }}
            >
              <button
                type="button"
                onClick={() => setOpenAd(i)}
                aria-haspopup="dialog"
                aria-label={`Open full ad: ${w.alt ?? w.label}`}
                className="block w-full text-left cursor-pointer rounded-lg transition-transform duration-300 hover:-translate-y-2 motion-reduce:transform-none"
              >
                <Polaroid caption={w.label}>
                  <Media item={w} tone={tones[i]} radius="rounded-md" sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 62vw" />
                </Polaroid>
              </button>
            </div>
          ))}
        </div>
      </div>
      {openAd !== null && <AdLightbox ad={HOOK_OS_WORK[openAd]} onClose={() => setOpenAd(null)} />}
    </section>
  );
}
