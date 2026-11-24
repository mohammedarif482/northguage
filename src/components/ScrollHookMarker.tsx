"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { isShown } from "@/lib/dom";

interface Marker {
  id: string;
  label: string;
}

/**
 * Short names for the section dots, keyed by section id (taken from each section's eyebrow/heading).
 * A section can override with data-marker="Label"; a bare `data-marker` renders as "true" and is ignored.
 */
const LABELS: Record<string, string> = {
  // Shared
  top: "Intro",
  audit: "Free audit",
  fit: "Is it a fit?",
  faq: "FAQ",
  work: "The work",
  // Home
  leaks: "Ten leaks",
  method: "The Gauge Method",
  engines: "Two engines",
  "hook-os": "Hook OS",
  calculator: "Calculator",
  "leak-test": "Leak test",
  // Hook OS
  problem: "The problem",
  how: "How it runs",
  scorecard: "Scorecard",
  costs: "What's included",
  ships: "Monthly output",
  categories: "Categories",
  // Media buying
  retention: "Retention",
  process: "Our process",
  channels: "Channels",
  findings: "Audit findings",
  plan: "Growth plan",
  structure: "Our structure",
  cases: "Case studies",
  report: "The report",
};

const humanise = (id: string) => {
  const s = id.replace(/[-_]+/g, " ").trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
};

/** Vertical gap between two section dots, in px. */
const STEP = 26;

export default function ScrollHookMarker() {
  const [markers, setMarkers] = useState<Marker[]>([]);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("main section[data-marker]")
      ).filter((el) => isShown(el) && el.id);

      setMarkers((prev) => {
        const next = sections.map((el) => ({
          id: el.id,
          label:
            (el.dataset.marker && el.dataset.marker !== "true" ? el.dataset.marker : "") ||
            LABELS[el.id] ||
            humanise(el.id),
        }));
        const same = prev.length === next.length && prev.every((m, i) => m.id === next[i].id && m.label === next[i].label);
        return same ? prev : next;
      });

      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrollY > 160);
      if (sections.length === 0) return;

      // Reading line: slides from the top of the viewport to the bottom as the page scrolls,
      // so the first section is active at the very top and the last one at the very bottom.
      const pageP = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
      const line = scrollY + window.innerHeight * pageP;
      const tops = sections.map((el) => el.getBoundingClientRect().top + scrollY);

      let i = 0;
      while (i < tops.length - 1 && tops[i + 1] <= line) i++;

      // Hook position on the track: dot i, plus how far we are towards dot i + 1.
      const n = sections.length;
      let pos = i;
      if (i < n - 1) {
        const span = tops[i + 1] - tops[i];
        pos += span > 0 ? Math.min(Math.max((line - tops[i]) / span, 0), 1) : 0;
      }
      setActive(i);
      setProgress(n > 1 ? pos / (n - 1) : 0);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  if (!visible || markers.length < 2) return null;

  const height = (markers.length - 1) * STEP;

  return (
    <nav
      className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 z-40"
      aria-label="Page sections"
    >
      <div className="relative w-7" style={{ height }}>
        {/* Hairline track */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-ng-charcoal/15 pointer-events-none" />

        {/* Section dots, each a link to its section (SmoothScroll handles the # click) */}
        {markers.map((m, i) => {
          const isActive = i === active;
          return (
            <a
              key={m.id}
              href={`#${m.id}`}
              aria-label={m.label}
              aria-current={isActive ? "location" : undefined}
              className="group absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-6 flex items-center justify-center z-10 focus-visible:outline-none"
              style={{ top: i * STEP }}
            >
              <span
                className={`block w-1.5 h-1.5 rounded-full transition-all duration-200 group-hover:scale-150 group-hover:bg-ng-orange group-focus-visible:ring-2 group-focus-visible:ring-ng-orange ${
                  isActive ? "bg-ng-orange scale-125" : "bg-ng-charcoal/25"
                }`}
              />
              <span
                className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-full bg-ng-charcoal px-2.5 py-1 text-xs font-semibold tracking-wide text-ng-offwhite opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
              >
                {m.label}
              </span>
            </a>
          );
        })}

        {/* Gliding hook: sits exactly on the active dot and travels to the next as you scroll the section */}
        <div
          className="absolute left-1/2 w-5 h-7 pointer-events-none z-20"
          style={{ top: progress * height, transform: "translate(-50%, -50%)" }}
          aria-hidden="true"
        >
          <Image src="/northgauge-hook.svg" alt="" fill className="object-contain drop-shadow-[0_0_1.5px_#FFFDF2]" />
        </div>
      </div>
    </nav>
  );
}
