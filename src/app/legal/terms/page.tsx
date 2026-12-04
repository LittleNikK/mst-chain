import type { Metadata } from "next";
import { LegalPage } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that govern your use of the MST Chain website and services.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      current="/legal/terms"
      updated="December 2026"
      intro="These Terms of Use govern your access to and use of the MST Chain website and related services. By using the site, you agree to these terms."
      sections={[
        {
          heading: "Use of the website",
          body: [
            "You may use the website for lawful purposes only. You agree not to:",
            [
              "Interfere with or disrupt the website, its servers or networks.",
              "Attempt to gain unauthorised access to any part of the services.",
              "Use the website to distribute malware, spam or unlawful content.",
            ],
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            "The MST Chain name, logo, content and design of this website are owned by MST Chain or its licensors. Open-source software is provided under its own licence terms.",
          ],
        },
        {
          heading: "Wallets and transactions",
          body: [
            "You are solely responsible for your wallets, private keys and any transactions you make. Blockchain transactions are irreversible, and MST Chain cannot recover lost keys or reverse transfers.",
          ],
        },
        {
          heading: "Third-party links",
          body: [
            "The website may link to third-party sites and applications. We do not control and are not responsible for their content, policies or practices.",
          ],
        },
        {
          heading: "Disclaimer of warranties",
          body: [
            "The website and services are provided \"as is\" and \"as available\", without warranties of any kind, express or implied.",
          ],
        },
        {
          heading: "Limitation of liability",
          body: [
            "To the fullest extent permitted by law, MST Chain is not liable for any indirect, incidental or consequential damages, or any loss of data, funds or profits, arising from your use of the website or services.",
          ],
        },
        {
          heading: "Changes to these terms",
          body: [
            "We may revise these terms at any time. Continued use of the website after changes are posted means you accept the revised terms.",
          ],
        },
      ]}
    />
  );
}
