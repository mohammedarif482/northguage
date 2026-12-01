import { EXISTING_BRANDS, LOGOS, SHOW_SAMPLES, STATS, type BrandLogo } from "@/lib/content";
import { D } from "./ui";

function Cell({ brand, duplicate }: { brand: BrandLogo; duplicate: boolean }) {
  const base = "shrink-0 h-20 sm:h-24 w-44 sm:w-52 mx-2 rounded-2xl flex items-center justify-center bg-ng-offwhite";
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
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition"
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

/** "Brands we've grown since 2022": 3 rows scrolling sideways in alternate directions, pausing on hover. */
export default function LogoRows({ stats = false }: { stats?: boolean }) {
  const anim = ["animate-marquee-slow", "animate-marquee-rev", "animate-marquee-slower"];
  // Short list: each row repeats the same names from a different start so it fills wide screens. Repeats are
  // hidden from screen readers, and the durations keep the original scroll speed.
  const rows: BrandLogo[][] = SHOW_SAMPLES
    ? LOGOS
    : [0, 2, 4].map((start) => Array.from({ length: EXISTING_BRANDS.length * 3 }, (_, k) => ({ name: EXISTING_BRANDS[(k + start) % EXISTING_BRANDS.length] })));
  return (
    <section id="brands" className="relative bg-ng-cream py-20 sm:py-28 overflow-hidden">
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
        {rows.map((row, i) => (
          <div key={i} className="ng-logo-row overflow-hidden">
            <div className={anim[i % 3]} style={SHOW_SAMPLES ? undefined : { animationDuration: ["65s", "76s", "97s"][i] }}>
              {[...row, ...row].map((n, j) => (
                <Cell key={j} brand={n} duplicate={j >= row.length || (!SHOW_SAMPLES && (i > 0 || j >= EXISTING_BRANDS.length))} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {SHOW_SAMPLES && stats && (
        <div className="max-w-7xl mx-auto px-6 sm:px-10 mt-14 sm:mt-20">
          <dl className="grid grid-cols-2 lg:grid-cols-4 border-t border-ng-charcoal/12">
            {[
              { v: STATS.brandsGrown, l: "Brands grown" },
              { v: STATS.adSpend, l: "Ad spend managed" },
              { v: STATS.creativesShipped, l: "Creatives shipped and tested" },
              { v: STATS.agenciesReplaced, l: "Agencies replaced" },
            ].map((s, i) => (
              <div
                key={s.l}
                className={`pt-8 pb-2 pr-4 ${i % 2 === 1 ? "pl-6 border-l border-ng-charcoal/12" : ""} ${i === 2 ? "lg:pl-6 lg:border-l lg:border-ng-charcoal/12" : ""}`}
              >
                <dd className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl text-ng-orange tracking-tight leading-none">
                  <D v={s.v} />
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
