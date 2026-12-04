"use client";

import { useEffect, useRef, useState } from "react";
import { HOOK_OS_WORK } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import AdLightbox from "../AdLightbox";
import Media from "../Media";
import { Polaroid, SectionHead } from "../ui";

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
