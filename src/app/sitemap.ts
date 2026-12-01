import type { MetadataRoute } from "next";
import { PAGE_UPDATED, SITE_URL } from "@/lib/site";

/** HTML pages only. changefreq and priority are left out: Google ignores both. */
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(PAGE_UPDATED).map(([path, lastModified]) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified,
  }));
}
