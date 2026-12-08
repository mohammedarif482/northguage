"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { Lock, X } from "lucide-react";
import { LOGOS, SPEND_BANDS } from "@/lib/content";
import { useModal } from "@/lib/useModal";
import { useRegion } from "@/lib/region";
import { track } from "@/lib/track";
import { Calc } from "./home/Calculator";

/**
 * Entry pop-up: offers the break-even calculator (the resource) and asks for a WhatsApp number and ad spend band
 * (the contact detail and the fit signal) before showing the result.
 *
 * Shows after 8 seconds or 40% of the page, once. Closing it hides it for 14 days; submitting hides it for good.
 */
const STORE = "ng_calc_popup";
const SNOOZE_DAYS = 14;
const LOGO_GRID = ["Cureveda", "Dermatouch", "Zavya", "Powerlook", "Aramya", "Nestasia"];

function readStore(): { closedAt?: number; submitted?: boolean } {
  try {
    return JSON.parse(localStorage.getItem(STORE) ?? "{}");
  } catch {
    return {};
  }
}
function writeStore(v: { closedAt?: number; submitted?: boolean }) {
  try {
    localStorage.setItem(STORE, JSON.stringify(v));
  } catch {}
}

export default function CalculatorPopup() {
  const region = useRegion();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"offer" | "calc">("offer");
  const [unlocked, setUnlocked] = useState(false);

  // Decide when to show it.
  useEffect(() => {
    const s = readStore();
    if (s.submitted) return;
    if (s.closedAt && Date.now() - s.closedAt < SNOOZE_DAYS * 864e5) return;
    let done = false;
    const show = () => {
      if (done) return;
      // Don't stack on top of another dialog (e.g. the fit quiz email ask); try again shortly.
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) {
        window.setTimeout(show, 4000);
        return;
      }
      done = true;
      setOpen(true);
      track("calc_popup_shown", { page: window.location.pathname });
      cleanup();
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.4) show();
    };
    const t = window.setTimeout(show, 8000);
    window.addEventListener("scroll", onScroll, { passive: true });
    const cleanup = () => {
      window.clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
    return cleanup;
  }, []);

  const close = () => {
    setOpen(false);
    if (!readStore().submitted) writeStore({ closedAt: Date.now() });
  };
  const ref = useModal<HTMLDivElement>(open, close);
  if (!open) return null;

  const logos = LOGOS.flat().filter((l) => l.src && LOGO_GRID.includes(l.name));

  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby="calc-popup-title"
      tabIndex={-1}
      data-lenis-prevent
      onClick={(e) => e.target === e.currentTarget && close()}
      className="fixed inset-0 z-[90] bg-ng-charcoal/70 backdrop-blur-sm flex items-start sm:items-center justify-center overflow-y-auto p-3 sm:p-6 outline-hidden"
    >
      <div className={`relative w-full ${step === "offer" ? "max-w-3xl" : "max-w-2xl"} my-auto rounded-card bg-ng-offwhite text-ng-charcoal shadow-raised overflow-hidden`}>
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-ng-offwhite/90 border border-ng-charcoal/10 flex items-center justify-center hover:bg-white"
        >
          <X className="w-5 h-5" />
        </button>

        {step === "offer" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {/* Proof: who we've grown */}
            <div className="bg-ng-orange p-6 sm:p-8 grid grid-cols-2 gap-3 content-center order-2 sm:order-1">
              {logos.map((l) => (
                <div key={l.name} className="h-16 sm:h-20 rounded-2xl bg-ng-offwhite flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.src} alt={l.name} width={640} height={293} className="w-[80%] h-[80%] object-contain grayscale brightness-75" />
                </div>
              ))}
            </div>
            {/* The offer */}
            <div className="p-7 sm:p-10 flex flex-col justify-center order-1 sm:order-2">
              <span className="font-serif italic text-lg text-ng-orange-ink">Free tool · 30 seconds</span>
              <h2 id="calc-popup-title" className="mt-2 font-display font-extrabold uppercase text-3xl sm:text-4xl tracking-tight leading-[0.95]">
                Are your ads actually making money?
              </h2>
              <p className="mt-4 text-base font-medium text-ng-charcoal/75 leading-relaxed">
                Put in your real numbers and see your break-even ROAS, your ROAS now, and what your ads leave in the bank each month.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStep("calc");
                  track("calc_popup_start", { page: pathname });
                }}
                className="mt-7 w-full rounded-full bg-ng-charcoal text-ng-offwhite py-4 text-sm font-bold uppercase tracking-wider hover:bg-black"
              >
                Check my numbers
              </button>
              <button type="button" onClick={close} className="mt-3 text-sm font-semibold text-ng-charcoal/60 underline underline-offset-4 hover:text-ng-charcoal">
                No, thanks
              </button>
            </div>
          </div>
        ) : (
          <div className="p-4 sm:p-6">
            <h2 id="calc-popup-title" className="pr-12 font-display font-extrabold uppercase text-2xl sm:text-3xl tracking-tight leading-[0.95]">
              Are your ads actually making money?
            </h2>
            <p className="mt-2 mb-5 text-sm font-medium text-ng-charcoal/70">One hero product, your real monthly numbers.</p>
            <Calc
              key={region}
              region={region}
              compact
              locked={!unlocked}
              lock={
                <LeadForm
                  region={region}
                  page={pathname}
                  onDone={() => {
                    setUnlocked(true);
                    writeStore({ submitted: true });
                  }}
                />
              }
              onCta={() => setOpen(false)}
            />
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

function LeadForm({ region, page, onDone }: { region: "in" | "gl"; page: string; onDone: () => void }) {
  const bands = region === "in" ? SPEND_BANDS.india.quiz : SPEND_BANDS.global.quiz;
  const [whatsapp, setWhatsapp] = useState("");
  const [band, setBand] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const digits = whatsapp.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) return setError("Enter a valid WhatsApp number, with country code.");
    if (!band) return setError("Pick your monthly ad spend.");
    setBusy(true);
    setError("");
    try {
      const company = (new FormData(e.currentTarget).get("company") as string) ?? "";
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ whatsapp, spendBand: band, region, page, company }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; stored?: boolean };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Something went wrong. Try again.");
        setBusy(false);
        return;
      }
      track("calc_popup_lead", { band, region, stored: !!data.stored });
      onDone();
    } catch {
      setError("Something went wrong. Try again.");
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-ng-offwhite text-ng-charcoal p-5 shadow-raised" noValidate>
      <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ng-orange-ink">
        <Lock className="w-3.5 h-3.5" /> Your result is ready
      </span>
      <p className="mt-2 text-base font-extrabold leading-snug">Where should we send it, and a few ways to fix it?</p>
      <label className="mt-4 block">
        <span className="block text-xs font-bold uppercase tracking-wider text-ng-charcoal/70 mb-1.5">WhatsApp number</span>
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder={region === "in" ? "+91 98765 43210" : "+1 555 123 4567"}
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-ng-charcoal/20 bg-white text-sm font-semibold focus:border-ng-orange"
        />
      </label>
      <fieldset className="mt-4">
        <legend className="block text-xs font-bold uppercase tracking-wider text-ng-charcoal/70 mb-1.5">Monthly ad spend</legend>
        <div className="grid grid-cols-2 gap-2">
          {bands.map((b) => (
            <button
              key={b}
              type="button"
              aria-pressed={band === b}
              onClick={() => setBand(b)}
              className={`min-h-11 px-3 rounded-full text-xs font-bold border transition-colors ${
                band === b ? "bg-ng-charcoal text-ng-offwhite border-ng-charcoal" : "bg-white border-ng-charcoal/15 hover:border-ng-charcoal/35"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </fieldset>
      {/* Honeypot for bots */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error && <p className="mt-3 text-xs font-semibold text-ng-error">{error}</p>}
      <button
        type="submit"
        disabled={busy}
        className="mt-4 w-full rounded-full bg-ng-orange text-ng-offwhite py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-ng-orange-dark disabled:opacity-60"
      >
        {busy ? "One moment…" : "Show my numbers"}
      </button>
    </form>
  );
}
