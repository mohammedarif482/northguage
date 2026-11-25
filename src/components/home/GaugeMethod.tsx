"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import { Hi, R, SectionHead } from "../ui";

type Stage = {
  num: string;
  move: string;
  headline: ReactNode;
  system: string;
  what: string;
  get: string;
  answer: string;
  bg: string;
  ink: string;
  muted: string;
  chip: string;
};

const stages: Stage[] = [
  {
    num: "01",
    move: "Measure",
    headline: (
      <>
        Find the leak before you spend another <R india="rupee" global="dollar" />.
      </>
    ),
    system: "Audit OS",
    what: "Every purchase Meta and Google claim is matched against real Shopify orders, and every hero SKU is priced to its true break-even. The audit runs in a fixed order, so no account is diagnosed from the symptom.",
    get: "Attribution gap, break-even ROAS per SKU, your three biggest leaks ranked",
    answer: "Contribution margin per order",
    bg: "bg-ng-orange",
    ink: "text-ng-charcoal",
    muted: "text-ng-charcoal/85",
    chip: "bg-ng-charcoal text-ng-offwhite",
  },
  {
    num: "02",
    move: "Make",
    headline: "Creative at the speed ads die.",
    system: "Hook OS",
    what: "Briefs written from live account data and the 15,000+ library, produced as variants of one idea and scored on FASCINATE. AI-assisted production, with a strategist signing off every asset.",
    get: "Your contracted creative count, every month, on a weekly testing calendar",
    answer: "Hook rate and cost per purchase",
    bg: "bg-ng-sun",
    ink: "text-ng-charcoal",
    muted: "text-ng-charcoal/75",
    chip: "bg-ng-charcoal text-ng-offwhite",
  },
  {
    num: "03",
    move: "Scale",
    headline: "Budget follows margin, not the platform.",
    system: "Eye of Soren",
    what: "Our ad intelligence layer watches every account daily for fatigue, spend anomalies and attribution gaps. Testing and scaling run apart, and spend moves only above the margin floor.",
    get: "A weekly read of what to scale, fix or kill",
    answer: "Cost per new customer",
    bg: "bg-ng-lilac",
    ink: "text-ng-charcoal",
    muted: "text-ng-charcoal/75",
    chip: "bg-ng-charcoal text-ng-offwhite",
  },
  {
    num: "04",
    move: "Keep",
    headline: "Make the second order the easy one.",
    system: "Revenue Engine",
    what: "Post-purchase, replenishment and win-back flows, plus landing page and checkout tests built from real visitor session recordings.",
    get: "Flows live, tests running, repeat revenue reported monthly",
    answer: "Repeat rate at 60 and 90 days",
    bg: "bg-ng-charcoal",
    ink: "text-ng-offwhite",
    muted: "text-ng-offwhite/75",
    chip: "bg-ng-orange text-ng-charcoal",
  },
];


/* ---------- The line through the four stages ---------- */

/** Resting tilt of each card (the entrance animation settles here, not at 0). */
const TILT = [-1.6, 1.3, 1.1, -1.4];

type Box = { x: number; y: number; w: number; h: number };

const K = 0.5523; // cubic-bezier circle constant

/**
 * A loop on a line travelling horizontally: from (x, y) heading `dir` (1 = right, -1 = left) the line
 * swings up round a circle of radius r and comes back down, crossing itself just ahead of where it began.
 */
function loop(x: number, y: number, r: number, dir: 1 | -1) {
  const cy = y - r;
  const e = x + dir * r * 0.55; // lands a little ahead, so the loop crosses itself like a drawn line
  return [
    `C ${x + dir * K * r} ${y}, ${x + dir * r} ${cy + K * r}, ${x + dir * r} ${cy}`,
    `C ${x + dir * r} ${cy - K * r}, ${x + dir * K * r} ${cy - r}, ${x} ${cy - r}`,
    `C ${x - dir * K * r} ${cy - r}, ${x - dir * r} ${cy - K * r}, ${x - dir * r} ${cy}`,
    `C ${x - dir * r} ${cy + K * r * 1.6}, ${e - dir * r * 0.5} ${y + r * 0.35}, ${e} ${y + r * 0.2}`,
  ];
}

/**
 * Hand-drawn style line (after the loose squiggles in the reference): in from the left with a curl,
 * behind row one, a loop in the right margin, back along the gap between the rows with a loop where
 * the four cards meet, a curl in the left margin, behind row two, and out to the right with a last loop.
 * It runs behind the cards, so only the margins and gaps show: it reads as one line threading 01 → 04.
 */
function ribbonPath(c: Box[], W: number) {
  const [c1, , c3] = c;
  const yA = c1.y + c1.h * 0.42;
  const yB = c3.y + c3.h * 0.55;
  const gap = (c1.y + c1.h + c3.y) / 2 + 10;
  const xL = -38;
  const xR = W + 38;
  const r = 34;
  return [
    `M ${xL - 170} ${yA - 110}`,
    `C ${xL - 90} ${yA - 110}, ${xL - 60} ${yA}, ${xL} ${yA}`,
    ...loop(xL, yA, r, 1),
    `C ${W * 0.3} ${yA + 50}, ${W * 0.7} ${yA - 50}, ${xR} ${yA}`,
    ...loop(xR, yA, r, 1),
    `C ${xR + 90} ${yA + 10}, ${xR + 70} ${gap}, ${W - 20} ${gap}`,
    `C ${W * 0.75} ${gap - 14}, ${W * 0.62} ${gap + 14}, ${W / 2 + 10} ${gap}`,
    ...loop(W / 2 + 10, gap, 20, -1),
    `C ${W * 0.38} ${gap + 14}, ${W * 0.22} ${gap - 14}, ${20} ${gap}`,
    `C ${xL - 70} ${gap}, ${xL - 90} ${yB - 10}, ${xL} ${yB}`,
    ...loop(xL, yB, r, 1),
    `C ${W * 0.3} ${yB - 50}, ${W * 0.7} ${yB + 50}, ${xR} ${yB}`,
    ...loop(xR, yB, r, 1),
    `C ${xR + 70} ${yB + 20}, ${xR + 100} ${yB + 80}, ${xR + 190} ${yB + 100}`,
  ].join(" ");
}

function GaugeRibbon({ deckRef }: { deckRef: React.RefObject<HTMLDivElement | null> }) {
  const [geo, setGeo] = useState<{ w: number; h: number; d: string } | null>(null);
  const pathRef = useRef<SVGPathElement>(null);

  // Layout boxes (offset*, unaffected by the cards' transforms), recomputed whenever the deck resizes.
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const measure = () => {
      const cards = Array.from(deck.querySelectorAll<HTMLElement>("[data-stage]"));
      if (cards.length !== 4 || getComputedStyle(deck).gridTemplateColumns.split(" ").length < 2) {
        setGeo(null); // single column on phones: no line
        return;
      }
      const boxes = cards.map((el) => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }));
      setGeo({ w: deck.offsetWidth, h: deck.offsetHeight, d: ribbonPath(boxes, deck.offsetWidth) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(deck);
    return () => ro.disconnect();
  }, [deckRef]);

  // The line draws itself as you scroll through the deck (scroll-linked: it stops when you stop).
  useEffect(() => {
    const path = pathRef.current;
    const deck = deckRef.current;
    if (!geo || !path || !deck || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const len = path.getTotalLength();
    const tw = gsap.fromTo(
      path,
      { strokeDasharray: len, strokeDashoffset: len },
      { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: deck, start: "top 85%", end: "bottom 60%", scrub: 0.8 } }
    );
    return () => {
      tw.scrollTrigger?.kill();
      tw.revert();
    };
  }, [geo, deckRef]);

  if (!geo) return null;
  return (
    <svg
      aria-hidden="true"
      className="absolute left-0 top-0 z-0 pointer-events-none overflow-visible"
      width={geo.w}
      height={geo.h}
      viewBox={`0 0 ${geo.w} ${geo.h}`}
    >
      <path ref={pathRef} d={geo.d} fill="none" stroke="#FF4B00" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function GaugeMethod() {
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const cards = gsap.utils.toArray<HTMLElement>("[data-stage]", deck);
    const tw = gsap.fromTo(
      cards,
      { y: 120, rotation: (i) => [-5, 4, -3, 5][i], opacity: 0 },
      {
        y: 0,
        rotation: 0,
        opacity: 1,
        duration: 1,
        ease: "back.out(1.3)",
        stagger: 0.12,
        scrollTrigger: { trigger: deck, start: "top 80%" },
      }
    );
    return () => {
      tw.scrollTrigger?.kill();
      tw.revert();
    };
  }, []);

  return (
    <section id="method" data-marker className="relative bg-ng-cream py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="relative">
          <SectionHead
            eyebrow="The Gauge Method"
            title={
              <>
                Four moves. Four systems. <Hi>One P&amp;L.</Hi>
              </>
            }
            body="Most agencies run on people and spreadsheets. We run every account through four systems we built ourselves, so the work gets sharper with every client."
            className="mb-14 sm:mb-20"
          />
        </div>

        {/* A taller gap between the rows on md+ so the line running between them shows. */}
        <div ref={deckRef} className="relative grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-x-8 md:gap-y-16">
          <GaugeRibbon deckRef={deckRef} />
          {stages.map((s, i) => (
            <article
              key={s.move}
              data-stage
              style={{ rotate: `${TILT[i]}deg` }}
              className={`relative z-10 rounded-card p-7 sm:p-10 flex flex-col shadow-card ${s.bg} ${s.ink}`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <span className="font-serif italic text-3xl leading-none">{s.num}</span>
                <span className={`ng-sticker ${s.chip} shadow-none`}>{s.system}</span>
              </div>
              <h3 className="font-display font-extrabold uppercase text-5xl sm:text-6xl tracking-tight leading-[0.85]">{s.move}</h3>
              <p className="mt-4 text-xl sm:text-2xl font-extrabold leading-snug">{s.headline}</p>
              <p className={`mt-4 text-sm sm:text-base leading-relaxed ${s.muted}`}>{s.what}</p>
              <dl className="mt-auto pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-current/20">
                <div>
                  <dt className={`text-xs font-bold uppercase tracking-[0.18em] ${s.muted}`}>You get</dt>
                  <dd className="mt-1 text-sm font-bold leading-snug">{s.get}</dd>
                </div>
                <div>
                  <dt className={`text-xs font-bold uppercase tracking-[0.18em] ${s.muted}`}>We answer to</dt>
                  <dd className="mt-1 text-sm font-bold leading-snug">{s.answer}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <p className="mt-12 sm:mt-16 md:mt-20 text-center text-lg sm:text-2xl font-bold leading-snug max-w-3xl mx-auto">
          Every system feeds the next. What Measure finds sets the briefs. What Hook OS makes, we scale.{" "}
          <span className="text-ng-orange-ink">What we scale, Keep brings back.</span>
        </p>
      </div>
    </section>
  );
}
