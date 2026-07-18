import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookies",
  description: "How ThoughtsWin Systems uses cookies and similar technologies.",
};

/* PLACEHOLDER — requires review by counsel before launch. */
export default function CookiesPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookie Policy"
      intro="How we use cookies and similar technologies on this website, and how to control them."
      sections={[
        {
          heading: "What cookies we use",
          body: [
            "We use strictly necessary cookies required for the site to function, and may use analytics cookies to understand how the site is used in aggregate.",
            "We do not use advertising or cross-site tracking cookies.",
          ],
        },
        {
          heading: "Managing cookies",
          body: [
            "Most browsers let you refuse or delete cookies through their settings. Disabling strictly necessary cookies may affect site functionality.",
          ],
        },
        {
          heading: "Changes and contact",
          body: [
            "We may update this policy as our use of cookies changes. Material changes will be reflected on this page.",
            `Questions can be directed to ${site.email}.`,
          ],
        },
      ]}
    />
  );
}
