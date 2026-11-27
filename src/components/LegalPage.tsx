import type { ReactNode } from "react";
import SiteShell from "./SiteShell";
import { Hi } from "./ui";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Shared layout for the privacy policy and terms: title block, contents list, numbered sections. */
export default function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <SiteShell
      page="other"
      footerHeading={
        <>
          Still guessing?
          <br />
          <Hi>Find the leak.</Hi>
        </>
      }
    >
      <section id="top" className="bg-ng-cream hairline-b pt-40 sm:pt-48 pb-16 sm:pb-20">
        <div className="max-w-5xl mx-auto px-6 sm:px-10">
          <p className="font-serif italic text-xl sm:text-2xl text-ng-orange-ink leading-none mb-4">{eyebrow}</p>
          <h1 className="font-display font-extrabold uppercase tracking-tight leading-[0.92] text-5xl sm:text-7xl text-ng-charcoal">
            {title}
          </h1>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-ng-charcoal/70">Last updated {updated}</p>
        </div>
      </section>

      <section className="bg-ng-offwhite py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <nav aria-label="On this page" className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-ng-charcoal/70 mb-4">On this page</p>
              <ol className="space-y-1 text-sm font-semibold">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="flex gap-3 py-1.5 text-ng-charcoal/80 hover:text-ng-orange-ink">
                      <span className="font-serif italic text-ng-orange-ink w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="lg:col-span-8 text-base leading-relaxed text-ng-charcoal/85">
            <div className="text-lg font-medium text-ng-charcoal [&_a]:underline [&_a]:underline-offset-4 [&_a]:text-ng-orange-ink">
              {intro}
            </div>
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 mt-12 pt-10 border-t border-ng-charcoal/12">
                <h2 className="flex items-baseline gap-4 font-display font-extrabold uppercase tracking-tight text-2xl sm:text-3xl text-ng-charcoal">
                  <span className="font-serif italic normal-case font-normal text-xl text-ng-orange-ink">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                <div className="mt-5 space-y-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-ng-charcoal [&_a]:underline [&_a]:underline-offset-4 [&_a]:text-ng-orange-ink">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
