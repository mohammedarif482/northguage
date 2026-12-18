import SiteShell from "@/components/SiteShell";
import { faqLd, JsonLd } from "@/lib/seo";
import Hero from "@/components/home/Hero";
import FishingLine from "@/components/FishingLine";
import LogoRows from "@/components/LogoRows";
import { IsbBacking, Metrics } from "@/components/home/Proof";
import VideoTestimonials from "@/components/home/VideoTestimonials";
import PortfolioDonuts from "@/components/home/PortfolioDonuts";
import TwoEngines from "@/components/home/TwoEngines";
import HookOsEdge from "@/components/home/HookOsEdge";
import ClientWork from "@/components/home/ClientWork";
import FitSection from "@/components/FitSection";
import FitCheck from "@/components/FitCheck";
import FAQ from "@/components/FAQ";
import { MAIN_FAQ } from "@/components/faqs";
import { Hi } from "@/components/ui";
import { CAL, SHOW_SAMPLES } from "@/lib/content";

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd(MAIN_FAQ)} />
    <SiteShell
      page="main"
      splash
      footerHeading={
        <>
          Still guessing?
          <br />
          <Hi>Find the leak.</Hi>
        </>
      }
    >
      <Hero />
      <FishingLine words={["Ads", "Creative", "Retention", "One team", "One P&L", "All pointing north"]} band="#1F1F1F" ink="#FFFDF2" anchor={0.5} />
      <LogoRows />
      <Metrics />
      <IsbBacking />
      {SHOW_SAMPLES && <VideoTestimonials />}
      {SHOW_SAMPLES && <PortfolioDonuts />}
      <TwoEngines />
      <HookOsEdge />
      <ClientWork />
      <FitSection tightTop />
      <FitCheck
        source="main"
        calLink={CAL.main}
        eyebrow="Free P&L audit"
        heading={
          <>
            Ready to scale? Let&rsquo;s see what&rsquo;s stopping you.
          </>
        }
        body="A 30-minute working session on your real numbers. Discover where your next stage of growth is hiding, even if we never work together."
        note="Takes 60 seconds. If we are a fit, you get the free P&L audit. Reply within one working day. ISB-backed · You own every account."
      />
      <FAQ items={MAIN_FAQ} />
    </SiteShell>
    </>
  );
}
