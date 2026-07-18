import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the ThoughtsWin Systems website.",
};

/* PLACEHOLDER — requires review by counsel before launch. */
export default function TermsOfService() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      intro="The terms governing your use of this website. Engagements are governed separately by their own services agreements."
      sections={[
        {
          heading: "Acceptance of terms",
          body: [
            "By accessing this website you agree to these terms. If you do not agree, please do not use the site.",
          ],
        },
        {
          heading: "Use of the site",
          body: [
            "You may use this site for lawful purposes only. You agree not to attempt unauthorized access to any part of the site or its underlying infrastructure.",
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            "All content on this site, including text, design, graphics, and product names, is owned by ThoughtsWin Systems or its licensors and is protected by applicable intellectual property law.",
          ],
        },
        {
          heading: "No warranty",
          body: [
            "Content on this site is provided for general information and does not constitute professional advice. The site is provided on an as-is basis without warranties of any kind.",
          ],
        },
        {
          heading: "Limitation of liability",
          body: [
            "To the extent permitted by law, ThoughtsWin Systems is not liable for any indirect or consequential loss arising from use of this site.",
          ],
        },
        {
          heading: "Governing law and contact",
          body: [
            "These terms are governed by the laws of British Columbia, Canada.",
            `Questions can be directed to ${site.email}.`,
          ],
        },
      ]}
    />
  );
}
