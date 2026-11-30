"use client";

import { createPortal } from "react-dom";
import { X } from "lucide-react";
import type { Creative } from "@/lib/content";
import { useModal } from "@/lib/useModal";

/** One ad at full size, uncropped. Rendered into <body> because the hero cards are transformed. */
export default function AdLightbox({ ad, onClose }: { ad: Creative; onClose: () => void }) {
  const ref = useModal<HTMLDivElement>(true, onClose);
  const src = ad.full ?? ad.src;
  const label = ad.alt ?? ad.label;
  const fit = "block max-w-full max-h-[calc(100dvh-6rem)] w-auto h-auto rounded-xl";
  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      data-lenis-prevent
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[80] bg-ng-charcoal/95 flex items-center justify-center px-4 py-12 outline-hidden"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close ad"
        className="absolute top-3 right-3 sm:top-5 sm:right-5 z-10 w-11 h-11 rounded-full bg-ng-offwhite text-ng-charcoal flex items-center justify-center"
      >
        <X className="w-5 h-5" />
      </button>
      {/\.(mp4|webm|mov)$/i.test(src) ? (
        <video src={src} poster={ad.poster} controls autoPlay loop playsInline tabIndex={0} aria-label={label} className={`${fit} aspect-[9/16] h-[calc(100dvh-6rem)]! object-contain`} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={label} className={fit} />
      )}
    </div>,
    document.body
  );
}
