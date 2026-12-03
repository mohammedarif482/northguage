"use client";

import type { CSSProperties, ReactNode } from "react";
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
  Measurement: { card: "#FF4B00", ink: "#FFFDF2", muted: "#FFFDF2", chip: "#1F1F1F", dot: "#FF4B00" },
  "Creative and scale": { card: "#FFC83D", ink: "#1F1F1F", muted: "rgba(31,31,31,0.85)", chip: "#1F1F1F", dot: "#FFC83D" },
  Retention: { card: "#B9A6FF", ink: "#1F1F1F", muted: "rgba(31,31,31,0.85)", chip: "#1F1F1F", dot: "#B9A6FF" },
  "The agency itself": { card: "#FCF5CD", ink: "#1F1F1F", muted: "rgba(31,31,31,0.85)", chip: "#1F1F1F", dot: "#FCF5CD" },
};

/** Running number of each band's first leak, for the "01–03" range beside its label. */
const STARTS = BANDS.reduce<number[]>((acc, b, i) => [...acc, i === 0 ? 0 : acc[i - 1] + BANDS[i - 1].leaks.length], []);

function LeakCard({ l, band }: { l: Leak; band: string }) {
  const t = TONE[band];
  const measure = band === "Measurement";
  return (
    <article
      className="group/card relative isolate overflow-hidden rounded-card p-3 flex flex-col h-full shrink-0 w-[82vw] snap-start sm:w-auto shadow-[0_24px_50px_-24px_rgba(0,0,0,0.6)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_40px_70px_-26px_rgba(0,0,0,0.85)] motion-reduce:transform-none"
      style={
        {
          background: t.card,
          color: t.ink,
          // Answer panel colours on hover: cream on the orange cards, orange on the rest.
          "--hp": measure ? "#FFFDF2" : "#FF4B00",
          "--hp-ink": measure ? "#1F1F1F" : "#FFFDF2",
          "--hp-label": measure ? "#FF4B00" : "#1F1F1F",
        } as CSSProperties
      }
    >
      <Watermark tone={measure ? "onOrange" : "onLight"} className="right-[-0.75rem] top-10">
        {l.n}
      </Watermark>
      <span className="px-3 pt-2 font-display font-extrabold text-3xl leading-none opacity-90 transition-transform duration-300 group-hover/card:-rotate-6 group-hover/card:scale-110 self-end">
        {l.n}
      </span>
      <p className="px-3 mt-3 text-xl sm:text-2xl font-extrabold leading-[1.15] tracking-tight">{l.quote}</p>
      <p className="px-3 mt-3 mb-5 text-sm leading-relaxed" style={{ color: t.muted }}>
        {l.what}
      </p>
      {/* Answer panel inset at the bottom, same system as the testimonial cards */}
      <div className="mt-auto rounded-panel bg-ng-charcoal text-ng-offwhite px-4 py-4 transition-colors duration-300 group-hover/card:bg-[var(--hp)] group-hover/card:text-[var(--hp-ink)]">
        <span className="block text-xs font-bold uppercase tracking-[0.18em] text-ng-orange mb-1.5 transition-colors duration-300 group-hover/card:text-[var(--hp-label)]">
          Our written answer
        </span>
        <p className="text-sm sm:text-base font-semibold leading-snug">{l.answer}</p>
      </div>
    </article>
  );
}


/** "Ten leaks": grouped by band in normal page flow. No pinning or scroll-jacking, so the page never stops. */
export default function TenLeaks() {
  return (
    <section id="leaks" data-marker className="relative bg-ng-charcoal text-ng-offwhite py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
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

        <div className="mt-12 sm:mt-16 space-y-12 sm:space-y-14">
          {BANDS.map((b, bi) => {
            const from = STARTS[bi] + 1;
            const to = STARTS[bi] + b.leaks.length;
            const pad = (n: number) => String(n).padStart(2, "0");
            return (
              <div key={b.band} className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 pt-6 border-t border-ng-offwhite/12">
                {/* Band label */}
                <div className="lg:col-span-3">
                  <span className="flex items-center gap-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: TONE[b.band].dot }} />
                    {b.band}
                  </span>
                  <span className="mt-2 block font-serif italic text-ng-offwhite/55 text-lg">
                    {pad(from)}&ndash;{pad(to)}
                  </span>
                </div>
                {/* Its leaks */}
                {/* Phones: each band is a swipeable row, so ten cards don't stack into one long scroll. Tablet up: grid. */}
                <div className="lg:col-span-9 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 no-scrollbar -mx-6 px-6 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 sm:overflow-visible xl:grid-cols-3 lg:gap-5">
                  {b.leaks.map((l) => (
                    <LeakCard key={l.n} l={l} band={b.band} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
