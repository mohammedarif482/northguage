"use client";

import { Fragment, useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BadgePercent,
  CalendarClock,
  Clock,
  FileCheck,
  KeyRound,
  TrendingUp,
  UserRound,
} from "lucide-react";
import type { Dual } from "@/lib/content";
import { track } from "@/lib/track";

/* ------------------------------------------------------------------ */
/* Region: both variants are rendered, CSS shows one (no flash, no hydration mismatch). */
/* ------------------------------------------------------------------ */

export function R({ india, global }: { india: ReactNode; global: ReactNode }) {
  return (
    <>
      <span className="r-inr">{india}</span>
      <span className="r-usd">{global}</span>
    </>
  );
}

/** Renders a string or an India/Global pair, with any [slot] highlighted. */
export function D({ v }: { v: string | Dual }) {
  if (typeof v === "string") return <Fill text={v} />;
  return <R india={<Fill text={v.india} />} global={<Fill text={v.global} />} />;
}

/** Highlights any remaining [square bracket] slot so missing content is obvious before launch. */
export function Fill({ text }: { text: string }) {
  // {{value}} = sample figure (see src/lib/content.ts): shown as plain text.
  const parts = text.replace(/\{\{([^}]*)\}\}/g, "$1").split(/(\[[^\]]*\])/g);
  if (parts.length === 1) return <>{parts[0]}</>;
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[") && p.endsWith("]") ? (
          <span key={i} className="ng-slot" title="Content slot: fill in src/lib/content.ts">
            {p}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        )
      )}
    </>
  );
}

/** Internal page links use next/link; hashes and external URLs stay plain anchors. */
export function SmartLink({ href, children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Section header in the house style: serif-italic eyebrow + display caps. */
/* ------------------------------------------------------------------ */

type SurfaceTone = "light" | "dark" | "orange";

const HEAD_TONES: Record<SurfaceTone, { eyebrow: string; title: string; body: string }> = {
  light: { eyebrow: "text-ng-orange-ink", title: "text-ng-charcoal", body: "text-ng-charcoal/75" },
  dark: { eyebrow: "text-ng-orange", title: "text-ng-offwhite", body: "text-ng-offwhite/75" },
  orange: { eyebrow: "text-ng-charcoal", title: "text-ng-charcoal", body: "text-ng-charcoal/85" },
};

/** The one section header. `lg` for main sections, `md` for compact or secondary ones. */
export function SectionHead({
  eyebrow,
  title,
  body,
  align = "left",
  dark = false,
  tone,
  className = "",
  size = "lg",
  titleId,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
  /** Shorthand for tone="dark". */
  dark?: boolean;
  tone?: SurfaceTone;
  className?: string;
  size?: "md" | "lg";
  titleId?: string;
}) {
  const center = align === "center";
  const t = HEAD_TONES[tone ?? (dark ? "dark" : "light")];
  return (
    <div className={`${center ? "text-center flex flex-col items-center" : ""} ${className}`}>
      <p className={`font-serif italic text-xl sm:text-2xl leading-none mb-4 ${t.eyebrow}`}>{eyebrow}</p>
      <h2
        id={titleId}
        className={`font-display font-extrabold uppercase tracking-tight leading-[0.92] ${
          size === "lg" ? "text-4xl sm:text-6xl lg:text-7xl" : "text-3xl sm:text-5xl lg:text-6xl"
        } ${t.title} ${center ? "max-w-5xl" : "max-w-4xl"}`}
      >
        {title}
      </h2>
      {body && (
        <div className={`mt-6 text-base sm:text-lg font-medium leading-relaxed max-w-2xl ${t.body}`}>
          {body}
        </div>
      )}
    </div>
  );
}

/** Orange accent for the second half of a heading. */
export function Hi({ children }: { children: ReactNode }) {
  return <span className="text-ng-orange">{children}</span>;
}

/* ------------------------------------------------------------------ */
/* Buttons */
/* ------------------------------------------------------------------ */

const BUTTON_SIZES = {
  // sm: header. md: in-page. lg: full-width phone buttons (44px+ tap target).
  sm: { btn: "pl-5 pr-2 py-1.5 text-xs", dot: "w-7 h-7", icon: "w-3.5 h-3.5" },
  md: { btn: "pl-6 pr-2 py-2 text-xs", dot: "w-8 h-8", icon: "w-4 h-4" },
  lg: { btn: "pl-6 pr-2 py-2 text-sm", dot: "w-11 h-11", icon: "w-5 h-5" },
};

/**
 * The primary button: always means "book / fit check" unless a label says otherwise.
 * Filled = act. For "learn more" links use GhostButton.
 */
export function FitButton({
  label = "See if you’re a fit",
  href = "#audit",
  tone = "dark",
  size = "md",
  block = false,
  className = "",
  where,
  onClick,
  tabIndex,
}: {
  label?: string;
  href?: string;
  tone?: "dark" | "orange" | "light";
  size?: "sm" | "md" | "lg";
  /** Full width, label left and arrow right (phone menu, sticky bar). */
  block?: boolean;
  className?: string;
  where?: string;
  onClick?: () => void;
  tabIndex?: number;
}) {
  const tones = {
    dark: { btn: "bg-ng-charcoal hover:bg-black text-ng-offwhite", dot: "bg-ng-orange text-ng-offwhite" },
    orange: { btn: "bg-ng-orange hover:brightness-110 text-ng-charcoal", dot: "bg-ng-charcoal text-ng-offwhite" },
    light: { btn: "bg-ng-offwhite hover:bg-white text-ng-charcoal", dot: "bg-ng-orange text-ng-offwhite" },
  }[tone];
  const s = BUTTON_SIZES[size];
  return (
    <SmartLink
      href={href}
      tabIndex={tabIndex}
      onClick={() => {
        track("cta_click", { label, where });
        onClick?.();
      }}
      className={`${block ? "flex w-full justify-between" : "inline-flex"} items-center gap-3 rounded-full font-bold uppercase tracking-wider shadow-md hover:shadow-xl transition-all duration-150 group ${s.btn} ${tones.btn} ${className}`}
    >
      <span>{label}</span>
      <span
        className={`${s.dot} shrink-0 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-45 ${tones.dot}`}
      >
        <ArrowUpRight className={s.icon} />
      </span>
    </SmartLink>
  );
}

export function GhostButton({
  href,
  children,
  down = false,
  dark = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  down?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <SmartLink
      href={href}
      className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-150 ${
        dark
          ? "bg-transparent hover:bg-ng-offwhite/10 text-ng-offwhite border-ng-offwhite/25"
          : "bg-white hover:bg-ng-cream-warm text-ng-charcoal border-ng-charcoal/15 shadow-xs"
      } ${className}`}
    >
      <span>{children}</span>
      {down ? <ArrowDown className="w-3.5 h-3.5 text-ng-orange" /> : <ArrowUpRight className="w-3.5 h-3.5 text-ng-orange" />}
    </SmartLink>
  );
}

/* ------------------------------------------------------------------ */
/* Ticks: the promises, shown as stamps */
/* ------------------------------------------------------------------ */

export type Tick = string | { text: string; only: "india" | "global" };

/** Icon for a promise, picked from its wording (order matters: "Senior lead … hours" is about hours). */
function TickIcon({ text, className }: { text: string; className?: string }) {
  const t = text.toLowerCase();
  const p = { className, strokeWidth: 2.2 };
  if (t.includes("hours")) return <Clock {...p} />;
  if (t.includes("lead")) return <UserRound {...p} />;
  if (t.includes("own")) return <KeyRound {...p} />;
  if (t.includes("markup") || t.includes("fee")) return <BadgePercent {...p} />;
  if (t.includes("exit")) return <CalendarClock {...p} />;
  if (t.includes("contract")) return <FileCheck {...p} />;
  if (t.includes("winner")) return <TrendingUp {...p} />;
  return <Award {...p} />;
}

const STAMP_FILLS = ["#FFFDF2", "#FFC83D", "#FFFDF2", "#B9A6FF", "#FFFDF2"];
const STAMP_TILT = [-6, 4, -3, 5, -4];

/** Circular stamp: the promise runs round the ring, its icon sits in the middle. */
function Stamp({ text, index }: { text: string; index: number }) {
  const id = `stamp-${useId().replace(/:/g, "")}`;
  // Short promises repeat round the ring so the stamp never has a half-empty edge.
  const unit = `${text.toUpperCase()}  ✦  `;
  const ring = unit.length < 22 ? unit.repeat(2) : unit;
  const R = 47;
  const C = 2 * Math.PI * R;
  // Size the type to the ring: long promises get a touch smaller, never below ~10px rendered.
  const fs = Math.max(8.6, Math.min(10.5, (C / ring.length - 0.5) / 0.74));
  return (
    <span
      className="relative block w-28 h-28 lg:w-32 lg:h-32 transition-transform duration-300 hover:rotate-0 hover:scale-105"
      style={{ rotate: `${STAMP_TILT[index % STAMP_TILT.length]}deg` }}
    >
      <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full drop-shadow-[0_8px_14px_rgba(31,31,31,0.16)]" aria-hidden="true">
        <defs>
          <path id={id} d={`M60,60 m-${R},0 a${R},${R} 0 1,1 ${R * 2},0 a${R},${R} 0 1,1 -${R * 2},0`} />
        </defs>
        <circle cx="60" cy="60" r="58" fill={STAMP_FILLS[index % STAMP_FILLS.length]} stroke="#1F1F1F" strokeWidth="2" />
        <circle cx="60" cy="60" r="36" fill="none" stroke="#1F1F1F" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 3" />
        <text fontSize={fs} fontWeight="800" letterSpacing="0.5" fill="#1F1F1F" style={{ fontFamily: "var(--font-sans)" }}>
          <textPath href={`#${id}`} textLength={C - 6} lengthAdjust="spacingAndGlyphs">
            {ring}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <span className="w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-ng-charcoal text-ng-orange flex items-center justify-center">
          <TickIcon text={text} className="w-5 h-5" />
        </span>
      </span>
    </span>
  );
}

/**
 * The promise row (ownership, fees, exit terms…). Stamps from `sm` up; on phones, where ring text
 * would be too small to read, the same items become a two-column icon list.
 */
export function Ticks({ items, dark = false, className = "" }: { items: Tick[]; dark?: boolean; className?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-3 text-left sm:flex sm:flex-wrap sm:justify-center sm:gap-4 lg:gap-5 ${className}`}>
      {items.map((t, i) => {
        const text = typeof t === "string" ? t : t.text;
        const only = typeof t === "string" ? "" : t.only === "india" ? "r-inr" : "r-usd";
        return (
          <li key={text} className={only}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true" className="hidden sm:block">
              <Stamp text={text} index={i} />
            </span>
            <span
              aria-hidden="true"
              className={`flex items-center gap-2.5 sm:hidden text-xs font-bold uppercase tracking-[0.1em] leading-snug ${
                dark ? "text-ng-offwhite/80" : "text-ng-charcoal/80"
              }`}
            >
              <span className="w-8 h-8 shrink-0 rounded-full bg-ng-charcoal text-ng-orange flex items-center justify-center">
                <TickIcon text={text} className="w-4 h-4" />
              </span>
              {text}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Polaroid: a white instant-photo frame with the format printed underneath */
/* ------------------------------------------------------------------ */

/** Frames a creative tile so it reads as a finished piece of work. Caption = the tile's existing label. */
export function Polaroid({ caption, children, className = "" }: { caption: string; children: ReactNode; className?: string }) {
  return (
    <figure className={`bg-white p-1.5 pb-3 sm:p-2.5 sm:pb-1 rounded-lg shadow-tile ${className}`}>
      {children}
      <figcaption className="hidden sm:flex items-center justify-between gap-2 px-1 pt-2.5 pb-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-ng-charcoal">
        <span className="truncate">{caption}</span>
        <span className="w-2 h-2 shrink-0 rounded-full bg-ng-orange" aria-hidden="true" />
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Card watermark: an oversized faded number behind a card's content */
/* ------------------------------------------------------------------ */

/**
 * Decorative only. The card needs `relative isolate overflow-hidden`; the watermark sits at z -1, so it
 * paints over the card's background but under all of its content. `tone` is the colour that RAISES text
 * contrast on that card: light on orange (charcoal text), dark on light cards, faint light on charcoal.
 */
export function Watermark({
  children,
  tone,
  className = "",
}: {
  children: ReactNode;
  tone: "onOrange" | "onLight" | "onDark";
  className?: string;
}) {
  const colour = { onOrange: "rgba(255,253,242,0.24)", onLight: "rgba(31,31,31,0.07)", onDark: "rgba(255,253,242,0.06)" }[tone];
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none absolute -z-10 font-display font-extrabold leading-none tracking-tighter text-[11rem] sm:text-[13rem] ${className}`}
      style={{ color: colour }}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* ISB badge */
/* ------------------------------------------------------------------ */

export function IsbBadge({ text = "Backed and funded by ISB", className = "" }: { text?: string; className?: string }) {
  return (
    <span className={`ng-sticker bg-ng-charcoal text-ng-offwhite ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-ng-orange" aria-hidden="true" />
      {text}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Counter: animates to 15,000+ when scrolled into view */
/* ------------------------------------------------------------------ */

export function Counter({ to, className = "" }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Reduced motion: leave val null, which renders the final figure.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - t0) / 1600);
          setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  // Server and no-JS render the final figure, so the claim is never shown as 0.
  const shown = val ?? to;
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {shown.toLocaleString("en-GB")}
      {shown === to ? "+" : ""}
    </span>
  );
}
