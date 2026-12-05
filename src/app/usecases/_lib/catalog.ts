import type { Metadata } from "next";

/** Route prefix for every use-case page (`src/app/usecases/<slug>`). */
export const USECASES_BASE_PATH = "/usecases";

export type UseCaseGroup = "finance" | "trust";

export interface UseCase {
  /** Folder name under `src/app/usecases`. */
  slug: string;
  /** Full name, used in menus and page titles. */
  label: string;
  /** Shorter name for tight spaces such as the footer. */
  shortLabel: string;
  /** One-line summary shown under the label in the mega-menu. */
  summary: string;
  /** Meta description for the page. */
  description: string;
  group: UseCaseGroup;
  /** False until the page folder exists under src/app/usecases. */
  live: boolean;
}

export const USE_CASE_GROUPS: { id: UseCaseGroup; heading: string }[] = [
  { id: "finance", heading: "Finance & Assets" },
  { id: "trust", heading: "Use Cases" },
];

export const USE_CASES: UseCase[] = [
  // Finance & Assets
  {
    slug: "payments",
    label: "Payments",
    shortLabel: "Payments",
    summary: "Fast, low-cost settlement",
    description:
      "Tokenise real-world assets, accept payments and settle value on a fast, low-fee Layer-1.",
    group: "finance",
    live: true,
  },
  {
    slug: "tokenization",
    label: "Tokenization",
    shortLabel: "Tokenization",
    summary: "Fractional real-world assets",
    description:
      "Real estate on MST blockchain — fractional, transparent, and permanently verifiable.",
    group: "finance",
    live: true,
  },
  {
    slug: "digital-asset-exchange",
    label: "Digital Asset Exchange",
    shortLabel: "Asset Exchange",
    summary: "Non-custodial instant trading",
    description:
      "Trade on MST with confidence — non-custodial, instant settlement, and every transaction permanently verifiable.",
    group: "finance",
    live: true,
  },
  {
    slug: "insurance-automation",
    label: "Insurance Automation",
    shortLabel: "Insurance",
    summary: "Claims that pay automatically",
    description:
      "Smart contracts replace slow manual claims. When conditions are met, payment happens automatically.",
    group: "finance",
    live: true,
  },
  {
    slug: "carbon-credit",
    label: "Carbon Credits",
    shortLabel: "Carbon Credits",
    summary: "Provable, no double-counting",
    description:
      "Carbon credit management on MST — no more double-counting, no more greenwashing. Carbon claims that are actually provable.",
    group: "finance",
    live: true,
  },
  {
    slug: "charity-donation",
    label: "Charity Donations",
    shortLabel: "Charity Donations",
    summary: "Donations tracked end to end",
    description:
      "Complete transparency in charitable giving. Donors watch their money reach its destination in real time.",
    group: "finance",
    live: true,
  },
  {
    slug: "freelance-marketplace",
    label: "Freelance Marketplace",
    shortLabel: "Freelance",
    summary: "Milestone smart contract escrow",
    description:
      "Work, deliver, get paid. Smart contracts make it automatic, fair, and transparent.",
    group: "finance",
    live: true,
  },
  {
    slug: "gold-commodity",
    label: "Gold & Commodity",
    shortLabel: "Gold & Commodity",
    summary: "100% backed, fractional ownership",
    description:
      "The trust of gold. The accessibility of a digital wallet. The transparency of the blockchain.",
    group: "finance",
    live: true,
  },
  {
    slug: "loyalty-rewards",
    label: "Loyalty & Rewards",
    shortLabel: "Loyalty",
    summary: "Cross-brand, customer-owned tokens",
    description:
      "Loyalty tokens with real value. No expiry surprises. No locked-in redemptions.",
    group: "finance",
    live: true,
  },
  // Identity & Apps
  {
    slug: "digital-identity",
    label: "Digital Identity",
    shortLabel: "Digital Identity",
    summary: "Verify once, trusted everywhere",
    description: "One verification. Trusted everywhere. You stay in control.",
    group: "trust",
    live: true,
  },
  {
    slug: "healthcare-records",
    label: "Healthcare Records",
    shortLabel: "Healthcare",
    summary: "Patient-controlled medical data",
    description:
      "Patients control their medical data. Doctors get what they need instantly.",
    group: "trust",
    live: true,
  },
  {
    slug: "land-records",
    label: "Land Records",
    shortLabel: "Land Records",
    summary: "Immutable title & provenance",
    description:
      "If it is on the blockchain, it cannot be forged, duplicated, or disputed.",
    group: "trust",
    live: true,
  },
  {
    slug: "on-chain-certificate",
    label: "On-Chain Certificates",
    shortLabel: "Certificates",
    summary: "Tamper-proof, QR-verified",
    description:
      "Every certificate gets a unique fingerprint locked on the blockchain. Fraud becomes structurally impossible.",
    group: "trust",
    live: true,
  },
  {
    slug: "education-credentials",
    label: "Education Credentials",
    shortLabel: "Education",
    summary: "Permanent, QR-verified degrees",
    description:
      "Degrees that cannot be faked. Records that last forever. Trust that travels globally.",
    group: "trust",
    live: true,
  },
  {
    slug: "supply-chain",
    label: "Supply Chain",
    shortLabel: "Supply Chain",
    summary: "Provenance and audit trails",
    description:
      "Know exactly where products are, where they came from, and who handled them — with a blockchain layer built for traceability.",
    group: "trust",
    live: true,
  },
  {
    slug: "decentralized-voting",
    label: "Decentralized Voting",
    shortLabel: "Voting",
    summary: "Results no one can alter",
    description:
      "When votes live on the blockchain, results cannot be disputed, altered, or hidden.",
    group: "trust",
    live: true,
  },
  {
    slug: "decentralized-social-platform",
    label: "Social Platforms",
    shortLabel: "Social Platforms",
    summary: "Content and community you own",
    description:
      "Your identity. Your content. Your community. All on MST blockchain. All permanently yours.",
    group: "trust",
    live: true,
  },
  {
    slug: "nft-ticketing",
    label: "NFT Ticketing",
    shortLabel: "NFT Ticketing",
    summary: "No fakes, no scalping",
    description:
      "Every ticket is a unique on-chain asset. No fakes. No scalping. No lost entry. Real ownership for every fan.",
    group: "trust",
    live: true,
  },
  {
    slug: "gaming",
    label: "Gaming Assets",
    shortLabel: "Gaming",
    summary: "In-game items players own",
    description:
      "Your sword. Your skin. Your character. Actually yours — on the blockchain.",
    group: "trust",
    live: true,
  },
];

/** Use cases whose pages are built and routed. */
export const LIVE_USE_CASES = USE_CASES.filter((u) => u.live);

export const useCaseHref = (slug: string) => `${USECASES_BASE_PATH}/${slug}`;

export const useCasesInGroup = (group: UseCaseGroup) =>
  LIVE_USE_CASES.filter((u) => u.group === group);

/** Metadata for a use-case page; used by each folder's `layout.tsx`. */
export function getUseCaseMetadata(slug: string): Metadata {
  const useCase = USE_CASES.find((u) => u.slug === slug);
  if (!useCase) return {};
  const title = `${useCase.label} Use Case`;
  return {
    title,
    description: useCase.description,
    openGraph: { title, description: useCase.description },
  };
}
