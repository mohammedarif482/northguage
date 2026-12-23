import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { CONTACT_EMAIL, PRIVACY_EMAIL, SITE_NAME } from "@/lib/site";

// DRAFT: written from how the site actually works today. Have it reviewed by a lawyer before launch,
// and update it whenever a new tool (analytics, CRM, chat, ads pixel) is added.
const UPDATED = "19 December 2026";

export const metadata: Metadata = pageMeta({ title: "Privacy policy", path: "/privacy", description: `How ${SITE_NAME} collects, uses and protects the information you share through this website.` });

const mail = (e: string) => <a href={`mailto:${e}`}>{e}</a>;

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        {SITE_NAME} is a performance, creative and retention agency based in Mumbai, working with brands across
        India. We are responsible for the personal information described in
        this policy. You can reach us at {mail(PRIVACY_EMAIL)} for anything about your data.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>We only collect what you choose to give us, plus the basic technical data any website receives.</p>
        <ul>
          <li>
            <strong>Booking a fit check.</strong> When you book through our scheduling provider (Cal.com) we receive
            your name, email and your answers to the booking questions.
          </li>
          <li>
            <strong>Emails you send us.</strong> Whatever you include when you write to {mail(CONTACT_EMAIL)}.
          </li>
          <li>
            <strong>The calculator.</strong> The numbers you enter are worked out in your browser and are not sent
            to us. If you ask for your result, we receive the WhatsApp number and monthly ad spend band you give us.
          </li>
          <li>
            <strong>The fit quiz.</strong> If you leave your email after the quiz, we receive it with your answers and
            your score.
          </li>
          <li>
            <strong>Your preferences.</strong> Your analytics choice, and whether you have already seen or closed
            our pop-ups, are saved in your own browser&rsquo;s storage, not on our servers.
          </li>
          <li>
            <strong>Technical data.</strong> Our hosting provider (Vercel) keeps standard server logs, such as IP
            address, browser type and the pages requested, to run and secure the site.
          </li>
          <li>
            <strong>Analytics, only if you accept.</strong> If you accept analytics, we load Plausible Analytics. It
            is cookieless and counts page visits without identifying you. If you decline, nothing loads.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    body: (
      <>
        <p>We use your information to:</p>
        <ul>
          <li>reply to you and run the fit check and free P&amp;L audit you asked for;</li>
          <li>prepare for and follow up on calls you booked;</li>
          <li>understand which pages are useful, if you accepted analytics;</li>
          <li>keep the website secure and working.</li>
        </ul>
        <p>
          We do not add you to marketing lists without asking, we do not sell your data, and we set no advertising
          cookies on this site.
        </p>
      </>
    ),
  },
  {
    id: "who-we-share-it-with",
    title: "Who we share it with",
    body: (
      <>
        <p>Only with the service providers that help us run the site and reply to you, and only for that purpose:</p>
        <ul>
          <li>Cal.com, for scheduling;</li>
          <li>Google Sheets, for storing the details you leave in the calculator pop-up and the fit quiz;</li>
          <li>Vercel, for hosting;</li>
          <li>Plausible Analytics, only if you accept analytics;</li>
          <li>our email provider, for messages you send us.</li>
        </ul>
        <p>
          We may also share information if the law requires it. These providers may process data outside your
          country; we use providers that protect it to a standard consistent with this policy.
        </p>
      </>
    ),
  },
  {
    id: "how-long-we-keep-it",
    title: "How long we keep it",
    body: (
      <p>
        We keep booking and contact details for as long as we need them to reply to you, run the audit and, if we
        work together, deliver the engagement. After that we delete them, unless the law requires us to keep them for
        longer. You can ask us to delete them sooner at any time.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>
          Depending on where you live, you may have the right to access the information we hold about you, correct it,
          delete it, receive a copy of it, object to how we use it, or withdraw consent you gave. To do any of these,
          email {mail(PRIVACY_EMAIL)}. We will reply within 30 days.
        </p>
        <p>
          You can change your analytics choice at any time by clearing this site&rsquo;s data in your browser; the
          banner will ask again.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        The site is served only over HTTPS, and we limit who can see booking details to the people preparing your
        audit. No method of sending or storing data is perfectly secure, but we take reasonable steps to protect it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        If we change how we handle personal information, we will update this page and the date at the top. For
        significant changes affecting people who have booked with us, we will tell you directly.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Your data"
      title="Privacy policy"
      updated={UPDATED}
      intro={
        <p>
          This policy explains what we collect when you use this website or book a fit check with us, why, and what
          you can ask us to do with it. The short version: we only use what you give us to reply to you, and we never
          sell it.
        </p>
      }
      sections={sections}
    />
  );
}
