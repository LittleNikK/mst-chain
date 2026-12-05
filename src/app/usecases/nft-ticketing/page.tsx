"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  KeyRound,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Sparkles,
  Ticket,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { ProofOfConceptFlow } from "@/components/sections/ProofOfConceptFlow";
import { DualReadingFlows } from "@/components/sections/DualReadingFlows";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const HERO_TELEMETRY = [
  {
    value: "$9.2B",
    label: "Annual Event Ticket Fraud Losses",
    unit: "FBI Economic Crime Report",
    accentBg: false,
  },
  {
    value: "12%",
    label: "Tickets Sold Are Fraudulent",
    unit: "UK Music Industry Report 2024",
    accentBg: false,
  },
  {
    value: "300%",
    label: "Average Scalper Markup on Popular Events",
    unit: "StubHub Internal Data",
    accentBg: false,
  },
  {
    value: "Zero",
    label: "Counterfeit Rate on MST NFT Tickets",
    unit: "Blockchain by Design",
    accentBg: true,
  },
];

const CORE_PILLARS = [
  {
    no: "01",
    title: "Cryptographically Unique Every Time",
    body: "Each ticket minted on MST has a unique blockchain identity. Copying a ticket is cryptographically impossible — duplicate QR codes simply will not validate at the gate.",
    icon: QrCode,
  },
  {
    no: "02",
    title: "Organizer Sets All Rules",
    body: "Resale price caps, transfer windows, maximum transfers, and post-event utility are all encoded into smart contracts. Rules enforce themselves — no staff required.",
    icon: Sliders,
  },
  {
    no: "03",
    title: "Post-Event Ticket Economy",
    body: "After the show, tickets become collectibles, fan club tokens, or backstage access passes. MST turns a one-use pass into an ongoing relationship between artist and fan.",
    icon: Sparkles,
  },
];

const COMPARISON_ROWS = [
  {
    traditional:
      "PDF and barcode tickets copied and resold hundreds of times with zero detection",
    mst: "Each MST ticket has a unique on-chain identity — duplication fails at first scan",
  },
  {
    traditional:
      "Organizers lose all visibility once a ticket is sold — no data on resales or holders",
    mst: "Full on-chain transfer history — organizers see every hand a ticket has passed through",
  },
  {
    traditional:
      "Scalpers use bots to buy in bulk and resell at 2–3x price — fans pay the penalty",
    mst: "Smart contract resale caps and transfer limits enforced automatically — no bots possible",
  },
  {
    traditional:
      "Ticket has zero value post-event — disposable and forgotten",
    mst: "MST tickets unlock post-event utility — collectibles, community access, loyalty rewards",
  },
];

const PROTOCOL_CARDS = [
  {
    protocol: "FortunaX Consensus",
    title: "Real-Time Gate Verification",
    body: "MST's FortunaX protocol provides near-instant finality — gate scans verify against the blockchain in milliseconds, meaning zero delays at busy venue entrances.",
    icon: Zap,
  },
  {
    protocol: "Bridge-Key Wallet",
    title: "Non-Crypto Fans Can Participate",
    body: "MST's Bridge-Key Wallet lets fans who have never used crypto buy, hold, and scan NFT tickets using familiar Web2 interfaces — no wallet setup required.",
    icon: Wallet,
  },
  {
    protocol: "SARAL Protocol",
    title: "Simple Integration for Promoters",
    body: "Event promoters integrate MST ticketing into existing platforms using SARAL Protocol connectors. No blockchain development team needed — just API access.",
    icon: KeyRound,
  },
];

const JOURNEY_STEPS = [
  {
    step: "1",
    issuerTitle: "Issuer: Step 1",
    issuerBody:
      "Organizer mints tickets on MST via SARAL Protocol integration — sets all rules in smart contract",
    userTitle: "User: Step 1",
    userBody:
      "Fan receives ticket in Bridge-Key Wallet or existing linked app — no crypto knowledge needed",
  },
  {
    step: "2",
    issuerTitle: "Issuer: Step 2",
    issuerBody:
      "FortunaX consensus confirms ticket creation on-chain with near-instant finality",
    userTitle: "User: Step 2",
    userBody:
      "QR code generated from their wallet for presenting at the venue entrance gate",
  },
  {
    step: "3",
    issuerTitle: "Issuer: Step 3",
    issuerBody:
      "Tickets distributed to buyers via Bridge-Key Wallet or existing app with no crypto setup needed",
    userTitle: "User: Step 3",
    userBody:
      "Gate scanner verifies ticket authenticity on MST blockchain — result in milliseconds",
  },
  {
    step: "4",
    issuerTitle: "Issuer: Step 4",
    issuerBody:
      "Gate scanners verify each ticket against blockchain in real time — any duplicate rejected immediately",
    userTitle: "User: Step 4",
    userBody:
      "Smart contract confirms valid entry, marks ticket as used, prevents any rescan",
  },
  {
    step: "5",
    issuerTitle: "Issuer: Step 5",
    issuerBody:
      "Post-event smart contracts activate — tickets unlock rewards, collectible status, or community access",
    userTitle: "User: Step 5",
    userBody:
      "Post-event rewards activate automatically — fan receives collectible or loyalty token in their wallet",
  },
];

const JOURNEY_KPIS = [
  { label: "Counterfeit Rate", value: "Zero" },
  { label: "Gate Verification", value: "<1s" },
  { label: "Organizer Control", value: "100%" },
  { label: "Ongoing Value", value: "Post-Event" },
];

const FAQ_ITEMS = [
  {
    qNo: "Q1",
    question: "What is NFT event ticketing?",
    answer:
      "NFT event ticketing uses blockchain-based digital tickets that provide secure ownership, verification, and controlled event access.",
  },
  {
    qNo: "Q2",
    question: "How does blockchain ticket verification work?",
    answer:
      "At the venue entrance, the QR code generated from the fan's Bridge-Key Wallet or linked app is verified in milliseconds against MST's FortunaX consensus, confirming authenticity and marking the ticket as used to prevent rescans.",
  },
  {
    qNo: "Q3",
    question: "Can NFT tickets prevent ticket fraud?",
    answer:
      "Yes. Each MST ticket has a unique cryptographic identity on-chain. Copying a PDF or QR code fails immediately at the gate because duplicate tickets cannot validate against the blockchain.",
  },
  {
    qNo: "Q4",
    question: "Can blockchain ticketing reduce ticket scalping?",
    answer:
      "Yes. Resale price caps, transfer windows, and maximum transfer limits are encoded directly into smart contracts and enforced automatically, blocking bulk bot scalping.",
  },
  {
    qNo: "Q5",
    question: "How does MST Blockchain support NFT event ticketing?",
    answer:
      "MST combines FortunaX consensus for millisecond gate verification, Bridge-Key Wallet so non-crypto fans can participate effortlessly, and SARAL Protocol connectors for API integration with existing ticketing platforms.",
  },
];

/* ------------------------------------------------------------------ */
/* Hero Background (matches Payments page)                             */
/* ------------------------------------------------------------------ */

function HalftoneCrimsonWave({ isLight }: { isLight: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const isMobile = w < 640;
      const step = isMobile ? 14 : 18;
      const angle = -0.32;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const halfSpan = Math.hypot(w, h) * 0.75;

      ctx.fillStyle = isLight ? "#e22b35" : "#f20d1e";
      ctx.globalAlpha = isLight ? 0.85 : 1;

      for (let gy = -halfSpan; gy <= halfSpan; gy += step) {
        for (let gx = -halfSpan; gx <= halfSpan; gx += step) {
          const x = gx * cos - gy * sin + w * 0.5;
          const y = gx * sin + gy * cos + h * 0.5;

          if (x < -16 || x > w + 16 || y < -16 || y > h + 16) continue;

          const nx = x / w;
          const ny = y / h;

          const topLeftBias =
            Math.max(0, 1 - ny * 2.1) * Math.max(0, 1 - nx * 1.45) * 0.16;
          const bottomRightBias =
            Math.max(0, 1 - (1 - ny) * 2.1) *
            Math.max(0, 1 - (1 - nx) * 1.45) *
            0.16;
          const topRightArc =
            Math.max(0, 1 - Math.hypot((1 - nx) * 1.45, ny * 2.0)) * 0.18;

          const rCenter =
            Math.hypot((nx - 0.5) * 1.18, (ny - 0.5) * 0.68) +
            (nx - 0.5) * (ny - 0.5) * 0.35 +
            topLeftBias +
            bottomRightBias +
            topRightArc;

          const threshold = isMobile ? 0.43 : 0.36;
          const strength = Math.min(1, Math.max(0, (rCenter - threshold) / 0.4));

          if (strength <= 0.03) continue;

          const maxR = isMobile ? 5.2 : 7.6;
          const radius = Math.pow(strength, 1.08) * maxR;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [isLight]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 1: Hero + 4-Column Telemetry Strip                          */
/* ------------------------------------------------------------------ */

function TicketingHeroSection({ isLight }: { isLight: boolean }) {
  return (
    <section className="relative flex flex-col justify-between min-h-[640px] sm:min-h-screen bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-white overflow-hidden pt-24 sm:pt-32">
      <HalftoneCrimsonWave isLight={isLight} />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-6 py-12 sm:py-20">
        <div className="max-w-[840px] mx-auto">
          <h1
            className="text-[clamp(2.2rem,8vw,4.6rem)] font-black uppercase leading-[0.95] tracking-[-0.025em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="block text-[#131314] dark:text-white">
              NFT EVENT TICKETING
            </span>
            <span className="block text-[#e22b35]">ON BLOCKCHAIN.</span>
          </h1>

          <p className="mt-5 max-w-[600px] mx-auto text-[15px] sm:text-[17px] leading-[1.6] text-[#4B5563] dark:text-white/75">
            Every ticket is a unique on-chain asset. No fakes. No scalping. No
            lost entry. Real ownership for every fan.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-3.5 w-full sm:w-auto">
            <BrandButton
              href="/contact"
              tone={isLight ? "dark" : "light"}
              size="lg"
              className="w-full max-w-[260px] sm:w-auto sm:max-w-none"
            >
              Book a Demo
            </BrandButton>
            <BrandButton
              href="/contact"
              tone={isLight ? "light" : "dark"}
              size="lg"
              className="w-full max-w-[260px] sm:w-auto sm:max-w-none"
            >
              Talk to an Expert
            </BrandButton>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Telemetry Strip */}
      <div className="relative z-10 w-full border-y border-[#131314]/12 dark:border-white/15 bg-white/85 dark:bg-[#060608]/95 backdrop-blur-sm">
        <div className="w-full grid grid-cols-2 lg:grid-cols-4">
          {HERO_TELEMETRY.map((item, idx) => (
            <div
              key={item.label}
              className={`px-4 py-4 sm:px-8 sm:py-6 border-[#131314]/10 dark:border-white/10 ${
                idx < 2 ? "border-b lg:border-b-0" : ""
              } ${idx % 2 === 0 ? "border-r" : "lg:border-r"} lg:last:border-r-0 ${
                item.accentBg
                  ? isLight
                    ? "bg-gradient-to-br from-[#e22b35]/[0.08] via-[#e22b35]/[0.04] to-transparent"
                    : "bg-gradient-to-br from-[#2a090d]/85 via-[#170609]/90 to-[#080406]"
                  : ""
              }`}
            >
              <span className="block font-mono text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#6B7280] dark:text-white/55">
                {item.label}
              </span>
              <div className="mt-1.5 sm:mt-2 flex flex-wrap items-baseline gap-1.5 sm:gap-2">
                <span
                  className="text-[20px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {item.value}
                </span>
                <span className="font-mono text-[9px] sm:text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#e22b35]">
                  {item.unit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 2: Interactive Ticket Pass Inspector + 3 Core Pillars       */
/* ------------------------------------------------------------------ */

function TicketInspectorSection({ isLight }: { isLight: boolean }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = CORE_PILLARS[selectedIdx];
  const CurrentIcon = current.icon;

  return (
    <section
      id="overview"
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 text-[#131314] dark:text-white sm:py-24"
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Overview + Pillar Selector */}
          <div className="lg:col-span-6">
            <h2
              className="text-[clamp(2rem,3.5vw,3.1rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="text-[#131314] dark:text-white">
                What is NFT Ticketing{" "}
              </span>
              <span className="text-[#e22b35]">on MST?</span>
            </h2>

            <p className="mt-4 text-[14.5px] sm:text-[16px] leading-[1.7] text-[#4B5563] dark:text-white/70">
              An NFT ticket is a digital ticket that lives on the blockchain.
              Unlike a PDF or a barcode that can be copied, each MST ticket has
              a unique cryptographic identity that cannot be duplicated. When
              someone buys a ticket on MST Blockchain, it belongs to them —
              provably, permanently. At the gate, it is scanned and verified in
              real time against the blockchain. After the event, it can become a
              collectible, a loyalty reward, or an access pass to exclusive
              communities.
            </p>

            {/* Interactive 3-Pillar Buttons */}
            <div className="mt-8 space-y-3">
              {CORE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const active = idx === selectedIdx;
                return (
                  <button
                    key={pillar.no}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full flex items-center gap-4 rounded-[14px] border p-4 sm:p-5 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#e22b35] bg-white dark:bg-[#0d0f15] shadow-[0_10px_28px_rgba(226,43,53,0.12)] dark:shadow-none"
                        : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA]/80 dark:bg-[#07080b] hover:border-[#e22b35]/45"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] ${
                        active
                          ? "bg-[#e22b35] text-white"
                          : "bg-[#EFEFEE] dark:bg-white/[0.06] text-[#e22b35]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="flex-1">
                      <span className="block font-mono text-[10px] font-bold tracking-[0.12em] text-[#e22b35]">
                        {pillar.no}
                      </span>
                      <span
                        className="mt-0.5 block text-[17px] font-bold text-[#131314] dark:text-white"
                        style={{ fontFamily: DISPLAY_FONT }}
                      >
                        {pillar.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Perforated NFT Ticket Pass */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[540px] rounded-[20px] border border-[#e22b35]/35 overflow-hidden shadow-[0_24px_60px_rgba(15,23,42,0.12)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
              {/* Top Crimson Ticket Body */}
              <div
                className="p-7 sm:p-9 text-white relative"
                style={{
                  background:
                    "linear-gradient(150deg, #1b0509 0%, #440813 50%, #86081e 100%)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/75">
                    <Ticket className="h-4 w-4 text-white" />
                    {current.no}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-white/20 bg-white/10">
                    <CurrentIcon className="h-5 w-5 text-white" />
                  </span>
                </div>

                <h3
                  className="mt-6 text-[24px] sm:text-[28px] font-black leading-[1.1] tracking-[-0.02em] text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {current.title}
                </h3>

                <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-white/85">
                  {current.body}
                </p>
              </div>

              {/* Ticket Perforation Divider */}
              <div className="relative flex items-center justify-between bg-[#F8F9FA] dark:bg-[#07080b] px-6 py-2">
                <div className="-ml-9 h-6 w-6 rounded-full bg-[#EFEFEE] dark:bg-[#000000] border border-[#131314]/10 dark:border-white/10" />
                <div className="flex-1 border-t-2 border-dashed border-[#131314]/15 dark:border-white/15 mx-3" />
                <div className="-mr-9 h-6 w-6 rounded-full bg-[#EFEFEE] dark:bg-[#000000] border border-[#131314]/10 dark:border-white/10" />
              </div>

              {/* Bottom Stub: Interactive Ticket Selector & Visual QR Pattern */}
              <div className="bg-[#F8F9FA] dark:bg-[#07080b] px-7 py-6 sm:px-9 sm:py-7 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {CORE_PILLARS.map((p, idx) => (
                    <button
                      key={p.no}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`h-8 px-3 rounded-[8px] font-mono text-[10.5px] font-bold cursor-pointer transition-colors ${
                        idx === selectedIdx
                          ? "bg-[#e22b35] text-white"
                          : "border border-[#131314]/15 dark:border-white/15 text-[#4B5563] dark:text-white/60"
                      }`}
                    >
                      {p.no}
                    </button>
                  ))}
                </div>

                {/* Minimalist Geometric QR Pattern */}
                <svg
                  width="46"
                  height="46"
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <rect
                    x="2"
                    y="2"
                    width="12"
                    height="12"
                    rx="2"
                    stroke="#e22b35"
                    strokeWidth="2"
                  />
                  <rect x="6" y="6" width="4" height="4" fill="#e22b35" />
                  <rect
                    x="22"
                    y="2"
                    width="12"
                    height="12"
                    rx="2"
                    stroke="#e22b35"
                    strokeWidth="2"
                  />
                  <rect x="26" y="6" width="4" height="4" fill="#e22b35" />
                  <rect
                    x="2"
                    y="22"
                    width="12"
                    height="12"
                    rx="2"
                    stroke="#e22b35"
                    strokeWidth="2"
                  />
                  <rect x="6" y="26" width="4" height="4" fill="#e22b35" />
                  <rect
                    x="20"
                    y="20"
                    width="5"
                    height="5"
                    fill={isLight ? "#131314" : "#ffffff"}
                  />
                  <rect x="29" y="20" width="5" height="5" fill="#e22b35" />
                  <rect
                    x="20"
                    y="29"
                    width="5"
                    height="5"
                    fill={isLight ? "#131314" : "#ffffff"}
                  />
                  <rect
                    x="29"
                    y="29"
                    width="5"
                    height="5"
                    fill={isLight ? "#131314" : "#ffffff"}
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 3: Why Build This on MST (Interactive Comparison)           */
/* ------------------------------------------------------------------ */

function ComparisonSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [showMst, setShowMst] = useState(true);
  const [flippedMap, setFlippedMap] = useState<Record<number, boolean>>({});

  const isCardMst = (idx: number) =>
    flippedMap[idx] !== undefined ? flippedMap[idx] : showMst;

  const toggleAll = (next: boolean) => {
    setShowMst(next);
    setFlippedMap({});
  };

  return (
    <section
      id="comparison"
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[720px]">
            <h2
              className="text-[clamp(1.9rem,3.4vw,3rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="text-[#131314] dark:text-white">
                Why Build This on MST,{" "}
              </span>
              <span className="text-[#e22b35]">Not the Traditional Way?</span>
            </h2>
            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4B5563] dark:text-white/60">
              Solutions like this exist in Web2 today. Here is exactly why MST
              blockchain changes the outcome — and why MST specifically is the
              right choice.
            </p>
          </div>

          <div className="inline-flex w-fit rounded-[10px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-1">
            <button
              type="button"
              onClick={() => toggleAll(false)}
              className={`rounded-[7px] px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                !showMst
                  ? "bg-[#e22b35] text-white"
                  : "text-[#4B5563] dark:text-white/60"
              }`}
            >
              Traditional / Web2
            </button>
            <button
              type="button"
              onClick={() => toggleAll(true)}
              className={`rounded-[7px] px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                showMst
                  ? "bg-[#e22b35] text-white"
                  : "text-[#4B5563] dark:text-white/60"
              }`}
            >
              MST Advantage
            </button>
          </div>
        </div>

        {/* 2x2 Interactive Flip Ticket Duel Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {COMPARISON_ROWS.map((row, idx) => {
            const activeMst = isCardMst(idx);
            return (
              <div
                key={row.traditional}
                className="relative h-[220px] sm:h-[205px] cursor-pointer"
                style={{ perspective: "1200px" }}
                onClick={() =>
                  setFlippedMap((prev) => ({
                    ...prev,
                    [idx]: !activeMst,
                  }))
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setFlippedMap((prev) => ({
                      ...prev,
                      [idx]: !activeMst,
                    }));
                  }
                }}
              >
                <div
                  className="relative h-full w-full"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: activeMst ? "rotateX(0deg)" : "rotateX(180deg)",
                    transition:
                      "transform 0.7s cubic-bezier(0.22, 0.8, 0.25, 1)",
                  }}
                >
                  {/* MST Advantage Face */}
                  <div
                    className="absolute inset-0 flex flex-col justify-between rounded-[16px] border border-[#e22b35]/50 p-6 sm:p-7 text-white overflow-hidden shadow-[0_12px_32px_rgba(226,43,53,0.22)]"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      background:
                        "linear-gradient(148deg, #24040a 0%, #560716 50%, #9b0b24 100%)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white/90">
                        <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#e22b35] text-white">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        MST Blockchain Specific Advantage
                      </span>
                      <span className="font-mono text-[10px] font-bold text-white/75">
                        0{idx + 1}
                      </span>
                    </div>

                    <p
                      className="text-[15.5px] sm:text-[17px] font-bold leading-[1.5] text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {row.mst}
                    </p>
                  </div>

                  {/* Web2 Legacy Face (Rich Crimson-Tinted Contrast Surface) */}
                  <div
                    className="absolute inset-0 flex flex-col justify-between rounded-[16px] border border-[#e22b35]/40 p-6 sm:p-7 overflow-hidden shadow-[0_10px_28px_rgba(15,23,42,0.08)] dark:shadow-[0_12px_30px_rgba(0,0,0,0.65)]"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateX(180deg)",
                      background: isLight
                        ? "linear-gradient(148deg, #FFF5F6 0%, #FFE4E8 55%, #F8D0D7 100%)"
                        : "linear-gradient(148deg, #16090c 0%, #260d12 55%, #3a1118 100%)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#b8152b] dark:text-[#ff8f98]">
                        <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#e22b35] text-white">
                          <X className="h-3.5 w-3.5" />
                        </span>
                        Traditional / Web2 Approach
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#b8152b]/70 dark:text-[#ff8f98]/70">
                        0{idx + 1}
                      </span>
                    </div>

                    <p className="text-[15px] sm:text-[16px] font-medium leading-[1.55] text-[#131314] dark:text-white/90">
                      {row.traditional}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 4: Problem vs MST Solution + Protocol Bento                 */
/* ------------------------------------------------------------------ */

function ProblemAndProtocolsSection({ isLight }: { isLight: boolean }) {
  return (
    <section
      id="protocols"
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        {/* Problem vs Solution Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-[18px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-7 sm:p-10 shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#e22b35]/12 text-[#e22b35]">
              <ShieldAlert className="h-5 w-5" />
            </span>
            <h2
              className="mt-5 text-[clamp(1.5rem,2.4vw,2.15rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              The Problem: The Ticketing Industry is Broken
            </h2>
            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#4B5563] dark:text-white/65">
              Fake tickets cost event organizers millions every year and destroy
              fan trust. Once a ticket is sold through traditional systems,
              organizers lose all visibility. Scalpers buy thousands of tickets
              using bots and resell at inflated prices. Genuine fans either pay
              too much or arrive with fraudulent tickets and get turned away at
              the gate.
            </p>
          </div>

          <div
            className="lg:col-span-6 relative overflow-hidden rounded-[18px] border border-[#e22b35]/35 p-7 sm:p-10 text-white"
            style={{
              background:
                "linear-gradient(150deg, #1b0509 0%, #3d0711 52%, #7d081e 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[#e22b35]/30 blur-3xl"
            />
            <div className="relative z-10">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-white/15 text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h2
                className="mt-5 text-[clamp(1.5rem,2.4vw,2.15rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                How MST Specifically Solves It
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-white/85">
                MST&apos;s FortunaX consensus verifies tickets against the
                blockchain in milliseconds — fast enough for any venue gate. The
                Bridge-Key Wallet means even fans who have never heard of crypto
                can use MST tickets with a simple app. SARAL Protocol connectors
                integrate with Ticketmaster, EventBrite, and custom ticketing
                systems without requiring organizers to rebuild anything. This is
                not a blockchain ticket layered on top of the old system — it
                replaces the vulnerability at the source.
              </p>
            </div>
          </div>
        </div>

        {/* What Makes MST the Right Blockchain for This */}
        <div className="mt-16 text-center max-w-[740px] mx-auto">
          <h2
            className="text-[clamp(1.9rem,3.5vw,3rem)] font-black uppercase leading-[1] tracking-[-0.025em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="text-[#131314] dark:text-white">
              What Makes MST{" "}
            </span>
            <span className="text-[#e22b35]">
              the Right Blockchain for This
            </span>
          </h2>
          <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4B5563] dark:text-white/60">
            MST was built specifically for real-world use cases — not adapted
            from DeFi tooling. Here is how MST&apos;s unique protocols give this
            application capabilities no generic blockchain solution can match.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROTOCOL_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.protocol}
                className="rounded-[16px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-7 flex flex-col justify-between shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#e22b35]">
                      {card.protocol}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0d0f15] text-[#e22b35]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3
                    className="mt-5 text-[20px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#4B5563] dark:text-white/60">
                    {card.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 5: Proofs of Concept (Curved Wave Flow)                     */
/* ------------------------------------------------------------------ */

function ProofsOfConceptSection() {
  return (
    <ProofOfConceptFlow
      subtitle="Real-world applications showing how MST blockchain delivers this use case across different industries and contexts."
      ctaLabel="Book a Demo"
      ctaHref="/contact"
      tiles={[
        { label: "SARAL", icon: "key" },
        { label: "Concerts", icon: "ticket" },
        { label: "Bridge-Key", icon: "wallet" },
        { label: "Sports", icon: "award" },
        { label: "Conferences", icon: "shield" },
      ]}
      cards={[
        {
          no: "01",
          title: "Concert & Festival Passes",
          body: "Large-scale event ticketing with anti-scalping rules and post-event collectible value built into every single ticket at mint.",
        },
        {
          no: "02",
          title: "Sports Venue Ticketing",
          body: "Stadium passes with transparent ownership chain, loyalty tier recognition, and authentic secondary market management enforced on-chain.",
        },
        {
          no: "03",
          title: "Conference & Professional Events",
          body: "Professional event credentials with identity-linked entry and verifiable attendance records — useful for CPD points and professional accreditation.",
        },
      ]}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 6: The Journey: How It Unfolds (Dual Reading Flows)        */
/* ------------------------------------------------------------------ */

function JourneySection() {
  return (
    <DualReadingFlows
      id="journey"
      titleLead="The Journey: "
      titleAccent="How It Unfolds."
      subtitle="Follow the journey from both sides — how the platform sets up the system and how the user experiences it in practice."
      leftTitle="Creator / Issuer Flow"
      leftSteps={JOURNEY_STEPS.map((s) => ({
        title: s.issuerTitle,
        body: s.issuerBody,
      }))}
      rightTitle="User / Verifier Flow"
      rightSteps={JOURNEY_STEPS.map((s) => ({
        title: s.userTitle,
        body: s.userBody,
      }))}
      metrics={JOURNEY_KPIS}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 7: FAQ Accordion                                            */
/* ------------------------------------------------------------------ */

function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1040px] px-6 sm:px-10">
        <div className="text-center">
          <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
            FAQ
          </span>
          <h2
            className="mt-3 text-[clamp(2rem,3.5vw,3rem)] font-black uppercase leading-[1] tracking-[-0.025em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="text-[#131314] dark:text-white">
              Frequently Asked{" "}
            </span>
            <span className="text-[#e22b35]">Questions.</span>
          </h2>
          <p className="mt-3.5 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-white/60">
            Everything you need to know about NFT event ticketing on MST
            Blockchain.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.qNo}
                className="overflow-hidden rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#e22b35]">
                      {item.qNo}
                    </span>
                    <span
                      className="text-[16px] sm:text-[17px] font-bold tracking-[-0.01em] text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#e22b35] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#131314]/10 dark:border-white/[0.08] px-6 py-4 pl-[60px] text-[14px] leading-[1.65] text-[#4B5563] dark:text-white/65">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page Entry                                                          */
/* ------------------------------------------------------------------ */

export default function NftTicketingPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      <TicketingHeroSection isLight={isLight} />
      <TicketInspectorSection isLight={isLight} />
      <ComparisonSection />
      <ProblemAndProtocolsSection isLight={isLight} />
      <ProofsOfConceptSection />
      <JourneySection />
      <FaqSection />

      <ReadyToBuildSection
        headingTop="Ready to Build NFT Event"
        headingBottom="Ticketing on MST?"
        description="Our team will walk you through exactly how MST's protocols — SARAL, WASMify, Klethesia, and FortunaX — deliver counterfeit-free ticketing and fan loyalty experiences."
        primaryCta={{ label: "Contact Our Experts", href: "/contact" }}
        secondaryCta={null}
        ariaLabel="Ready to Build NFT Event Ticketing on MST"
        className="pt-12 sm:pt-16 lg:pt-20"
      />

      <NewsletterSection />
    </main>
  );
}
