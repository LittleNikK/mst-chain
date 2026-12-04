import type { Metadata } from "next";
import { LegalPage } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Important Notice",
  description: "Important information about risks, forward-looking statements and the nature of content on the MST Chain website.",
};

export default function NoticePage() {
  return (
    <LegalPage
      title="Important Notice"
      current="/legal/notice"
      updated="December 2026"
      intro="Please read this notice carefully before relying on any information on this website."
      sections={[
        {
          heading: "Not financial advice",
          body: [
            "Nothing on this website is financial, investment, legal or tax advice, or an offer or solicitation to buy or sell any token, security or other asset. Seek independent professional advice before making decisions.",
          ],
        },
        {
          heading: "Risks of digital assets",
          body: [
            "Digital assets and blockchain technology involve significant risk, including:",
            [
              "High price volatility and possible loss of all value.",
              "Software bugs, smart-contract vulnerabilities and network failures.",
              "Loss or theft of private keys, which cannot be recovered.",
              "Changing laws and regulations in different jurisdictions.",
            ],
          ],
        },
        {
          heading: "Forward-looking statements",
          body: [
            "Roadmaps, metrics and plans described on this website are forward-looking and may change without notice. Actual results may differ materially.",
          ],
        },
        {
          heading: "Accuracy of information",
          body: [
            "We aim to keep information accurate and up to date but make no guarantee that it is complete or current. Figures and use cases may be illustrative.",
          ],
        },
        {
          heading: "Jurisdiction",
          body: [
            "Some services may not be available in every country. You are responsible for complying with the laws that apply to you.",
          ],
        },
      ]}
    />
  );
}
