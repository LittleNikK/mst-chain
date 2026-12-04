import React from "react";
import type { Metadata } from "next";
import {
  SolutionPageTemplate,
  type SolutionPageConfig,
} from "@/components/solutions/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "Builders",
  description:
    "EVM tooling you already use, SDKs for JavaScript and Python, and a public testnet with a free faucet.",
};

const BUILDERS_CONFIG: SolutionPageConfig = {
  heroTitleWhite: "SHIP YOUR",
  heroTitleMuted: "FIRST DAPP",
  heroTitleAccent: "IN MINUTES.",
  heroSubtitle:
    "EVM tooling you already use, SDKs for JavaScript and Python, and a public testnet with a free faucet.",
  heroPrimaryCta: "Read the docs",
  heroPrimaryHref: "https://docs.mstblockchain.com/",
  heroPrimaryExternal: true,
  heroSecondaryCta: "Get testnet MSTC",
  heroSecondaryHref: "https://faucet.mstblockchain.com/",
  heroSecondaryExternal: true,
  heroImage: "/images/section-developers.jpg",
  stats: [
    { label: "EVM", value: "4646", sublabel: "mainnet chain ID" },
    { label: "BLOCKS", value: "3.0s", sublabel: "block time" },
    { label: "JS + PYTHON", value: "2", sublabel: "official SDKs" },
    { label: "CREATE-MST-APP", value: "8", sublabel: "Web3 Kit templates" },
  ],
  capabilitiesTitleTop: "CONNECT, DEPLOY,",
  capabilitiesTitleAccent: "CALL.",
  capabilities: [
    {
      num: "01",
      title: "Connect wallet",
      code: {
        filename: "connect.js",
        content: `// Add MST Mainnet to MetaMask or any EIP-3085 wallet
await ethereum.request({
  method: "wallet_addEthereumChain",
  params: [{
    chainId: "0x1226", // 4646
    chainName: "MST Mainnet",
    nativeCurrency: { name: "MST", symbol: "MSTC", decimals: 18 },
    rpcUrls: ["https://mstcrpc.mstblockchain.com"],
    blockExplorerUrls: ["https://mstscan.com"]
  }]
});`,
      },
      ctaLabel: "Add MST to wallet",
    },
    {
      num: "02",
      title: "Deploy contract",
      code: {
        filename: "deploy.sh",
        content: `# scaffold a project with the MST Web3 Kit
npx create-mst-app my-dapp --template token
cd my-dapp

# or deploy any Solidity contract with Hardhat
npx hardhat run scripts/deploy.js --network mst`,
      },
    },
    {
      num: "03",
      title: "Call RPC",
      code: {
        filename: "rpc.sh",
        content: `curl -X POST https://mstcrpc.mstblockchain.com \\
  -H "Content-Type: application/json" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"eth_blockNumber","params":[]}'`,
      },
    },
  ],
  deploymentTitleTop: "MAINNET AND",
  deploymentTitleAccent: "TESTNET.",
  deploymentSubtitle:
    "Standard Ethereum JSON-RPC, MST Scan explorer, and instant faucet access across Mainnet (4646) and Testnet (91562037).",
  deployments: [],
  networkTable: {
    titleTop: "Mainnet and",
    titleAccent: "testnet.",
    rows: [
      {
        field: "Chain ID",
        mainnet: "4646",
        testnet: "91562037",
        copyable: true,
      },
      {
        field: "RPC URL",
        mainnet: "https://mstcrpc.mstblockchain.com",
        testnet: "https://testnetrpc.mstblockchain.com",
        copyable: true,
      },
      {
        field: "Currency",
        mainnet: "MSTC",
        testnet: "tMSTC",
      },
      {
        field: "Explorer",
        mainnet: "mstscan.com",
        testnet: "testnet.mstscan.com",
      },
      {
        field: "Faucet",
        mainnet: "—",
        testnet: "faucet.mstblockchain.com",
      },
    ],
  },
  caseStudiesTitleTop: "Learn by",
  caseStudiesTitleAccent: "building.",
  caseStudies: [],
  learnCards: [
    {
      title: "Deploy on mainnet",
      description: "From testnet contract to production deployment.",
      badge: "GUIDE",
      icon: "zap",
      href: "https://docs.mstblockchain.com/developer-docs/foundation/deployment-on-mainnet",
      external: true,
    },
    {
      title: "Launch a token",
      description: "Use the Vibe Kit token template to issue an ERC-20.",
      badge: "TEMPLATE",
      icon: "coins",
      href: "https://docs.mstblockchain.com/",
      external: true,
    },
    {
      title: "Tokenise a real-world asset",
      description: "Start from the RWA template in create-mst-app.",
      badge: "TEMPLATE",
      icon: "home",
      href: "https://docs.mstblockchain.com/",
      external: true,
    },
    {
      title: "Issue certificates",
      description: "Certificate template for verifiable credentials.",
      badge: "TEMPLATE",
      icon: "graduation",
      href: "https://docs.mstblockchain.com/",
      external: true,
    },
    {
      title: "Onboard with SARAL",
      description: "Mobile and social login without seed phrases.",
      badge: "GUIDE",
      icon: "card",
      href: "https://docs.mstblockchain.com/",
      external: true,
    },
    {
      title: "Learn at MasterStroke Academy",
      description: "Structured Web3 courses for every level.",
      badge: "ACADEMY",
      icon: "smartphone",
      href: "https://masterstroke.academy/",
      external: true,
    },
  ],
  complianceTitleTop: "EVERYTHING YOU",
  complianceTitleAccent: "NEED TO BUILD.",
  complianceMeta: "RESOURCES · SDKS · INFRASTRUCTURE",
  complianceItems: [
    {
      title: "Documentation",
      badge: "GUIDES",
      description: "Guides from first contract to mainnet deployment.",
      href: "https://docs.mstblockchain.com/",
    },
    {
      title: "JavaScript SDK",
      badge: "NPM",
      description: "npm i @mstblockchain/mst-sdk",
      href: "https://docs.mstblockchain.com/",
    },
    {
      title: "Python SDK",
      badge: "PIP",
      description: "pip install mst-sdk-python",
      href: "https://docs.mstblockchain.com/",
    },
    {
      title: "MCP docs server",
      badge: "AI",
      description: "Give your AI coding assistant MST docs as context.",
    },
    {
      title: "Faucet & Explorer",
      badge: "TESTNET",
      description: "Free tMSTC and MST Scan for blocks & contracts.",
      links: [
        { label: "Faucet", href: "https://faucet.mstblockchain.com/" },
        { label: "Explorer", href: "https://mstscan.com/" },
      ],
    },
    {
      title: "APIs & GitHub",
      badge: "OPEN SOURCE",
      description: "Ethereum JSON-RPC, MST Scan REST API & snapshots.",
      links: [
        { label: "APIs", href: "https://docs.mstblockchain.com/" },
        { label: "GitHub", href: "https://github.com/mst-chain" },
      ],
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
      description:
        "Run with real users and data under agreed success criteria.",
      footerTag: "PRODUCTION READINESS REVIEW",
    },
    {
      num: "04",
      title: "Production",
      description:
        "Go live with monitoring, support and a clear upgrade path.",
      footerTag: "MAINNET / CONSORTIUM LAUNCH",
    },
  ],
  hideEngage: true,
  hackFundScale: {
    titleTop: "Hack, fund,",
    titleAccent: "scale.",
    cards: [
      {
        num: "01",
        badge: "EVENTS",
        icon: "zap",
        title: "Hackathons on Build",
        description:
          "Buildathon 2.0 Demo Day ran on 01-11-2026 in Pune. Join the next one.",
        highlights: [
          "₹25,000 prize pool",
          "Winners: Neonat, Elevate, ChainSentinel",
        ],
        ctaLabel: "Explore events",
        href: "https://build.mstblockchain.com/",
        external: true,
      },
      {
        num: "02",
        badge: "FUNDING",
        icon: "coins",
        title: "Grants",
        description:
          "InitGrant up to $1,000, BuildGrant up to $10,000, ScaleGrant up to $50,000.",
        highlights: ["Three tracks", "Apply any time"],
        ctaLabel: "Apply for grant",
        href: "https://docs.mstblockchain.com/",
        external: true,
        featured: true,
      },
    ],
  },
  hideContact: true,
  contactTitleTop: "YOUR DAPP, LIVE TODAY.",
  contactTitleAccent: "START ON TESTNET FOR FREE.",
  contactSubtitle:
    "Grab tMSTC from the faucet and deploy in under five minutes. Connect with our team for grants, dedicated RPCs, or architecture reviews.",
  contactLocation: "Pune, India · Developer Relations",
  contactExploreLabel: "OPEN FAUCET & EXPLORER",
  contactNamePlaceholder: "Mahendra Dhomase",
  contactEmailPlaceholder: "builder@project.io",
  contactUseCaseLabel: "dApp / Grant Track",
  contactUseCasePlaceholder:
    "ERC-20 Token, RWA dApp, Verifiable Credentials, SARAL Integration...",
  contactSubmitLabel: "Submit Builder Inquiry",
};

export default function BuildersPage() {
  return <SolutionPageTemplate config={BUILDERS_CONFIG} />;
}
