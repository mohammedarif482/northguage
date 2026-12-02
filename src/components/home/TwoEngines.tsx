"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { MB_FEATURED } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";
import { SectionHead, SmartLink } from "../ui";

/**
 * "Start where you're leaking": the visitor picks their leak, and one panel answers with the engine that
 * fixes it plus real proof (Dermatouch's numbers for media buying, real reels for Hook OS).
 */
const engines = [
  {
    key: "media",
    leak: "My ROAS drops when I scale",
    tag: "Engine 01 · Scale",
    name: "Media buying",
    body: "Meta first, then Google, quick commerce and DSP, all bought by margin. For brands whose ROAS drops every time they push spend.",
    points: ["Budget moved by contribution margin", "Reporting on kept orders, after returns", "Flat fee, zero markup on spend"],
    link: { label: "See media buying", href: "/media-buying" },
  },
  {
    key: "hook",
    leak: "My ads die by week three",
    tag: "Engine 02 · Make",
    name: "Hook OS",
    body: "Reels, UGC and statics that double as ad tests, built from 35,000+ winning ads. For brands whose ads die by week three.",
    points: ["Every ad scored on FASCINATE", "Reported on hook rate and cost per purchase", "Winners go straight into paid"],
    link: { label: "See Hook OS", href: "/hook-os" },
  },
] as const;

const REELS = [
  { src: "/ads/damensch-reel.mp4", brand: "Damensch", alt: "Damensch reel with Rahul Banerjee" },
  { src: "/ads/insight-reel.mp4", brand: "Insight", alt: "Insight Cosmetics reel with Arushi Pahwa" },
];

/** Splits "₹110L" / "1.20x" / "−31%" into prefix, number and suffix so it can count. */
function parseFigure(s: string) {
  const m = s.replace("−", "-").match(/^([^\d-]*)(-?[\d.]+)(.*)$/);
  if (!m) return null;
  const decimals = (m[2].split(".")[1] ?? "").length;
  return { prefix: m[1], value: parseFloat(m[2]), suffix: m[3], decimals };
}
const fmt = (n: number, decimals: number) => {
  const v = n.toFixed(decimals);
  return v.startsWith("-") ? `−${v.slice(1)}` : v;
};

/** Counts from the "before" figure up to the "after" figure each time it mounts. */
function CountUp({ from, to }: { from: string; to: string }) {
  // 0 = showing "before", 1 = showing "after".
  const [p, setP] = useState(0);
  useEffect(() => {
    const instant = prefersReducedMotion();
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const t = instant ? 1 : Math.min(1, (now - t0) / 1400);
      setP(t);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [from, to]);

  const a = parseFigure(from);
  const b = parseFigure(to);
  if (!a || !b) return <span className="tabular-nums">{to}</span>;
  const e = 1 - Math.pow(1 - p, 3);
  return <span className="tabular-nums">{`${b.prefix}${fmt(a.value + (b.value - a.value) * e, b.decimals)}${b.suffix}`}</span>;
}

/** Media buying proof: Dermatouch, before → after, counting up. */
function MediaProof() {
  return (
    <div className="h-full rounded-panel bg-ng-offwhite text-ng-charcoal p-6 sm:p-8 flex flex-col">
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-ng-orange-ink">Proof · {MB_FEATURED.period}</span>
        <Image
          src={MB_FEATURED.logo.src}
          alt={MB_FEATURED.client}
          width={MB_FEATURED.logo.width}
          height={MB_FEATURED.logo.height}
          className="h-9 sm:h-11 w-auto brightness-0"
        />
      </div>
      <dl className="mt-6 sm:mt-8 flex-1 flex flex-col justify-center divide-y divide-ng-charcoal/10">
        {MB_FEATURED.stats.map((s) => (
          <div key={s.label} className="py-4 first:pt-0 last:pb-0 flex items-end justify-between gap-4">
            <dt>
              <span className="block text-xs sm:text-sm font-bold uppercase tracking-[0.14em]">{s.label}</span>
              <span className="mt-1 block text-sm font-semibold text-ng-muted line-through decoration-ng-orange decoration-2">{s.before}</span>
            </dt>
            <dd className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight leading-none text-ng-orange">
              <CountUp from={s.before} to={s.after} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Hook OS proof: two real reels playing in phone frames. */
function HookProof() {
  return (
    <div className="h-full rounded-panel bg-ng-charcoal text-ng-offwhite p-6 sm:p-8 flex flex-col">
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-ng-orange">Proof · Made in Hook OS</span>
      <div className="mt-6 flex-1 flex items-center justify-center gap-4 sm:gap-6">
        {REELS.map((r, i) => (
          <figure key={r.src} className={`w-[44%] max-w-[190px] ${i === 1 ? "translate-y-5 rotate-[3deg]" : "-rotate-[3deg]"}`}>
            <div className="rounded-[1.25rem] bg-ng-offwhite p-[3px] shadow-[0_24px_50px_-18px_rgba(0,0,0,0.8)]">
              <video
                className="block w-full aspect-[9/16] object-cover rounded-[1.1rem] bg-ng-charcoal"
                src={r.src}
                muted
                loop
                autoPlay
                playsInline
                preload="metadata"
                aria-label={r.alt}
              />
            </div>
            <figcaption className="mt-3 text-center text-xs font-bold uppercase tracking-[0.18em]">{r.brand}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export default function TwoEngines() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const e = engines[active];
  const media = e.key === "media";

  // Arrow keys move between the two options, as a tab list should.
  const onKey = (ev: React.KeyboardEvent) => {
    if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
    ev.preventDefault();
    const next = active === 0 ? 1 : 0;
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  return (
    <section id="engines" data-marker className="relative bg-ng-offwhite py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHead
          eyebrow="Two engines, one team"
          title={
            <>
              Start where you&rsquo;re leaking.
            </>
          }
          align="center"
          className="mb-8 sm:mb-10"
        />

        {/* The switch: the visitor picks their leak */}
        <div role="tablist" aria-label="Pick your leak" onKeyDown={onKey} className="mx-auto max-w-3xl grid grid-cols-2 gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-[1.75rem] bg-ng-cream border border-ng-charcoal/10">
          {engines.map((opt, i) => {
            const on = i === active;
            return (
              <button
                key={opt.key}
                ref={(el) => {
                  tabsRef.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`engine-tab-${opt.key}`}
                aria-selected={on}
                aria-controls="engine-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                className={`rounded-[1.4rem] px-4 sm:px-6 py-3.5 sm:py-4 text-left transition-colors duration-300 ${
                  on ? (opt.key === "media" ? "bg-ng-charcoal text-ng-offwhite shadow-tile" : "bg-ng-orange text-ng-offwhite shadow-tile") : "text-ng-charcoal hover:bg-ng-offwhite"
                }`}
              >
                <span className={`block text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] ${on ? "opacity-70" : "text-ng-muted"}`}>
                  {on ? "Your leak" : "Or is it…"}
                </span>
                <span className="mt-1 block font-display font-extrabold text-sm sm:text-xl leading-tight">&ldquo;{opt.leak}&rdquo;</span>
              </button>
            );
          })}
        </div>

        {/* The answer: re-mounts on switch so it fades in and the proof replays */}
        <div
          id="engine-panel"
          role="tabpanel"
          aria-labelledby={`engine-tab-${e.key}`}
          className={`mt-6 sm:mt-8 rounded-card p-4 sm:p-5 shadow-raised transition-colors duration-500 ${media ? "bg-ng-charcoal text-ng-offwhite" : "bg-ng-orange text-ng-offwhite"}`}
        >
          <div key={e.key} className="ng-fade-up grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
            <div className="px-3 sm:px-6 pt-5 pb-4 sm:py-8 flex flex-col">
              <span className={`text-xs font-bold uppercase tracking-[0.18em] ${media ? "text-ng-orange" : "text-ng-offwhite/80"}`}>{e.tag}</span>
              <h3 className="mt-3 font-display font-extrabold uppercase text-5xl sm:text-7xl tracking-tight leading-[0.88]">{e.name}</h3>
              <p className={`mt-5 text-base sm:text-lg font-medium leading-relaxed ${media ? "text-ng-offwhite/75" : "text-ng-offwhite/90"}`}>{e.body}</p>
              <ul className="mt-6 space-y-3">
                {e.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm sm:text-base font-bold">
                    <span className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${media ? "bg-ng-orange text-ng-offwhite" : "bg-ng-charcoal text-ng-orange"}`}>
                      <Check className="w-3 h-3" strokeWidth={3.5} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <SmartLink
                  href={e.link.href}
                  className={`inline-flex items-center gap-2 rounded-full pl-6 pr-2 py-2 text-xs font-bold uppercase tracking-wider transition-transform hover:-translate-y-0.5 ${
                    media ? "bg-ng-orange text-ng-offwhite" : "bg-ng-charcoal text-ng-offwhite"
                  }`}
                >
                  {e.link.label}
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center ${media ? "bg-ng-charcoal text-ng-orange" : "bg-ng-orange text-ng-offwhite"}`}>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </SmartLink>
              </div>
            </div>
            <div className="min-h-[340px] sm:min-h-[420px]">{media ? <MediaProof /> : <HookProof />}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
