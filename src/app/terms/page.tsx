import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

// DRAFT: terms of use for the website only. Client engagements are governed by the signed agreement.
// Have a lawyer confirm the governing law, liability wording and company details before launch.
const UPDATED = "27 November 2026";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: `The terms for using the ${SITE_NAME} website, its tools and its content.`,
  alternates: { canonical: "/terms" },
  openGraph: { url: "/terms", title: `Terms and conditions | ${SITE_NAME}`, images: "/opengraph-image" },
};

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <p>
        These terms cover your use of this website, including its content, the leak test, the calculator and any
        links to other services. By using the site you agree to them. If you do not agree, please do not use the
        site.
      </p>
    ),
  },
  {
    id: "our-services",
    title: "Our services",
    body: (
      <p>
        This website describes our services. It is not an offer. Any engagement with {SITE_NAME}, including scope,
        fees, the creative count, the guarantee and exit terms, is governed only by a separate written agreement
        signed by both sides. If that agreement and these terms ever differ, the agreement wins.
      </p>
    ),
  },
  {
    id: "tools-and-results",
    title: "The leak test, calculator and results",
    body: (
      <>
        <p>
          The leak test and the break-even calculator are free tools that give general estimates from the numbers you
          enter. They are not financial, tax or legal advice, and you should not rely on them alone for business
          decisions.
        </p>
        <p>
          Results shown on this site describe past work for specific brands. They are not a promise of the same
          results for you. As we say elsewhere, nobody controls the ad auction, your pricing or your stock, so we do
          not guarantee ROAS or any other outcome on this website.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Our content",
    body: (
      <p>
        The website and its content, including text, design, the {SITE_NAME} name and logo, and the names Hook OS,
        Audit OS, FASCINATE and the Gauge Method, belong to {SITE_NAME} or are used with permission. You may view and
        share pages for your own non-commercial use. You may not copy, republish or reuse our content commercially
        without our written permission.
      </p>
    ),
  },
  {
    id: "third-parties",
    title: "Other websites and tools",
    body: (
      <p>
        The site links to services run by others, including our booking provider and the &ldquo;Ask AI&rdquo;
        assistants (such as ChatGPT, Claude, Perplexity and Google). We are not responsible for their content, their
        answers or how they handle your data; their own terms and privacy policies apply.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "Using the site fairly",
    body: (
      <p>
        Please do not misuse the site: no attempts to break or overload it, gain unauthorised access, scrape it at a
        scale that harms it, or use it for anything unlawful.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Liability",
    body: (
      <p>
        We work to keep the site accurate and available, but it is provided &ldquo;as is&rdquo;, without warranties.
        To the extent the law allows, {SITE_NAME} is not liable for any loss arising from your use of the website or
        its tools. Nothing in these terms limits liability that cannot be limited by law.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>These terms are governed by the laws of India, and the courts of Mumbai have jurisdiction over any dispute.</p>
    ),
  },
  {
    id: "changes-and-contact",
    title: "Changes and contact",
    body: (
      <p>
        We may update these terms from time to time; the date at the top shows the latest version. Questions? Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. How we handle personal information is explained in
        our <Link href="/privacy">privacy policy</Link>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="The small print, kept short"
      title="Terms and conditions"
      updated={UPDATED}
      intro={<p>The rules for using this website and its free tools, in plain English.</p>}
      sections={sections}
    />
  );
}
