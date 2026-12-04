import React from "react";
import type { Metadata } from "next";
import {
  SolutionPageTemplate,
  type SolutionPageConfig,
} from "@/components/solutions/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "Enterprise",
  description:
    "And settle to a public PoSA Layer-1 whenever your workflows require deterministic finality.",
};

const ENTERPRISE_CONFIG: SolutionPageConfig = {
  heroTitleWhite: "PRIVATE",
  heroTitleMuted: "READY",
  heroTitleAccent: "BLOCKCHAINS.",
  heroSubtitle:
    "And settle to a public PoSA Layer-1 whenever your workflows require deterministic finality.",
  heroPrimaryCta: "Contact sales",
  heroSecondaryCta: "Security & compliance",
  heroImage: "/images/section-enterprise.jpg",
  stats: [
    { label: "COMPLIANCE", value: "4", sublabel: "ISO certifications" },
    { label: "PEOPLE", value: "50+", sublabel: "team in Pune" },
    { label: "COST", value: "~0.001", sublabel: "MSTC per transaction" },
    { label: "GOVERNANCE", value: "24h", sublabel: "validator re-election" },
  ],
  capabilitiesTitleTop: "CONTROL WITHOUT",
  capabilitiesTitleAccent: "COMPROMISE.",
  capabilities: [
    {
      num: "01",
      title: "Role-based access",
      description:
        "Define who can read, write, deploy and administer. Permissions map clearly to your org chart and treasury policies.",
      image: "/images/section-enterprise.jpg",
      ctaLabel: "Explore Role-based access",
    },
    {
      num: "02",
      title: "Node permissioning",
      description:
        "Approve which organisations run nodes and validate in your network with consortium-level allowlists.",
      image: "/images/section-developers.jpg",
      ctaLabel: "Explore Node permissioning",
    },
    {
      num: "03",
      title: "Privacy",
      description:
        "Keep business data private across consortium members with isolated channels, encrypted state, and selective anchoring.",
      image: "/images/section-architecture.jpg",
      ctaLabel: "Explore Privacy",
    },
    {
      num: "04",
      title: "Audit logs",
      description:
        "Every change is cryptographically signed and timestamped, ready for internal governance and external audit.",
      image: "/images/section-validators.jpg",
      ctaLabel: "Explore Audit logs",
    },
  ],
  deploymentTitleTop: "DEPLOY",
  deploymentTitleAccent: "YOUR WAY.",
  deploymentSubtitle:
    "Run MST-managed infrastructure, share validation across a hybrid consortium, or deploy inside your own sovereign data center.",
  deployments: [
    {
      title: "Managed",
      description:
        "We run and monitor the network for you. Fastest path to production.",
      meta: "MST operated nodes  •  Monitoring & upgrades  •  Enterprise SLA",
      diagramType: "managed",
    },
    {
      title: "Hybrid",
      description:
        "Your nodes plus MST-managed infrastructure, with anchoring to the public chain.",
      meta: "Shared operations  •  Public anchoring  •  Flexible scaling",
      diagramType: "hybrid",
    },
    {
      title: "On-prem",
      description: "Full control inside your own data centre or cloud.",
      meta: "Your infrastructure  •  Air-gapped option  •  Dedicated support plan",
      diagramType: "onprem",
    },
  ],
  caseStudiesTitleTop: "ALREADY IN",
  caseStudiesTitleAccent: "PRODUCTION.",
  caseStudies: [
    {
      eyebrow: "CASE STUDY · DOCUMENT VERIFICATION",
      title: "ProofEasy",
      description:
        "ProofEasy anchors documents on-chain and verifies them with a QR scan.",
      image: "/images/section-developers.jpg",
      tags: ["Tamper-proof records", "QR verification"],
      ctaLabel: "Explore ProofEasy",
    },
    {
      eyebrow: "CASE STUDY · PAYMENTS",
      title: "ChainPay",
      description:
        "ChainPay accepts crypto payments with ultra-low fees for merchants.",
      image: "/images/section-enterprise.jpg",
      tags: ["Merchant gateway", "Fast settlement"],
      ctaLabel: "Explore ChainPay",
    },
    {
      eyebrow: "USE CASE · CREDENTIALS",
      title: "Education credentials",
      description:
        "On-chain certificates that employers and institutions can verify in seconds.",
      image: "/images/section-architecture.jpg",
      tags: ["Issuer-signed", "Instant checks"],
      ctaLabel: "Request Demo",
    },
  ],
  complianceTitleTop: "CERTIFIED",
  complianceTitleAccent: "AND AUDITED.",
  complianceMeta: "ISO/IEC/SOC STANDARDS & PROTOCOL VERIFICATION",
  complianceItems: [
    {
      title: "ISO 9001",
      badge: "CERTIFIED",
      description: "2015 · Quality Management Systems",
    },
    {
      title: "ISO/IEC 27001",
      badge: "CERTIFIED",
      description: "2022 · Information Security Management",
    },
    {
      title: "ISO/IEC 20000-1",
      badge: "CERTIFIED",
      description: "2018 · IT Service Management",
    },
    {
      title: "ISO/IEC 42001",
      badge: "CERTIFIED",
      description: "2023 · AI Management Systems",
    },
    {
      title: "SOC 2",
      badge: "PLANNED",
      description: "Enterprise Security & Availability Controls",
    },
    {
      title: "QuillAudits",
      badge: "AUDITED",
      description: "Smart Contract & Protocol Security Audit · 07-2026",
    },
  ],
  engageTitleTop: "FROM IDEA TO",
  engageTitleAccent: "PRODUCTION.",
  engagePhases: [
    {
      num: "01",
      title: "Discovery",
      description:
        "Map your use case, data and stakeholders with our solutions team.",
      footerTag: "ARCHITECTURE BLUEPRINT",
    },
    {
      num: "02",
      title: "Proof of concept",
      description: "A working prototype on MST testnet in weeks.",
      footerTag: "TESTNET PROTOTYPE",
    },
    {
      num: "03",
      title: "Pilot",
      description: "Run with real users and data under agreed success criteria.",
      footerTag: "PRODUCTION READINESS REVIEW",
    },
    {
      num: "04",
      title: "Production",
      description: "Go live with monitoring, support and a clear upgrade path.",
      footerTag: "MAINNET / CONSORTIUM LAUNCH",
    },
  ],
  contactTitleTop: "DEPLOY YOUR",
  contactTitleAccent: "ENTERPRISE USE CASE.",
  contactSubtitle:
    "Connect with the Masterstroke Technosoft engineering team in Pune to scope private, consortium, or hybrid Layer-1 pilots.",
  contactLocation: "Pune, India · Enterprise Architecture",
  contactExploreLabel: "EXPLORE LIVE PROJECTS",
  contactNamePlaceholder: "Mahendra Dhomase",
  contactEmailPlaceholder: "team@company.com",
  contactUseCaseLabel: "Primary Use Case",
  contactUseCasePlaceholder:
    "Private Consortium, RWA Tokenization, On-Chain Certificates...",
  contactSubmitLabel: "Submit Enterprise Inquiry",
};

export default function EnterprisePage() {
  return <SolutionPageTemplate config={ENTERPRISE_CONFIG} />;
}
