export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://northgauge.com";

export const SITE_NAME = "NorthGauge";
export const SITE_TITLE = "NorthGauge | Performance, creative and retention for D2C brands";
export const SITE_DESCRIPTION =
  "Your growth isn't stuck. It's leaking. NorthGauge finds the gap between ROAS and margin in a free P&L audit, then runs ads, creative and retention to close it. Since 2022, backed and funded by ISB.";

export const CONTACT_EMAIL = "hello@northgauge.com";
/** Data requests (privacy policy). Make sure this inbox is monitored before launch. */
export const PRIVACY_EMAIL = "privacy@northgauge.com";

/** Last content update, used as lastModified in the sitemap. Bump when page copy changes. */
export const SITE_UPDATED = "2026-11-26";
