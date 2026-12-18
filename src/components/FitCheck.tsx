import type { ReactNode } from "react";
import Image from "next/image";
import { CalendarDays, Mail } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";
import { CALENDAR_BOOKING_URL, FOUNDER_VIDEO } from "@/lib/content";
import Media from "./Media";
import { FitButton, SectionHead } from "./ui";

export type FitCheckProps = {
  /** Which page the booking click came from, for analytics: main | media-buying | hook-os */
  source: "main" | "media-buying" | "hook-os";
  eyebrow: string;
  heading: ReactNode;
  body: string;
  note: string;
  founderVideo?: boolean;
  tone?: "cream" | "orange";
};

/** "Fit check" (#audit). "Book a call" opens the client's Google Calendar appointment page in a new tab. */
export default function FitCheck({ source, eyebrow, heading, body, note, founderVideo = false, tone = "cream" }: FitCheckProps) {
  const orange = tone === "orange";

  return (
    <section
      id="audit"
      data-marker
      className={`relative py-24 sm:py-32 overflow-hidden ${orange ? "bg-ng-orange text-ng-offwhite" : "bg-ng-cream text-ng-charcoal"}`}
    >
      <div className="absolute -bottom-28 -right-28 w-[450px] sm:w-[650px] h-[450px] sm:h-[650px] opacity-[0.06] pointer-events-none select-none">
        <Image src="/northgauge-hook.svg" alt="" fill className="object-contain brightness-0" />
      </div>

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

        <div className="mt-10 sm:mt-12 bg-ng-offwhite text-ng-charcoal rounded-card shadow-card px-6 py-14 sm:py-20 flex flex-col items-center text-center gap-5">
          <span className="w-14 h-14 rounded-full bg-ng-cream text-ng-orange flex items-center justify-center">
            <CalendarDays className="w-6 h-6" />
          </span>
          {CALENDAR_BOOKING_URL ? (
            <>
              <p className="text-lg font-bold max-w-sm">Pick a time that suits you.</p>
              <FitButton tone="orange" label="Book a call" href={CALENDAR_BOOKING_URL} where={`booking_${source}`} />
            </>
          ) : (
            // No booking link configured: keep a working route to us.
            <>
              <p className="text-lg font-bold max-w-sm">Booking opens here shortly.</p>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Fit check")}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ng-charcoal text-ng-offwhite text-xs font-bold uppercase tracking-wider"
              >
                <Mail className="w-4 h-4" /> {CONTACT_EMAIL}
              </a>
            </>
          )}
        </div>
        <p className={`text-center text-xs mt-5 font-medium leading-relaxed ${orange ? "text-ng-offwhite" : "text-ng-charcoal/65"}`}>{note}</p>
      </div>
    </section>
  );
}
