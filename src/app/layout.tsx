import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Bricolage_Grotesque, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import { REGION_SCRIPT } from "@/lib/region-script";
import { SHOW_SAMPLES } from "@/lib/content";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  applicationName: SITE_NAME,
  category: "Marketing agency",
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: SHOW_SAMPLES ? { index: false, follow: false } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#FCF5CD",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`global ${jakarta.variable} ${bricolage.variable} ${instrumentSerif.variable} scroll-smooth`}
    >
      <head>
        {/* Region before first paint: Global $ by default, India ₹ via #india or the saved choice. */}
        <script dangerouslySetInnerHTML={{ __html: REGION_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-ng-offwhite text-ng-charcoal font-sans antialiased selection:bg-ng-orange selection:text-white">
        <script
          // Runs before paint so returning visitors never see the splash flash.
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement,r=matchMedia("(prefers-reduced-motion: reduce)").matches;if(r)d.dataset.motion="reduce";if(r||sessionStorage.getItem("ng_splash_seen"))d.dataset.splash="skip"}catch(e){}`,
          }}
        />
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        <noscript>
          <style>{`[data-hero-anim]{opacity:1!important}.ng-splash{display:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-full focus:bg-ng-charcoal focus:text-white focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider"
        >
          Skip to content
        </a>
        {children}
        {SHOW_SAMPLES && (
          <p className="fixed bottom-4 left-4 z-[55] pointer-events-none rounded-full bg-ng-charcoal text-ng-offwhite px-3 py-1.5 text-xs font-bold">
            Draft · sample content
          </p>
        )}
      </body>
    </html>
  );
}
