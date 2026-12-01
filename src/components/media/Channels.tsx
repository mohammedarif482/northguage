"use client";

import { useEffect, useRef } from "react";
import { MB_RETENTION_CASE, SHOW_SAMPLES } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import SwipeHint from "../SwipeHint";
import { Fill, SectionHead } from "../ui";

/* ---------------- Media buying with retention (animated loop) ---------------- */

const steps = [
  { b: "Ads bring in the first order.", t: "Bought on margin, not on platform ROAS." },
  { b: "Retention turns it into a second and third.", t: "Flows start the day the first order lands." },
  { b: "Higher lifetime value lets us pay more to acquire,", t: "and still keep margin." },
  { b: "Repeat buyers become our best lookalikes,", t: "and are kept out of prospecting so you stop paying to win them twice." },
];

const NODES = [
  { label: "Acquire", angle: -90 },
  { label: "Retain", angle: 0 },
  { label: "LTV up", angle: 90 },
  { label: "Lookalike", angle: 180 },
];

export function RetentionLoop() {
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const len = 2 * Math.PI * 150;
    // The orange ring draws itself on scroll.
    const tw = gsap.fromTo(
      ring,
      { strokeDasharray: len, strokeDashoffset: len },
      { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ring, start: "top 85%", end: "bottom 45%", scrub: 0.7 } }
    );
    return () => {
      tw.scrollTrigger?.kill();
      tw.revert();
    };
  }, []);

  return (
    <section id="retention" data-marker className="relative bg-ng-cream py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <SectionHead
            eyebrow="Media buying with retention"
            title={
              <>
                Ads find the buyer. Retention pays for them.
              </>
            }
            size="md"
          />
          <ol className="mt-8 space-y-4">
            {steps.map((s, i) => (
              <li key={s.b} className="flex gap-4">
                <span className="font-serif italic text-2xl text-ng-orange leading-none w-6 shrink-0">{i + 1}</span>
                <p className="text-base sm:text-lg leading-snug">
                  <b className="font-extrabold">{s.b}</b> <span className="text-ng-charcoal/75">{s.t}</span>
                </p>
              </li>
            ))}
          </ol>
          {SHOW_SAMPLES && (
          <p className="mt-8 text-sm font-bold text-ng-charcoal/70">
            <Fill text={MB_RETENTION_CASE} />
          </p>
          )}
          <p className="mt-6 text-xl sm:text-2xl font-extrabold leading-snug">
            Most agencies stop at the first order. <span className="text-ng-orange-ink">We&rsquo;re paid on what happens after it.</span>
          </p>
        </div>

        <div className="lg:col-span-6">
          <svg viewBox="0 0 400 400" className="w-full max-w-[480px] mx-auto h-auto overflow-visible" role="img" aria-label="Loop: acquire, retain, lifetime value up, lookalike, back to acquire">
            <circle cx="200" cy="200" r="150" fill="none" stroke="#1F1F1F" strokeOpacity="0.12" strokeWidth="22" />
            <circle
              ref={ringRef}
              cx="200"
              cy="200"
              r="150"
              fill="none"
              stroke="#FF4B00"
              strokeWidth="22"
              strokeLinecap="round"
              transform="rotate(-90 200 200)"
            />
            <circle cx="200" cy="200" r="92" fill="#1F1F1F" />
            <text x="200" y="192" textAnchor="middle" fontWeight="800" fontSize="20" fill="#FFFDF2" style={{ fontFamily: "var(--font-sans)" }}>
              One P&amp;L
            </text>
            <text x="200" y="218" textAnchor="middle" fontWeight="600" fontSize="13" fill="#FFFDF2" fillOpacity="0.7" style={{ fontFamily: "var(--font-sans)" }}>
              buying × retention
            </text>
            {NODES.map((n) => {
              const a = (n.angle * Math.PI) / 180;
              const x = Math.round(200 + 150 * Math.cos(a));
              const y = Math.round(200 + 150 * Math.sin(a));
              return (
                <g key={n.label}>
                  <rect x={x - 52} y={y - 19} width="104" height="38" rx="19" fill="#FFFDF2" stroke="#1F1F1F" strokeWidth="2" />
                  <text x={x} y={y + 5} textAnchor="middle" fontWeight="800" fontSize="14" fill="#1F1F1F" style={{ fontFamily: "var(--font-sans)" }}>
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Our process: weekly rhythm ---------------- */

const week = [
  { day: "Monday", card: "Margin read", copy: "Last week’s spend, kept orders and contribution margin, by campaign." },
  { day: "Tuesday", card: "Tests go live", copy: "New variants from Hook OS launch in the testing layer." },
  { day: "Wednesday", card: "Retention check", copy: "New-buyer flows, repeat orders and audience exclusions." },
  { day: "Thursday", card: "Budget moves", copy: "Scale above the margin floor, cut below it. No exceptions." },
  { day: "Friday", card: "Your update", copy: "One page to you, with next week’s tests." },
];

export function WeeklyRhythm() {
  return (
    <section id="process" data-marker className="relative bg-ng-offwhite py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHead
          eyebrow="Our process"
          title={
            <>
              The same week, every week.
            </>
          }
          className="mb-12 sm:mb-16"
        />
        <SwipeHint className="lg:hidden mb-3" />
        <ol className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-6 px-6 sm:-mx-10 sm:px-10 gap-4 pb-6 lg:grid lg:grid-cols-5 lg:overflow-visible lg:mx-0 lg:px-0">
          {week.map((d, i) => (
            <li
              key={d.day}
              className={`shrink-0 w-[70%] sm:w-[40%] lg:w-auto snap-start rounded-card p-6 flex flex-col min-h-[240px] ${
                i === 4 ? "bg-ng-orange text-ng-offwhite" : "bg-ng-cream text-ng-charcoal"
              }`}
            >
              <span className="font-serif italic text-xl text-current opacity-80">{d.day}</span>
              <h3 className="mt-auto font-display font-extrabold uppercase text-2xl tracking-tight leading-[0.95]">{d.card}</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-80">{d.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
