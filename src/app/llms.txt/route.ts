import type { FaqItem } from "@/components/FAQ";
import { HOOK_FAQ, MAIN_FAQ, MB_FAQ } from "@/components/faqs";
import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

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

${SITE_NAME} is a performance, creative and retention team for D2C brands, run as one P&L. Founded in 2022, based in Mumbai, working with brands in India, the US, UK, Middle East and Australia. Backed and funded by the Indian School of Business (ISB) through its I-Venture Immersive programme.

Key terms for every client: you own every ad account and asset; a named Growth Lead in the contract; a flat fee with zero markup on ad spend; a creative count written into the contract (shortfall credited against the next invoice); a 90-day start, then a 30-day exit with no exit fee. ROAS is not guaranteed; work is judged on contribution margin from kept orders.

Fit: D2C brands in beauty and personal care, health and nutrition, or fashion, spending $50k+ a month on ads (₹8 lakh+ in India), willing to share order, margin and returns data.

## Pages

- [Home](${SITE_URL}/): the leak between dashboard ROAS and margin in the bank, the Gauge Method (Measure, Make, Scale, Keep), a 30-second leak test and a break-even ROAS calculator.
- [Media buying](${SITE_URL}/media-buying): Meta-led media buying across Google, quick commerce and DSP, bought by contribution margin from kept orders.
- [Hook OS](${SITE_URL}/hook-os): content that doubles as ad tests, built from a library of 15,000+ winning ads, scored on FASCINATE and reported on hook rate and cost per purchase.

## Getting started

- [See if you're a fit](${SITE_URL}/#audit): a short fit check, then a free 30-minute P&L audit on your real numbers.
- Email: ${CONTACT_EMAIL}

## FAQ: NorthGauge

${faq(MAIN_FAQ)}

## FAQ: Media buying

${faq(MB_FAQ)}

## FAQ: Hook OS

${faq(HOOK_FAQ)}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
