"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { heroEntrance } from "@/lib/hero";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import { HERO_ADS, SHOW_SAMPLES, SPEND_BANDS, STATS } from "@/lib/content";
import { useSplashDone } from "../SiteShell";
import AdLightbox from "../AdLightbox";
import Media from "../Media";
import { D, FitButton, IsbBadge, Polaroid, R, SmartLink, Ticks } from "../ui";

/** Service stickers tucked against the headline lines, as in v1. `rot` is the resting tilt in degrees. */
const pills = [
  // Each pill its own sticker colour (sun, lilac, orange) so they stand apart from the charcoal buttons. hover = a shade deeper.
  { label: "Ads", href: "/media-buying", pos: "lg:-top-9 lg:right-[-9%]", rot: -3.5, bg: "#FFC83D", hover: "#FFB80F", ink: "#1F1F1F" },
  { label: "Creative", href: "/hook-os", pos: "lg:top-[44%] lg:left-[-19%]", rot: 3, bg: "#B9A6FF", hover: "#A690FF", ink: "#1F1F1F" },
  { label: "Retention", href: "/media-buying#retention", pos: "lg:bottom-[-7%] lg:right-[-19%]", rot: -2.5, bg: "#FF4B00", hover: "#E04200", ink: "#FFFDF2" },
];

const tileTones = ["orange", "charcoal", "sun", "lilac"] as const;

export default function Hero() {
  const ready = useSplashDone();
  const rootRef = useRef<HTMLElement>(null);
  const [openAd, setOpenAd] = useState<number | null>(null);

  useEffect(() => {
    if (!ready || !rootRef.current) return;
    return heroEntrance(rootRef.current);
  }, [ready]);

  // v1 sticker behaviour on desktop: a gentle idle bob, a magnetic lift on hover (straightens, grows,
  // goes black and follows the cursor a little) and an elastic snap back. Off for touch and reduced motion.
  useEffect(() => {
    const root = rootRef.current;
    if (!ready || !root || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (hover: hover)", () => {
      const els = Array.from(root.querySelectorAll<HTMLElement>("[data-hero-pill]"));
      const cleanups = els.map((el, i) => {
        const base = Number(el.dataset.rot ?? 0);
        // The resting tilt is a CSS `rotate`, so GSAP's rotation here is an offset from it.
        const float = gsap.to(el, {
          y: i % 2 === 0 ? -4 : 4,
          rotation: i % 2 === 0 ? 1 : -1,
          duration: 2.2 + i * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.4 + i * 0.25,
        });
        const enter = () => {
          float.pause();
          gsap.to(el, {
            scale: 1.14,
            rotation: -base,
            boxShadow: "0 22px 48px rgba(0, 0, 0, 0.4), 0 6px 14px rgba(0, 0, 0, 0.18)",
            duration: 0.35,
            ease: "back.out(2.2)",
            overwrite: "auto",
          });
        };
        const move = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          gsap.to(el, {
            x: (e.clientX - (r.left + r.width / 2)) * 0.32,
            y: (e.clientY - (r.top + r.height / 2)) * 0.32,
            duration: 0.25,
            ease: "power2.out",
            overwrite: "auto",
          });
        };
        const leave = () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            boxShadow: "0 14px 32px rgba(0, 0, 0, 0.28), 0 4px 10px rgba(0, 0, 0, 0.16)",
            duration: 0.7,
            ease: "elastic.out(1.1, 0.4)",
            onComplete: () => {
              float.restart(true);
            },
          });
        };
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseleave", leave);
        return () => {
          el.removeEventListener("mouseenter", enter);
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", leave);
          float.kill();
          gsap.set(el, { clearProps: "x,y,scale,rotation,backgroundColor,boxShadow" });
        };
      });
      return () => cleanups.forEach((c) => c());
    });
    return () => mm.revert();
  }, [ready]);

  return (
    <section
      ref={rootRef}
      id="top"
      data-marker
      className="relative pt-36 sm:pt-44 pb-32 sm:pb-44 lg:pb-52 bg-ng-cream hairline-b overflow-hidden"
    >
      {/* Orange loops, left and right */}
      <div
        data-hero-anim
        data-hero-loop
        aria-hidden="true"
        className="ng-loop-left absolute -left-16 sm:-left-28 lg:-left-32 top-[2%] sm:top-[14%] w-36 sm:w-[22rem] lg:w-[26rem] h-[260px] sm:h-[940px] lg:h-[1080px] pointer-events-none z-0"
      >
        <svg viewBox="0 0 229 599" fill="none" className="w-full h-full">
          <path
            d="M33.502 584.112C104.502 557.112 147.911 474.964 143.002 393.612C139.502 335.612 106.002 281.612 59.0025 252.612C7.82072 221.032 -4.20053 385.572 52.5031 405.612C140.218 436.612 225.002 369.112 212.002 252.612C208.376 220.111 192.539 178.612 152.002 121.612C117.866 73.6124 42.0029 11.6124 42.0029 11.6124"
            stroke="#FF4B00"
            strokeWidth="24"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div
        data-hero-anim
        data-hero-loop
        aria-hidden="true"
        className="ng-loop-right absolute -right-24 sm:-right-48 lg:-right-56 bottom-[30%] sm:bottom-auto sm:top-[10%] w-52 sm:w-[32rem] lg:w-[38rem] h-[280px] sm:h-[700px] lg:h-[820px] pointer-events-none z-0"
      >
        <svg viewBox="0 0 354 487" fill="none" className="w-full h-full">
          <path
            d="M250.687 12.2982C192.69 52.7982 114.69 199.814 245.687 315.798C376.684 431.783 364.19 140.889 235.187 83.2982C153.19 46.6926 54.8365 106.798 30.1893 172.298C-59.5565 410.798 277.687 471.798 277.687 471.798"
            stroke="#FF4B00"
            strokeWidth="24"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 w-full relative z-10 text-center flex flex-col items-center">
        <p data-hero-anim data-hero-fade className="font-serif italic text-xl sm:text-2xl text-ng-charcoal/80 leading-tight mb-4 sm:mb-6">
          For D2C brands spending <R india={SPEND_BANDS.india.fitFrom} global={SPEND_BANDS.global.fitFrom} /> a month
        </p>

        <div className="relative inline-block max-w-full">
          <h1 className="font-display font-extrabold uppercase tracking-tight sm:tracking-tighter leading-[0.88] text-[2.9rem] sm:text-7xl md:text-8xl lg:text-[length:min(8.4rem,13vh)] xl:text-[length:min(9rem,14vh)]">
            <span className="block overflow-hidden pb-1">
              <span data-hero-anim data-hero-line className="block text-ng-orange will-change-transform">
                Your growth
              </span>
            </span>
            <span className="block overflow-hidden pb-1 mt-1 sm:mt-2">
              <span data-hero-anim data-hero-line className="block text-ng-orange will-change-transform">
                isn&rsquo;t stuck.
              </span>
            </span>
            <span className="block overflow-hidden pb-1 mt-1 sm:mt-2">
              <span data-hero-anim data-hero-line className="block text-ng-charcoal will-change-transform">
                It&rsquo;s leaking.
              </span>
            </span>
          </h1>

          {/* Service stickers: Ads · Creative · Retention */}
          <div className="flex justify-center gap-2 mt-5 lg:mt-0">
            {pills.map((p) => (
              <SmartLink
                key={p.label}
                href={p.href}
                data-hero-anim
                data-hero-pop
                data-hero-pill
                data-rot={p.rot}
                // Colours live in CSS (vars + hover), never in the GSAP tweens, so motion can't repaint them.
                style={{ rotate: `${p.rot}deg`, color: p.ink, "--pill-bg": p.bg, "--pill-hover": p.hover } as CSSProperties}
                className={`hero-sticker-pill [background-color:var(--pill-bg)] hover:[background-color:var(--pill-hover)] transition-colors static lg:absolute min-h-11 lg:min-h-0 gap-1.5 text-sm px-4 lg:text-lg lg:px-6 lg:py-3 ${p.pos}`}
              >
                {p.label}
                {/* Brand hook in the pill's text colour, via mask (same technique as the 404 and Guarantee marks). */}
                <span
                  aria-hidden
                  className="inline-block shrink-0 bg-current w-[9px] h-4 lg:w-[12px] lg:h-[21px]"
                  style={{
                    maskImage: "url(/northgauge-hook.svg)",
                    WebkitMaskImage: "url(/northgauge-hook.svg)",
                    maskSize: "contain",
                    WebkitMaskSize: "contain",
                    maskRepeat: "no-repeat",
                    WebkitMaskRepeat: "no-repeat",
                    maskPosition: "center",
                    WebkitMaskPosition: "center",
                  }}
                />
              </SmartLink>
            ))}
          </div>
        </div>

        <p data-hero-anim data-hero-fade className="mt-6 sm:mt-8 text-base sm:text-lg text-ng-charcoal/80 font-medium leading-relaxed max-w-2xl">
          Most founders think they need more ad spend. They usually have one leak: the gap between ROAS on the dashboard
          and margin in the bank. We find yours in a free P&amp;L audit, then run ads, creative and retention to close it.
        </p>

        <div data-hero-anim data-hero-fade className="mt-7 flex flex-col sm:flex-row items-center gap-3">
          <FitButton where="hero" />
        </div>

        {/* Ads strip (replaces the hero video) */}
        <div className="relative w-full max-w-4xl mt-14 sm:mt-16">
          <span data-hero-anim data-hero-pop className="ng-sticker absolute -top-4 left-2 sm:left-6 z-20 -rotate-6 bg-ng-orange text-ng-offwhite">
            <span
              aria-hidden="true"
              className="inline-block align-[-0.2em] mr-1.5 w-[0.72em] h-[1.25em] bg-current"
              style={{
                maskImage: "url(/northgauge-hook.svg)",
                WebkitMaskImage: "url(/northgauge-hook.svg)",
                maskSize: "contain",
                WebkitMaskSize: "contain",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskPosition: "center",
                WebkitMaskPosition: "center",
              }}
            />
            Ads we&rsquo;ve made
          </span>
          {/* Phones: one swipeable row of readable-size ads, edge to edge. Tablet up: one centred row. */}
          <div className="flex items-end gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-6 px-6 pt-6 pb-4 sm:mx-0 sm:px-0 sm:pt-0 sm:pb-0 sm:overflow-visible sm:justify-center sm:gap-5">
            {HERO_ADS.map((ad, i) => (
              <div
                key={i}
                data-hero-anim
                data-hero-card
                className={`shrink-0 snap-center ${ad.aspect === "9/16" ? "w-[44vw] sm:w-[21%]" : "w-[62vw] sm:w-[26%]"} will-change-transform`}
              >
                <button
                  type="button"
                  onClick={() => setOpenAd(i)}
                  aria-haspopup="dialog"
                  aria-label={`Open full ad: ${ad.alt ?? ad.label}`}
                  className="block w-full text-left cursor-pointer rounded-lg transition-transform duration-300 hover:-translate-y-2 motion-reduce:transform-none"
                >
                  <Polaroid caption={ad.label}>
                    <Media item={ad} tone={tileTones[i]} radius="rounded-md" sizes="(min-width: 1024px) 240px, (min-width: 640px) 25vw, 62vw" />
                  </Polaroid>
                </button>
              </div>
            ))}
          </div>
        </div>

        {openAd !== null && <AdLightbox ad={HERO_ADS[openAd]} onClose={() => setOpenAd(null)} />}

        {/* Proof row */}
        <div data-hero-anim data-hero-fade className="w-full mt-14 sm:mt-16 pt-8 border-t border-ng-charcoal/12">
          <div className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 gap-y-5">
            <div className="text-left">
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-ng-orange leading-none">Since 2022</div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-ng-charcoal/70 mt-1.5">Growing D2C brands</div>
            </div>
            {SHOW_SAMPLES && (
              <>
            <div className="text-left">
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-ng-orange leading-none">
                <D v={STATS.adSpend} />
              </div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-ng-charcoal/70 mt-1.5">Ad spend managed</div>
            </div>
            <div className="text-left">
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-ng-orange leading-none">
                <D v={STATS.agenciesReplaced} />
              </div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-ng-charcoal/70 mt-1.5">Agencies replaced</div>
            </div>
              </>
            )}
            <IsbBadge className="rotate-2" />
          </div>

          <Ticks
            className="mt-8"
            items={[
              "You own every ad account",
              "Named Growth Lead in the contract",
              "90-day start, then a 30-day exit",
              "Zero markup on ad spend",
              { text: "Senior team on your working hours", only: "global" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
