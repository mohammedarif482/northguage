"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import SwipeHint from "../SwipeHint";
import { Hi, R } from "../ui";

type Leak = { n: string; quote: ReactNode; what: string; answer: ReactNode };

const BANDS: { band: string; leaks: Leak[] }[] = [
  {
    band: "Measurement",
    leaks: [
      {
        n: "01",
        quote: "“Meta says 4x. Shopify disagrees.”",
        what: "Meta and Google both claim the same order. Add the dashboards together and you’ve “sold” more than you shipped.",
        answer: "Blended reporting from Shopify, with the attribution window stated every month.",
      },
      {
        n: "02",
        quote: <R india="“Every fourth COD order comes back.”" global="“Returns eat the month.”" />,
        what: "RTO and returns never reach the ad dashboard, so the ads get credit for sales that cost you double shipping.",
        answer: "We report kept orders only, and push prepaid where COD returns run high.",
      },
      {
        n: "03",
        quote: "“Nobody can tell me my break-even ROAS.”",
        what: "Product cost, shipping, payment fees and returns are never put in one sum, so every campaign is judged against a guess.",
        answer: "Break-even ROAS per hero SKU in week one, and every campaign judged against it.",
      },
    ],
  },
  {
    band: "Creative and scale",
    leaks: [
      {
        n: "04",
        quote: "“The winning ad died in week three.”",
        what: "Two to four new ads a month can’t outrun fatigue. Frequency climbs, cost per purchase follows.",
        answer: "A monthly creative count in your contract, backed by our creative count guarantee.",
      },
      {
        n: "05",
        quote: "“We doubled the budget. CAC doubled faster.”",
        what: "Overnight budget jumps on top of Meta CPMs up 40 to 60% since 2023, with testing and scaling crammed into one campaign.",
        answer: "Testing and scaling kept separate, with budget moved only above a margin floor.",
      },
      {
        n: "06",
        quote: "“Reels get likes. Ads get nothing.”",
        what: "The social agency counts reach, the performance agency runs out of ads, and the two never share a brief.",
        answer: "One Hook OS: every Reel is also a paid test, judged on cost per purchase.",
      },
    ],
  },
  {
    band: "Retention",
    leaks: [
      {
        n: "07",
        quote: "“Customers only buy in a sale.”",
        what: "Discount-led acquisition trains buyers to wait. Full-price repeat orders never happen.",
        answer: "Second-order flows built around full price, not another code.",
      },
      {
        n: "08",
        quote: "“They buy once and vanish.”",
        what: "Nobody owns the second order. COD buyers repeat least, and no flow catches them.",
        answer: (
          <>
            <R india="Email and WhatsApp" global="Email, SMS and WhatsApp" /> flows from day one of retention work.
          </>
        ),
      },
    ],
  },
  {
    band: "The agency itself",
    leaks: [
      {
        n: "09",
        quote: "“Senior people pitched. Juniors run it.”",
        what: "The pitch team and the delivery team are different people.",
        answer: "A named Growth Lead in the contract.",
      },
      {
        n: "10",
        quote: "“We can’t leave. They hold the accounts.”",
        what: "Ad accounts, pixels and pages sit in the agency’s Business Manager, with exit fees on top.",
        answer: "You own every account and asset. 90-day start, then 30 days’ notice, no exit fee.",
      },
    ],
  },
];

const ALL = BANDS.flatMap((b) => b.leaks.map((l, i) => ({ ...l, band: b.band, first: i === 0 })));

export default function TenLeaks() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const fill = fillRef.current;
    if (!section || !viewport || !track || !fill || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    // Desktop: pin the section and turn vertical scroll into a sideways pass through the ledger.
    mm.add("(min-width: 1024px)", () => {
      // Scroll drives the track now, so the native sideways scroll is switched off.
      viewport.style.overflow = "visible";
      viewport.style.scrollSnapType = "none";
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      tl.to(track, { x: () => -distance(), ease: "none" }, 0).fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
      return () => {
        tl.scrollTrigger?.kill();
        viewport.style.overflow = "";
        viewport.style.scrollSnapType = "";
      };
    });

    return () => mm.revert();
  }, []);

  const total = ALL.length;

  return (
    <section
      ref={sectionRef}
      id="leaks"
      data-marker
      className="relative bg-[#1F1F1F] text-[#FFFDF2] overflow-hidden py-20 sm:py-24 lg:py-0 lg:h-screen lg:flex lg:flex-col lg:justify-center"
    >
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10">
        {/* Header: heading left, context right, kept compact so the ledger fits the pinned screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="font-serif italic text-xl sm:text-2xl text-[#FF4B00] leading-none mb-4">Where the money goes</p>
            <h2 className="font-display font-black uppercase tracking-tight leading-[0.92] text-4xl sm:text-6xl">
              Ten ways a{" "}
              <Hi>
                <R india="₹10 lakh" global="$100k" />
              </Hi>{" "}
              ad budget leaks.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base font-medium leading-relaxed text-[#FFFDF2]/70">
            Since 2022 we&rsquo;ve been inside D2C ad accounts across India and abroad, and the same ten leaks show up
            every time. Ask founders what blocks growth and the top answer isn&rsquo;t funding or product. It&rsquo;s
            rising CAC and ROAS that won&rsquo;t hold. Here is what&rsquo;s behind it, and what we put in writing to close
            each one.
          </p>
        </div>

        {/* Band rail: where you are in the ledger */}
        <div className="hidden lg:block mt-10">
          <div className="flex text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFFDF2]/55">
            {BANDS.map((b) => (
              <span key={b.band} style={{ width: `${(b.leaks.length / total) * 100}%` }} className="pr-4">
                {b.band}
              </span>
            ))}
          </div>
          <div className="relative mt-3 h-[2px] bg-[#FFFDF2]/12">
            <div ref={fillRef} className="absolute inset-0 bg-[#FF4B00] origin-left" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>
        <SwipeHint dark className="lg:hidden mt-10 mb-3" />
      </div>

      {/* Track: native swipe on phones, scroll-driven on desktop */}
      <div
        ref={viewportRef}
        className="mt-4 lg:mt-8 overflow-x-auto snap-x snap-mandatory no-scrollbar"
      >
        <div
          ref={trackRef}
          className="flex w-max pl-6 sm:pl-10 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] pr-6 sm:pr-10 will-change-transform"
        >
          {ALL.map((l) => (
            <article
              key={l.n}
              className="snap-start shrink-0 w-[82vw] sm:w-[380px] lg:w-[400px] flex flex-col border-l border-[#FFFDF2]/15 px-6 sm:px-8 py-2 min-h-[400px] lg:min-h-0 lg:h-[min(440px,52vh)]"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-serif italic text-4xl sm:text-5xl text-[#FF4B00] leading-none">{l.n}</span>
                <span className={`text-[10px] font-bold uppercase tracking-[0.18em] ${l.first ? "text-[#FFFDF2]/70" : "text-[#FFFDF2]/30"}`}>
                  {l.band}
                </span>
              </div>
              <p className="mt-5 text-xl sm:text-2xl font-extrabold leading-snug">{l.quote}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#FFFDF2]/60">{l.what}</p>
              <div className="mt-auto pt-5 border-t border-[#FFFDF2]/15">
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF4B00] mb-1.5">
                  Our written answer
                </span>
                <p className="text-sm sm:text-base font-semibold leading-relaxed">{l.answer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
