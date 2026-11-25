"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Minus } from "lucide-react";
import { CREATIVE_COUNT, HOOK_OS_WORK } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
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
              {p.featured && <span className="ng-sticker absolute -top-4 right-6 rotate-3 bg-ng-orange text-ng-charcoal">Most brands start here</span>}
              <span className={`text-xs font-bold uppercase tracking-[0.18em] ${p.featured ? "text-ng-orange" : "text-ng-charcoal/60"}`}>{p.tag}</span>
              <h3 className="mt-2 font-display font-extrabold uppercase text-4xl sm:text-5xl tracking-tight leading-[0.92]">{p.name}</h3>
              <div
                className={`mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-dashed px-4 py-2.5 font-extrabold text-sm ${
                  p.featured ? "border-ng-orange text-ng-offwhite" : "border-ng-charcoal/40"
                }`}
              >
                Creative count: <Fill text={p.count} /> a month, in writing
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
        <div ref={ref} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 items-end">
          {HOOK_OS_WORK.map((w, i) => (
            <div key={i} data-work style={{ rotate: `${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg` }}>
              <Polaroid caption={w.label}>
                <Media item={w} tone={tones[i]} radius="rounded-md" sizes="(min-width: 1024px) 16vw, 45vw" />
              </Polaroid>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Built for your category ---------------- */

export function Categories() {
  const [open, setOpen] = useState<number | null>(0);
  const cats = [
    {
      name: "Beauty and personal care",
      tag: "Lead category",
      line: "Creative burns fastest here, so volume wins.",
      formats: ["Before and after video", "Ingredient education", "Dermatologist and expert formats", "UGC as the native format"],
      bg: "bg-ng-orange text-ng-charcoal",
      chip: "bg-ng-offwhite/15",
    },
    {
      name: "Health and nutrition",
      tag: "Biggest budgets",
      line: "Large spends make the second order matter.",
      formats: [
        "Testimonial video",
        "UGC with science framing",
        "Routine and results content",
        <>
          Replenishment flows on <R india="WhatsApp" global="SMS and email" />
        </>,
      ],
      bg: "bg-ng-sun text-ng-charcoal",
      chip: "bg-ng-charcoal/10",
    },
    {
      name: "Fashion",
      tag: "Largest by sales",
      line: "Catalogue drives revenue; returns decide profit.",
      formats: ["Catalogue ad creative and overlays", "Fit and fabric explainers", "Styling Reels", "Reporting net of returns"],
      bg: "bg-ng-lilac text-ng-charcoal",
      chip: "bg-ng-charcoal/10",
    },
  ];
  return (
    <section id="categories" data-marker className="relative bg-ng-offwhite py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHead
          eyebrow="Built for your category"
          title={
            <>
              Different categories buy differently.
            </>
          }
          body="A skincare brand and an apparel brand should never get the same creative plan. Here is where we start for each."
          className="mb-12 sm:mb-16"
        />
        {/* One open row at a time: a pick-one choice, so it reads as a list, not three more cards. */}
        <ul className="border-t border-ng-charcoal/15">
          {cats.map((c, i) => {
            const on = open === i;
            const id = `category-${i}`;
            return (
              <li key={c.name} className="border-b border-ng-charcoal/15">
                <h3>
                  <button
                    type="button"
                    id={`${id}-btn`}
                    aria-expanded={on}
                    aria-controls={id}
                    onClick={() => setOpen(on ? null : i)}
                    className="group w-full flex items-center gap-4 sm:gap-8 py-5 sm:py-7 text-left"
                  >
                    <span
                      className={`shrink-0 inline-flex items-center justify-center min-w-14 h-8 px-3 rounded-full border text-sm font-bold tabular-nums transition-colors ${
                        on ? `${c.bg} border-transparent` : "border-ng-charcoal/25 text-ng-charcoal/70"
                      }`}
                    >
                      0{i + 1}/
                    </span>
                    <span
                      className={`flex-1 font-display font-extrabold uppercase tracking-tight leading-[0.9] text-3xl sm:text-5xl lg:text-7xl transition-colors duration-300 ${
                        on ? "text-ng-charcoal" : "text-ng-charcoal/50 group-hover:text-ng-charcoal/80"
                      }`}
                    >
                      {c.name}
                    </span>
                    <span className="hidden sm:block shrink-0 text-xs font-bold uppercase tracking-[0.18em] text-ng-charcoal/70 text-right">
                      {c.tag}
                    </span>
                  </button>
                </h3>
                <div
                  id={id}
                  role="region"
                  aria-labelledby={`${id}-btn`}
                  inert={!on}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-7 sm:pl-[5.5rem]">
                      <span className="sm:hidden block text-xs font-bold uppercase tracking-[0.18em] text-ng-charcoal/70 mb-2">{c.tag}</span>
                      <p className="text-lg sm:text-xl font-extrabold leading-snug">{c.line}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {c.formats.map((f, j) => (
                          <li key={j} className="px-3 py-1.5 rounded-full text-xs font-bold bg-ng-charcoal/8">
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
