"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import SwipeHint from "../SwipeHint";
import { Hi, R, SectionHead, Watermark } from "../ui";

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

/** Each band gets a colour from the site palette; the rail and its cards share it. */
const TONE: Record<string, { card: string; ink: string; muted: string; chip: string; dot: string }> = {
  Measurement: { card: "#FF4B00", ink: "#1F1F1F", muted: "#1F1F1F", chip: "#1F1F1F", dot: "#FF4B00" },
  "Creative and scale": { card: "#FFC83D", ink: "#1F1F1F", muted: "rgba(31,31,31,0.85)", chip: "#1F1F1F", dot: "#FFC83D" },
  Retention: { card: "#B9A6FF", ink: "#1F1F1F", muted: "rgba(31,31,31,0.85)", chip: "#1F1F1F", dot: "#B9A6FF" },
  "The agency itself": { card: "#FCF5CD", ink: "#1F1F1F", muted: "rgba(31,31,31,0.85)", chip: "#1F1F1F", dot: "#FCF5CD" },
};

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
      className="relative bg-ng-charcoal text-ng-offwhite overflow-hidden py-20 sm:py-24 lg:py-0 lg:h-screen lg:flex lg:flex-col lg:justify-center"
    >
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10">
        {/* Header: heading left, context right, kept compact so the ledger fits the pinned screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <SectionHead
              dark
              size="md"
              eyebrow="Where the money goes"
              title={
                <>
                  Ten ways a{" "}
                  <Hi>
                    <R india="₹10 lakh" global="$100k" />
                  </Hi>{" "}
                  ad budget leaks.
                </>
              }
            />
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base font-medium leading-relaxed text-ng-offwhite/70">
            Since 2022 we&rsquo;ve been inside D2C ad accounts across India and abroad, and the same ten leaks show up
            every time. Ask founders what blocks growth and the top answer isn&rsquo;t funding or product. It&rsquo;s
            rising CAC and ROAS that won&rsquo;t hold. Here is what&rsquo;s behind it, and what we put in writing to close
            each one.
          </p>
        </div>

        {/* Band rail: coloured by group, fills as you scroll through */}
        <div className="hidden lg:block mt-10">
          <div className="flex gap-2">
            {BANDS.map((b) => (
              <div key={b.band} style={{ width: `${(b.leaks.length / total) * 100}%` }}>
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ng-offwhite/65">
                  <span className="w-2 h-2 rounded-full" style={{ background: TONE[b.band].dot }} />
                  {b.band}
                </span>
                <span className="block mt-3 h-[3px] rounded-full opacity-25" style={{ background: TONE[b.band].dot }} />
              </div>
            ))}
          </div>
          <div className="relative -mt-[3px] h-[3px] pointer-events-none">
            <div ref={fillRef} className="absolute inset-0 rounded-full bg-ng-offwhite/70 origin-left" style={{ transform: "scaleX(0)" }} />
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
          className="group/track flex w-max py-4 pl-6 sm:pl-10 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] pr-6 sm:pr-10 will-change-transform"
        >
          {ALL.map((l) => {
            const t = TONE[l.band];
            return (
              <article
                key={l.n}
                className={`group/card relative isolate overflow-hidden snap-start shrink-0 w-[80vw] sm:w-[360px] lg:w-[370px] mr-4 lg:mr-5 rounded-card p-3 flex flex-col min-h-[400px] lg:min-h-0 lg:h-[min(400px,50vh)] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.6)] transition-[transform,box-shadow,opacity] duration-300 ease-out lg:group-hover/track:opacity-60 lg:hover:!opacity-100 hover:-translate-y-2.5 hover:shadow-[0_40px_70px_-26px_rgba(0,0,0,0.85)]`}
                style={
                  {
                    background: t.card,
                    color: t.ink,
                    // Answer panel colours on hover: cream on the orange cards, orange on the rest.
                    "--hp": l.band === "Measurement" ? "#FFFDF2" : "#FF4B00",
                    "--hp-ink": l.band === "Measurement" ? "#1F1F1F" : "#FFFDF2",
                    "--hp-label": l.band === "Measurement" ? "#FF4B00" : "#1F1F1F",
                  } as React.CSSProperties
                }
              >
                <Watermark tone={l.band === "Measurement" ? "onOrange" : "onLight"} className="right-[-0.75rem] top-14">
                  {l.n}
                </Watermark>
                <div className="px-3 pt-2 flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-ng-offwhite"
                    style={{ background: t.chip }}
                  >
                    {l.band}
                  </span>
                  <span className="font-display font-extrabold text-3xl leading-none opacity-90 transition-transform duration-300 group-hover/card:-rotate-6 group-hover/card:scale-110">{l.n}</span>
                </div>
                <p className="px-3 mt-6 text-2xl font-extrabold leading-[1.15] tracking-tight">{l.quote}</p>
                <p className="px-3 mt-4 text-sm leading-relaxed" style={{ color: t.muted }}>
                  {l.what}
                </p>
                {/* Answer panel inset at the bottom, same system as the testimonial cards */}
                <div className="mt-auto rounded-panel bg-ng-charcoal text-ng-offwhite px-4 py-4 transition-colors duration-300 group-hover/card:bg-[var(--hp)] group-hover/card:text-[var(--hp-ink)]">
                  <span className="block text-xs font-bold uppercase tracking-[0.18em] text-ng-orange mb-1.5 transition-colors duration-300 group-hover/card:text-[var(--hp-label)]">Our written answer</span>
                  <p className="text-sm sm:text-base font-semibold leading-snug">{l.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
