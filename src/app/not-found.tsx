import SiteShell from "@/components/SiteShell";
import { FitButton, GhostButton, Hi } from "@/components/ui";

/** 404 inside the normal site frame, so the header, nav and footer are all still there. */
export default function NotFound() {
  return (
    <SiteShell
      page="other"
      footerHeading={
        <>
          Still guessing?
          <br />
          <Hi>Find the leak.</Hi>
        </>
      }
    >
      <section
        id="top"
        className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-6 pt-40 pb-24 bg-ng-cream overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[260px] sm:w-[340px] aspect-[203.66/357.03] bg-ng-orange/10 pointer-events-none"
          style={{
            maskImage: "url(/northgauge-hook.svg)",
            WebkitMaskImage: "url(/northgauge-hook.svg)",
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        />
        <div className="relative z-10 flex flex-col items-center">
          <p className="font-serif italic text-xl sm:text-2xl text-ng-orange-ink leading-none mb-4">404 · Off the line</p>
          <h1 className="font-display font-extrabold text-6xl sm:text-8xl uppercase tracking-tight text-ng-orange leading-[0.9] mb-6">
            Nothing
            <br />
            biting here.
          </h1>
          <p className="text-base sm:text-lg text-ng-charcoal/80 font-medium max-w-md mb-8">
            This page slipped off the hook. Head back, or go straight to what you came for.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <FitButton label="Back to home" href="/" where="404" />
            <GhostButton href="/media-buying">Media buying</GhostButton>
            <GhostButton href="/hook-os">Hook OS</GhostButton>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
