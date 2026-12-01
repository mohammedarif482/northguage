import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { faqLd, JsonLd, serviceLd } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import FeaturedCase from "@/components/media/FeaturedCase";
import LogoRows from "@/components/LogoRows";
import { AuditFindings, GrowthPlan, Structure } from "@/components/media/Findings";
import { RetentionLoop, WeeklyRhythm } from "@/components/media/Channels";
import { CaseTabs, ReportTable } from "@/components/media/Cases";
import Guarantee from "@/components/Guarantee";
import FitSection from "@/components/FitSection";
import FitCheck from "@/components/FitCheck";
import FAQ from "@/components/FAQ";
import FishingLine from "@/components/FishingLine";
import { MB_FAQ } from "@/components/faqs";
import { Hi, R } from "@/components/ui";
import { CAL, SHOW_SAMPLES, SPEND_BANDS } from "@/lib/content";

const MB_DESCRIPTION =
  "Meta-led media buying across Google, quick commerce and DSP, bought by contribution margin from kept orders. Flat fee, zero markup on spend, you own the ad accounts.";

export const metadata: Metadata = {
  title: "Media buying",
  description: MB_DESCRIPTION,
  alternates: { canonical: "/media-buying" },
  openGraph: { description: MB_DESCRIPTION, url: "/media-buying", title: "Media buying | NorthGauge", images: "/opengraph-image" },
  twitter: { card: "summary_large_image", title: "Media buying | NorthGauge", description: MB_DESCRIPTION, images: "/twitter-image" },
};

export default function MediaBuyingPage() {
  return (
    <>
      {serviceLd({ name: "Media buying", path: "/media-buying", description: MB_DESCRIPTION }).map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <JsonLd data={faqLd(MB_FAQ)} />
    <SiteShell
      page="media-buying"
      footerHeading={
        <>
          Spend more.
          <br />
          <Hi>Keep more.</Hi>
        </>
      }
    >
      <PageHero
        eyebrow="Media buying · Meta, Google, quick commerce and DSP"
        lines={[{ text: "Buy media by margin." }, { text: "Not by ROAS.", ink: "charcoal" }]}
        body={
          <>
            For D2C brands spending <R india={SPEND_BANDS.india.fitFrom} global={SPEND_BANDS.global.fitFrom} /> a month whose ROAS drops every time they push spend.
            Meta leads, the other channels follow, and every rupee and dollar is judged on contribution margin from kept orders.
          </>
        }
        extra={SHOW_SAMPLES ? <FeaturedCase /> : undefined}
        secondary={SHOW_SAMPLES ? { href: "#cases", label: "See the case studies" } : { href: "#plan", label: "See the growth plan" }}
        ticks={[
          "Since 2022",
          "You own the ad accounts",
          "Flat fee, zero markup",
          "30-day exit after 90 days",
          { text: "Senior lead on your working hours", only: "global" },
        ]}
      />
      <FishingLine words={["Bought by margin", "Kept orders only", "Meta first", "One P&L"]} band="#1F1F1F" ink="#FFFDF2" anchor={0.5} />
      <LogoRows />
      <AuditFindings />
      <GrowthPlan />
      <Structure />
      <RetentionLoop />
      <WeeklyRhythm />
      {SHOW_SAMPLES && <CaseTabs />}
      <ReportTable />
      <Guarantee />
      <FitSection />
      <FitCheck
        source="media-buying"
        calLink={CAL.mediaBuying}
        eyebrow="Free ad account audit"
        heading={
          <>
            See what your ROAS is hiding.
          </>
        }
        body="Give us read-only access for 48 hours. We match your ad platforms against Shopify and show you the real numbers on a 30-minute call."
        steps={[
          { title: "Attribution gap", body: "How many of the purchases your ad platforms claim actually show up as orders." },
          { title: "Real break-even", body: "The ROAS you need per hero SKU after product cost, shipping, payment fees and returns." },
          { title: "Three fixes", body: "The three changes worth the most margin, ranked. Yours to keep, whatever you decide." },
        ]}
        note="Read-only access. Reply within one working day. ISB-backed · You own every account."
      />
      <FAQ items={MB_FAQ} />
    </SiteShell>
    </>
  );
}
