"use client";

import { useEffect, useRef } from "react";
import { MB_AUDIT_CASES, SHOW_SAMPLES } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import SwipeHint from "../SwipeHint";
import { D, R, SectionHead, Watermark } from "../ui";

/* ---------------- What we find in the audit ---------------- */

const findings = [
  {
    n: "01",
    title: "It double-counts",
    body: "Meta and Google both claim the same order. Add the two dashboards together and you’ve sold more than Shopify says you did.",
    seen: MB_AUDIT_CASES.doubleCounts,
  },
  {
    n: "02",
    title: "It counts placed orders",
    body: (
      <>
        <R india="RTO and returns" global="Returns and cancellations" /> never reach the ad dashboard. The ads get credit for sales you never got
        paid for.
      </>
    ),
    seen: MB_AUDIT_CASES.placedOrders,
  },
  {
    n: "03",
    title: "It ignores fatigue",
    body: "Scaling a winner without fresh creative behind it works for two weeks. Then frequency climbs and the cost per purchase follows.",
    seen: MB_AUDIT_CASES.fatigue,
  },
];

export function AuditFindings() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-find]",
        { y: 90, rotation: (i) => [-4, 3, -3][i], opacity: 0 },
        { y: 0, rotation: 0, opacity: 1, duration: 0.9, ease: "back.out(1.4)", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 80%" } }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="findings" data-marker className="relative bg-ng-offwhite py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHead
          eyebrow="What we find in the audit"
          title={
            <>
              Platform ROAS is your agency&rsquo;s favourite number.
            </>
          }
          body="It shouldn't be yours. Three things make it lie, and they get worse the more you spend."
          className="mb-12 sm:mb-16"
        />
        <SwipeHint className="lg:hidden mb-3" />
        <div
          ref={ref}
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-6 px-6 sm:-mx-10 sm:px-10 gap-4 pb-6 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:mx-0 lg:px-0"
        >
          {findings.map((f, i) => (
            <article
              key={f.n}
              data-find
              className={`relative isolate overflow-hidden shrink-0 w-[86%] sm:w-[60%] lg:w-auto snap-start rounded-card p-7 sm:p-9 flex flex-col shadow-card ${
                i === 0 ? "bg-ng-orange text-ng-offwhite" : i === 1 ? "bg-ng-charcoal text-ng-offwhite" : "bg-ng-cream text-ng-charcoal"
              }`}
            >
              <Watermark tone={i === 0 ? "onOrange" : i === 1 ? "onDark" : "onLight"} className="right-[-1rem] top-[-1.75rem]">
                {f.n}
              </Watermark>
              <span className="font-serif italic text-3xl leading-none">{f.n}</span>
              <h3 className="mt-4 font-display font-extrabold uppercase text-3xl sm:text-4xl tracking-tight leading-[0.92]">{f.title}</h3>
              <p className="mt-4 text-base leading-relaxed opacity-85">{f.body}</p>
              {SHOW_SAMPLES && (
              <div className="mt-auto pt-6 border-t border-current/20">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                  <span className="opacity-70">Seen at</span>
                  {/* Logo files carry wide transparent padding; the negative margins crop it to text height. Filter makes it one colour per card. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={f.seen.logo}
                    alt={f.seen.client}
                    width={640}
                    height={294}
                    loading="lazy"
                    className={`w-auto ${f.seen.small ? "h-10 -my-3 -ml-1.5" : "h-14 -my-4 -ml-2.5"} ${i === 2 ? "brightness-0" : "brightness-0 invert"}`}
                  />
                </p>
                <p className="mt-2 text-sm font-bold">
                  <D v={f.seen.text} />
                </p>
              </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
