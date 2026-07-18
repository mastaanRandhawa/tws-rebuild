import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How ThoughtsWin Systems collects, uses, and protects personal data.",
};

/* PLACEHOLDER — requires review by counsel before launch. */
export default function PrivacyPolicy() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="How we collect, use, and protect personal information across our website and engagements."
      sections={[
        {
          heading: "Information we collect",
          body: [
            "We collect information you provide directly — such as your name, company, email address, and the content of enquiries submitted through our contact forms.",
            "We also collect limited technical information automatically, including browser type, device characteristics, and pages visited, for the purpose of operating and improving the site.",
          ],
        },
        {
          heading: "How we use information",
          body: [
            "Information is used to respond to enquiries, deliver contracted services, meet legal and regulatory obligations, and improve our website and offerings.",
            "We do not sell personal information.",
          ],
        },
        {
          heading: "Client data in engagements",
          body: [
            "Data processed on behalf of clients during an engagement is governed by the applicable services agreement and data processing agreement, not by this policy.",
            "Client data is not used to train shared models. See our security practices for detail on controls.",
          ],
        },
        {
          heading: "Data retention and your rights",
          body: [
            "We retain personal information only as long as necessary for the purposes described or as required by law.",
            `Depending on your jurisdiction, you may have the right to access, correct, or delete personal information we hold about you. Contact ${site.email} to make a request.`,
          ],
        },
        {
          heading: "International transfers",
          body: [
            "We operate from Canada, the United States, and India. Personal information may be processed in any of these jurisdictions under appropriate safeguards.",
          ],
        },
        {
          heading: "Contact",
          body: [
            `Questions about this policy can be directed to ${site.email}.`,
          ],
        },
      ]}
    />
  );
}
