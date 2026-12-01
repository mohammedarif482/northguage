"use client";

import { useEffect, useRef } from "react";
import { Play } from "lucide-react";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import { HOOK_OS_PROOF, SHOW_SAMPLES } from "@/lib/content";
import Fascinate from "../Fascinate";
import { Counter, Fill, FitButton, GhostButton, Hi, SectionHead } from "../ui";


/**
 * A trail of faded ad cards behind the "15,000+" library claim: one live ad in front, the library
 * fanning out behind it. The cards slide out of the front card once as the section scrolls in.
 */
function AdTrail() {
  const ref = useRef<HTMLDivElement>(null);
  const ghosts = [0.05, 0.08, 0.12, 0.17, 0.24];

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-ghost]", {
        x: (i: number) => (ghosts.length - i) * 44,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: { each: 0.06, from: "end" },
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    }, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="flex items-end mb-6 sm:mb-8 pl-1">
      {ghosts.map((o, i) => (
        <span
          key={i}
          data-ghost
          className="w-14 h-[4.5rem] sm:w-20 sm:h-24 rounded-xl border border-ng-offwhite/10 -ml-9 first:ml-0 sm:-ml-12"
          style={{ background: `rgba(255,253,242,${o})` }}
        />
      ))}
      <span className="relative w-14 h-[4.5rem] sm:w-20 sm:h-24 rounded-xl bg-ng-orange -ml-9 sm:-ml-12 shadow-[0_14px_30px_-12px_rgba(255,75,0,0.6)] flex flex-col justify-between p-2">
        <span className="w-6 h-6 rounded-full bg-ng-charcoal text-ng-orange flex items-center justify-center">
          <Play className="w-3 h-3 translate-x-[1px]" fill="currentColor" />
        </span>
        <span className="space-y-1">
          <span className="block h-1 rounded-full bg-ng-charcoal/60 w-4/5" />
          <span className="block h-1 rounded-full bg-ng-charcoal/40 w-3/5" />
        </span>
      </span>
    </div>
  );
}

export default function HookOsEdge() {
  return (
    <section id="hook-os" data-marker className="relative bg-ng-charcoal text-ng-offwhite py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <SectionHead
              dark
              eyebrow="Our edge · Built by an ISB-backed team"
              title={
                <>
                  Most agencies guess what will work. <Hi>We start from ads that already did.</Hi>
                </>
              }
              body="Hook OS is the system we built to make ads at the speed they die. Every brief starts from a library of 15,000+ winning ads, ads we’ve run and ads we’ve reverse-engineered, broken down into the hooks, angles and formats that made them work. FASCINATE turns that library into creative for your brand, tested every week."
            />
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
            <AdTrail />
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

        {SHOW_SAMPLES && (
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
        )}
      </div>
    </section>
  );
}
