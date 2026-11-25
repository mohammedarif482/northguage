import type { FaqItem } from "@/components/FAQ";
import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

/** Renders a JSON-LD block. `<` is escaped so the JSON can never close the script tag early. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/northgauge-wordmark.svg`,
  image: `${SITE_URL}/opengraph-image`,
  description: SITE_DESCRIPTION,
  email: CONTACT_EMAIL,
  foundingDate: "2022",
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
  areaServed: ["India", "United States", "United Kingdom", "United Arab Emirates", "Saudi Arabia", "Australia"],
  knowsAbout: ["Performance marketing", "Media buying", "Meta ads", "Creative strategy", "Retention marketing", "D2C growth"],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

/** FAQPage data from the on-page FAQ (only answers that are plain text). */
export function faqLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items
      .filter((f) => typeof f.a === "string")
      .map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a as string },
      })),
  };
}

/** Service + breadcrumb data for a service page. */
export function serviceLd({ name, path, description }: { name: string; path: string; description: string }) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name,
      description,
      url: `${SITE_URL}${path}`,
      serviceType: name,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: organizationLd.areaServed,
      audience: { "@type": "BusinessAudience", audienceType: "D2C brands" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
        { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
      ],
    },
  ];
}
