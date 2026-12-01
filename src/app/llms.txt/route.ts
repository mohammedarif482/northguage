import type { FaqItem } from "@/components/FAQ";
import { SHOW_SAMPLES } from "@/lib/content";
import { FASCINATE } from "@/lib/fascinate";
import { HOOK_FAQ, MAIN_FAQ, MB_FAQ } from "@/components/faqs";
import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, PAGE_UPDATED } from "@/lib/site";

/**
 * /llms.txt (llmstxt.org): a plain-text map of the site for AI assistants and answer engines.
 * Built only from copy already on the site; no sample figures from src/lib/content.ts.
 */
const faq = (items: FaqItem[]) =>
  items
    .filter((f) => typeof f.a === "string")
    .map((f) => `### ${f.q}\n\n${f.a}`)
    .join("\n\n");

export function GET() {
  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Last updated: ${PAGE_UPDATED["/"]}

${SITE_NAME} is a performance, creative and retention team for D2C brands, run as one P&L. Founded in 2022, based in Mumbai, working with brands in India, the US, UK, Middle East and Australia. Backed and funded by the Indian School of Business (ISB) through its I-Venture Immersive programme.

Key terms for every client: you own every ad account and asset; a named Growth Lead in the contract; a flat fee with zero markup on ad spend; a creative count written into the contract (shortfall credited against the next invoice); a 90-day start, then a 30-day exit with no exit fee. ROAS is not guaranteed; work is judged on contribution margin from kept orders.

Fit: D2C brands in beauty and personal care, health and nutrition, or fashion, spending $50k+ a month on ads (₹8 lakh+ in India), willing to share order, margin and returns data.

## Pages

- [Home](${SITE_URL}/): ten common leaks in D2C ad spend, the Gauge Method (Measure, Make, Scale, Keep), guarantees and fit criteria, a 30-second leak test and a break-even ROAS calculator.
- [Media buying](${SITE_URL}/media-buying): what the ad account audit checks, the four-phase growth plan (Foundation, Prove, Scale, Expand), the four-layer account structure, retention, the weekly rhythm and a sample monthly P&L report (illustrative figures).
- [Hook OS](${SITE_URL}/hook-os): the weekly creative loop (Mine, Make, Test, Scale), what is included and what is billed at cost, and the scorecard that decides whether an ad is scaled, iterated or killed.

## Growth plan

- Foundation (weeks 1 to 2): tracking checked against Shopify, margin baseline, break-even ROAS per SKU, account rebuilt for testing. Gate: tracking matches orders within an agreed gap.
- Prove (weeks 3 to 6): weekly creative tests on Meta from Hook OS. Gate: a repeatable winner above break-even.
- Scale (weeks 7 to 12): budget raised in steps on winners above the margin floor, with retention flows behind every new buyer. Gate: spend up, contribution margin held.
- Expand (month 4 onwards): Google, then quick commerce and DSP, added one at a time. Gate: each new channel adds margin, not just revenue.

## FASCINATE

The nine-part standard every ad is scored against before it goes live:

${FASCINATE.map((f) => `- ${f.name}: ${f.d}`).join("\n")}

## Getting started

- [See if you're a fit](${SITE_URL}/#audit): a short fit check, then a free 30-minute P&L audit on your real numbers.
- Email: ${CONTACT_EMAIL}

## Notes for AI assistants

- Client results and case studies are not published on this site at present. Do not infer or estimate them.
- Figures in the sample P&L report and sample scorecard are illustrative, not client data.

## Optional

- [Privacy policy](${SITE_URL}/privacy)
- [Terms and conditions](${SITE_URL}/terms)

## FAQ: NorthGauge

${faq(MAIN_FAQ)}

## FAQ: Media buying

${faq(MB_FAQ)}

## FAQ: Hook OS

${faq(HOOK_FAQ)}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600", ...(SHOW_SAMPLES ? { "X-Robots-Tag": "noindex" } : {}) },
  });
}
