import type { MetadataRoute } from "next";
import { SHOW_SAMPLES } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/**
 * Open to every crawler, including AI search and answer engines (named explicitly so a future
 * blanket rule can't shut them out by accident). /llms.txt is the plain-text summary for them.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  // Preview deployments stay out of search.
  if (process.env.VERCEL_ENV === "preview") return { rules: { userAgent: "*", disallow: "/" } };
  if (SHOW_SAMPLES) {
    // Search engines may crawl so they see the noindex tag; AI crawlers are kept out of placeholder content.
    return { rules: [{ userAgent: "*", allow: "/" }, { userAgent: AI_CRAWLERS, disallow: "/" }] };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
