"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  IdCard,
  Network,
  SquareCode,
  Wallet,
} from "lucide-react";

const ARCHITECTURE_LAYERS = [
  {
    level: "L4",
    tag: "NETWORKING",
    title: "Peer-to-peer gossip, public RPC and explorer APIs",
    badge: "RPC · P2P · MST Scan",
  },
  {
    level: "L3",
    tag: "CONSENSUS",
    title:
      "Proof of Staked Authority (Parlia): staked validators, re-elected every 24 h",
    badge: "PoSA · 3 s blocks",
  },
  {
    level: "L2",
    tag: "EXECUTION",
    title:
      "EVM runtime with Osaka compatibility, plus WASMify for WebAssembly logic",
    badge: "EVM · WASMify",
  },
  {
    level: "L1",
    tag: "STORAGE",
    title: "Account state and block history, with public node snapshots",
    badge: "State · Snapshots",
  },
];

const PROTOCOL_CARDS = [
  {
    name: "SARAL",
    tag: "ONBOARDING",
    description:
      "Onboarding SDK. Users sign in with a mobile number or Google, Facebook or X. No seed phrases, no wallet setup.",
    bullets: ["Mobile number or SSO", "Embedded wallets", "Drop-in SDK"],
    icon: IdCard,
  },
  {
    name: "WASMify",
    tag: "RUNTIME",
    description:
      "Bridges Web2 logic and Web3 using WebAssembly. Near-native performance, results anchored on-chain.",
    bullets: ["Run WASM modules", "Anchor results on-chain", "Reuse existing code"],
    icon: Cpu,
  },
  {
    name: "FortunX",
    tag: "RANDOMNESS",
    description:
      "Commit. Reveal. Trust. Commit-reveal random number generation that anyone can verify.",
    bullets: [
      "Provably fair",
      "Commit-reveal scheme",
      "Games, raffles, lotteries",
    ],
    icon: SquareCode,
  },
];

const COMPARISON_ROWS = [
  {
    metric: "Block time",
    mst: "~3 s",
    ethereum: "~12 s",
    permissioned: "Configurable",
  },
  {
    metric: "Finality",
    mst: "Fast (PoSA)",
    mstNote: "[confirm seconds]",
    ethereum: "~13 min (2 epochs)",
    permissioned: "Immediate (BFT)",
  },
  {
    metric: "Average fee",
    mst: "~0.001 MSTC",
    ethereum: "Variable, market-driven",
    permissioned: "None / internal",
  },
  {
    metric: "Throughput",
    mst: "4,000+ TPS",
    mstNote: "[confirm]",
    ethereum: "~15–30 TPS",
    permissioned: "Varies",
  },
  {
    metric: "EVM",
    mst: "Yes (Osaka)",
    ethereum: "Native",
    permissioned: "Sometimes",
  },
  {
    metric: "Access",
    mst: "Public, plus enterprise permissioning",
    ethereum: "Public",
    permissioned: "Private only",
  },
];

const UPGRADE_HISTORY = [
  {
    date: "03-11-2026",
    title: "Mainnet hard fork verification",
    description:
      "Appendix transactions published to verify the hard fork on mainnet.",
  },
  {
    date: "30-10-2026",
    title: "Osaka upgrade live on mainnet",
    description:
      "Osaka-compatible EVM activated on MST mainnet after testnet rollout on 23-10-2026.",
  },
  {
    date: "26-10-2026",
    title: "Coral upgrade",
    description: "Coral naming service upgraded on testnet.",
  },
  {
    date: "07-2026",
    title: "QuillAudits security audit",
    description: "Independent audit with zero critical and zero high findings.",
  },
];

export default function DigitalIdentityPage() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setLoaded(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <div className="w-full bg-[#050507] text-[#F5F5F5] overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section
        aria-label="Technology and Architecture Hero"
        className="relative w-full min-h-screen flex items-center overflow-hidden bg-[#060608] pt-32 pb-24"
      >
        {/* Red-rimmed geometric building backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none"
        >
          <Image
            src="/images/section-architecture.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55 brightness-[0.8]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,5,7,0.72) 0%, rgba(5,5,7,0.32) 48%, rgba(5,5,7,0.95) 100%), radial-gradient(ellipse 68% 60% at 85% 95%, rgba(226, 43, 53, 0.25) 0%, transparent 72%)",
            }}
          />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 420ms ease, transform 420ms ease",
            }}
          >
            <Link
              href="/"
              className="text-[#8B929A] hover:text-white transition-colors"
            >
              HOME
            </Link>
            <span className="text-[#525860]">/</span>
            <span className="text-[#e22b35]">TECHNOLOGY</span>
          </nav>

          {/* Eyebrow */}
          <div
            className="mt-8 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e22b35]"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 460ms ease 60ms, transform 460ms ease 60ms",
            }}
          >
            <span className="h-[1px] w-4 bg-[#e22b35]" />
            <span>TECHNOLOGY</span>
          </div>

          {/* Headline */}
          <h1 className="mt-5 text-[clamp(2.75rem,5.8vw,5.25rem)] font-black leading-[1.02] tracking-[-0.03em]">
            <span
              className="block text-white"
              style={{
                opacity: loaded ? 1 : 0,
                clipPath: loaded ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                transform: loaded ? "translateY(0)" : "translateY(14px)",
                transition:
                  "clip-path 560ms cubic-bezier(0.22,1,0.36,1) 90ms, opacity 480ms ease 90ms, transform 560ms cubic-bezier(0.22,1,0.36,1) 90ms",
              }}
            >
              Engineered for
            </span>
            <span
              className="block text-[#e22b35]"
              style={{
                opacity: loaded ? 1 : 0,
                clipPath: loaded ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                transform: loaded ? "translateY(0)" : "translateY(14px)",
                transition:
                  "clip-path 560ms cubic-bezier(0.22,1,0.36,1) 180ms, opacity 480ms ease 180ms, transform 560ms cubic-bezier(0.22,1,0.36,1) 180ms",
              }}
            >
              real-world scale.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="mt-6 max-w-[540px] text-[15px] sm:text-[16.5px] leading-[1.65] text-[#C6CCCD]"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(12px)",
              transition:
                "opacity 520ms ease 250ms, transform 520ms cubic-bezier(0.22,1,0.36,1) 250ms",
            }}
          >
            A public, EVM-compatible Layer-1 secured by Proof of Staked
            Authority. Fast blocks, low fees and tooling developers already
            know.
          </p>

          {/* Hero CTAs */}
          <div
            className="mt-8 flex flex-wrap items-center gap-3.5"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(12px)",
              transition:
                "opacity 520ms ease 320ms, transform 520ms cubic-bezier(0.22,1,0.36,1) 320ms",
            }}
          >
            <Link
              href="#architecture-layers"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#e22b35] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#c9232c]"
            >
              <span>Start building</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="#comparison"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-[13px] font-medium text-[#E5E7EB] transition-colors hover:border-white/35 hover:text-white"
            >
              <span>Read the whitepaper</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURE: CONSENSUS TO STORAGE */}
      <section
        id="architecture-layers"
        aria-label="Consensus to storage"
        className="w-full bg-[#050507] py-24 lg:py-32"
      >
        <div className="w-full mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Copy Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e22b35]">
                <span className="h-[1px] w-4 bg-[#e22b35]" />
                <span>ARCHITECTURE</span>
              </div>

              <h2 className="mt-5 text-[clamp(2.25rem,4vw,3.5rem)] font-black leading-[1.06] tracking-[-0.025em]">
                <span className="block text-white">Consensus to</span>
                <span className="block text-[#e22b35]">storage.</span>
              </h2>

              <p className="mt-8 max-w-[390px] text-[14px] leading-[1.65] text-[#8E959E]">
                Four layers, one job: finalise real-world transactions quickly
                and predictably. Each layer is open and inspectable on MST Scan.
              </p>

              <div className="mt-8">
                <a
                  href="https://mstscan.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-[12.5px] font-medium text-[#E5E7EB] transition-colors hover:border-white/35 hover:text-white"
                >
                  <span>Source on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Stacked Layer Cards */}
            <div className="relative lg:col-span-7">
              {/* Thin vertical red spine connecting cards */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 bottom-10 left-8 hidden w-[1px] bg-gradient-to-b from-[#e22b35]/60 via-[#e22b35]/40 to-[#e22b35]/20 sm:block"
              />

              <div className="flex flex-col gap-4">
                {ARCHITECTURE_LAYERS.map((layer) => (
                  <article
                    key={layer.level}
                    className="group relative flex flex-col justify-between gap-4 rounded-[14px] border border-white/10 bg-[#0A0B0F] px-5 py-5 sm:flex-row sm:items-center sm:px-6 transition-colors duration-300 hover:border-[#e22b35]/60"
                  >
                    <div className="flex items-start gap-4 sm:items-center">
                      <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#e22b35]/55 bg-[#0A0B0F] text-[10px] font-bold text-[#e22b35] transition-colors group-hover:bg-[#e22b35] group-hover:text-white">
                        {layer.level}
                      </span>

                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B7280]">
                          {layer.tag}
                        </span>
                        <h3 className="mt-1 text-[15px] sm:text-[16px] font-semibold leading-snug text-white">
                          {layer.title}
                        </h3>
                      </div>
                    </div>

                    <span className="shrink-0 self-start sm:self-center rounded-full border border-white/12 bg-white/[0.02] px-3.5 py-1.5 text-[11px] font-medium text-[#9AA3A6] whitespace-nowrap">
                      {layer.badge}
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROTOCOL STACK: THREE PROTOCOLS, ONE CHAIN */}
      <section
        id="protocol-stack"
        aria-label="Three protocols, one chain"
        className="w-full bg-[#050507] py-24 lg:py-32"
      >
        <div className="w-full mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e22b35]">
            <span className="h-[1px] w-4 bg-[#e22b35]" />
            <span>PROTOCOL STACK</span>
          </div>

          <h2 className="mt-5 text-[clamp(2.25rem,4vw,3.5rem)] font-black leading-[1.06] tracking-[-0.025em]">
            <span className="block text-white">Three protocols,</span>
            <span className="block text-[#e22b35]">one chain.</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {PROTOCOL_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.name}
                  className="group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[16px] border border-white/10 bg-[#0A0B0F] p-7 transition-colors duration-300 hover:border-[#e22b35]/55"
                >
                  {/* Hover crimson glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(ellipse 90% 80% at 50% 20%, rgba(226, 43, 53, 0.2) 0%, rgba(120, 16, 24, 0.08) 55%, transparent 100%)",
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <div className="grid h-10 w-10 place-items-center rounded-[10px] border border-white/12 bg-white/[0.03] text-[#D1D5DB] transition-colors duration-300 group-hover:border-[#e22b35]/55 group-hover:bg-[#e22b35]/10 group-hover:text-[#e22b35]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B7280]">
                      {card.tag}
                    </span>
                  </div>

                  <div className="relative z-10 mt-8">
                    <h3 className="text-[20px] font-bold text-white">
                      {card.name}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-[1.6] text-[#8E959E] transition-colors group-hover:text-[#B8BFC5]">
                      {card.description}
                    </p>

                    <ul className="mt-6 space-y-2">
                      {card.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-2.5 text-[12px] text-[#C6CCCD]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#e22b35]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. COMPARISON: HOW MST COMPARES */}
      <section
        id="comparison"
        aria-label="How MST compares"
        className="w-full bg-[#050507] py-24 lg:py-32"
      >
        <div className="w-full mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e22b35]">
            <span className="h-[1px] w-4 bg-[#e22b35]" />
            <span>COMPARISON</span>
          </div>

          <h2 className="mt-5 text-[clamp(2.25rem,4vw,3.5rem)] font-black leading-[1.06] tracking-[-0.025em]">
            <span className="block text-white">How MST</span>
            <span className="block text-[#e22b35]">compares.</span>
          </h2>

          <div className="mt-12 overflow-x-auto rounded-[16px] border border-white/10 bg-[#0A0B0F]">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/10 text-[10px] font-semibold uppercase tracking-[0.16em]">
                  <th className="px-6 py-4 text-[#6B7280]">METRIC</th>
                  <th className="bg-[#e22b35]/[0.07] px-6 py-4 text-[#e22b35]">
                    MST BLOCKCHAIN
                  </th>
                  <th className="px-6 py-4 text-[#6B7280]">ETHEREUM L1</th>
                  <th className="px-6 py-4 text-[#6B7280]">
                    TYPICAL PERMISSIONED CHAIN
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-[13px]">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.metric}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4 font-semibold text-white">
                      {row.metric}
                    </td>
                    <td className="bg-[#e22b35]/[0.07] px-6 py-4 text-[#F5F5F5]">
                      <span>{row.mst}</span>
                      {row.mstNote && (
                        <span className="ml-2 inline-flex items-center rounded-[5px] border border-dashed border-amber-500/50 bg-amber-500/10 px-2 py-0.5 text-[11px] font-mono text-amber-300">
                          {row.mstNote}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-[#9AA3A6]">{row.ethereum}</td>
                    <td className="px-6 py-4 text-[#9AA3A6]">
                      {row.permissioned}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 flex flex-wrap items-center gap-2 text-[11.5px] text-[#6B7280]">
            <span>
              Ethereum figures are widely published network characteristics.
              Comparison against other named L1s
            </span>
            <span className="inline-flex items-center rounded-[5px] border border-dashed border-amber-500/50 bg-amber-500/10 px-2 py-0.5 text-[11px] font-mono text-amber-300">
              [confirm which L1s and sources]
            </span>
          </p>
        </div>
      </section>

      {/* 5. UPGRADE HISTORY: NETWORK UPGRADES */}
      <section
        id="upgrade-history"
        aria-label="Network upgrades"
        className="relative w-full bg-[#050507] py-24 lg:py-32"
      >
        {/* Top hairline crimson divider */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 h-[1px] w-2/3 bg-gradient-to-r from-[#e22b35]/70 to-transparent"
        />

        <div className="w-full mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e22b35]">
            <span className="h-[1px] w-4 bg-[#e22b35]" />
            <span>UPGRADE HISTORY</span>
          </div>

          <h2 className="mt-5 text-[clamp(2.25rem,4vw,3.5rem)] font-black leading-[1.06] tracking-[-0.025em]">
            <span className="block text-white">Network</span>
            <span className="block text-[#e22b35]">upgrades.</span>
          </h2>

          <div className="relative mt-12 pl-7 sm:pl-10">
            {/* Vertical red timeline line */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-2 w-[1px] bg-gradient-to-b from-[#e22b35]/80 via-[#e22b35]/50 to-[#e22b35]/15"
            />

            <div className="flex flex-col gap-5">
              {UPGRADE_HISTORY.map((item) => (
                <article
                  key={item.title}
                  className="relative rounded-[14px] border border-white/10 bg-[#0A0B0F] p-6 sm:p-7 transition-colors duration-300 hover:border-[#e22b35]/45"
                >
                  {/* Timeline red dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[37px] top-8 h-2.5 w-2.5 rounded-full bg-[#e22b35] shadow-[0_0_10px_rgba(226,43,53,0.7)]"
                  />

                  <span className="inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-0.5 text-[10.5px] font-mono text-emerald-400">
                    {item.date}
                  </span>

                  <h3 className="mt-3 text-[17px] sm:text-[18px] font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-[13px] text-[#8E959E]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTEROPERABILITY: CONNECTED TO OTHER CHAINS */}
      <section
        id="interoperability"
        aria-label="Connected to other chains"
        className="w-full bg-[#050507] py-24 lg:py-32"
      >
        <div className="w-full mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e22b35]">
            <span className="h-[1px] w-4 bg-[#e22b35]" />
            <span>INTEROPERABILITY</span>
          </div>

          <h2 className="mt-5 text-[clamp(2.25rem,4vw,3.5rem)] font-black leading-[1.06] tracking-[-0.025em]">
            <span className="block text-white">Connected to</span>
            <span className="block text-[#e22b35]">other chains.</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* BridgeKey Card */}
            <article className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[16px] border border-white/10 bg-[#0A0B0F] p-7 transition-colors duration-300 hover:border-[#e22b35]/55">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(ellipse 90% 80% at 50% 25%, rgba(226, 43, 53, 0.2) 0%, rgba(120, 16, 24, 0.08) 55%, transparent 100%)",
                }}
              />

              <div className="relative z-10 grid h-10 w-10 place-items-center rounded-[10px] border border-white/12 bg-white/[0.03] text-[#D1D5DB] transition-colors group-hover:border-[#e22b35]/55 group-hover:bg-[#e22b35]/10 group-hover:text-[#e22b35]">
                <Wallet className="h-4 w-4" aria-hidden="true" />
              </div>

              <div className="relative z-10 mt-10 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-[19px] font-bold text-white">
                    BridgeKey
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.55] text-[#8E959E]">
                    Multi-chain wallet for moving assets across networks.
                  </p>
                </div>

                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-[#9AA3A6] transition-colors group-hover:border-[#e22b35] group-hover:text-white">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </article>

            {/* Cross-chain bridges Card */}
            <article className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[16px] border border-white/10 bg-[#0A0B0F] p-7 transition-colors duration-300 hover:border-[#e22b35]/55">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(ellipse 90% 80% at 50% 25%, rgba(226, 43, 53, 0.2) 0%, rgba(120, 16, 24, 0.08) 55%, transparent 100%)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-[10px] border border-white/12 bg-white/[0.03] text-[#D1D5DB] transition-colors group-hover:border-[#e22b35]/55 group-hover:bg-[#e22b35]/10 group-hover:text-[#e22b35]">
                  <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B7280]">
                  PLANNED
                </span>
              </div>

              <div className="relative z-10 mt-10 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-[19px] font-bold text-white">
                    Cross-chain bridges
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.55] text-[#8E959E]">
                    Native bridges are on the Phase 3 roadmap (2026–27)
                    alongside sharding.
                  </p>
                </div>

                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-[#9AA3A6] transition-colors group-hover:border-[#e22b35] group-hover:text-white">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </article>

            {/* Standard EVM tooling Card */}
            <article className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[16px] border border-white/10 bg-[#0A0B0F] p-7 transition-colors duration-300 hover:border-[#e22b35]/55">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(ellipse 90% 80% at 50% 25%, rgba(226, 43, 53, 0.2) 0%, rgba(120, 16, 24, 0.08) 55%, transparent 100%)",
                }}
              />

              <div className="relative z-10 grid h-10 w-10 place-items-center rounded-[10px] border border-white/12 bg-white/[0.03] text-[#D1D5DB] transition-colors group-hover:border-[#e22b35]/55 group-hover:bg-[#e22b35]/10 group-hover:text-[#e22b35]">
                <Network className="h-4 w-4" aria-hidden="true" />
              </div>

              <div className="relative z-10 mt-10">
                <h3 className="text-[19px] font-bold text-white">
                  Standard EVM tooling
                </h3>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-[13px] leading-[1.55] text-[#8E959E]">
                  <span>
                    Any EVM bridge or oracle can integrate through standard
                    JSON-RPC
                  </span>
                  <span className="inline-flex items-center rounded-[5px] border border-dashed border-amber-500/50 bg-amber-500/10 px-2 py-0.5 text-[11px] font-mono text-amber-300">
                    [confirm live integrations]
                  </span>
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 7. RED BANNER CTA: BUILD ON PROVEN RAILS */}
      <section
        aria-label="Build on proven rails"
        className="relative w-full bg-[#050507] py-16 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20 bg-micro-dots"
        />

        <div className="relative z-10 w-full mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div
            className="relative overflow-hidden rounded-[24px] border border-white/10 px-8 py-14 sm:px-14 sm:py-16 lg:px-16 lg:py-20"
            style={{
              background:
                "linear-gradient(125deg, #e02833 0%, #b71923 50%, #631018 100%)",
            }}
          >
            {/* Network Topology Diagram on Right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 520 260"
              className="pointer-events-none absolute right-6 top-1/2 hidden h-[240px] w-[480px] -translate-y-1/2 md:block"
            >
              <path
                d="M70 190 L160 190 L205 130 L345 130 L395 75 L485 75"
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.2"
              />
              <path
                d="M115 110 L175 110 M285 10 L285 68 L345 130"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.1"
              />
              <path
                d="M345 130 L405 190 L485 190"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.1"
                strokeDasharray="4 4"
              />
              <circle cx="160" cy="190" r="8" fill="#ffffff" />
              <circle
                cx="345"
                cy="130"
                r="17"
                fill="#141519"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1"
              />
              <circle
                cx="395"
                cy="75"
                r="6"
                fill="#22090d"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1"
              />
            </svg>

            <div className="relative z-10 max-w-[600px]">
              <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.025em] text-white">
                <span className="block font-bold">Build on proven rails.</span>
                <span className="block font-light text-white/95">
                  Ship with tools you know.
                </span>
              </h2>

              <p className="mt-5 max-w-[460px] text-[14px] leading-[1.6] text-white/85">
                Read the docs, get testnet MSTC and deploy your first contract
                in minutes.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="#architecture-layers"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-[#111] transition-opacity hover:opacity-90"
                >
                  <span>Start Building</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-black/35 px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-black/50"
                >
                  <span>Talk to engineers</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
