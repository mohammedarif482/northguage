"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import { SectionHead, SmartLink } from "../ui";
import FixPanels from "./FixPanels";

/**
 * "Why isn't my revenue growing?": a NorthGauge dial with three readings, one per service. As the section scrolls
 * in, each reading fills and the needle swings to north. No pinning: it only follows scroll position.
 */
const READINGS = [
  {
    key: "spend",
    reading: "Spend efficiency",
    service: "Media buying",
    line: "Budget moved by contribution margin, so more spend doesn't mean worse returns.",
    href: "#fix-scale",
    colour: "#FF4B00",
    fill: 0.9,
  },
  {
    key: "creative",
    reading: "Creative freshness",
    service: "Hook OS",
    line: "New ads tested every week, built from 35,000+ winning ads, before fatigue sets in.",
    href: "#fix-creative",
    colour: "#1F1F1F",
    fill: 0.82,
  },
  {
    key: "repeat",
    reading: "Repeat rate",
    service: "Retention",
    line: "Email, SMS and WhatsApp flows that turn a first order into a second and a third.",
    href: "#fix-repeat",
    colour: "#B7B2A7",
    fill: 0.74,
  },
] as const;

// Dial geometry (SVG units). Arcs run left → over the top → right; north is straight up from the centre.
const CX = 200;
const CY = 205;
const RADII = [178, 142, 106];
const STROKE = 22;
const arc = (r: number) => `M ${CX - r} ${CY} A ${r} ${r} 0 0 1 ${CX + r} ${CY}`;
const NEEDLE_START = -78; // degrees from north (pointing west-ish)

function Dial({ active }: { active: number | null }) {
  const rootRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 85%", end: "center 45%", scrub: 0.6 },
      });
      // Pivot set once, up front, so the needle always turns about the hub (setting it only on the "to" side
      // made the start position rotate about the element's corner and drift off the dial).
      gsap.set("[data-needle]", { svgOrigin: `${CX} ${CY}`, rotation: NEEDLE_START });
      tl.to("[data-needle]", { rotation: 0, ease: "none" }, 0);
      root.querySelectorAll<SVGPathElement>("[data-fill]").forEach((p) => {
        const target = Number(p.dataset.fill);
        tl.fromTo(p, { strokeDashoffset: 100 }, { strokeDashoffset: 100 - target * 100, ease: "none" }, 0);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <svg ref={rootRef} viewBox="0 -24 400 264" className="w-full max-w-xl mx-auto" role="img" aria-label="NorthGauge dial: spend efficiency, creative freshness and repeat rate, needle pointing north to the hook">
      {/* North marker: the NorthGauge hook, tinted orange via a CSS mask */}
      <foreignObject x={CX - 10} y="-22" width="20" height="34">
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "#FF4B00",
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
      </foreignObject>

      {READINGS.map((r, i) => {
        const dim = active !== null && active !== i;
        return (
          <g key={r.key} style={{ opacity: dim ? 0.25 : 1, transition: "opacity 300ms" }}>
            {/* Track */}
            <path d={arc(RADII[i])} fill="none" stroke="#1F1F1F" strokeOpacity="0.08" strokeWidth={STROKE} strokeLinecap="round" />
            {/* Reading */}
            <path
              data-fill={r.fill}
              d={arc(RADII[i])}
              fill="none"
              stroke={r.colour}
              strokeWidth={STROKE}
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100 100"
              strokeDashoffset={100 - r.fill * 100}
            />
          </g>
        );
      })}

      {/* Needle: one tapered shape from the hub to a rounded tip just inside the outer ring. Rotates about the hub. */}
      <g data-needle transform={`rotate(0 ${CX} ${CY})`}>
        <path
          d={`M ${CX - 6} ${CY} L ${CX - 1.6} ${CY - RADII[0] + 14} Q ${CX} ${CY - RADII[0] + 8} ${CX + 1.6} ${CY - RADII[0] + 14} L ${CX + 6} ${CY} Z`}
          fill="#1F1F1F"
        />
      </g>
      <circle cx={CX} cy={CY} r="15" fill="#1F1F1F" />
      <circle cx={CX} cy={CY} r="6" fill="#FF4B00" />
    </svg>
  );
}

export default function TwoEngines() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="engines" data-marker className="relative bg-ng-offwhite py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHead
          eyebrow="Why isn't my revenue growing?"
          title={
            <>
              One of three reasons. Let&rsquo;s find yours.
            </>
          }
          align="center"
          className="mb-10 sm:mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <Dial active={active} />
          </div>

          <ul className="lg:col-span-6 space-y-3 sm:space-y-4" onMouseLeave={() => setActive(null)}>
            {READINGS.map((r, i) => (
              <li key={r.key}>
                <SmartLink
                  href={r.href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className={`group flex items-start gap-4 rounded-card border p-5 sm:p-6 transition-colors ${
                    active === i ? "bg-ng-cream border-ng-charcoal/20" : "bg-ng-offwhite border-ng-charcoal/10 hover:bg-ng-cream"
                  }`}
                >
                  <span className="mt-1.5 w-3.5 h-3.5 rounded-full shrink-0" style={{ background: r.colour }} aria-hidden="true" />
                  <span className="flex-1">
                    <span className="block text-xs font-bold uppercase tracking-[0.18em] text-ng-orange-ink">
                      Reading 0{i + 1} · {r.reading}
                    </span>
                    <span className="mt-1.5 block font-display font-extrabold uppercase text-2xl sm:text-3xl tracking-tight leading-none">{r.service}</span>
                    <span className="mt-2 block text-sm sm:text-base font-medium text-ng-charcoal/70 leading-relaxed">{r.line}</span>
                  </span>
                  <span className="mt-1 w-9 h-9 shrink-0 rounded-full bg-ng-charcoal text-ng-offwhite flex items-center justify-center transition-transform group-hover:translate-y-0.5">
                    <ArrowDown className="w-4 h-4" />
                  </span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>

        {/* The three fixes, one per reading, all in the same design */}
        <div className="mt-16 sm:mt-24">
          <FixPanels />
        </div>
      </div>
    </section>
  );
}
