"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import MobileMenu from "./MobileMenu";
import RegionSwitch from "./RegionSwitch";
import { FitButton, Fill, SmartLink } from "./ui";
import { SHOW_SAMPLES, STATS } from "@/lib/content";
import { track } from "@/lib/track";
import { shellOf } from "@/lib/dom";

export type PageKey = "main" | "media-buying" | "hook-os" | "other";

/** Where "See if you're a fit" points: this page's booking section, or the home page's. */
export const bookHref = (page: PageKey) => (page === "other" ? "/#audit" : "#audit");

export function navLinks(page: PageKey) {
  return [
    { label: "Media buying", href: "/media-buying", active: page === "media-buying" },
    { label: "Hook OS", href: "/hook-os", active: page === "hook-os" },
    { label: "Results", href: page === "main" ? "#work" : SHOW_SAMPLES && page === "media-buying" ? "#cases" : "/#work", active: false },
  ];
}

export default function Header({ page }: { page: PageKey }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // The nav row starts hidden (data-hero-anim) so the hero entrance can reveal it. Pages without a hero
  // (privacy, terms, 404) have nothing to reveal it, so show it straight away there.
  const rowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = rowRef.current;
    if (row && !shellOf(row).querySelector("[data-hero-line]")) row.style.opacity = "1";
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const resultsHref = page === "main" ? "#work" : SHOW_SAMPLES && page === "media-buying" ? "#cases" : "/#work";

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Top bar: collapses once the page scrolls */}
        <div
          className={`bg-ng-charcoal text-ng-offwhite overflow-hidden transition-[max-height] duration-300 ${
            scrolled ? "max-h-0" : "max-h-12"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-10 py-2 flex items-center justify-center gap-x-3 text-xs font-bold tracking-wide whitespace-nowrap">
            <span>Since 2022</span>
            <span className="text-ng-orange" aria-hidden="true">·</span>
            {SHOW_SAMPLES && (
              <>
            <span className="hidden sm:inline">
              <Fill text={STATS.brandsGrown} /> brands grown
            </span>
            <span className="hidden sm:inline text-ng-orange" aria-hidden="true">·</span>
              </>
            )}
            <span>Backed by ISB</span>
            {SHOW_SAMPLES && (
              <>
            <span className="text-ng-orange" aria-hidden="true">·</span>
            <SmartLink href={resultsHref} className="relative inline-flex items-center gap-1 underline underline-offset-4 decoration-ng-orange after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] hover:text-ng-orange">
              See results <ArrowRight className="w-3 h-3" />
            </SmartLink>
              </>
            )}
          </div>
        </div>

        <div
          className={`px-6 sm:px-10 transition-all duration-300 ${
            scrolled
              ? "py-2.5 bg-ng-cream/85 backdrop-blur-md border-b border-ng-charcoal/10 shadow-[0_4px_20px_rgba(31,31,31,0.06)]"
              : "py-4 sm:py-5 bg-transparent border-b border-transparent"
          }`}
        >
          <div ref={rowRef} data-hero-anim data-header-row className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            {/* Left: nav pills */}
            <nav aria-label="Main" className="hidden lg:flex items-center gap-2 flex-1">
              {navLinks(page).map((l) => (
                <SmartLink
                  key={l.label}
                  href={l.href}
                  aria-current={l.active ? "page" : undefined}
                  className={`px-4 xl:px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-150 ${
                    l.active
                      ? "bg-ng-charcoal text-ng-offwhite border-ng-charcoal"
                      : "bg-white text-ng-charcoal hover:text-ng-orange border-ng-charcoal/10 hover:border-ng-charcoal/30"
                  }`}
                >
                  {l.label}
                </SmartLink>
              ))}
            </nav>

            {/* Centre: wordmark */}
            <SmartLink href={page === "main" ? "#top" : "/"} className="flex items-center min-h-11 group" aria-label="NorthGauge home">
              <div
                className={`relative transition-all ${
                  scrolled ? "h-8 w-32 sm:h-10 sm:w-40" : "h-9 w-36 sm:h-12 sm:w-48"
                } group-hover:scale-105 duration-200`}
              >
                {/* Wordmark in brand orange: the SVG is used as a mask over an orange fill. */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-ng-orange"
                  style={{
                    maskImage: "url(/northgauge-wordmark.svg)",
                    WebkitMaskImage: "url(/northgauge-wordmark.svg)",
                    maskSize: "contain",
                    WebkitMaskSize: "contain",
                    maskRepeat: "no-repeat",
                    WebkitMaskRepeat: "no-repeat",
                    maskPosition: "center",
                    WebkitMaskPosition: "center",
                  }}
                />
              </div>
            </SmartLink>

            {/* Right: region switch (tablet up; on phones it lives in the menu) + primary button, always visible */}
            <div className="flex items-center justify-end gap-2 sm:gap-3 flex-1">
              <RegionSwitch className="hidden md:inline-flex" />
              {/* Phones: a compact one-line pill, so it fits beside the logo and menu even at 360px. */}
              <SmartLink
                href={bookHref(page)}
                onClick={() => track("cta_click", { label: "Am I a fit?", where: "header" })}
                className="sm:hidden inline-flex items-center whitespace-nowrap rounded-full bg-ng-orange text-ng-offwhite px-4 h-11 text-xs font-bold uppercase tracking-wider shadow-md"
              >
                Am I a fit?
              </SmartLink>
              <span className="hidden sm:inline-flex">
                <FitButton size="sm" where="header" href={bookHref(page)} />
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-11 h-11 shrink-0 flex items-center justify-center rounded-full bg-white border border-ng-charcoal/15 text-ng-charcoal"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise trap a fixed overlay. */}
      <MobileMenu page={page} open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
