"use client";

import { useEffect, useRef } from "react";
import { HOOK_OS_PROOF } from "@/lib/content";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import Fascinate from "../Fascinate";
import { Counter, Fill, FitButton, GhostButton, Hi } from "../ui";

/* Library tiles: a fixed pattern (no randomness, so server and browser render the same). */
const LIB = Array.from({ length: 36 }, (_, i) => (i % 11 === 3 || i % 13 === 8 ? "#FF4B00" : i % 3 === 0 ? "#B7B2A7" : i % 5 === 0 ? "#FCF5CD" : "#4A4740"));
const LETTERS = "FASCINATE".split("");

/**
 * The Hook OS funnel: library → hooks, angles, formats → FASCINATE → four variants → tested weekly.
 * Layers narrow as they go down; letters light in sequence and a winning variant turns orange.
 */
function Funnel() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const layers = el.querySelectorAll("[data-layer]");
    const letters = el.querySelectorAll("[data-letter]");
    const variants = el.querySelectorAll("[data-variant]");

    const intro = gsap.fromTo(
      layers,
      { opacity: 0, scaleX: 0.7, y: -12 },
      { opacity: 1, scaleX: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.12, paused: true }
    );
    const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.6, paused: true });
    loop
      .to(letters, { color: "#FFFDF2", duration: 0.18, stagger: 0.14 })
      .to(variants, { backgroundColor: "rgba(255,253,242,0.14)", duration: 0.2 }, "<")
      .to(variants[2], { backgroundColor: "#FF4B00", scale: 1.12, duration: 0.35, ease: "back.out(2.5)" }, ">-0.1")
      .to(letters, { color: "rgba(31,31,31,0.45)", duration: 0.4, delay: 1.1 })
      .to(variants[2], { backgroundColor: "rgba(255,253,242,0.14)", scale: 1, duration: 0.3 }, "<");

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          intro.play();
          loop.play();
        } else loop.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      intro.kill();
      loop.kill();
    };
  }, []);

  const layer = "mx-auto rounded-2xl origin-center";
  return (
    <div ref={ref} className="mt-10 w-full max-w-md mx-auto flex flex-col gap-2" aria-hidden="true">
      {/* 1. Library */}
      <div data-layer className={`${layer} w-full bg-[#FFFDF2]/[0.06] px-4 pt-4 pb-3`}>
        <div className="grid grid-cols-12 gap-1.5">
          {LIB.map((c, i) => (
            <span key={i} className="aspect-[4/5] rounded-[3px]" style={{ background: c, opacity: c === "#4A4740" ? 0.9 : 1 }} />
          ))}
        </div>
        <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFFDF2]/55">Ads we&rsquo;ve run and reverse-engineered</p>
      </div>

      {/* 2. Broken down */}
      <div data-layer className={`${layer} w-[84%] bg-[#FFFDF2]/[0.09] px-3 py-3 flex justify-center gap-2`}>
        {["Hooks", "Angles", "Formats"].map((t) => (
          <span key={t} className="px-3 py-1 rounded-full border border-[#FFFDF2]/20 text-[11px] font-bold uppercase tracking-wider text-[#FFFDF2]/80">
            {t}
          </span>
        ))}
      </div>

      {/* 3. FASCINATE */}
      <div data-layer className={`${layer} w-[68%] bg-[#FF4B00] py-3.5 flex justify-center gap-[0.35em] font-display font-black text-xl sm:text-2xl`}>
        {LETTERS.map((l, i) => (
          <span key={i} data-letter style={{ color: "rgba(31,31,31,0.45)" }}>
            {l}
          </span>
        ))}
      </div>

      {/* 4. One idea, four variants */}
      <div data-layer className={`${layer} w-[50%] bg-[#FFFDF2]/[0.06] px-3 py-3 flex justify-center gap-2`}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} data-variant className="w-7 h-9 rounded-md" style={{ background: "rgba(255,253,242,0.14)" }} />
        ))}
      </div>

      {/* 5. Tested */}
      <div data-layer className={`${layer} w-[34%] bg-[#FFFDF2] text-[#1F1F1F] py-2.5 text-center text-[10px] font-extrabold uppercase tracking-[0.16em]`}>
        Tested every week
      </div>
    </div>
  );
}

export default function HookOsEdge() {
  return (
    <section id="hook-os" data-marker className="relative bg-[#1F1F1F] text-[#FFFDF2] py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <p className="font-serif italic text-xl sm:text-2xl text-[#FF4B00] leading-none mb-4">Our edge · Built by an ISB-backed team</p>
            <h2 className="font-display font-black uppercase tracking-tight leading-[0.92] text-4xl sm:text-6xl lg:text-7xl">
              Most agencies guess what will work. <Hi>We start from ads that already did.</Hi>
            </h2>
            <p className="mt-6 text-base sm:text-lg font-medium leading-relaxed text-[#FFFDF2]/75 max-w-2xl">
              Hook OS is the system we built to make ads at the speed they die. Every brief starts from a library of
              15,000+ winning ads, ads we&rsquo;ve run and ads we&rsquo;ve reverse-engineered, broken down into the hooks,
              angles and formats that made them work. FASCINATE turns that library into creative for your brand, tested
              every week.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <FitButton label="See how Hook OS works" href="/hook-os" tone="orange" where="hook_os_edge" />
              <GhostButton href="#audit" dark>
                See if you&rsquo;re a fit
              </GhostButton>
            </div>
          </div>

          <div className="lg:col-span-5 text-center">
            <div className="font-display font-black text-7xl sm:text-8xl text-[#FF4B00] leading-none tracking-tight">
              <Counter to={15000} />
            </div>
            <p className="mt-3 text-sm font-bold uppercase tracking-[0.16em] text-[#FFFDF2]/70">
              winning ads with proven spend behind them
            </p>
            <Funnel />
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <Fascinate dark line="Every ad we make is scored against all nine before it goes live." />
        </div>

        <dl className="mt-14 grid grid-cols-1 sm:grid-cols-3 border-t border-[#FFFDF2]/15">
          {[
            { v: HOOK_OS_PROOF.adsShipped, l: "ads shipped through Hook OS" },
            { v: HOOK_OS_PROOF.beatAveragePct, l: "of tested ads beat the account average" },
            { v: HOOK_OS_PROOF.daysBriefToLive, l: "days from brief to live" },
          ].map((s) => (
            <div key={s.l} className="pt-6 pb-2 sm:pr-6 sm:[&:not(:first-child)]:pl-6 sm:[&:not(:first-child)]:border-l border-[#FFFDF2]/15">
              <dd className="font-display font-black text-5xl text-[#FFFDF2] leading-none">
                <Fill text={s.v} />
              </dd>
              <dt className="mt-2 text-sm font-semibold text-[#FFFDF2]/65">{s.l}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
