"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { Mail, X } from "lucide-react";
import { useRegion } from "@/lib/region";
import { useModal } from "@/lib/useModal";
import { track } from "@/lib/track";
import { CONTACT_EMAIL } from "@/lib/site";
import { Fill, FitButton, Hi, SectionHead, SmartLink } from "./ui";

/* ---------- The fit quiz: four questions, each swings the needle by 25, 12 or 0 ---------- */

type Region = "in" | "gl";
type Option = { label: string; points: 25 | 12 | 0 };
type Question = { q: string; options: (r: Region) => Option[] };

const QUESTIONS: Question[] = [
  {
    q: "What do you sell?",
    options: () => [
      { label: "A D2C brand on my own site", points: 25 },
      { label: "Marketplaces only", points: 12 },
      { label: "Not launched yet", points: 0 },
    ],
  },
  {
    q: "Monthly ad spend?",
    options: (r) =>
      r === "in"
        ? [
            { label: "₹8L+", points: 25 },
            { label: "₹4L to ₹8L", points: 12 },
            { label: "Under ₹4L", points: 0 },
          ]
        : [
            { label: "$50k+", points: 25 },
            { label: "$25k to $50k", points: 12 },
            { label: "Under $25k", points: 0 },
          ],
  },
  {
    q: "Will you share orders, margins and returns?",
    options: () => [
      { label: "Yes", points: 25 },
      { label: "Not sure yet", points: 12 },
      { label: "No", points: 0 },
    ],
  },
  {
    q: "How do you judge marketing?",
    options: () => [
      { label: "Sales and profit", points: 25 },
      { label: "Both", points: 12 },
      { label: "Reach and followers", points: 0 },
    ],
  },
];

type ZoneKey = "fit" | "close" | "notYet";
/** Score bands (0–100). Not in the brief: Fit from 75, Close from 40. */
const zoneOf = (score: number): ZoneKey => (score >= 75 ? "fit" : score >= 40 ? "close" : "notYet");

const ZONES: { key: ZoneKey; name: string; from: number; to: number; color: string }[] = [
  { key: "notYet", name: "Not yet", from: 0, to: 39, color: "#B7B2A7" },
  { key: "close", name: "Close", from: 40, to: 74, color: "#1F1F1F" },
  { key: "fit", name: "Fit", from: 75, to: 100, color: "#FF4B00" },
];

/* ---------- Dial geometry: score 0 at the left (180°), 100 at the right (0°) ---------- */
const CX = 200;
const CY = 200;
const RAD = 150;
const polar = (deg: number, r = RAD) => {
  const a = (deg * Math.PI) / 180;
  const round = (n: number) => Math.round(n * 100) / 100; // identical on server and browser
  return [round(CX + r * Math.cos(a)), round(CY - r * Math.sin(a))] as const;
};
const arc = (from: number, to: number, r = RAD) => {
  const [x1, y1] = polar(from, r);
  const [x2, y2] = polar(to, r);
  return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
};
const scoreToDeg = (s: number) => 180 - s * 1.8;
/** Needle rotation (0 = straight up) for a score. */
const needleRot = (s: number) => s * 1.8 - 90;
const needleStyle = (rot: number, cx: number, cy: number) => ({
  transform: `rotate(${rot}deg)`,
  transformOrigin: `${cx}px ${cy}px`,
  transformBox: "view-box" as const,
  transition: "transform 900ms cubic-bezier(.34,1.56,.64,1)",
});

function MainGauge({ score, titleId }: { score: number; titleId: string }) {
  return (
    <svg viewBox="25 25 350 200" className="w-full h-auto" role="img" aria-labelledby={titleId}>
      <title id={titleId}>{`Fit gauge: ${score} out of 100`}</title>
      {ZONES.map((z) => (
        <path
          key={z.key}
          d={arc(scoreToDeg(z.from) - (z.from === 0 ? 0 : 1.2), scoreToDeg(z.to + (z.to === 100 ? 0 : 1)) + (z.to === 100 ? 0 : 1.2))}
          stroke={z.color}
          strokeWidth={38}
          fill="none"
        />
      ))}
      <g style={needleStyle(needleRot(score), CX, CY)}>
        <line x1={CX} y1={CY} x2={CX} y2={CY - RAD + 6} stroke="#1F1F1F" strokeWidth="6" strokeLinecap="round" />
      </g>
      <circle cx={CX} cy={CY} r="16" fill="#1F1F1F" />
      <circle cx={CX} cy={CY} r="6" fill="#FF4B00" />
    </svg>
  );
}

/** Small per-question gauge: the needle swings to full, half or none once answered. */
function MiniGauge({ points }: { points: number | null }) {
  const answered = points !== null;
  const s = answered ? (points / 25) * 100 : 0;
  const r = 34;
  const cx = 50;
  const cy = 46;
  const p = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${Math.round((cx + r * Math.cos(a)) * 100) / 100} ${Math.round((cy - r * Math.sin(a)) * 100) / 100}`;
  };
  return (
    <svg viewBox="0 0 100 56" className="w-20 h-auto" aria-hidden="true">
      <path d={`M ${p(180)} A ${r} ${r} 0 0 1 ${p(0)}`} stroke="#1F1F1F" strokeOpacity="0.1" strokeWidth="9" fill="none" strokeLinecap="round" />
      {answered && s > 0 && (
        <path d={`M ${p(180)} A ${r} ${r} 0 0 1 ${p(180 - s * 1.8)}`} stroke="#FF4B00" strokeWidth="9" fill="none" strokeLinecap="round" />
      )}
      <g style={needleStyle(needleRot(s), cx, cy)}>
        <line x1={cx} y1={cy} x2={cx} y2={cy - r + 4} stroke="#1F1F1F" strokeWidth="3" strokeLinecap="round" opacity={answered ? 1 : 0.35} />
      </g>
      <circle cx={cx} cy={cy} r="4.5" fill="#1F1F1F" />
    </svg>
  );
}

/* ---------- Results ---------- */

function Result({ zone, region }: { zone: ZoneKey; region: Region }) {
  const under = region === "in" ? "₹8L" : "$50k";
  const res = {
    fit: { head: "You're in the orange.", line: "Let's find out what's holding your revenue back.", cta: "Get my free P&L audit", href: "#audit", tone: "bg-ng-orange text-ng-offwhite" },
    close: { head: "You're close.", line: "Book a call and we'll tell you honestly if now is the right time.", cta: "Book a 20-minute call", href: "#audit", tone: "bg-ng-charcoal text-ng-offwhite" },
    notYet: {
      head: "Not yet, and that's fine.",
      line: `Start with [entry product], built for brands under ${under} a month.`,
      cta: "Get [entry product]",
      // No entry product yet: route to email until it exists.
      href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Entry product")}`,
      tone: "bg-ng-cream text-ng-charcoal",
    },
  }[zone];
  return (
    <div className={`rounded-card p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 ${res.tone}`} aria-live="polite">
      <div>
        <h3 className="font-display font-extrabold uppercase text-3xl sm:text-5xl tracking-tight leading-[0.92]">{res.head}</h3>
        <p className="mt-3 text-base sm:text-lg font-medium opacity-90 max-w-xl">
          <Fill text={res.line} />
        </p>
      </div>
      {zone === "notYet" ? (
        <SmartLink href={res.href} className="shrink-0 inline-flex items-center gap-2 rounded-full bg-ng-charcoal text-ng-offwhite px-6 py-4 text-xs font-bold uppercase tracking-wider">
          <Fill text={res.cta} />
        </SmartLink>
      ) : (
        <FitButton tone={zone === "fit" ? "dark" : "orange"} label={res.cta} href={res.href} where={`fit_quiz_${zone}`} className="shrink-0" />
      )}
    </div>
  );
}

/** Asks for an email once a visitor lands in Fit or Close. Once per session. */
function EmailPopup({ zone, score, answers, onClose }: { zone: ZoneKey; score: number; answers: string[]; onClose: () => void }) {
  const ref = useModal<HTMLDivElement>(true, onClose);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Enter a valid email address.");
    setState("busy");
    setError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "fit_quiz", email, zone, score, answers, page: window.location.pathname }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; stored?: boolean };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Something went wrong. Try again.");
        setState("idle");
        return;
      }
      track("fit_quiz_email", { zone, stored: !!data.stored });
      setState("done");
    } catch {
      setError("Something went wrong. Try again.");
      setState("idle");
    }
  };
  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby="fit-email-title"
      tabIndex={-1}
      data-lenis-prevent
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[90] bg-ng-charcoal/70 backdrop-blur-sm flex items-center justify-center p-4 outline-hidden"
    >
      <div className="relative w-full max-w-md rounded-card bg-ng-offwhite text-ng-charcoal p-7 sm:p-8 shadow-raised">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-3 right-3 w-10 h-10 rounded-full border border-ng-charcoal/10 flex items-center justify-center hover:bg-white">
          <X className="w-5 h-5" />
        </button>
        <span className="w-12 h-12 rounded-full bg-ng-orange text-ng-offwhite flex items-center justify-center">
          <Mail className="w-6 h-6" />
        </span>
        {state === "done" ? (
          <>
            <h2 id="fit-email-title" className="mt-5 font-display font-extrabold uppercase text-3xl tracking-tight leading-[0.95]">Sent your way.</h2>
            <p className="mt-3 text-base font-medium text-ng-charcoal/75">We&rsquo;ll be in touch within one working day.</p>
            <button type="button" onClick={onClose} className="mt-6 w-full rounded-full bg-ng-charcoal text-ng-offwhite py-3.5 text-sm font-bold uppercase tracking-wider">
              Done
            </button>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="fit-email-title" className="mt-5 font-display font-extrabold uppercase text-3xl tracking-tight leading-[0.95]">
              {zone === "fit" ? "You're in the orange." : "You're close."}
            </h2>
            <p className="mt-3 text-base font-medium text-ng-charcoal/75">Where should we send your result and the next step?</p>
            <label className="mt-5 block">
              <span className="block text-xs font-bold uppercase tracking-wider text-ng-charcoal/70 mb-1.5">Work email</span>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@brand.com"
                className="w-full px-4 py-3 rounded-lg border border-ng-charcoal/20 bg-white text-sm font-semibold focus:border-ng-orange"
              />
            </label>
            {error && <p className="mt-2 text-xs font-semibold text-ng-error">{error}</p>}
            <button
              type="submit"
              disabled={state === "busy"}
              className="mt-5 w-full rounded-full bg-ng-orange text-ng-offwhite py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-ng-orange-dark disabled:opacity-60"
            >
              {state === "busy" ? "One moment…" : "Send it to me"}
            </button>
            <button type="button" onClick={onClose} className="mt-3 w-full text-sm font-semibold text-ng-charcoal/60 underline underline-offset-4">
              No, thanks
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}

/* ---------- Section ---------- */

/** `tightTop`: no top padding, for when the section above is the same off-white (its bottom padding is the gap). */
export default function FitSection({ tightTop = false }: { tightTop?: boolean }) {
  const titleId = `gauge-${useId().replace(/:/g, "")}`;
  const region = useRegion() as Region;
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null, null]);
  const [popup, setPopup] = useState(false);

  const done = answers.every((a) => a !== null);

  const answer = (qi: number, oi: number) => {
    setAnswers((prev) => prev.map((v, i) => (i === qi ? oi : v)));
    track("fit_quiz_answer", { q: qi + 1 });
  };

  // Option index → points for the current region.
  const pointsOf = (qi: number) => {
    const oi = answers[qi];
    return oi === null ? null : QUESTIONS[qi].options(region)[oi].points;
  };
  const total = QUESTIONS.reduce((sum, _, qi) => sum + (pointsOf(qi) ?? 0), 0);
  const totalZone = zoneOf(total);

  // Once all four are answered: record it, and for Fit / Close ask for an email (once per session).
  useEffect(() => {
    if (!done) return;
    track("fit_quiz_complete", { zone: totalZone, score: total });
    if (totalZone === "notYet") return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("ng_fit_email") === "1";
    } catch {}
    if (seen) return;
    const t = window.setTimeout(() => {
      setPopup(true);
      try {
        sessionStorage.setItem("ng_fit_email", "1");
      } catch {}
    }, 1200);
    return () => window.clearTimeout(t);
    // Only when the set of answers completes or changes zone.
  }, [done, totalZone, total]);

  return (
    <section id="fit" data-marker className={`relative bg-ng-offwhite overflow-hidden ${tightTop ? "pt-0 pb-24 sm:pb-32" : "py-24 sm:py-32"}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <SectionHead
              eyebrow="Can you grow my brand?"
              title={
                <>
                  The right brands <Hi>grow fastest with us.</Hi>
                </>
              }
              body="Answer four quick questions and see where your needle lands."
            />
          </div>

          {/* Main gauge: starts at zero, moves with every answer */}
          <div className="lg:col-span-6">
            <div className="relative rounded-card bg-ng-cream p-6 sm:p-8 shadow-card">
              <MainGauge score={total} titleId={titleId} />
              <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-ng-charcoal/65 mt-2">
                {done ? `Your reading: ${total} / 100` : `${answers.filter((a) => a !== null).length} of 4 answered`}
              </p>
              <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
                {ZONES.map((z) => (
                  <li key={z.key} className="flex items-center gap-2 text-sm">
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ background: z.color }} aria-hidden="true" />
                    <span className="font-extrabold">{z.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Four question cards */}
        <ol className="mt-14 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {QUESTIONS.map((q, qi) => (
            <li key={q.q} className="rounded-card bg-ng-cream p-5 sm:p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <span className="font-serif italic text-2xl leading-none text-ng-orange-ink">0{qi + 1}</span>
                <MiniGauge points={pointsOf(qi)} />
              </div>
              <h3 className="mt-3 text-lg font-extrabold leading-snug" id={`fitq-${qi}`}>
                {q.q}
              </h3>
              <div role="radiogroup" aria-labelledby={`fitq-${qi}`} className="mt-4 flex flex-col gap-2">
                {q.options(region).map((o, oi) => {
                  const on = answers[qi] === oi;
                  return (
                    <button
                      key={o.label}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => answer(qi, oi)}
                      className={`min-h-11 px-4 py-2.5 rounded-full text-left text-sm font-bold border transition-colors ${
                        on ? "bg-ng-charcoal text-ng-offwhite border-ng-charcoal" : "bg-ng-offwhite border-ng-charcoal/15 hover:border-ng-charcoal/40"
                      }`}
                    >
                      {o.label}
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>

        {/* Under the cards: the result once all four are answered; until then, a direct route to book */}
        <div className="mt-10 sm:mt-12">
          {done ? (
            <Result zone={totalZone} region={region} />
          ) : (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
              <p className="text-lg sm:text-xl font-extrabold">Already sure?</p>
              <FitButton label="Book a call now if you're a fit" where="fit_section" />
            </div>
          )}
        </div>
      </div>

      {popup && (
        <EmailPopup
          zone={totalZone}
          score={total}
          answers={QUESTIONS.map((q, qi) => `${q.q} ${answers[qi] === null ? "" : q.options(region)[answers[qi] as number].label}`)}
          onClose={() => setPopup(false)}
        />
      )}
    </section>
  );
}
