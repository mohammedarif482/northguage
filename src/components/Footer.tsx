"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";
import { SOCIAL, SHOW_SAMPLES } from "@/lib/content";
import { FitButton, R, SmartLink } from "./ui";
import { bookHref, type PageKey } from "./Header";

interface FooterProps {
  page: PageKey;
  heading: ReactNode;
}

export default function Footer({ page, heading }: FooterProps) {
  const lineRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const line = lineRef.current;
    if (!line || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const tw = gsap.from(line, { scaleY: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: line, start: "top 95%" } });
    return () => {
      tw.scrollTrigger?.kill();
      tw.revert();
    };
  }, []);

  const services = [
    { label: "Media buying", href: "/media-buying" },
    { label: "Hook OS", href: "/hook-os" },
    { label: "Results", href: page === "main" ? "#work" : SHOW_SAMPLES && page === "media-buying" ? "#cases" : "/#work" },
  ];
  const socials = [
    { label: "Instagram", href: SOCIAL.instagram },
    { label: "LinkedIn", href: SOCIAL.linkedin },
  ];

  return (
    <footer className="relative bg-ng-charcoal text-ng-offwhite overflow-hidden border-t border-ng-offwhite/10">
      {/* Faint looping fishing-line pattern */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="#FFFDF2" strokeOpacity="0.045" strokeWidth="34" strokeLinecap="round">
          <path d="M-60 120C120 40 260 180 210 300C160 420 20 360 60 260C110 140 320 160 430 260C560 380 520 560 380 600C250 640 230 470 340 430C470 380 640 520 700 640" />
          <path d="M620 -40C700 80 860 120 960 60C1080 -10 1180 120 1100 230C1020 340 900 260 960 170C1030 70 1220 110 1300 230C1380 350 1300 480 1200 470C1100 460 1110 340 1210 340C1340 340 1460 450 1500 520" />
          <path d="M760 940C720 820 820 700 940 720C1060 740 1060 880 960 880C860 880 880 740 1000 690C1140 630 1300 700 1340 820" />
        </g>
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 pt-14 sm:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          <div className="lg:col-span-7 flex flex-col items-start">
            <h2 className="text-5xl sm:text-7xl mb-8 font-display font-extrabold uppercase tracking-tight leading-[0.9]">{heading}</h2>
            <FitButton tone="orange" where="footer" href={bookHref(page)} className="mb-8" />
            <p className="text-base sm:text-lg font-medium leading-relaxed text-ng-offwhite/70 max-w-lg">
              Ads, creative and retention for D2C brands, run as one P&amp;L. Backed and funded by the Indian School of
              Business (ISB) through its I-Venture Immersive programme.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 min-[400px]:grid-cols-2 gap-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-ng-orange mb-5">Services</div>
              <ul className="space-y-1 text-lg sm:text-xl font-bold">
                {services.map((l) => (
                  <li key={l.label}>
                    <SmartLink href={l.href} className="inline-block py-2 hover:text-ng-orange transition-colors">
                      {l.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-ng-orange mb-5">Contact</div>
              <ul className="space-y-1 text-lg sm:text-xl font-bold">
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="inline-block py-2 hover:text-ng-orange transition-colors whitespace-nowrap text-base sm:text-lg">
                    {CONTACT_EMAIL}
                  </a>
                </li>
                {socials
                  .filter((s) => s.href)
                  .map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 py-2 hover:text-ng-orange transition-colors group"
                      >
                        <span>{s.label}</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Legal line */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mt-14 sm:mt-16 pt-6 border-t border-ng-offwhite/10 text-xs font-bold text-ng-offwhite/60">
          <p className="max-w-3xl lg:max-w-xl leading-relaxed">
            © 2026 NorthGauge · Est. 2022 · Mumbai · Working with D2C brands in India, the US, UK, Middle East and
            Australia.{" "}
            <R india="Fees exclude 18% GST." global="International fees are billed in USD." />
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <SmartLink href="/privacy" className="py-3.5 hover:text-ng-orange transition-colors">
              Privacy policy
            </SmartLink>
            <span className="text-ng-offwhite/40" aria-hidden="true">·</span>
            <SmartLink href="/terms" className="py-3.5 hover:text-ng-orange transition-colors">
              Terms
            </SmartLink>
            <span className="text-ng-offwhite/40">·</span>
            <a href="#top" className="inline-flex items-center gap-1.5 py-3.5 hover:text-ng-orange transition-colors">
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Giant bleeding wordmark. On desktop a line drops onto its hook "g", the same move as the splash. */}
      <div className="relative z-10 px-4 sm:px-6 mt-4 -mb-[6%]">
        <div ref={lineRef} aria-hidden="true" className="hidden lg:block absolute left-[calc(1.5rem+(100%-3rem)*0.528)] bottom-[96.6%] -translate-x-1/2 w-[3px] h-20 rounded-full bg-ng-cream origin-top" />
        <div
          role="img"
          aria-label="NorthGauge"
          className="w-full aspect-[1440/365] bg-ng-cream"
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
    </footer>
  );
}
