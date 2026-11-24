"use client";

import { useState, useEffect } from "react";
import Script from "next/script";
import { X } from "lucide-react";

const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ?? "";

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

export default function CookieBanner({ onOpenPrivacy }: CookieBannerProps) {
  const [show, setShow] = useState(false);
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    // No analytics configured → nothing non-essential to consent to, so no banner.
    if (!PLAUSIBLE_DOMAIN) return;
    let consent: string | null = null;
    try {
      consent = localStorage.getItem("ng_consent");
    } catch {}
    if (consent === "accepted") {
      const t = setTimeout(() => setConsented(true), 0);
      return () => clearTimeout(t);
    }
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const save = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem("ng_consent", value);
    } catch {}
    setConsented(value === "accepted");
    setShow(false);
  };
  const accept = () => save("accepted");
  const decline = () => save("declined");

  const analytics =
    consented && PLAUSIBLE_DOMAIN ? (
      <Script
        defer
        data-domain={PLAUSIBLE_DOMAIN}
        src="https://plausible.io/js/script.js"
        strategy="afterInteractive"
      />
    ) : null;

  if (!show) return analytics;

  return (
    <div role="dialog" aria-label="Analytics consent" className="fixed bottom-6 left-6 right-6 sm:left-auto sm:right-6 sm:max-w-sm z-50 bg-ng-offwhite rounded-xl p-5 shadow-lg border border-ng-charcoal/20 ng-rise-in">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="text-xs font-bold uppercase tracking-wider text-ng-charcoal">
          Analytics
        </div>
        <button
          onClick={decline}
          className="-m-3.5 p-3.5 text-ng-charcoal/65 hover:text-ng-charcoal"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-ng-charcoal/70 leading-relaxed mb-4">
        We&apos;d like to use privacy-friendly, cookieless analytics to see which pages
        are useful. Nothing loads unless you accept.{" "}
        <button
          onClick={onOpenPrivacy}
          className="text-ng-orange-ink underline font-semibold"
        >
          Privacy Policy
        </button>
        .
      </p>

      <div className="flex items-center gap-2">
        <button
          onClick={accept}
          className="min-h-11 px-5 rounded-full bg-ng-charcoal hover:bg-black text-ng-offwhite text-xs font-bold uppercase tracking-wider transition-colors"
        >
          Accept
        </button>
        <button
          onClick={decline}
          className="min-h-11 px-5 rounded-full border border-ng-charcoal/20 text-xs font-bold uppercase tracking-wider text-ng-charcoal/70 hover:text-ng-charcoal transition-colors"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
