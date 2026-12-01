/** Set in next.config.ts. Never a domain that does not serve this site. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://northgauge-umber.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "NorthGauge";
export const SITE_TITLE = "NorthGauge | Performance, creative and retention for D2C brands";
export const SITE_DESCRIPTION =
  "NorthGauge runs ads, creative and retention for D2C brands as one P&L. Start with a free P&L audit that finds the gap between ROAS and margin.";

export const CONTACT_EMAIL = "hello@northgauge.com";
/** Data requests (privacy policy). Make sure this inbox is monitored before launch. */
export const PRIVACY_EMAIL = "privacy@northgauge.com";

/** Last real content change per page (sitemap lastmod, llms.txt). Bump a page's date when its copy changes. */
export const PAGE_UPDATED = {
  "/": "2026-12-01",
  "/media-buying": "2026-12-01",
  "/hook-os": "2026-12-01",
  "/privacy": "2026-11-27",
  "/terms": "2026-11-27",
} as const;
