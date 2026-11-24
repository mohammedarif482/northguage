"use client";

import { useState, type ReactNode } from "react";
import { Plus, Minus } from "lucide-react";
import { Hi } from "./ui";

export type FaqItem = { q: string; a: ReactNode };

export default function FAQ({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" data-marker className="py-24 sm:py-36 bg-ng-offwhite hairline-b">
      <div className="max-w-4xl mx-auto px-6 sm:px-10">
        <div className="pb-10 hairline-b mb-6 sm:mb-10">
          <p className="font-serif italic text-xl sm:text-2xl text-ng-orange-ink leading-none mb-3">Before you ask</p>
          <h2 className="text-5xl sm:text-7xl text-ng-charcoal font-display font-extrabold uppercase tracking-tight leading-[0.9]">
            Fair <Hi>questions.</Hi>
          </h2>
        </div>

        <div className="divide-y divide-ng-charcoal/15">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const id = `faq-${idx}`;
            return (
              <div key={faq.q}>
                {/* Padding lives on the button so the whole row is the tap target. */}
                <button
                  type="button"
                  id={`${id}-q`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-7 text-left flex items-start justify-between gap-6 group"
                  aria-expanded={isOpen}
                  aria-controls={id}
                >
                  <div className="flex items-start gap-4">
                    <span className="font-serif italic text-xl leading-none text-ng-orange-ink pt-1 w-7 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg sm:text-2xl font-extrabold text-ng-charcoal group-hover:text-ng-orange-ink transition-colors leading-snug">
                      {faq.q}
                    </span>
                  </div>
                  <div className="pt-1 text-ng-charcoal/60 group-hover:text-ng-orange-ink transition-colors">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>

                {/* Always in the DOM (aria-controls has a target); height animates via grid rows. */}
                <div
                  id={id}
                  role="region"
                  aria-labelledby={`${id}-q`}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-7 -mt-3 pl-11 pr-6 text-base text-ng-charcoal/80 leading-relaxed">{faq.a}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
