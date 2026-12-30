"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { SHOW_SAMPLES, TESTIMONIALS } from "@/lib/content";
import { useModal } from "@/lib/useModal";
import { track } from "@/lib/track";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import Placeholder from "../Placeholder";
import { Fill, SectionHead } from "../ui";

type T = (typeof TESTIMONIALS)[number];

/** Result lines and brand names are still samples: shown only in draft mode. Live cards show name and category. */
const who = (item: T) => (SHOW_SAMPLES ? `${item.founder}, ${item.brand}` : item.founder);

function Lightbox({ item, onClose }: { item: T; onClose: () => void }) {
  const ref = useModal<HTMLDivElement>(true, onClose);
  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={who(item)}
      tabIndex={-1}
      data-lenis-prevent
      className="fixed inset-0 z-[80] bg-ng-charcoal/95 flex items-center justify-center p-4 outline-hidden"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close video"
        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-ng-offwhite text-ng-charcoal flex items-center justify-center"
      >
        <X className="w-5 h-5" />
      </button>
      <video
        src={item.src}
        poster={item.poster || undefined}
        controls
        autoPlay
        playsInline
        className="max-h-[90vh] aspect-[9/16] rounded-2xl bg-black"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}

function Tile({ item, onOpen }: { item: T; onOpen: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Muted autoplay only while on screen.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const playable = !!item.src;

  return (
    <figure
      data-tile
      className="relative shrink-0 w-[72%] sm:w-[42%] lg:w-auto snap-center will-change-transform"
    >
      <button
        type="button"
        onClick={playable ? onOpen : undefined}
        aria-label={playable ? `Play ${who(item)} with sound` : `${who(item)}: ${item.result}`}
        className="relative block w-full aspect-[9/16] rounded-card overflow-hidden bg-ng-charcoal text-left transition-[filter,opacity,transform] duration-300 lg:group-hover/row:blur-[3px] lg:group-hover/row:opacity-60 lg:hover:!blur-none lg:hover:!opacity-100 lg:hover:-translate-y-1.5"
      >
        {playable ? (
          <video
            ref={videoRef}
            src={item.src}
            poster={item.poster || undefined}
            muted
            loop
            playsInline
            preload="none"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : item.poster ? (
          <Image src={item.poster} alt="" fill sizes="(min-width: 1024px) 20vw, 70vw" className="object-cover" />
        ) : (
          <Placeholder label="Founder video 9:16" kind="video" tone="charcoal" className="absolute inset-0 rounded-none" />
        )}

        {/* Tag chip */}
        <span className="absolute top-3 left-3 max-w-[calc(100%-1.5rem)] inline-flex items-center gap-1.5 rounded-2xl bg-ng-offwhite px-2.5 py-1 text-[11px] leading-snug font-extrabold uppercase tracking-[0.1em] text-ng-charcoal">
          <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-ng-orange" aria-hidden="true" />
          <span><Fill text={item.category} /></span>
        </span>

        {/* Info panel inset at the bottom */}
        <figcaption className="absolute left-2.5 right-2.5 bottom-2.5 rounded-panel bg-ng-offwhite px-4 py-3.5 flex items-end justify-between gap-3">
          <span className="min-w-0">
            {SHOW_SAMPLES ? (
              <>
                <span className="block text-base font-extrabold leading-snug text-ng-charcoal">
                  <Fill text={item.result} />
                </span>
                <span className="mt-1 block truncate text-xs font-semibold text-ng-charcoal/55">
                  <Fill text={item.founder} /> · <Fill text={item.brand} />
                </span>
              </>
            ) : (
              <span className="block text-base font-extrabold leading-snug text-ng-charcoal">{item.founder}</span>
            )}
          </span>
          {playable && (
            <span className="w-8 h-8 shrink-0 rounded-full bg-ng-orange text-white flex items-center justify-center">
              <Play className="w-3.5 h-3.5 translate-x-[1px]" fill="currentColor" />
            </span>
          )}
        </figcaption>
      </button>
    </figure>
  );
}

export default function VideoTestimonials() {
  const [open, setOpen] = useState<T | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const tiles = Array.from(row.querySelectorAll<HTMLElement>("[data-tile]"));
    const mm = gsap.matchMedia();

    // Desktop: the cards start stacked and blurred in the centre, then deal out into the row as you scroll.
    mm.add("(min-width: 1024px)", () => {
      const toCentre = (el: HTMLElement) => {
        const r = row.getBoundingClientRect();
        const c = el.getBoundingClientRect();
        return r.left + r.width / 2 - (c.left + c.width / 2);
      };
      const tw = gsap.fromTo(
        tiles,
        {
          x: (_i: number, el: HTMLElement) => toCentre(el),
          rotation: (i: number) => [-8, -4, 0, 4, 8][i] ?? 0,
          scale: 0.86,
          filter: "blur(6px)",
          zIndex: (i: number) => 10 - Math.abs(2 - i),
        },
        {
          x: 0,
          rotation: 0,
          scale: 1,
          filter: "blur(0px)",
          ease: "power2.out",
          scrollTrigger: { trigger: row, start: "top 90%", end: "top 35%", scrub: 0.8, invalidateOnRefresh: true },
        }
      );
      return () => {
        tw.scrollTrigger?.kill();
        gsap.set(tiles, { clearProps: "transform,filter,zIndex" });
      };
    });

    // Phones: whichever card is centred in the swipe row stays sharp; the rest soften.
    mm.add("(max-width: 1023px)", () => {
      const focus = () => {
        const r = row.getBoundingClientRect();
        const mid = r.left + r.width / 2;
        tiles.forEach((t) => {
          const c = t.getBoundingClientRect();
          const d = Math.min(1, Math.abs(c.left + c.width / 2 - mid) / c.width);
          t.style.filter = `blur(${(d * 4).toFixed(2)}px)`;
          t.style.opacity = String(1 - d * 0.35);
          t.style.transform = `scale(${1 - d * 0.06})`;
        });
      };
      focus();
      row.addEventListener("scroll", focus, { passive: true });
      return () => {
        row.removeEventListener("scroll", focus);
        tiles.forEach((t) => {
          t.style.filter = t.style.opacity = t.style.transform = "";
        });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="voices" className="relative bg-ng-offwhite py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHead
          eyebrow="In their words"
          title="Founders who grew revenue, not just ROAS."
          body="Hear it from them, not us."
          className="mb-12 sm:mb-16"
        />
        <div
          ref={rowRef}
          className="group/row flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-6 px-[14%] sm:-mx-10 sm:px-[29%] gap-4 pb-4 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:mx-0 lg:px-0"
        >
          {TESTIMONIALS.map((t, i) => (
            <Tile
              key={i}
              item={t}
              onOpen={() => {
                setOpen(t);
                track("video_play", { where: "testimonials", index: i });
              }}
            />
          ))}
        </div>
      </div>
      {open && <Lightbox item={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
