import type { NextConfig } from "next";

// The address canonicals, sitemap and share images use: the explicit setting, else the project's production
// domain on Vercel (picks up a custom domain by itself once one is connected), else the current address.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "https://northgauge-umber.vercel.app";

const nextConfig: NextConfig = {
  // CALENDAR_BOOKING_URL is a public link used in client components, so it is inlined at build time.
  env: { NEXT_PUBLIC_SITE_URL: siteUrl, CALENDAR_BOOKING_URL: process.env.CALENDAR_BOOKING_URL ?? "" },
  cacheComponents: true,
  partialPrefetching: true,
  // Stock placeholder images (src/lib/content.ts). Remove once real creative is in /public.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Old static URLs from the HTML build. content-engine is now Hook OS.
  redirects() {
    return [
      { source: "/content-engine", destination: "/hook-os", permanent: true },
      { source: "/content-engine.html", destination: "/hook-os", permanent: true },
      { source: "/hook-os.html", destination: "/hook-os", permanent: true },
      { source: "/media-buying.html", destination: "/media-buying", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
