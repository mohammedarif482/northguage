"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SHOW_SAMPLES } from "@/lib/content";
import { findVisible } from "@/lib/dom";
import { SectionHead } from "../ui";
import { OPEN_CASE } from "../media/FeaturedCase";

/** Case studies for three clients: figures, phases and quotes as supplied by NorthGauge, Dec 2026. Amounts are in rupees (L = lakh). */
const METRICS = ["Monthly ad spend", "Return on ad spend", "Revenue after returns", "Profit margin after ads", "Cost to get a new customer (CAC)"] as const;

const Slot = ({ children }: { children: string }) => <span className="ng-slot">{children}</span>;

type Client = {
  name: string;
  logo: { src: string; width: number; height: number; size: string };
  category: string;
  sticker: string;
  /** Before and after per metric, from the client's own exports. Missing ones show as slots in draft, and not at all at launch. */
  rows?: Partial<Record<(typeof METRICS)[number], [string, string]>>;
  /** Only with that person's written OK. */
  quote?: { text: string; by: string };
  phases: string[][];
};

const CLIENTS: Client[] = [
  {
    name: "Cureveda",
    logo: { src: "/logos/trimmed/cureveda.webp", width: 640, height: 150, size: "h-9 sm:h-10" },
    category: "Supplements",
    sticker: "bg-ng-orange text-ng-offwhite shadow-none",
    rows: {
      "Monthly ad spend": ["₹29L", "₹71L"],
      "Return on ad spend": ["1.41x", "2.9x"],
      "Revenue after returns": ["₹37.6L", "₹1.94 Cr"],
      "Profit margin after ads": ["−4%", "+24%"],
      "Cost to get a new customer (CAC)": ["₹708", "₹378"],
    },
    quote: { text: "Our investors and our new customers are both happier than ever.", by: "Rohit Bharadwaj, Growth Lead, Cureveda" },
    phases: [
      ["Fix", "Fixed tracking and switched off every campaign losing money."],
      // Client copy said "Needle OS" here and in Scale; the product is Hook OS (to confirm).
      ["Test", "Mined reviews, surveys and support chats for the exact words customers used, then ran them through Hook OS to build new ad angles."],
      ["Scale", "Scaled the winners while Hook OS fed in fresh creative every week, keeping CAC steady as spend more than doubled."],
      ["Subscribe", "Launched subscribe-and-save with WhatsApp refill reminders, turning one-time buyers into monthly revenue."],
    ],
  },
  {
    name: "Dermatouch",
    logo: { src: "/logos/trimmed/dermatouch.webp", width: 640, height: 244, size: "h-12 sm:h-14" },
    category: "Skincare",
    sticker: "bg-ng-sun text-ng-charcoal shadow-none",
    rows: {
      "Monthly ad spend": ["₹110L", "₹230L"],
      "Return on ad spend": ["1.20x", "2.56x"],
      "Revenue after returns": ["₹121.4L", "₹565.3L"],
      "Profit margin after ads": ["-31%", "19%"],
      "Cost to get a new customer (CAC)": ["₹445", "₹270"],
    },
    quote: { text: "It feels less like working with an agency and more like having a growth team in-house.", by: "Hrishant Aswani, VP Marketing" },
    phases: [
      ["Foundation", "Gave every campaign one clear job: acquire, retarget or test."],
      ["Prove", "Built a weekly creative pipeline to find the hooks that turned scrollers into buyers."],
      ["Scale", "Raised budgets in steps, so cost per purchase kept falling as spend grew."],
      ["Expand", "Turned first-time buyers into repeat customers, so each new rupee earned more."],
    ],
  },
  {
    name: "Zavya",
    logo: { src: "/logos/trimmed/zavya.webp", width: 640, height: 218, size: "h-10 sm:h-12" },
    category: "Jewellery",
    sticker: "bg-ng-lilac text-ng-charcoal shadow-none",
    rows: {
      "Monthly ad spend": ["₹16L", "₹44L"],
      "Return on ad spend": ["1.69x", "3.52x"],
      "Revenue after returns": ["₹23.8L", "₹144.1L"],
      "Profit margin after ads": ["-12%", "28%"],
      "Cost to get a new customer (CAC)": ["₹1,614", "₹776"],
    },
    quote: { text: "They understand our customer as well as we do, sometimes better.", by: "Riddhiman Dawar, Sales & Marketing" },
    phases: [
      ["Foundation", "Reset the account so every rupee went to campaigns built to sell."],
      ["Prove", "Found the designs and stories that made people buy jewellery straight from a scroll."],
      ["Scale", "Put more money behind the bestsellers while each sale got cheaper."],
      ["Expand", "Built campaigns around gifting and occasions to reach buyers beyond self-purchase."],
    ],
  },
];

/** Shared by the home page (#work) and the media buying page (#cases). */
export default function ClientWork({ id = "work", eyebrow, images }: { id?: string; eyebrow?: string; /** Before and after dashboard images per client name. Shown live, always with the "recreated" label. */ images?: Record<string, readonly [string, string]> }) {
  const [active, setActive] = useState(0);
  /** Screenshot showing: 0 before, 1 after. Shared, so it holds while moving between clients. */
  const [shot, setShot] = useState<0 | 1>(1);
  useEffect(() => {
    const open = (e: Event) => {
      const i = CLIENTS.findIndex((c) => c.name === (e as CustomEvent<string>).detail);
      if (i >= 0) setActive(i);
    };
    window.addEventListener(OPEN_CASE, open);
    return () => window.removeEventListener(OPEN_CASE, open);
  }, []);
  /** Moves one case back or forward, wrapping at the ends, and keeps its tab in view on narrow screens. */
  const step = (by: 1 | -1) => {
    const next = (active + by + CLIENTS.length) % CLIENTS.length;
    setActive(next);
    const tab = findVisible(`#${id}-tab-${next}`);
    const list = tab?.parentElement;
    if (tab && list) list.scrollBy({ left: tab.getBoundingClientRect().left - list.getBoundingClientRect().left - 24, behavior: "smooth" });
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : CLIENTS.length - 1)) % CLIENTS.length;
    setActive(next);
    findVisible(`#${id}-tab-${next}`)?.focus();
  };

  return (
    <section id={id} data-marker className="relative bg-ng-offwhite py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHead
          eyebrow={eyebrow ?? (SHOW_SAMPLES ? "Proof in P&L" : "The work")}
          title={SHOW_SAMPLES ? "What results can I expect?" : "What we changed, phase by phase."}
          body={SHOW_SAMPLES ? "Numbers founders actually care about: ad spend, ROAS, revenue, margin and CAC, before and after, with exactly what we changed." : "Three categories, the same four phases, and different work in each."}
          className="mb-10 sm:mb-12"
        />
        <div className="mb-5 flex items-center gap-3">
          <div role="tablist" aria-label="Case studies by client" className="flex min-w-0 flex-1 gap-2 overflow-x-auto no-scrollbar -ml-6 pl-6 sm:ml-0 sm:pl-0" onKeyDown={onKey}>
            {CLIENTS.map((c, i) => (
              <button
                key={c.name}
                id={`${id}-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={active === i}
                aria-controls={`${id}-panel-${i}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                className={`shrink-0 min-h-11 px-5 rounded-full text-xs font-bold uppercase tracking-wider border transition-colors ${
                  active === i ? "bg-ng-charcoal text-ng-offwhite border-ng-charcoal" : "bg-white border-ng-charcoal/15 hover:border-ng-charcoal/35"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
          <div className="flex shrink-0 gap-2">
            {([[-1, "Previous case study", "M19 12H5m6-6-6 6 6 6"], [1, "Next case study", "M5 12h14m-6-6 6 6-6 6"]] as const).map(([by, label, d]) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => step(by)}
                className="grid size-11 place-items-center rounded-full border border-ng-charcoal/15 bg-white transition-colors hover:border-ng-charcoal hover:bg-ng-charcoal hover:text-ng-offwhite"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={d} />
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* Panels share one grid cell, so the section keeps its height when the tab changes. */}
        <div className="grid">
          {CLIENTS.map((c, i) => {
            const shots = images?.[c.name];
            const side = SHOW_SAMPLES || !!c.rows;
            return (
              <div
                key={c.name}
                id={`${id}-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`${id}-tab-${i}`}
                tabIndex={active === i ? 0 : -1}
                inert={active !== i}
                className={`[grid-area:1/1] min-w-0 flex flex-col rounded-card bg-ng-cream p-5 sm:p-8 transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0 invisible"}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="h-14 flex items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.logo.src} alt={c.name} width={c.logo.width} height={c.logo.height} loading="lazy" decoding="async" className={`${c.logo.size} w-auto max-w-full object-contain object-left`} />
                  </h3>
                  <span className={`ng-sticker shrink-0 ${c.sticker}`}>{c.category}</span>
                </div>

                <div className={`mt-4 grid flex-1 grid-cols-1 gap-6 lg:gap-10 ${side ? "lg:grid-cols-12" : ""}`}>
                  {side && (
                    <div className="lg:col-span-5">
                      {(SHOW_SAMPLES || c.rows) && (
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="text-xs font-bold uppercase tracking-[0.12em] text-ng-charcoal/75">
                              <th scope="col"><span className="sr-only">Metric</span></th>
                              <th scope="col" className="py-2 text-right">Before</th>
                              <th scope="col" className="py-2 pl-4 text-right">After</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-ng-charcoal/10 border-y border-ng-charcoal/10">
                            {METRICS.filter((m) => SHOW_SAMPLES || c.rows?.[m]).map((m) => (
                              <tr key={m}>
                                <th scope="row" className="py-2.5 text-left font-semibold text-ng-charcoal/80">{m}</th>
                                <td className="py-2.5 text-right font-bold tabular-nums">{c.rows?.[m]?.[0] ?? <Slot>[X]</Slot>}</td>
                                <td className="py-2.5 pl-4 text-right font-extrabold text-ng-orange-ink tabular-nums">{c.rows?.[m]?.[1] ?? <Slot>[X]</Slot>}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  )}
                {shots && (
                  <div className="overflow-hidden lg:col-span-7 self-start rounded-2xl border border-ng-charcoal/10 bg-white">
                    <div className="flex items-center justify-between gap-2 p-2">
                      <div role="group" aria-label={`${c.name} recreated dashboard`} className="flex rounded-full bg-ng-cream p-1">
                        {(["Before", "After"] as const).map((when, k) => (
                          <button
                            key={when}
                            type="button"
                            aria-pressed={shot === k}
                            onClick={() => setShot(k as 0 | 1)}
                            className={`min-h-11 rounded-full px-4 sm:px-5 text-xs font-bold uppercase tracking-wider transition-colors ${shot === k ? "bg-ng-charcoal text-ng-offwhite" : "text-ng-charcoal/75 hover:text-ng-charcoal"}`}
                          >
                            {when}
                          </button>
                        ))}
                      </div>
                      <span className="pr-2 text-right text-xs font-bold leading-snug text-ng-charcoal/80">Recreated for illustration, not an actual screenshot</span>
                    </div>
                    {/* No link to the full-size file: opened on its own, the image would lose the label above. */}
                    <div role="img" aria-label={`${c.name}, ${shot ? "after" : "before"}: recreated ads dashboard, for illustration`} className="relative block aspect-[2.1/1] lg:aspect-[2.5/1]">
                      {shots.map((src, k) => (
                        <Image key={src} src={src} alt="" fill sizes="(min-width: 1024px) 650px, 100vw" className={`object-contain transition-opacity duration-300 ${shot === k ? "opacity-100" : "opacity-0"}`} />
                      ))}
                    </div>
                  </div>
                )}
                  <div className={`flex flex-col ${side ? (shots ? "lg:col-span-12" : "lg:col-span-7") : ""}`}>
                    <p className="pb-2 text-xs font-bold uppercase tracking-[0.18em] text-ng-orange-ink">What we changed</p>
                    <dl className={`grid flex-1 grid-cols-2 gap-3 ${shots ? "lg:grid-cols-4" : ""}`}>
                      {c.phases.map(([phase, line]) => (
                        <div key={phase} className="rounded-2xl bg-ng-offwhite p-4 sm:p-5">
                          <dt className="text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-ng-charcoal/75">{phase}</dt>
                          <dd className="mt-1.5 text-sm sm:text-base font-semibold leading-snug">{line}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                {(SHOW_SAMPLES || c.quote) && (
                  <figure className="mt-6 sm:mt-8 flex flex-col gap-5 rounded-2xl bg-ng-charcoal p-6 text-ng-offwhite sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
                    <blockquote className="flex gap-4 sm:gap-5">
                      <svg aria-hidden="true" viewBox="0 0 32 24" className="mt-1.5 h-6 w-8 shrink-0 text-ng-orange sm:h-7 sm:w-9" fill="currentColor">
                        <path d="M0 24V13C0 5.5 4 1 12 0v5C8.500 5.800 7 8 7 11h6v13ZM18 24V13C18 5.500 22 1 30 0v5c-3.500.800-5 3-5 6h6v13Z" />
                      </svg>
                      <p className="max-w-3xl text-balance text-xl font-extrabold leading-snug sm:text-2xl lg:text-3xl">{c.quote?.text ?? <Slot>[quote, awaiting client]</Slot>}</p>
                    </blockquote>
                    <figcaption className="pl-12 sm:pl-14 lg:shrink-0 lg:border-l lg:border-ng-offwhite/20 lg:pl-8">
                      {c.quote ? (
                        <>
                          <span className="block font-extrabold">{c.quote.by.split(", ")[0]}</span>
                          <span className="block text-sm font-semibold text-ng-offwhite/75">{c.quote.by.split(", ").slice(1).join(", ")}</span>
                        </>
                      ) : (
                        <Slot>[Name, role]</Slot>
                      )}
                    </figcaption>
                  </figure>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
