"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";
import { SITE_URL } from "@/lib/site";
import { track } from "@/lib/track";

/** What the visitor's assistant is asked: neutral about who is asking. */
const PROMPT = `I'm looking at NorthGauge (${SITE_URL}), a performance, creative and retention agency. Explain what they do, who they're a fit for, how they charge and what their terms are, and what I should ask before booking their free P&L audit.`;

const q = encodeURIComponent(PROMPT);
/** Logos in /public/ai (MIT, @lobehub/icons-static-svg; see LICENSE.txt there). */
const PROVIDERS = [
  { name: "ChatGPT", logo: "/ai/chatgpt.svg", href: `https://chatgpt.com/?q=${q}` },
  { name: "Claude", logo: "/ai/claude.svg", href: `https://claude.ai/new?q=${q}` },
  { name: "Perplexity", logo: "/ai/perplexity.svg", href: `https://www.perplexity.ai/search?q=${q}` },
  { name: "Google AI Mode", logo: "/ai/google.svg", href: `https://www.google.com/search?udm=50&q=${q}` },
];

/** The four assistant logos taking turns in one slot (still under reduced motion or while the menu is open). */
function LogoCycle({ paused }: { paused: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = setInterval(() => setI((n) => (n + 1) % PROVIDERS.length), 2200);
    return () => clearInterval(t);
  }, [paused]);
  return (
    <span className="relative block w-6 h-6 shrink-0" aria-hidden="true">
      {PROVIDERS.map((p, n) => (
        <Image
          key={p.name}
          src={p.logo}
          alt=""
          width={24}
          height={24}
          unoptimized
          className={`absolute inset-0 w-6 h-6 transition-all duration-500 ease-out ${
            n === i ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-2 scale-75"
          }`}
        />
      ))}
    </span>
  );
}

/**
 * "Ask AI about NorthGauge": opens the visitor's own assistant with a prefilled question.
 * Phones: a round button bottom-right. Desktop: a pill at the bottom centre.
 */
export default function AskAI() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const v = window.scrollY > 300;
      setVisible(v);
      if (!v) setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on Escape (focus back to the button) or a click outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      aria-hidden={!visible}
      className={`fixed z-40 right-4 lg:right-auto lg:left-1/2 lg:-translate-x-1/2 transition-all duration-300 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"
      }`}
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 16px)" }}
    >
      {open && (
        <div
          id="ask-ai-menu"
          className="ng-rise-in absolute bottom-full mb-3 right-0 lg:right-auto lg:left-1/2 lg:-translate-x-1/2 w-64 rounded-panel bg-ng-offwhite border border-ng-charcoal/10 shadow-raised p-2"
        >
          <p className="px-3 pt-2 pb-2 text-xs font-bold uppercase tracking-[0.18em] text-ng-charcoal/70">Ask your assistant</p>
          <ul>
            {PROVIDERS.map((p) => (
              <li key={p.name}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    track("ask_ai", { provider: p.name });
                    setOpen(false);
                  }}
                  className="flex items-center gap-3 min-h-11 px-3 rounded-xl text-sm font-bold text-ng-charcoal hover:bg-ng-cream"
                >
                  <Image src={p.logo} alt="" width={20} height={20} unoptimized className="w-5 h-5 shrink-0" />
                  <span className="flex-1">{p.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-ng-orange-ink" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        ref={btnRef}
        type="button"
        tabIndex={visible ? 0 : -1}
        aria-expanded={open}
        aria-controls="ask-ai-menu"
        aria-label="Ask AI about NorthGauge"
        onClick={() => setOpen((o) => !o)}
        className="group flex items-center justify-center gap-2.5 w-[3.75rem] h-[3.75rem] lg:w-auto lg:h-auto lg:min-h-12 lg:pl-4 lg:pr-2 rounded-full bg-ng-offwhite text-ng-charcoal border border-ng-charcoal/10 shadow-[0_16px_40px_-14px_rgba(31,31,31,0.5)] hover:shadow-[0_20px_44px_-14px_rgba(31,31,31,0.6)] transition-shadow"
      >
        <LogoCycle paused={open || !visible} />
        <span className="hidden lg:inline text-sm font-bold">Ask AI about NorthGauge</span>
        {/* Same arrow dot as the header CTA. Hover turns it like the CTA; open points it up at the menu. */}
        <span
          className={`hidden lg:flex w-8 h-8 shrink-0 rounded-full bg-ng-orange text-ng-offwhite items-center justify-center transition-transform ${
            open ? "-rotate-45" : "group-hover:rotate-45"
          }`}
          aria-hidden="true"
        >
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </button>
    </div>
  );
}
