"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Box,
  Braces,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Droplet,
  GitBranch,
  Share2,
  Star,
  Terminal,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const HERO_SPECS = [
  { label: "EVM", value: "4646", note: "mainnet chain ID" },
  { label: "BLOCKS", value: "3.0s", note: "block time" },
  { label: "JS · PYTHON", value: "2", note: "official SDKs" },
  { label: "CREATE-MST-APP", value: "8", note: "Vibe Kit templates" },
];

const LETTER_GLYPHS: Record<string, string[]> = {
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
  "-": ["000", "000", "000", "111", "000", "000", "000"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
};

function buildDevHubMatrix(): number[][] {
  const tokens = ["D", "E", "V", "-", "H", "U", "B"];
  const rows: number[][] = Array.from({ length: 7 }, () => []);

  const pushEmptyCols = (count: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < count; c++) rows[r].push(0);
    }
  };

  pushEmptyCols(3);
  tokens.forEach((ch, idx) => {
    const glyph = LETTER_GLYPHS[ch];
    for (let r = 0; r < 7; r++) {
      for (const bit of glyph[r]) {
        rows[r].push(bit === "1" ? 4 : 0);
      }
    }
    pushEmptyCols(idx === tokens.length - 1 ? 2 : 2);
  });

  const totalCols = rows[0].length;
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < totalCols; c++) {
      if (rows[r][c] === 0) {
        const hash = (r * 31 + c * 17 + r * c * 7) % 29;
        if (hash === 3 || hash === 19) rows[r][c] = 1;
        else if (hash === 11) rows[r][c] = 2;
      }
    }
  }
  return rows;
}

const DEV_HUB_MATRIX = buildDevHubMatrix();

interface CodeTab {
  id: string;
  num: string;
  label: string;
  filename: string;
  raw: string;
  lines: React.ReactNode[];
}

const CODE_TABS: CodeTab[] = [
  {
    id: "connect",
    num: "01.",
    label: "Connect wallet",
    filename: "connect.js",
    raw: `// Add MST Mainnet to MetaMask or any EIP-3085 wallet
await ethereum.request({
  method: "wallet_addEthereumChain",
  params: [
    {
      chainId: "0x1226", // 4646
      chainName: "MST Mainnet",
      nativeCurrency: { name: "MST", symbol: "MSTC", decimals: 18 },
      rpcUrls: ["https://mariorpc.mstblockchain.com"],
      blockExplorerUrls: ["https://mstscan.com"],
    },
  ],
});`,
    lines: [
      <span key="1" className="text-[#6B7280] italic">
        {"// Add MST Mainnet to MetaMask or any EIP-3085 wallet"}
      </span>,
      <span key="2">
        <span className="text-[#f472b6]">await</span>{" "}
        <span className="text-[#e5e7eb]">ethereum.</span>
        <span className="text-[#93c5fd]">request</span>
        <span className="text-[#e5e7eb]">({"{"}</span>
      </span>,
      <span key="3">
        {"  "}
        <span className="text-[#93c5fd]">method</span>
        <span className="text-[#e5e7eb]">: </span>
        <span className="text-[#fbbf24]">&quot;wallet_addEthereumChain&quot;</span>
        <span className="text-[#e5e7eb]">,</span>
      </span>,
      <span key="4">
        {"  "}
        <span className="text-[#93c5fd]">params</span>
        <span className="text-[#e5e7eb]">: [</span>
      </span>,
      <span key="5" className="text-[#e5e7eb]">
        {"    {"}
      </span>,
      <span key="6">
        {"      "}
        <span className="text-[#93c5fd]">chainId</span>
        <span className="text-[#e5e7eb]">: </span>
        <span className="text-[#fbbf24]">&quot;0x1226&quot;</span>
        <span className="text-[#e5e7eb]">, </span>
        <span className="text-[#6B7280] italic">{"// 4646"}</span>
      </span>,
      <span key="7">
        {"      "}
        <span className="text-[#93c5fd]">chainName</span>
        <span className="text-[#e5e7eb]">: </span>
        <span className="text-[#fbbf24]">&quot;MST Mainnet&quot;</span>
        <span className="text-[#e5e7eb]">,</span>
      </span>,
      <span key="8">
        {"      "}
        <span className="text-[#93c5fd]">nativeCurrency</span>
        <span className="text-[#e5e7eb]">: {"{ "}</span>
        <span className="text-[#93c5fd]">name</span>
        <span className="text-[#e5e7eb]">: </span>
        <span className="text-[#fbbf24]">&quot;MST&quot;</span>
        <span className="text-[#e5e7eb]">, </span>
        <span className="text-[#93c5fd]">symbol</span>
        <span className="text-[#e5e7eb]">: </span>
        <span className="text-[#fbbf24]">&quot;MSTC&quot;</span>
        <span className="text-[#e5e7eb]">, </span>
        <span className="text-[#93c5fd]">decimals</span>
        <span className="text-[#e5e7eb]">: </span>
        <span className="text-[#60a5fa]">18</span>
        <span className="text-[#e5e7eb]"> {"},"}</span>
      </span>,
      <span key="9">
        {"      "}
        <span className="text-[#93c5fd]">rpcUrls</span>
        <span className="text-[#e5e7eb]">: [</span>
        <span className="text-[#fbbf24]">&quot;https://mariorpc.mstblockchain.com&quot;</span>
        <span className="text-[#e5e7eb]">],</span>
      </span>,
      <span key="10">
        {"      "}
        <span className="text-[#93c5fd]">blockExplorerUrls</span>
        <span className="text-[#e5e7eb]">: [</span>
        <span className="text-[#fbbf24]">&quot;https://mstscan.com&quot;</span>
        <span className="text-[#e5e7eb]">],</span>
      </span>,
      <span key="11" className="text-[#e5e7eb]">
        {"    },"}
      </span>,
      <span key="12" className="text-[#e5e7eb]">
        {"  ],"}
      </span>,
      <span key="13" className="text-[#e5e7eb]">
        {"});"}
      </span>,
    ],
  },
  {
    id: "deploy",
    num: "02.",
    label: "Deploy contract",
    filename: "deploy.js",
    raw: `// Deploy an EVM contract on MST Mainnet (Chain ID 4646)
import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider("https://mariorpc.mstblockchain.com");
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
const factory = new ethers.ContractFactory(abi, bytecode, wallet);

const contract = await factory.deploy();
await contract.waitForDeployment();
console.log("Deployed at:", await contract.getAddress());`,
    lines: [
      <span key="1" className="text-[#6B7280] italic">
        {"// Deploy an EVM contract on MST Mainnet (Chain ID 4646)"}
      </span>,
      <span key="2">
        <span className="text-[#f472b6]">import</span>{" "}
        <span className="text-[#e5e7eb]">{"{ ethers } "}</span>
        <span className="text-[#f472b6]">from</span>{" "}
        <span className="text-[#fbbf24]">&quot;ethers&quot;</span>
        <span className="text-[#e5e7eb]">;</span>
      </span>,
      <span key="3">&nbsp;</span>,
      <span key="4">
        <span className="text-[#f472b6]">const</span>{" "}
        <span className="text-[#e5e7eb]">provider = </span>
        <span className="text-[#f472b6]">new</span>{" "}
        <span className="text-[#e5e7eb]">ethers.</span>
        <span className="text-[#93c5fd]">JsonRpcProvider</span>
        <span className="text-[#e5e7eb]">(</span>
        <span className="text-[#fbbf24]">&quot;https://mariorpc.mstblockchain.com&quot;</span>
        <span className="text-[#e5e7eb]">);</span>
      </span>,
      <span key="5">
        <span className="text-[#f472b6]">const</span>{" "}
        <span className="text-[#e5e7eb]">wallet = </span>
        <span className="text-[#f472b6]">new</span>{" "}
        <span className="text-[#e5e7eb]">ethers.</span>
        <span className="text-[#93c5fd]">Wallet</span>
        <span className="text-[#e5e7eb]">(process.env.PRIVATE_KEY, provider);</span>
      </span>,
      <span key="6">
        <span className="text-[#f472b6]">const</span>{" "}
        <span className="text-[#e5e7eb]">factory = </span>
        <span className="text-[#f472b6]">new</span>{" "}
        <span className="text-[#e5e7eb]">ethers.</span>
        <span className="text-[#93c5fd]">ContractFactory</span>
        <span className="text-[#e5e7eb]">(abi, bytecode, wallet);</span>
      </span>,
      <span key="7">&nbsp;</span>,
      <span key="8">
        <span className="text-[#f472b6]">const</span>{" "}
        <span className="text-[#e5e7eb]">contract = </span>
        <span className="text-[#f472b6]">await</span>{" "}
        <span className="text-[#e5e7eb]">factory.</span>
        <span className="text-[#93c5fd]">deploy</span>
        <span className="text-[#e5e7eb]">();</span>
      </span>,
      <span key="9">
        <span className="text-[#f472b6]">await</span>{" "}
        <span className="text-[#e5e7eb]">contract.</span>
        <span className="text-[#93c5fd]">waitForDeployment</span>
        <span className="text-[#e5e7eb]">();</span>
      </span>,
      <span key="10">
        <span className="text-[#e5e7eb]">console.</span>
        <span className="text-[#93c5fd]">log</span>
        <span className="text-[#e5e7eb]">(</span>
        <span className="text-[#fbbf24]">&quot;Deployed at:&quot;</span>
        <span className="text-[#e5e7eb]">, </span>
        <span className="text-[#f472b6]">await</span>{" "}
        <span className="text-[#e5e7eb]">contract.</span>
        <span className="text-[#93c5fd]">getAddress</span>
        <span className="text-[#e5e7eb]">());</span>
      </span>,
    ],
  },
  {
    id: "call",
    num: "03.",
    label: "Call RPC",
    filename: "call.js",
    raw: `// Query latest block number from MST Mainnet RPC
const res = await fetch("https://mariorpc.mstblockchain.com", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: 1,
    method: "eth_blockNumber",
    params: [],
  }),
});
const { result } = await res.json();
console.log("Latest block:", parseInt(result, 16));`,
    lines: [
      <span key="1" className="text-[#6B7280] italic">
        {"// Query latest block number from MST Mainnet RPC"}
      </span>,
      <span key="2">
        <span className="text-[#f472b6]">const</span>{" "}
        <span className="text-[#e5e7eb]">res = </span>
        <span className="text-[#f472b6]">await</span>{" "}
        <span className="text-[#93c5fd]">fetch</span>
        <span className="text-[#e5e7eb]">(</span>
        <span className="text-[#fbbf24]">&quot;https://mariorpc.mstblockchain.com&quot;</span>
        <span className="text-[#e5e7eb]">, {"{"}</span>
      </span>,
      <span key="3">
        {"  "}
        <span className="text-[#93c5fd]">method</span>
        <span className="text-[#e5e7eb]">: </span>
        <span className="text-[#fbbf24]">&quot;POST&quot;</span>
        <span className="text-[#e5e7eb]">,</span>
      </span>,
      <span key="4">
        {"  "}
        <span className="text-[#93c5fd]">headers</span>
        <span className="text-[#e5e7eb]">: {"{ "}</span>
        <span className="text-[#fbbf24]">&quot;Content-Type&quot;</span>
        <span className="text-[#e5e7eb]">: </span>
        <span className="text-[#fbbf24]">&quot;application/json&quot;</span>
        <span className="text-[#e5e7eb]"> {"},"}</span>
      </span>,
      <span key="5">
        {"  "}
        <span className="text-[#93c5fd]">body</span>
        <span className="text-[#e5e7eb]">: JSON.</span>
        <span className="text-[#93c5fd]">stringify</span>
        <span className="text-[#e5e7eb]">({"{"}</span>
      </span>,
      <span key="6">
        {"    "}
        <span className="text-[#93c5fd]">jsonrpc</span>
        <span className="text-[#e5e7eb]">: </span>
        <span className="text-[#fbbf24]">&quot;2.0&quot;</span>
        <span className="text-[#e5e7eb]">,</span>
      </span>,
      <span key="7">
        {"    "}
        <span className="text-[#93c5fd]">id</span>
        <span className="text-[#e5e7eb]">: </span>
        <span className="text-[#60a5fa]">1</span>
        <span className="text-[#e5e7eb]">,</span>
      </span>,
      <span key="8">
        {"    "}
        <span className="text-[#93c5fd]">method</span>
        <span className="text-[#e5e7eb]">: </span>
        <span className="text-[#fbbf24]">&quot;eth_blockNumber&quot;</span>
        <span className="text-[#e5e7eb]">,</span>
      </span>,
      <span key="9">
        {"    "}
        <span className="text-[#93c5fd]">params</span>
        <span className="text-[#e5e7eb]">: [],</span>
      </span>,
      <span key="10" className="text-[#e5e7eb]">
        {"  }),"}
      </span>,
      <span key="11" className="text-[#e5e7eb]">
        {"});"}
      </span>,
      <span key="12">
        <span className="text-[#f472b6]">const</span>{" "}
        <span className="text-[#e5e7eb]">{"{ result } = "}</span>
        <span className="text-[#f472b6]">await</span>{" "}
        <span className="text-[#e5e7eb]">res.</span>
        <span className="text-[#93c5fd]">json</span>
        <span className="text-[#e5e7eb]">();</span>
      </span>,
      <span key="13">
        <span className="text-[#e5e7eb]">console.</span>
        <span className="text-[#93c5fd]">log</span>
        <span className="text-[#e5e7eb]">(</span>
        <span className="text-[#fbbf24]">&quot;Latest block:&quot;</span>
        <span className="text-[#e5e7eb]">, </span>
        <span className="text-[#93c5fd]">parseInt</span>
        <span className="text-[#e5e7eb]">(result, </span>
        <span className="text-[#60a5fa]">16</span>
        <span className="text-[#e5e7eb]">));</span>
      </span>,
    ],
  },
];

function ConnectDeployCallSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [activeTabId, setActiveTabId] = useState("connect");
  const [copied, setCopied] = useState(false);

  const activeTab =
    CODE_TABS.find((t) => t.id === activeTabId) ?? CODE_TABS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.raw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="connect-deploy-call"
      aria-label="Connect, deploy, call"
      className="relative w-full overflow-hidden bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24 text-[#131314] dark:text-white"
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6">
        {/* Centered Heading */}
        <div className="text-center">
          <h2
            className="text-[clamp(2rem,4.6vw,3.35rem)] font-black leading-[1.02] tracking-[-0.025em] text-[#131314] dark:text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            Connect, deploy, call.
          </h2>
          <p className="mt-3 text-[14.5px] sm:text-[15.5px] text-[#4B5563] dark:text-white/60">
            Three steps from zero to an on-chain call. Copy, paste and run.
          </p>

        </div>

        {/* Code Terminal Window */}
        <div className="mx-auto mt-10 max-w-[780px] overflow-hidden rounded-[14px] border border-[#131314]/15 dark:border-white/12 bg-[#0a0c10] shadow-[0_24px_60px_rgba(15,23,42,0.16)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.75)]">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0d1016] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[11.5px] text-white/65">
              <Terminal className="h-3.5 w-3.5 text-white/45" />
              <span>{activeTab.filename}</span>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/80 transition-colors hover:border-[#e22b35] hover:text-white cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#22c55e]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Step Tabs */}
          <div className="flex flex-wrap border-b border-white/10 bg-[#0a0c10]">
            {CODE_TABS.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTabId(tab.id);
                    setCopied(false);
                  }}
                  className={`relative px-4 sm:px-5 py-3 font-mono text-[11.5px] sm:text-[12px] transition-colors cursor-pointer ${isActive
                      ? "text-white font-semibold border-b-2 border-[#e22b35]"
                      : "text-white/45 hover:text-white/75"
                    }`}
                >
                  <span className="text-[#e22b35] mr-1.5">{tab.num}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Code Body */}
          <div className="overflow-x-auto p-5 sm:p-6 font-mono text-[12px] sm:text-[13px] leading-[1.75]">
            {activeTab.lines.map((line, idx) => (
              <div key={idx} className="flex">
                <span className="w-8 shrink-0 select-none text-right pr-4 text-white/25">
                  {idx + 1}
                </span>
                <pre className="whitespace-pre font-mono">{line}</pre>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type IconKey =
  | "docs"
  | "js"
  | "python"
  | "mcp"
  | "github"
  | "faucet"
  | "explorer"
  | "api";

interface ToolkitCard {
  id: string;
  icon: IconKey;
  title: string;
  /** Plain description, or a terminal command (rendered in mono). */
  text: string;
  mono?: boolean;
  href: string;
  external?: boolean;
}

const TOOLKIT_CARDS: ToolkitCard[] = [
  {
    id: "docs",
    icon: "docs",
    title: "Documentation",
    text: "Guides from first contract to mainnet deployment.",
    href: "#connect-deploy-call",
  },
  {
    id: "js-sdk",
    icon: "js",
    title: "JavaScript SDK",
    text: "npm i @mstblockchain/mst-sdk",
    mono: true,
    href: "https://www.npmjs.com/package/@mstblockchain/mst-sdk",
    external: true,
  },
  {
    id: "python-sdk",
    icon: "python",
    title: "Python SDK",
    text: "pip install mst-sdk-python",
    mono: true,
    href: "https://pypi.org/project/mst-sdk-python/",
    external: true,
  },
  {
    id: "mcp",
    icon: "mcp",
    title: "MCP docs server",
    text: "Give your AI coding assistant MST docs as context.",
    href: "#connect-deploy-call",
  },
  {
    id: "github",
    icon: "github",
    title: "GitHub",
    text: "Whitepaper, snapshots and open-source tooling.",
    href: "https://github.com/mst-chain/mst-blockchain",
    external: true,
  },
  {
    id: "faucet",
    icon: "faucet",
    title: "Faucet",
    text: "Free tMSTC for testnet deployments.",
    href: "https://testnet.mstscan.com",
    external: true,
  },
  {
    id: "explorer",
    icon: "explorer",
    title: "Explorer",
    text: "MST Scan for blocks, transactions and contracts.",
    href: "https://mstscan.com",
    external: true,
  },
  {
    id: "apis",
    icon: "api",
    title: "APIs",
    text: "Standard Ethereum JSON-RPC plus the MST Scan REST API.",
    href: "https://mstscan.com/api-docs",
    external: true,
  },
];

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

function GithubMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function PythonMark({ className }: { className?: string }) {
  const snake =
    "M11.8 2.5c-3 0-3.1 1.3-3.1 1.3v1.4h3.2v.5H5.9S3.5 5.4 3.5 9.2s2.1 3.8 2.1 3.8h1.3v-1.8s-.1-2.1 2.1-2.1h3.6s2 .1 2-1.9V4.3S15 2.5 11.8 2.5z";
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d={snake} fill="#4a8bc7" />
      <circle cx="9.7" cy="4.3" r="0.65" fill="#0d0e13" />
      <g transform="rotate(180 12 12)">
        <path d={snake} fill="#f2c935" />
        <circle cx="9.7" cy="4.3" r="0.65" fill="#0d0e13" />
      </g>
    </svg>
  );
}

function IconTile({ icon, active }: { icon: IconKey; active: boolean }) {
  const base =
    "flex h-[56px] w-[56px] items-center justify-center rounded-[14px]";

  switch (icon) {
    case "js":
      return (
        <span
          className={`${base} items-end justify-end bg-[#e3d51f] pb-1.5 pr-2 font-mono text-[15px] font-black leading-none text-[#17170a]`}
        >
          JS
        </span>
      );
    case "python":
      return (
        <span className={`${base} border border-white/10 bg-[#171920]`}>
          <PythonMark className="h-6 w-6" />
        </span>
      );
    case "github":
      return (
        <span className={`${base} bg-[#f1f1f1] text-[#0d0e13]`}>
          <GithubMark className="h-6 w-6" />
        </span>
      );
    case "docs":
    case "mcp":
    case "faucet": {
      const Icon =
        icon === "docs" ? BookOpen : icon === "mcp" ? Share2 : Droplet;
      return (
        <span
          className={`${base} border border-[#e22b35]/25 bg-[#e22b35]/12 text-[#e22b35]`}
        >
          <Icon className="h-[22px] w-[22px]" strokeWidth={1.7} />
        </span>
      );
    }
    case "explorer":
    case "api": {
      const Icon = icon === "explorer" ? Box : Braces;
      return (
        <span
          className={`${base} border border-white/12 bg-[#171920] ${active ? "text-white" : "text-white/80"
            }`}
        >
          <Icon className="h-[22px] w-[22px]" strokeWidth={1.6} />
        </span>
      );
    }
  }
}

/* ------------------------------------------------------------------ */
/* Card                                                                */
/* ------------------------------------------------------------------ */

const CARD_W = 310;
const CARD_H = 336;
const CARD_STEP = 235;

function CardBody({
  card,
  index,
  total,
  active,
}: {
  card: ToolkitCard;
  index: number;
  total: number;
  active: boolean;
}) {
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex h-full w-full flex-col px-6 pb-5 pt-5 text-center">
      {/* Top row */}
      <div className="flex items-center justify-between font-mono text-[11px] text-[#4B5563] dark:text-white/70">
        <span className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${active
                ? "bg-[#e22b35] shadow-[0_0_8px_rgba(226,43,53,0.8)]"
                : "bg-[#131314]/20 dark:bg-white/25"
              }`}
          />
          {pad(index + 1)} / {pad(total)}
        </span>
        <ArrowUpRight
          className={`h-3.5 w-3.5 ${active ? "text-[#e22b35]" : "text-[#6B7280] dark:text-white/55"}`}
        />
      </div>

      {/* Center */}
      <div className="flex flex-1 flex-col items-center justify-center pb-2">
        <IconTile icon={card.icon} active={active} />
        <h3
          className="mt-4 text-[21px] font-semibold leading-none tracking-[-0.02em] text-[#131314] dark:text-white"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          {card.title}
        </h3>
        {card.mono ? (
          <p className="mt-3.5 font-mono text-[12.5px] text-[#4B5563] dark:text-white/60">
            {card.text}
          </p>
        ) : (
          <p className="mt-3 max-w-[260px] text-[13.5px] leading-[1.5] text-[#4B5563] dark:text-white/55">
            {card.text}
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-[#131314]/10 dark:border-white/10 pt-3 font-mono text-[11px]">
        <span className="text-[#4B5563] dark:text-white/60">
          {active ? "Click to open" : "Click to focus"}
        </span>
        <span className="text-[#e22b35]">MST Layer-1</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const PLUS_GREY =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Cpath d='M32 28v8M28 32h8' stroke='%23ffffff' stroke-opacity='.16' stroke-width='1.2'/%3E%3C/svg%3E\")";
const PLUS_GREY_LIGHT =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Cpath d='M32 28v8M28 32h8' stroke='%23131314' stroke-opacity='.14' stroke-width='1.2'/%3E%3C/svg%3E\")";
const PLUS_RED =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'%3E%3Cpath d='M32 28v8M28 32h8' stroke='%23e22b35' stroke-opacity='.55' stroke-width='1.2'/%3E%3C/svg%3E\")";

const OPACITY_BY_DISTANCE = [1, 0.78, 0.52, 0.3];

function EverythingToBuildSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const total = TOOLKIT_CARDS.length;
  const [current, setCurrent] = useState(0);
  const [scale, setScale] = useState(1);

  const sectionRef = useRef<HTMLElement | null>(null);
  const outerRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ x: number; moved: boolean } | null>(null);

  // Scale the whole stage down on narrow screens
  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, el.clientWidth / 900) || 1);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Advance cards one-by-one as the user scrolls through the sticky runway
  useEffect(() => {
    let rafId = 0;

    const syncFromScroll = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;
      const totalScrollable = Math.max(
        0,
        section.offsetHeight - window.innerHeight
      );
      if (totalScrollable <= 0) return;

      const rect = section.getBoundingClientRect();
      const scrolled = Math.min(totalScrollable, Math.max(0, -rect.top));
      const progress = scrolled / totalScrollable;
      const nextIndex = Math.round(progress * total) % total;
      setCurrent((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncFromScroll);
      }
    };

    syncFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [total]);

  const go = (next: number) => {
    const wrapped = ((next % total) + total) % total;
    setCurrent(wrapped);

    const section = sectionRef.current;
    if (!section) return;
    const totalScrollable = Math.max(
      0,
      section.offsetHeight - window.innerHeight
    );
    if (totalScrollable <= 0) return;

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const targetProgress = total > 1 ? wrapped / total : 0;
    window.scrollTo({
      top: sectionTop + targetProgress * totalScrollable,
      behavior: "smooth",
    });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(current - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(current + 1);
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = { x: e.clientX, moved: false };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 50) {
      d.moved = true;
      go(current + (dx < 0 ? 1 : -1));
    }
    window.setTimeout(() => {
      dragRef.current = null;
    }, 0);
  };

  return (
    <section
      ref={sectionRef}
      id="everything-to-build"
      aria-label="Everything you need to build"
      className="relative w-full overflow-x-clip border-b border-[#131314]/10 dark:border-white/[0.08] bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white"
      style={{ minHeight: `${100 + (total - 1) * 28}vh` }}
    >
      <div className="sticky top-0 flex min-h-screen flex-col justify-center overflow-hidden py-10 sm:py-12">
        {/* Plus-sign grid, faded towards the edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `${PLUS_RED}, ${isLight ? PLUS_GREY_LIGHT : PLUS_GREY}`,
            backgroundSize: "128px 128px, 64px 64px",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 100%)",
          }}
        />
        {/* Red ambient glow behind the cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[52%] h-[620px] w-[1100px] max-w-full -translate-x-1/2 -translate-y-1/2"
          style={{
            background: isLight
              ? "radial-gradient(closest-side, rgba(226,43,53,0.10), rgba(226,43,53,0.03) 60%, transparent 100%)"
              : "radial-gradient(closest-side, rgba(226,43,53,0.16), rgba(226,43,53,0.05) 60%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1500px] px-4">
        <h2
          className="text-center text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#131314] dark:text-white"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          Everything you need to build.
        </h2>

        {/* Coverflow stage */}
        <div ref={outerRef} className="mt-8 w-full sm:mt-10">
          <div
            className="relative w-full outline-none"
            style={{ height: CARD_H * scale + 20 }}
            tabIndex={0}
            role="group"
            aria-roledescription="carousel"
            aria-label="Developer resources"
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            <div
              className="absolute left-0 top-0 w-full"
              style={{
                height: CARD_H,
                transform: `scale(${scale})`,
                transformOrigin: "top center",
                perspective: "1400px",
              }}
            >
              {TOOLKIT_CARDS.map((card, i) => {
                let d = (i - current) % total;
                if (d > total / 2) d -= total;
                if (d < -total / 2) d += total;

                const abs = Math.abs(d);
                const isActive = d === 0;
                const hidden = abs > 3;
                const tilt = d === 0 ? 0 : d < 0 ? 14 : -14;
                const cardScale = isActive ? 1.03 : 1 - abs * 0.05;

                const style: React.CSSProperties = {
                  width: CARD_W,
                  height: CARD_H,
                  left: "50%",
                  marginLeft: -CARD_W / 2,
                  transform: `translateX(${d * CARD_STEP}px) rotateY(${tilt}deg) scale(${cardScale})`,
                  opacity: hidden ? 0 : OPACITY_BY_DISTANCE[abs],
                  zIndex: 10 - abs,
                  pointerEvents: hidden ? "none" : "auto",
                  transition: hidden
                    ? "opacity 0.2s ease"
                    : "transform 0.7s cubic-bezier(0.22, 0.8, 0.25, 1), opacity 0.5s ease",
                };

                const shell = `absolute top-0 block overflow-hidden rounded-[24px] border bg-white dark:bg-[#0d0e13] text-left ${isActive
                    ? "border-[#e22b35] shadow-[0_0_0_1px_rgba(226,43,53,0.28),0_28px_70px_rgba(226,43,53,0.18)]"
                    : "border-[#131314]/12 dark:border-white/10 shadow-[0_12px_32px_rgba(15,23,42,0.06)] dark:shadow-none"
                  }`;

                const body = (
                  <CardBody
                    card={card}
                    index={i}
                    total={total}
                    active={isActive}
                  />
                );

                if (isActive) {
                  return (
                    <a
                      key={card.id}
                      href={card.href}
                      {...(card.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className={`${shell} cursor-pointer`}
                      style={style}
                      aria-label={`Open ${card.title}`}
                      onClickCapture={(e) => {
                        if (dragRef.current?.moved) e.preventDefault();
                      }}
                    >
                      {body}
                    </a>
                  );
                }

                return (
                  <button
                    key={card.id}
                    type="button"
                    className={`${shell} cursor-pointer`}
                    style={style}
                    aria-label={`Focus ${card.title}`}
                    tabIndex={hidden ? -1 : 0}
                    onClick={() => {
                      if (!dragRef.current?.moved) go(i);
                    }}
                  >
                    {body}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-7 flex items-center justify-center gap-3 sm:mt-9 sm:gap-5">
          <button
            type="button"
            onClick={() => go(current - 1)}
            className="inline-flex h-[40px] shrink-0 items-center gap-2 rounded-full border border-[#131314]/18 dark:border-white/20 bg-white dark:bg-[#07080b] px-3.5 sm:gap-3 sm:px-5 font-mono text-[12.5px] font-bold text-[#131314] dark:text-white transition-colors hover:border-[#e22b35] cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous
          </button>

          <div className="flex min-w-0 items-center gap-[5px] sm:gap-[7px]" aria-hidden="true">
            {TOOLKIT_CARDS.map((card, i) => (
              <button
                key={card.id}
                type="button"
                tabIndex={-1}
                onClick={() => go(i)}
                className={`h-[6px] cursor-pointer rounded-full transition-all duration-500 ${i === current
                    ? "w-6 bg-[#e22b35] shadow-[0_0_10px_rgba(226,43,53,0.7)]"
                    : "w-[6px] bg-[#131314]/25 dark:bg-white/30 hover:bg-[#131314]/50 dark:hover:bg-white/55"
                  }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(current + 1)}
            className="inline-flex h-[40px] shrink-0 items-center gap-2 rounded-full border border-[#131314]/18 dark:border-white/20 bg-white dark:bg-[#07080b] px-3.5 sm:gap-3 sm:px-5 font-mono text-[12.5px] font-bold text-[#131314] dark:text-white transition-colors hover:border-[#e22b35] cursor-pointer"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      </div>
    </section>
  );
}


function MainnetTestnetSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [copiedRpc, setCopiedRpc] = useState<"mainnet" | "testnet" | null>(
    null
  );
  const [walletStatus, setWalletStatus] = useState<string | null>(null);

  const handleCopyRpc = async (net: "mainnet" | "testnet", url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedRpc(net);
      window.setTimeout(() => {
        setCopiedRpc((prev) => (prev === net ? null : prev));
      }, 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleAddMainnet = async () => {
    setWalletStatus(null);
    const eth = (
      window as Window & {
        ethereum?: {
          request: (args: { method: string; params: unknown[] }) => Promise<unknown>;
        };
      }
    ).ethereum;

    if (!eth) {
      setWalletStatus(
        "No Web3 wallet detected. Copy the RPC URL below to add MST Mainnet."
      );
      return;
    }

    try {
      await eth.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: "0x1226",
            chainName: "MST Mainnet",
            nativeCurrency: { name: "MST", symbol: "MSTC", decimals: 18 },
            rpcUrls: ["https://mariorpc.mstblockchain.com"],
            blockExplorerUrls: ["https://mstscan.com"],
          },
        ],
      });
      setWalletStatus("MST Mainnet added to your wallet.");
    } catch {
      setWalletStatus("Wallet request was cancelled.");
    }
  };

  return (
    <section
      id="networks"
      aria-label="Mainnet and testnet"
      className="relative w-full overflow-hidden bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24 text-[#131314] dark:text-white"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h2
            className="text-[clamp(2rem,4vw,3.15rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#131314] dark:text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            Mainnet and testnet.
          </h2>

          <div className="flex flex-col items-start md:items-end gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <BrandButton
                type="button"
                onClick={handleAddMainnet}
                tone={isLight ? "dark" : "light"}
                size="default"
              >
                Add mainnet to wallet
              </BrandButton>
              <BrandButton
                href="https://faucet.mstblockchain.com"
                external
                tone={isLight ? "light" : "dark"}
                size="default"
              >
                Faucet &amp; explorer
              </BrandButton>
            </div>
            {walletStatus && (
              <p className="font-mono text-[11px] text-[#4B5563] dark:text-white/60">
                {walletStatus}
              </p>
            )}
          </div>
        </div>

        {/* Phones: one card per network so nothing hides behind a sideways scroll */}
        <div className="mt-10 grid gap-4 md:hidden">
          {([
            {
              net: "mainnet",
              label: "Mainnet",
              chainId: "4646",
              rpc: "https://mariorpc.mstblockchain.com",
              currency: "MSTC",
              explorer: { href: "https://mstscan.com", text: "mstscan.com" },
              faucet: null,
            },
            {
              net: "testnet",
              label: "Testnet",
              chainId: "91562037",
              rpc: "https://testnetrpc.mstblockchain.com",
              currency: "tMSTC",
              explorer: { href: "https://testnet.mstscan.com", text: "testnet.mstscan.com" },
              faucet: { href: "https://faucet.mstblockchain.com", text: "faucet.mstblockchain.com" },
            },
          ] as const).map((n) => (
            <div
              key={n.net}
              className="overflow-hidden rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#07080c] shadow-[0_8px_30px_rgba(15,23,42,0.05)] dark:shadow-none"
            >
              <div
                className={`border-b border-[#131314]/10 dark:border-white/[0.08] bg-[#F8F9FA] dark:bg-[#0b0d12] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] ${n.net === "testnet" ? "text-[#e22b35]" : "text-[#131314] dark:text-white"}`}
              >
                {n.label}
              </div>
              <dl className="divide-y divide-[#131314]/10 dark:divide-white/[0.07] font-mono text-[12.5px]">
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-[#6B7280] dark:text-white/50">Chain ID</dt>
                  <dd className="font-medium text-[#131314] dark:text-white">{n.chainId}</dd>
                </div>
                <div className="px-5 py-3.5">
                  <dt className="text-[#6B7280] dark:text-white/50">RPC URL</dt>
                  <dd className="mt-1.5 flex items-center justify-between gap-3 text-[#131314] dark:text-white">
                    <span className="min-w-0 break-all">{n.rpc}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyRpc(n.net, n.rpc)}
                      aria-label={`Copy ${n.label} RPC URL`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[#131314]/10 dark:border-white/10 text-[#6B7280] dark:text-white/55 transition-colors hover:text-[#131314] dark:hover:text-white cursor-pointer"
                    >
                      {copiedRpc === n.net ? (
                        <Check className="h-3.5 w-3.5 text-[#16A34A] dark:text-[#22c55e]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-[#6B7280] dark:text-white/50">Currency</dt>
                  <dd className="text-[#131314] dark:text-white">{n.currency}</dd>
                </div>
                {[
                  { term: "Explorer", link: n.explorer },
                  { term: "Faucet", link: n.faucet },
                ].map(({ term, link }) => (
                  <div key={term} className="flex items-center justify-between gap-4 px-5 py-3.5">
                    <dt className="text-[#6B7280] dark:text-white/50">{term}</dt>
                    <dd className="min-w-0 text-right">
                      {link ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 break-all text-[#131314] dark:text-white transition-colors hover:text-[#e22b35]"
                        >
                          <span>{link.text}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#6B7280] dark:text-white/60" />
                        </a>
                      ) : (
                        <span className="text-[#9CA3AF] dark:text-white/40">—</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        {/* Comparison Table Card */}
        <div className="mt-10 hidden md:block overflow-hidden rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#07080c] shadow-[0_8px_30px_rgba(15,23,42,0.05)] dark:shadow-none">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#131314]/10 dark:border-white/[0.08] bg-[#F8F9FA] dark:bg-[#0b0d12] font-mono text-[11px] uppercase tracking-[0.1em]">
                  <th className="w-[22%] px-6 py-4 font-medium text-[#6B7280] dark:text-white/50">
                    PARAMETER
                  </th>
                  <th className="w-[39%] px-6 py-4 font-semibold text-[#131314] dark:text-white">
                    MAINNET
                  </th>
                  <th className="w-[39%] px-6 py-4 font-semibold text-[#e22b35]">
                    TESTNET
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#131314]/10 dark:divide-white/[0.07] font-mono text-[12.5px] sm:text-[13px]">
                {/* Chain ID */}
                <tr>
                  <td className="px-6 py-5 text-[#6B7280] dark:text-white/50">Chain ID</td>
                  <td className="px-6 py-5 font-medium text-[#131314] dark:text-white">4646</td>
                  <td className="px-6 py-5 font-medium text-[#131314] dark:text-white">91562037</td>
                </tr>

                {/* RPC URL */}
                <tr>
                  <td className="px-6 py-5 text-[#6B7280] dark:text-white/50">RPC URL</td>
                  <td className="px-6 py-5 text-[#131314] dark:text-white">
                    <div className="inline-flex items-center gap-2.5">
                      <span>https://mariorpc.mstblockchain.com</span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyRpc(
                            "mainnet",
                            "https://mariorpc.mstblockchain.com"
                          )
                        }
                        aria-label="Copy Mainnet RPC URL"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] text-[#6B7280] dark:text-white/55 transition-colors hover:bg-[#131314]/5 dark:hover:bg-white/10 hover:text-[#131314] dark:hover:text-white cursor-pointer"
                      >
                        {copiedRpc === "mainnet" ? (
                          <Check className="h-3.5 w-3.5 text-[#16A34A] dark:text-[#22c55e]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-[#131314] dark:text-white">
                    <div className="inline-flex items-center gap-2.5">
                      <span>https://testnetrpc.mstblockchain.com</span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyRpc(
                            "testnet",
                            "https://testnetrpc.mstblockchain.com"
                          )
                        }
                        aria-label="Copy Testnet RPC URL"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] text-[#6B7280] dark:text-white/55 transition-colors hover:bg-[#131314]/5 dark:hover:bg-white/10 hover:text-[#131314] dark:hover:text-white cursor-pointer"
                      >
                        {copiedRpc === "testnet" ? (
                          <Check className="h-3.5 w-3.5 text-[#16A34A] dark:text-[#22c55e]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>

                {/* Currency */}
                <tr>
                  <td className="px-6 py-5 text-[#6B7280] dark:text-white/50">Currency</td>
                  <td className="px-6 py-5 text-[#131314] dark:text-white">MSTC</td>
                  <td className="px-6 py-5 text-[#131314] dark:text-white">tMSTC</td>
                </tr>

                {/* Explorer */}
                <tr>
                  <td className="px-6 py-5 text-[#6B7280] dark:text-white/50">Explorer</td>
                  <td className="px-6 py-5">
                    <a
                      href="https://mstscan.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#131314] dark:text-white transition-colors hover:text-[#e22b35]"
                    >
                      <span>mstscan.com</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#6B7280] dark:text-white/60" />
                    </a>
                  </td>
                  <td className="px-6 py-5">
                    <a
                      href="https://testnet.mstscan.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#131314] dark:text-white transition-colors hover:text-[#e22b35]"
                    >
                      <span>testnet.mstscan.com</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#6B7280] dark:text-white/60" />
                    </a>
                  </td>
                </tr>

                {/* Faucet */}
                <tr>
                  <td className="px-6 py-5 text-[#6B7280] dark:text-white/50">Faucet</td>
                  <td className="px-6 py-5 text-[#9CA3AF] dark:text-white/40">—</td>
                  <td className="px-6 py-5">
                    <a
                      href="https://faucet.mstblockchain.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#131314] dark:text-white transition-colors hover:text-[#e22b35]"
                    >
                      <span>faucet.mstblockchain.com</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#6B7280] dark:text-white/60" />
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

const LEARN_CARDS = [
  {
    tag: "GUIDE",
    title: "Deploy on mainnet",
    description: "From testnet contract to production deployment.",
    cta: "Open guide",
    href: "https://docs.mstblockchain.com/",
  },
  {
    tag: "TEMPLATE",
    title: "Launch a token",
    description: "Use the Vibe Kit token template to issue an ERC-20.",
    cta: "Open template",
    href: "https://docs.mstblockchain.com/",
  },
  {
    tag: "TEMPLATE",
    title: "Tokenise a real-world asset",
    description: "Start from the RWA template in create-mst-app.",
    cta: "Open template",
    href: "https://docs.mstblockchain.com/",
  },
  {
    tag: "TEMPLATE",
    title: "Issue certificates",
    description: "Certificate template for verifiable credentials.",
    cta: "Open template",
    href: "https://docs.mstblockchain.com/",
  },
  {
    tag: "GUIDE",
    title: "Onboard with SARAL",
    description: "Mobile and social login without seed phrases.",
    cta: "Open guide",
    href: "https://docs.mstblockchain.com/",
  },
  {
    tag: "ACADEMY",
    title: "Learn at MasterStroke Academy",
    description: "Structured Web3 courses for every level.",
    cta: "Open academy",
    href: "https://docs.mstblockchain.com/",
  },
];

function LearnByBuildingSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="learn-by-building"
      aria-label="Learn by building"
      className="relative w-full overflow-hidden border-t border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24 text-[#131314] dark:text-white"
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2
            className="text-[clamp(2rem,4vw,3.15rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#131314] dark:text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            Learn by building.
          </h2>

          <a
            href="https://docs.mstblockchain.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4B5563] dark:text-white/75 transition-colors hover:text-[#e22b35]"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#6B7280] dark:text-white/60" />
            <span>ALL GUIDES</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 6-Card Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {LEARN_CARDS.map((card) => (
            <a
              key={card.title}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#07080c] p-6 sm:p-7 shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none transition-colors duration-200 hover:border-[#e22b35]/80 hover:bg-[#F8F9FA] dark:hover:bg-[#0a0b10]"
            >
              <div>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                  {card.tag}
                </span>
                <h3
                  className="mt-3 text-[19px] sm:text-[20px] font-bold leading-[1.2] tracking-[-0.015em] text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#4B5563] dark:text-white/55">
                  {card.description}
                </p>
              </div>

              <div className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold text-[#131314] dark:text-white/80 transition-colors group-hover:text-[#e22b35]">
                <span>{card.cta}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function HackFundScaleSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="hack-fund-scale"
      aria-label="Hack, fund, scale"
      className="relative w-full overflow-hidden border-t border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24 text-[#131314] dark:text-white"
    >
      {/* Plus-sign grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `${PLUS_RED}, ${isLight ? PLUS_GREY_LIGHT : PLUS_GREY}`,
          backgroundSize: "128px 128px, 64px 64px",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, #000 35%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, #000 35%, transparent 100%)",
        }}
      />
      {/* Subtle crimson ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[55%] h-[420px] w-[760px] max-w-full -translate-x-1/2 -translate-y-1/2"
        style={{
          background: isLight
            ? "radial-gradient(closest-side, rgba(226,43,53,0.08), rgba(226,43,53,0.02) 60%, transparent 100%)"
            : "radial-gradient(closest-side, rgba(226,43,53,0.12), rgba(226,43,53,0.03) 60%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8">
        <h2
          className="text-[clamp(2rem,4vw,3.15rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#131314] dark:text-white"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          Hack, fund, scale.
        </h2>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Card 1: Events */}
          <div className="flex flex-col justify-between rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-white/95 dark:bg-[#07080c]/95 p-7 sm:p-9 shadow-[0_8px_30px_rgba(15,23,42,0.05)] dark:shadow-none">
            <div>
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                EVENTS
              </span>
              <h3
                className="mt-3 text-[24px] sm:text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Hackathons on Build
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-white/60">
                Buildathon 2.0 Demo Day ran on 01–11–2026 in Pune. Join the next
                one.
              </p>
              <p className="mt-3 font-mono text-[11.5px] text-[#6B7280] dark:text-white/55">
                ₹25,000 prize pool · Winners: Neonat, Elevate, ChainSentinel
              </p>
            </div>

            <div className="mt-7">
              <BrandButton
                href="https://build.mstblockchain.com/"
                external
                tone={isLight ? "dark" : "light"}
                size="default"
              >
                Explore Build
              </BrandButton>
            </div>
          </div>

          {/* Card 2: Funding */}
          <div className="flex flex-col justify-between rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-white/95 dark:bg-[#07080c]/95 p-7 sm:p-9 shadow-[0_8px_30px_rgba(15,23,42,0.05)] dark:shadow-none">
            <div>
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                FUNDING
              </span>
              <h3
                className="mt-3 text-[24px] sm:text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Grants
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-white/60">
                InitGrant up to $1,000, BuildGrant up to $10,000, ScaleGrant up
                to $50,000.
              </p>
              <p className="mt-3 font-mono text-[11.5px] text-[#6B7280] dark:text-white/55">
                Three tracks · Apply any time
              </p>
            </div>

            <div className="mt-7">
              <BrandButton
                href="https://build.mstblockchain.com/"
                external
                tone={isLight ? "dark" : "light"}
                size="default"
              >
                Apply for Grants
              </BrandButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DeveloperHubPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      {/* Hero Section */}
      <section className="relative flex flex-col justify-between min-h-screen overflow-hidden border-b border-[#131314]/10 dark:border-white/10 bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-white pt-24 sm:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-blueprint-ticks opacity-45 dark:opacity-35"
        />

        <div className="relative z-10 w-full max-w-[1560px] px-4 sm:px-8 lg:px-10 mx-auto flex-1 flex flex-col justify-between pb-10 sm:pb-12">
          {/* Top GitHub Contribution Matrix Card (DEV-HUB) */}
          <div className="rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-white/95 dark:bg-[#07080c]/95 p-4 sm:p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5">
              <div className="flex items-center gap-2.5 text-[11px] sm:text-[12px] font-mono">
                <GitBranch className="h-3.5 w-3.5 text-[#e22b35]" />
                <span className="text-[#6B7280] dark:text-white/55">mst-chain</span>
                <span className="text-[#9CA3AF] dark:text-white/30">/</span>
                <span className="font-semibold text-[#131314] dark:text-white">mst-blockchain</span>
                <span className="rounded-full border border-[#131314]/12 dark:border-white/12 bg-[#131314]/[0.04] dark:bg-white/[0.03] px-2 py-0.5 text-[9px] uppercase tracking-[0.08em] text-[#4B5563] dark:text-white/55">
                  PUBLIC
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-[10.5px] sm:text-[11px]">
                <span className="text-[#4B5563] dark:text-white/75">
                  <strong className="text-[#131314] dark:text-white">1,842</strong> commits
                </span>
                <span className="text-[#9CA3AF] dark:text-white/25">·</span>
                <span className="text-[#e22b35]">Streak: 48d</span>
                <span className="hidden sm:inline text-[#9CA3AF] dark:text-white/25">·</span>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#131314]/15 dark:border-white/12 bg-[#F8F9FA] dark:bg-white/[0.04] px-2.5 py-1 text-[10.5px] text-[#131314] dark:text-white/85 transition-colors hover:border-[#e22b35]"
                >
                  <Star className="h-3 w-3 text-[#4B5563] dark:text-white/75" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Matrix Grid */}
            <div className="overflow-x-auto pb-1">
              <div
                className="grid gap-[3px] sm:gap-[4px] min-w-[640px]"
                style={{
                  gridTemplateColumns: `repeat(${DEV_HUB_MATRIX[0].length}, minmax(0, 1fr))`,
                }}
              >
                {DEV_HUB_MATRIX.flatMap((row, rIdx) =>
                  row.map((level, cIdx) => {
                    const bgClass =
                      level === 4
                        ? "bg-[#e22b35] shadow-[0_0_8px_rgba(226,43,53,0.45)]"
                        : level === 2
                          ? "bg-[#fca5a5] dark:bg-[#4f0d16]"
                          : level === 1
                            ? "bg-[#fee2e2] dark:bg-[#2a090e]"
                            : "bg-[#E5E7EB]/85 dark:bg-[#11131a]";
                    return (
                      <div
                        key={`${rIdx}-${cIdx}`}
                        className={`aspect-square w-full rounded-[2px] sm:rounded-[3px] ${bgClass}`}
                      />
                    );
                  })
                )}
              </div>
            </div>

            {/* Matrix Footer Legend */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[9.5px] sm:text-[10px] text-[#6B7280] dark:text-white/40">
              <div className="flex items-center gap-3 min-[400px]:gap-5 sm:gap-8">
                <span>Jan</span>
                <span>Mar</span>
                <span>May</span>
                <span>Jul</span>
                <span>Sep</span>
                <span>Nov</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#E5E7EB] dark:bg-[#11131a]" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#fee2e2] dark:bg-[#2a090e]" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#fca5a5] dark:bg-[#5a101b]" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#ef4444] dark:bg-[#a31926]" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#e22b35]" />
                <span>More</span>
              </div>
            </div>
          </div>

          {/* 2-Column Hero Copy & CTAs */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <h1
                className="text-[clamp(2.25rem,5.2vw,4.25rem)] font-black uppercase leading-[0.98] tracking-[-0.03em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="block">SHIP YOUR FIRST</span>
                <span className="block font-mono lowercase tracking-[-0.02em] text-[#e22b35] text-[clamp(1.75rem,4.1vw,3.35rem)] my-1">
                  {"{ dapp in minutes }"}
                </span>
                <span className="block">ON MST LAYER-1.</span>
              </h1>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start gap-6">
              <p className="max-w-[460px] text-[15px] sm:text-[16px] leading-[1.6] text-[#4B5563] dark:text-white/65">
                EVM tooling you already use, SDKs for JavaScript and Python, and
                a public testnet with a free faucet.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
                <BrandButton href="#connect-deploy-call" tone={isLight ? "dark" : "light"} size="lg">
                  Read the docs
                </BrandButton>
                <BrandButton
                  href="https://testnet.mstscan.com"
                  external
                  tone={isLight ? "light" : "dark"}
                  size="lg"
                >
                  Get testnet MSTC
                </BrandButton>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Spec Strip */}
        <div className="relative z-10 w-full border-t border-[#131314]/12 dark:border-white/12 bg-white/85 dark:bg-[#060608]/95 backdrop-blur-sm">
          <div className="w-full grid grid-cols-2 lg:grid-cols-4">
            {HERO_SPECS.map((item, idx) => (
              <div
                key={item.label}
                className={`px-4 py-4 sm:px-8 sm:py-5 border-[#131314]/10 dark:border-white/10 ${idx < 2 ? "border-b lg:border-b-0" : ""
                  } ${idx % 2 === 0 ? "border-r" : "lg:border-r"} lg:last:border-r-0`}
              >
                <span className="block font-mono text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                  {item.label}
                </span>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span
                    className="text-[22px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {item.value}
                  </span>
                  <span className="text-[11.5px] sm:text-[12.5px] text-[#4B5563] dark:text-white/55">
                    {item.note}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConnectDeployCallSection />

      {/* NEW: Everything you need to build (3D carousel) */}
      <EverythingToBuildSection />

      {/* Mainnet and testnet comparison table */}
      <MainnetTestnetSection />

      {/* Learn by building */}
      <LearnByBuildingSection />

      {/* Hack, fund, scale */}
      <HackFundScaleSection />
    </main>
  );
}