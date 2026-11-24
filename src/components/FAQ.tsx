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
          <p className="font-serif italic text-xl sm:text-2xl text-ng-orange leading-none mb-3">Before you ask</p>
          <h2 className="text-5xl sm:text-7xl text-ng-charcoal font-display font-extrabold uppercase tracking-tight leading-[0.9]">
            Fair <Hi>questions.</Hi>
          </h2>
        </div>

        <div className="divide-y divide-ng-charcoal/15">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const id = `faq-${idx}`;
            return (
              <div key={faq.q} className="py-7">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left flex items-start justify-between gap-6 group"
                  aria-expanded={isOpen}
                  aria-controls={id}
                >
                  <div className="flex items-start gap-4">
                    <span className="font-serif italic text-xl leading-none text-ng-orange-ink pt-1 w-7 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg sm:text-2xl font-extrabold text-ng-charcoal group-hover:text-ng-orange transition-colors leading-snug">
                      {faq.q}
                    </span>
                  </div>
                  <div className="pt-1 text-ng-charcoal/60 group-hover:text-ng-orange transition-colors">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>

                {isOpen && (
                  <div id={id} className="pt-4 pl-9 pr-6 text-base text-ng-charcoal/80 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
