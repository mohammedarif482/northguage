"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { MB_FEATURED } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";
import { FitButton, SmartLink } from "../ui";

/* ---------------- Count-up for the Dermatouch figures ---------------- */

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

/** Counts from the "before" figure to the "after" figure once it scrolls into view. */
function CountUp({ from, to }: { from: string; to: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const instant = prefersReducedMotion();
        const t0 = performance.now();
        const step = (now: number) => {
          const t = instant ? 1 : Math.min(1, (now - t0) / 1400);
          setP(t);
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  const a = parseFigure(from);
  const b = parseFigure(to);
  const e = 1 - Math.pow(1 - p, 3);
  return (
    <span ref={ref} className="tabular-nums">
      {a && b ? `${b.prefix}${fmt(a.value + (b.value - a.value) * e, b.decimals)}${b.suffix}` : to}
    </span>
  );
}

/* ---------------- Right-hand panels (same shell for all three) ---------------- */

function PanelShell({ label, aside, children }: { label: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <div className="h-full rounded-panel bg-ng-offwhite text-ng-charcoal p-6 sm:p-8 flex flex-col">
      <div className="flex items-center justify-between gap-4 min-h-11">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-ng-orange-ink">{label}</span>
        {aside}
      </div>
      <div className="mt-6 flex-1 flex flex-col justify-center">{children}</div>
    </div>
  );
}

/** Fix 01: Dermatouch, before → after. */
function ScaleProof() {
  return (
    <PanelShell
      label={`Proof · ${MB_FEATURED.period}`}
      aside={
        <Image
          src={MB_FEATURED.logo.src}
          alt={MB_FEATURED.client}
          width={MB_FEATURED.logo.width}
          height={MB_FEATURED.logo.height}
          className="h-9 sm:h-11 w-auto brightness-0"
        />
      }
    >
      <dl className="divide-y divide-ng-charcoal/10">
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
    </PanelShell>
  );
}

const REELS = [
  { src: "/ads/damensch-reel.mp4", brand: "Damensch", alt: "Damensch reel with Rahul Banerjee" },
  { src: "/ads/insight-reel.mp4", brand: "Insight", alt: "Insight Cosmetics reel with Arushi Pahwa" },
];

/** Fix 02: two real reels made in Hook OS. */
function CreativeProof() {
  return (
    <PanelShell label="Proof · Made in Hook OS">
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        {REELS.map((r, i) => (
          <figure key={r.src} className={`w-[44%] max-w-[180px] ${i === 1 ? "translate-y-4 rotate-[3deg]" : "-rotate-[3deg]"}`}>
            <div className="rounded-[1.25rem] bg-ng-charcoal p-[3px] shadow-[0_24px_50px_-18px_rgba(0,0,0,0.5)]">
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
    </PanelShell>
  );
}

const FLOWS = [
  { when: "Order + 1 day", channel: "WhatsApp", msg: "Thank you, and how to get the most from it" },
  { when: "Order + 10 days", channel: "Email", msg: "What people buy next, at full price" },
  { when: "Order + 30 days", channel: "SMS", msg: "Running low? Reorder in one tap" },
];

/** Fix 03: how the repeat flows run (no client figures yet, so this shows the mechanism, not a result). */
function RepeatFlow() {
  return (
    <PanelShell label="How it runs · From the first order">
      <ol className="relative space-y-3">
        {FLOWS.map((f) => (
          <li key={f.when} className="flex items-start gap-4 rounded-2xl bg-ng-cream p-4">
            <span className="shrink-0 w-24 text-center rounded-full bg-ng-charcoal text-ng-offwhite py-1 text-xs font-bold uppercase tracking-wider">{f.channel}</span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-ng-orange-ink">{f.when}</span>
              <span className="mt-1 block text-sm sm:text-base font-semibold leading-snug">{f.msg}</span>
            </span>
          </li>
        ))}
      </ol>
    </PanelShell>
  );
}

/* ---------------- The three fixes ---------------- */

export const FIXES = [
  {
    id: "fix-scale",
    fix: "Fix 01 · The scale problem",
    title: "Media buying",
    body: "Your unfair advantage lies in working with experts who value profitability over any metric. We run your Meta and Google ads for low CAC and real profit, so scaling stops feeling like a gamble.",
    bullets: ["Lower CAC as your budget grows", "Budget follows profit, not a pretty ROAS", "We report real orders, after returns"],
    cta: "Fix my scale problem",
    more: { label: "How media buying works", href: "/media-buying" },
    panel: <ScaleProof />,
  },
  {
    id: "fix-creative",
    fix: "Fix 02 · The creative problem",
    title: "Hook OS",
    body: "Your ads die by week three because one or two new ads a month can't outrun fatigue. Hook OS builds every brief from 35,000+ winning ads and tests new hooks every week, so a fresh winner is ready before the last one tires.",
    bullets: ["New ads tested every week", "Every ad scored on FASCINATE before it goes live", "Winners go straight into scaling"],
    cta: "Fix my creative problem",
    more: { label: "How Hook OS works", href: "/hook-os" },
    panel: <CreativeProof />,
  },
  {
    id: "fix-repeat",
    fix: "Fix 03 · The repeat problem",
    title: "Retention",
    body: "Most brands pay to win the same customer twice. We build email, SMS and WhatsApp flows from day one, so a first order turns into a second and a third without more ad spend.",
    bullets: ["Flows live from the first order", "Second orders at full price, not on discount", "Repeat buyers become your best lookalikes"],
    cta: "Fix my repeat problem",
    more: { label: "How retention works", href: "/media-buying#retention" },
    panel: <RepeatFlow />,
  },
];

/** The three services as identical panels: what's broken, the fix, proof on the right. */
export default function FixPanels() {
  return (
    <div className="space-y-6 sm:space-y-8">
      {FIXES.map((f) => (
        <article
          key={f.id}
          id={f.id}
          className="scroll-mt-28 rounded-card bg-ng-charcoal text-ng-offwhite p-4 sm:p-5 shadow-raised grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5"
        >
          <div className="px-3 sm:px-6 pt-5 pb-4 sm:py-8 flex flex-col">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-ng-orange">{f.fix}</span>
            <h3 className="mt-3 font-display font-extrabold uppercase text-5xl sm:text-7xl tracking-tight leading-[0.88]">{f.title}</h3>
            <p className="mt-5 text-base sm:text-lg font-medium leading-relaxed text-ng-offwhite/75">{f.body}</p>
            <ul className="mt-6 space-y-3">
              {f.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm sm:text-base font-bold">
                  <span className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 bg-ng-orange text-ng-offwhite">
                    <Check className="w-3 h-3" strokeWidth={3.5} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <FitButton tone="orange" label={f.cta} href="#audit" where={f.id} />
              <SmartLink href={f.more.href} className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ng-offwhite/70 hover:text-ng-offwhite">
                {f.more.label} <ArrowRight className="w-3.5 h-3.5" />
              </SmartLink>
            </div>
          </div>
          <div className="min-h-[340px] sm:min-h-[420px]">{f.panel}</div>
        </article>
      ))}
    </div>
  );
}
