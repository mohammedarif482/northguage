import { LOGOS, SHOW_SAMPLES, STATS, type BrandLogo } from "@/lib/content";
import { Fill } from "./ui";

function Cell({ brand, duplicate }: { brand: BrandLogo; duplicate: boolean }) {
  const base = "shrink-0 h-[4.5rem] sm:h-[5.5rem] w-40 sm:w-48 mx-1.5 sm:mx-2 rounded-2xl flex items-center justify-center bg-ng-offwhite";
  if (brand.src) {
    return (
      <div className={`${base} overflow-hidden`} aria-hidden={duplicate || undefined}>
        {/* The artwork carries its own padding. brightness-75 keeps pale logos readable in greyscale. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={brand.src}
          alt={duplicate ? "" : brand.name}
          width={640}
          height={293}
          // Not lazy: cells slide in via CSS transform inside an overflow-hidden row, and browsers often never
          // trigger lazy loads there, leaving blank cards. The files are ~10KB each and shared by the duplicates.
          decoding="async"
          className="w-[84%] h-[84%] object-contain grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition"
        />
      </div>
    );
  }
  return (
    <div className={`${base} px-4`} aria-hidden={duplicate || undefined}>
      <span className="text-base sm:text-lg font-extrabold tracking-[0.18em] uppercase text-ng-muted hover:text-ng-charcoal transition-colors text-center leading-tight">
        {brand.name}
      </span>
    </div>
  );
}

/** Only brands with artwork, shared evenly across three rows. Text-only names appear once they get a `src`. */
const SHOWN = LOGOS.flat().filter((b) => b.src);
const PER_ROW = Math.ceil(SHOWN.length / 3);
const ROWS = [0, 1, 2].map((i) => SHOWN.slice(i * PER_ROW, (i + 1) * PER_ROW));

/** "Brands we've grown since 2022": 3 rows scrolling sideways in alternate directions, pausing on hover. */
/** `compact`: tighter spacing where it follows another cream section with no ribbon crossing into it (Hook OS). */
export default function LogoRows({ stats = false, compact = false }: { stats?: boolean; compact?: boolean }) {
  const anim = ["animate-marquee-slow", "animate-marquee-rev", "animate-marquee-slower"];
  return (
    <section id="brands" className={`relative bg-ng-cream overflow-hidden ${compact ? "py-0" : "py-20 sm:py-28"}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-14">
        <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl tracking-tight leading-[0.92]">
          Brands we&rsquo;ve grown <span className="text-ng-orange">since 2022</span>
        </h2>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-ng-charcoal/70">Backed by ISB · I-Venture Immersive</p>
      </div>

      <div
        className="space-y-3"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        {ROWS.map((row, i) => (
          <div key={i} className="ng-logo-row overflow-hidden">
            <div className={anim[i % 3]} style={{ animationDuration: ["67s", "78s", "100s"][i] }}>
              {[...row, ...row, ...row, ...row].map((n, j) => (
                <Cell key={j} brand={n} duplicate={j >= row.length} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {SHOW_SAMPLES && stats && (
        <div className="max-w-7xl mx-auto px-6 sm:px-10 mt-14 sm:mt-20">
          {/* Four equal, centred cells: dividers between columns only, no ragged top rule. */}
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 [&>div]:border-ng-charcoal/12">
            {[
              { v: STATS.brandsGrown, l: "Brands grown" },
              { v: STATS.adSpend, l: "Ad spend managed" },
              { v: STATS.creativesShipped, l: "Creatives tested" },
              { v: STATS.agenciesReplaced, l: "Agencies replaced" },
            ].map((s, i) => (
              <div key={s.l} className={`px-4 py-2 text-center ${i % 2 === 1 ? "border-l" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
                <dd className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl text-ng-orange tracking-tight leading-none whitespace-nowrap">
                  <Fill text={s.v} />
                </dd>
                <dt className="mt-3 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-ng-charcoal/75">{s.l}</dt>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}
