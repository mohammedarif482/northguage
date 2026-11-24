"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

/**
 * Runtime error fallback for any page. Kept self-contained (no site shell) so it still renders
 * if the error came from the header, footer or another shared component.
 */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="main"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-ng-cream text-ng-charcoal"
    >
      <p className="font-serif italic text-xl sm:text-2xl text-ng-orange-ink leading-none mb-4">Something snapped</p>
      <h1 className="font-display font-extrabold text-5xl sm:text-7xl uppercase tracking-tight leading-[0.9] mb-6">
        This page <span className="text-ng-orange">didn&rsquo;t load.</span>
      </h1>
      <p className="text-base sm:text-lg text-ng-charcoal/80 font-medium max-w-md mb-8">
        Try again. If it keeps happening, email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="min-h-11 px-6 rounded-full bg-ng-charcoal text-ng-offwhite text-xs font-bold uppercase tracking-wider hover:bg-black"
        >
          Try again
        </button>
        <Link
          href="/"
          className="min-h-11 inline-flex items-center px-6 rounded-full bg-white border border-ng-charcoal/15 text-xs font-bold uppercase tracking-wider"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
