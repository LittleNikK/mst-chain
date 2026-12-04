import type { Metadata } from "next";
import { LegalPage } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How MST Chain collects, uses and protects information when you use our website and services.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      current="/legal/privacy"
      updated="December 2026"
      intro="This Privacy Policy explains what information MST Chain collects when you visit our website or use our services, how we use it, and the choices you have."
      sections={[
        {
          heading: "Information we collect",
          body: [
            "We collect only what we need to run and improve our services:",
            [
              "Information you give us, such as your name and email when you contact us, subscribe, or apply to a programme.",
              "Usage data, such as pages visited, browser type and device information, collected through cookies and similar technologies.",
              "Public blockchain data. Transactions on MST Chain are public by design and are not controlled by us.",
            ],
          ],
        },
        {
          heading: "How we use information",
          body: [
            [
              "To provide, operate and improve the website and services.",
              "To respond to enquiries and send updates you have asked for.",
              "To keep our services secure and prevent misuse.",
              "To meet legal and regulatory obligations.",
            ],
          ],
        },
        {
          heading: "Sharing",
          body: [
            "We do not sell your personal information. We share it only with service providers who help us operate (for example hosting and analytics), when required by law, or with your consent.",
          ],
        },
        {
          heading: "Cookies",
          body: [
            "We use cookies to remember preferences and understand how the site is used. You can block or delete cookies in your browser settings; some features may then not work as intended.",
          ],
        },
        {
          heading: "Data retention and security",
          body: [
            "We keep personal information only as long as needed for the purposes above and use reasonable technical and organisational measures to protect it. No method of transmission or storage is completely secure.",
          ],
        },
        {
          heading: "Your rights",
          body: [
            "Depending on where you live, you may have the right to access, correct, delete or restrict use of your personal information, or to object to its processing. To make a request, contact us using the details below.",
          ],
        },
        {
          heading: "Changes to this policy",
          body: [
            "We may update this policy from time to time. The date at the top shows when it was last changed.",
          ],
        },
      ]}
    />
  );
}
