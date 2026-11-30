"use client";

import Image from "next/image";
import type { Creative } from "@/lib/content";
import Placeholder from "./Placeholder";

const aspectClass: Record<Creative["aspect"], string> = {
  "9/16": "aspect-[9/16]",
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
  "16/9": "aspect-[16/9]",
};

const isVideo = (src: string) => /\.(mp4|webm|mov)(\?|$)/i.test(src);

/**
 * One creative tile: muted looping video, image, or an intentional placeholder until the asset exists.
 * Videos are lazy (preload="none") so they never block first paint.
 */
export default function Media({
  item,
  tone = "cream",
  className = "",
  sizes = "(min-width: 1024px) 25vw, 50vw",
  radius = "rounded-2xl",
}: {
  item: Creative;
  tone?: "cream" | "orange" | "sun" | "lilac" | "charcoal";
  className?: string;
  sizes?: string;
  /** Corner radius class (smaller inside a Polaroid frame). */
  radius?: string;
}) {
  const box = `${aspectClass[item.aspect]} ${className}`;
  if (!item.src) {
    return (
      <Placeholder
        label={`${item.label} ${item.aspect.replace("/", ":")}`}
        kind={item.aspect === "4/5" || item.aspect === "1/1" ? "image" : "video"}
        tone={tone}
        className={`${box} ${radius}`}
      />
    );
  }
  if (isVideo(item.src)) {
    return (
      <video
        className={`${box} w-full object-cover ${radius} bg-ng-charcoal`}
        src={item.src}
        poster={item.poster || undefined}
        muted
        loop
        autoPlay
        playsInline
        preload="none"
        aria-label={item.alt ?? item.label}
      />
    );
  }
  return (
    <div className={`${box} relative overflow-hidden ${radius}`}>
      <Image src={item.src} alt={item.alt ?? item.label} fill sizes={sizes} className="object-cover" loading="lazy" />
    </div>
  );
}
