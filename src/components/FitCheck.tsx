"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { preconnect } from "react-dom";
import Cal, { getCalApi } from "@calcom/embed-react";
import { CalendarDays, Mail } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";
import { onPrefill, readPrefill } from "@/lib/prefill";
import { useRegion } from "@/lib/region";
import { track } from "@/lib/track";
import { FOUNDER_VIDEO } from "@/lib/content";
import Media from "./Media";
import { SectionHead } from "./ui";

export type FitCheckProps = {
  /** Lead source sent to Cal.com as booking metadata: main | media-buying | hook-os */
  source: "main" | "media-buying" | "hook-os";
  calLink: string;
  eyebrow: string;
  heading: ReactNode;
  body: string;
  note: string;
  founderVideo?: boolean;
  tone?: "cream" | "orange";
};

/**
 * "Fit check" (#audit). The visitor books straight into Cal.com; the booking questions
 * (country, WhatsApp, spend band, focus) are configured on the Cal.com event itself.
 */
export default function FitCheck({
  source,
  calLink,
  eyebrow,
  heading,
  body,
  note,
  founderVideo = false,
  tone = "cream",
}: FitCheckProps) {
  const region = useRegion();
  const embedRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [notes, setNotes] = useState("");
  const namespace = `fit-${source}`;
  const orange = tone === "orange";

  // Calculator answers carry into the booking notes.
  useEffect(() => {
    const t = setTimeout(() => setNotes(readPrefill()?.notes ?? ""), 0);
    const off = onPrefill((p) => setNotes(p.notes ?? ""));
    return () => {
      clearTimeout(t);
      off();
    };
  }, []);

  // Open the connection to Cal.com straight away so the embed starts faster.
  if (calLink) preconnect("https://app.cal.com");

  // Preload the Cal.com embed once the page is idle after first paint, so it's ready before anyone scrolls
  // there. It still loads at once if the visitor gets close sooner (e.g. jumps straight to #audit).
  useEffect(() => {
    const el = embedRef.current;
    if (!el || !calLink) return;
    const start = () => setNear(true);
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 2500 })
      : window.setTimeout(start, 1500);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "800px 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [calLink]);

  useEffect(() => {
    if (!near) return;
    let cancelled = false;
    (async () => {
      const cal = await getCalApi({ namespace });
      if (cancelled) return;
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: { light: { "cal-brand": "#FF4B00" }, dark: { "cal-brand": "#FF4B00" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
      cal("on", {
        action: "bookingSuccessful",
        callback: () => track("fit_check_submit", { source, region }),
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [near, namespace, source, region]);

  // Cal sizes its iframe to the booker's height. Stop the iframe scrolling on its own: on phones a swipe that
  // starts on the calendar would otherwise scroll inside the frame (then rubber-band back) instead of the page.
  useEffect(() => {
    const el = embedRef.current;
    if (!near || !el) return;
    const lock = () =>
      el.querySelectorAll("iframe").forEach((f) => {
        if (f.getAttribute("scrolling") === "no") return;
        f.setAttribute("scrolling", "no");
        f.style.overflow = "hidden";
      });
    lock();
    const mo = new MutationObserver(lock);
    mo.observe(el, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [near]);

  return (
    <section
      id="audit"
      data-marker
      className={`relative py-24 sm:py-32 overflow-hidden ${orange ? "bg-ng-orange text-ng-offwhite" : "bg-ng-cream text-ng-charcoal"}`}
    >
      <div className="absolute -bottom-28 -right-28 w-[450px] sm:w-[650px] h-[450px] sm:h-[650px] opacity-[0.06] pointer-events-none select-none">
        <Image src="/northgauge-hook.svg" alt="" fill className="object-contain brightness-0" />
      </div>

      {/* One column as wide as Cal's desktop booker (1040px), so the heading and the booker share a left edge and the card has no side gutters. */}
      <div className="max-w-[calc(1040px+3rem)] sm:max-w-[calc(1040px+5rem)] mx-auto px-6 sm:px-10 relative z-10">
        {/* Top: pitch, with the founder video beside it when shown */}
        <div className={founderVideo ? "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end" : ""}>
          <SectionHead
            eyebrow={eyebrow}
            title={heading}
            body={body}
            size="md"
            tone={orange ? "orange" : "light"}
            className={founderVideo ? "lg:col-span-7" : "max-w-3xl"}
          />
          {founderVideo && (
            <Media
              item={{ label: "Founder video", aspect: "16/9", src: FOUNDER_VIDEO.src || FOUNDER_VIDEO.poster, poster: FOUNDER_VIDEO.poster }}
              tone="charcoal"
              className="lg:col-span-5 shadow-card"
            />
          )}
        </div>

        {/* Cal.com booking at full width, so it shows its horizontal layout: details · calendar · times */}
        <div className="mt-10 sm:mt-12 bg-ng-offwhite text-ng-charcoal rounded-card shadow-card overflow-hidden">
          <div ref={embedRef} className="min-h-[560px] relative" data-lenis-prevent>
            {calLink ? (
              near && (
                <Cal
                  namespace={namespace}
                  calLink={calLink}
                  style={{ width: "100%", minHeight: 560 }}
                  config={{
                    layout: "month_view",
                    theme: "light",
                    ...(notes ? { notes } : {}),
                    "metadata[source]": source,
                    "metadata[region]": region,
                  }}
                />
              )
            ) : (
              // No Cal.com link configured: keep a working route to us.
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center gap-5 px-6">
                <span className="w-14 h-14 rounded-full bg-ng-cream text-ng-orange flex items-center justify-center">
                  <CalendarDays className="w-6 h-6" />
                </span>
                <p className="text-lg font-bold max-w-sm">Booking opens here shortly.</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Fit check")}${notes ? `&body=${encodeURIComponent(notes)}` : ""}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ng-charcoal text-ng-offwhite text-xs font-bold uppercase tracking-wider"
                >
                  <Mail className="w-4 h-4" /> {CONTACT_EMAIL}
                </a>
              </div>
            )}
          </div>
        </div>
        <p className={`text-center text-xs mt-5 font-medium leading-relaxed ${orange ? "text-ng-offwhite" : "text-ng-charcoal/65"}`}>{note}</p>
      </div>
    </section>
  );
}
