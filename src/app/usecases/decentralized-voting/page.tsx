"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { ProofOfConceptFlow } from "@/components/sections/ProofOfConceptFlow";
import { DualReadingFlows } from "@/components/sections/DualReadingFlows";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

/* ------------------------------------------------------------------ */
/* Content Data (Strictly Grounded in Provided Copy)                  */
/* ------------------------------------------------------------------ */

const HERO_METRICS = [
  {
    value: "$3.7B",
    label: "Citizens Distrust Electronic Voting",
    source: "MIT Election Lab 2024",
    accent: false,
  },
  {
    value: "$2.1B",
    label: "Annual Cost of Election Administration",
    source: "Brookings Institution",
    accent: false,
  },
  {
    value: "48",
    label: "Countries with Reported Election Fraud Since 2020",
    source: "Freedom House",
    accent: false,
  },
  {
    value: "Proven",
    label: "Possible Vote Modifications",
    source: "On MST Blockchain",
    accent: true,
  },
];

const CORE_PILLARS = [
  {
    id: "sealed",
    no: "01",
    tag: "FORTUNAX SEAL",
    title: "Every Vote Permanently Sealed",
    body: "The moment a vote is cast on MST, FortunaX consensus seals it permanently. No administrator, no government, and no hacker can alter a vote after it is submitted.",
    highlight: "Immutable Record",
  },
  {
    id: "tally",
    no: "02",
    tag: "CODE EXECUTION",
    title: "Counting by Code — Not People",
    body: "Smart contracts count every vote using the same logic, with zero human involvement. The tally is automatic, instant, and independently verifiable by anyone with authorization.",
    highlight: "Automated Tally",
  },
  {
    id: "identity",
    no: "03",
    tag: "SARAL IDENTITY",
    title: "SARAL Identity Verification",
    body: "Only verified, eligible voters gain access through the SARAL Protocol's identity layer. Duplicate submissions are cryptographically impossible — each verified identity votes exactly once.",
    highlight: "One Identity, One Vote",
  },
];

const COMPARISON_PILLARS = [
  {
    no: "01",
    topic: "Independent Audit",
    web2: "Electronic voting results can be disputed — no independent verification possible",
    mst: "Every ballot on MST is independently verifiable on the public blockchain explorer",
  },
  {
    no: "02",
    topic: "Network Resilience",
    web2: "Centralized voting servers are single points of failure — hackable and corruptible",
    mst: "Votes distributed across MST's decentralized node network — no single point of attack",
  },
  {
    no: "03",
    topic: "Automated Tally",
    web2: "Vote counting involves manual processes and human administrators with potential bias",
    mst: "Smart contract counting has no human involvement — same rules, every vote, no exceptions",
  },
  {
    no: "04",
    topic: "Voter Privacy",
    web2: "Voter identity verification relies on centralized government databases — breach-prone",
    mst: "SARAL Protocol keeps voter data decentralized — no central database of voter records",
  },
];

const MST_PROTOCOLS = [
  {
    id: "saral",
    code: "DECENTRALIZED KEYS",
    name: "SARAL PROTOCOL",
    title: "Voter Identity Without Central Database",
    body: "SARAL's decentralized key management means voter identities are verified without storing sensitive data in any central database — dramatically reducing breach risk.",
  },
  {
    id: "satva",
    code: "RANDOM VALIDATION",
    name: "Satva Shuffle Protocol",
    title: "Random, Fair Validator Selection",
    body: "MST's Satva Shuffle Protocol ensures validators counting the vote are randomly selected — no party can stack the validation process in their favor.",
  },
  {
    id: "klethesia",
    code: "BALLOT SECRECY",
    name: "Klethesia Protocol",
    title: "Ballot Secrecy With Public Auditability",
    body: "Klethesia's privacy-preserving framework keeps individual ballot choices secret while making the aggregate count publicly auditable — the holy grail of voting systems.",
  },
];

const CREATOR_STEPS = [
  "Admin configures ballot, eligible voters, and time window using SARAL Protocol integration",
  "Smart contract deployed with predefined logic — Satva Shuffle randomly assigns validator nodes",
  "Eligible voters verified via SARAL decentralized identity before access is granted",
  "Voting opens — every ballot immediately anchored on MST by FortunaX consensus",
  "Smart contract tallies results at close; Klethesia ensures secrecy while keeping audit public",
];

const VERIFIER_STEPS = [
  "Eligible voter verified via SARAL Protocol — no central database of their details",
  "Ballot presented through secure interface — completely standard browser or mobile experience",
  "Vote cast — FortunaX consensus seals it permanently on-chain within seconds",
  "Cryptographic participation receipt issued — voter can prove they voted without revealing choice",
  "Results published transparently on-chain; any authorized party audits independently",
];

const SUMMARY_STATS = [
  {
    label: "Citizens Distrust Electronic Voting",
    value: "100%",
    accent: false,
  },
  {
    label: "Annual Cost of Election Administration",
    value: "Zero",
    accent: false,
  },
  {
    label: "Countries with Reported Election Fraud Since 2020",
    value: "Full",
    accent: false,
  },
  { label: "Possible Vote Modifications", value: "Proven", accent: true },
];

/* ------------------------------------------------------------------ */
/* Custom Single-Stroke Architectural SVG Marks                       */
/* ------------------------------------------------------------------ */

function VotingPillarMark({ id }: { id: string }) {
  const stroke = "#e22b35";
  if (id === "sealed") {
    return (
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <rect x="7" y="14" width="20" height="14" rx="2.5" stroke={stroke} strokeWidth="1.6" />
        <path d="M12 14v-3.5a5 5 0 0 1 10 0V14" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M13.5 21l2.5 2.5 5-5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === "tally") {
    return (
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <path d="m12 11-5 6 5 6M22 11l5 6-5 6M19 8l-4 18" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <circle cx="13" cy="13" r="4.5" stroke={stroke} strokeWidth="1.6" />
      <path d="M6 26c0-3.6 3.1-6 7-6s7 2.4 7 6" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M22.5 18.5 25 21l4.5-4.5" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProtocolGlyph({ id }: { id: string }) {
  const stroke = "#e22b35";
  if (id === "saral") {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <circle cx="9" cy="15" r="4.2" stroke={stroke} strokeWidth="1.6" />
        <path d="M12.2 12 21 3.5M18 6.5l3 3" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "satva") {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <circle cx="7" cy="7" r="2.5" stroke={stroke} strokeWidth="1.5" />
        <circle cx="19" cy="7" r="2.5" stroke={stroke} strokeWidth="1.5" />
        <circle cx="13" cy="19" r="2.5" fill={stroke} />
        <path d="M8.8 9.2 11.8 16.5M17.2 9.2 14.2 16.5M9.5 7h7" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path d="M13 3 5.5 6.5v5.5c0 4.5 3.2 8.4 7.5 9.5 4.3-1.1 7.5-5 7.5-9.5V6.5L13 3Z" stroke={stroke} strokeWidth="1.6" />
      <path d="M9.5 12.5l2.5 2.5 4.5-4.5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PillarSchematic({ no }: { no: string }) {
  if (no === "01") {
    return (
      <svg width="128" height="40" viewBox="0 0 128 40" fill="none" aria-hidden="true">
        <line x1="12" y1="20" x2="116" y2="20" stroke="#ff8a93" strokeOpacity="0.5" strokeWidth="1.5" />
        {[18, 50, 82, 112].map((x) => (
          <g key={x}>
            <circle cx={x} cy="20" r="6" fill="#e22b35" fillOpacity="0.35" />
            <circle cx={x} cy="20" r="2.8" fill="#ffffff" />
          </g>
        ))}
      </svg>
    );
  }
  if (no === "02") {
    return (
      <svg width="128" height="40" viewBox="0 0 128 40" fill="none" aria-hidden="true">
        {[24, 52, 76, 104].map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy={i % 2 === 0 ? 12 : 28}
            r="4.5"
            fill="#e22b35"
            stroke="#ffffff"
            strokeWidth="1.2"
          />
        ))}
        <path d="M24 12 52 28 76 12 104 28M24 12 76 12M52 28 104 28" stroke="#ff8a93" strokeOpacity="0.55" strokeWidth="1.2" />
      </svg>
    );
  }
  if (no === "03") {
    return (
      <svg width="128" height="40" viewBox="0 0 128 40" fill="none" aria-hidden="true">
        <rect x="14" y="13" width="100" height="14" rx="7" fill="rgba(255,255,255,0.12)" />
        <rect x="14" y="13" width="100" height="14" rx="7" fill="#e22b35" fillOpacity="0.8" />
        <path d="M36 20h56" stroke="#ffffff" strokeWidth="1.6" strokeDasharray="4 4" />
      </svg>
    );
  }
  return (
    <svg width="128" height="40" viewBox="0 0 128 40" fill="none" aria-hidden="true">
      {[20, 48, 76, 104].map((x) => (
        <rect
          key={x}
          x={x - 7}
          y="13"
          width="14"
          height="14"
          rx="3"
          fill="rgba(226,43,53,0.45)"
          stroke="#ffffff"
          strokeWidth="1.3"
        />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Hero Background (Exact Match to Payments Page Halftone Wave)       */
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
/* Section 1: Centered Hero + 4-Column Stat Strip                     */
/* ------------------------------------------------------------------ */

function VotingHeroSection({ isLight }: { isLight: boolean }) {
  return (
    <section className="relative flex flex-col justify-between min-h-[640px] sm:min-h-screen bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-white overflow-hidden pt-24 sm:pt-32">
      <HalftoneCrimsonWave isLight={isLight} />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1000px]">
          <h1
            className="text-[clamp(2.3rem,6.6vw,4.7rem)] font-black uppercase leading-[0.95] tracking-[-0.025em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="block text-[#131314] dark:text-white">
              DECENTRALIZED
            </span>
            <span className="block text-[#e22b35]">VOTING.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[600px] text-[15.5px] sm:text-[18px] leading-[1.6] text-[#4B5563] dark:text-white/75">
            When votes live on the blockchain, results cannot be disputed,
            altered, or hidden.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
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

      {/* Bottom 4-Column Stat Strip */}
      <div className="relative z-10 w-full border-y border-[#131314]/12 dark:border-white/15 bg-white/85 dark:bg-[#060608]/95 backdrop-blur-sm">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#131314]/10 dark:divide-white/10">
            {HERO_METRICS.map((item) => (
              <div
                key={item.label}
                className={`px-4 sm:px-7 py-5 sm:py-6 text-center ${
                  item.accent ? "bg-[#e22b35]/5 dark:bg-[#e22b35]/10" : ""
                }`}
              >
                <div
                  className={`text-[clamp(1.6rem,3vw,2.45rem)] font-bold leading-none tracking-[-0.02em] ${
                    item.accent
                      ? "text-[#e22b35]"
                      : "text-[#131314] dark:text-white"
                  }`}
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {item.value}
                </div>
                <div className="mt-2 font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.11em] text-[#131314]/80 dark:text-white/75">
                  {item.label}
                </div>
                <div className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#6B7280] dark:text-white/45">
                  {item.source}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 2: Overview & Sealed Ballot Pillars                        */
/* ------------------------------------------------------------------ */

function OverviewVotingSection({ isLight }: { isLight: boolean }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = CORE_PILLARS[selectedIdx];

  return (
    <section
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(15,23,42,0.06) 1px, transparent 1px)"
          : "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
        backgroundSize: "34px 34px",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <h2
              className="text-[clamp(2rem,3.6vw,3.15rem)] font-black uppercase leading-[0.98] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="text-[#131314] dark:text-white">
                What is Decentralized{" "}
              </span>
              <span className="text-[#e22b35]">Voting on MST?</span>
            </h2>
            <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.72] text-[#374151] dark:text-white/75">
              Every vote cast is recorded permanently on MST blockchain — not in
              a system that one administrator controls. Think of it like a
              sealed, public notice board where every vote is stamped and sealed
              the moment it is cast. No one can go back and change it. Counting
              is done automatically by a smart contract — code that applies the
              same rules to every single vote with zero human interference. The
              result is not just claimed to be accurate — it is mathematically
              provable.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div
              className="relative overflow-hidden rounded-[18px] border border-[#e22b35]/35 p-7 sm:p-9 text-white"
              style={{
                background:
                  "linear-gradient(150deg, #1b0509 0%, #3d0711 52%, #7d081e 100%)",
              }}
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff8a93]">
                  {current.no} · {current.tag}
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white">
                  {current.highlight}
                </span>
              </div>

              <div className="mt-6 flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] border border-white/15 bg-black/35">
                  <VotingPillarMark id={current.id} />
                </div>
                <div>
                  <h3
                    className="text-[20px] sm:text-[23px] font-bold leading-[1.2] text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {current.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.68] text-white/85">
                    {current.body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Selectable Integrity Pillars */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CORE_PILLARS.map((pillar, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`text-left rounded-[16px] border p-6 sm:p-7 transition-all cursor-pointer flex flex-col justify-between ${
                  active
                    ? "border-[#e22b35] bg-white dark:bg-[#0b0d13] shadow-[0_12px_32px_rgba(226,43,53,0.1)] dark:shadow-none"
                    : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] hover:border-[#e22b35]/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#e22b35]">
                      {pillar.no} · {pillar.tag}
                    </span>
                    <VotingPillarMark id={pillar.id} />
                  </div>
                  <h3
                    className="mt-4 text-[19px] font-bold leading-[1.25] tracking-[-0.015em] text-[#131314] dark:text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4B5563] dark:text-white/70">
                    {pillar.body}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#131314]/10 dark:border-white/10 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                  <span
                    className={
                      active
                        ? "text-[#e22b35]"
                        : "text-[#6B7280] dark:text-white/50"
                    }
                  >
                    {pillar.highlight}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      active
                        ? "bg-[#e22b35]"
                        : "bg-[#131314]/15 dark:bg-white/20"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 3: Expanding Vertical Architectural Pillars (Web2 vs MST)  */
/* (Distinct Creative Expanding-Flex Architecture — No HTML Table)    */
/* ------------------------------------------------------------------ */

function ComparisonSection() {
  const [expandedIdx, setExpandedIdx] = useState(0);

  return (
    <section className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#F5F7FA] dark:bg-[#000000] py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="max-w-[780px]">
          <h2
            className="text-[clamp(2rem,3.5vw,3.1rem)] font-black uppercase leading-[1] tracking-[-0.025em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="text-[#131314] dark:text-white">
              Why Build This on MST,{" "}
            </span>
            <span className="text-[#e22b35]">Not the Traditional Way?</span>
          </h2>
          <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#4B5563] dark:text-white/65">
            Solutions like this exist in Web2 today. Here is exactly why MST
            blockchain changes the outcome — and why MST specifically is the
            right choice.
          </p>
        </div>

        {/* 4 Expanding Flex-Column Pillars */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-stretch lg:min-h-[420px]">
          {COMPARISON_PILLARS.map((item, idx) => {
            const expanded = idx === expandedIdx;
            return (
              <button
                key={item.no}
                type="button"
                onClick={() => setExpandedIdx(idx)}
                className={`relative text-left overflow-hidden rounded-[18px] border transition-all duration-500 ease-out cursor-pointer flex flex-col justify-between ${
                  expanded
                    ? "lg:flex-[2.4] border-[#e22b35]/55 shadow-[0_18px_48px_rgba(226,43,53,0.16)] dark:shadow-none"
                    : "lg:flex-[1] border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#07080b] hover:border-[#e22b35]/45"
                }`}
              >
                {expanded ? (
                  <div className="flex h-full flex-col justify-between">
                    {/* Top Web2 Problem Header Band */}
                    <div className="bg-[#FFFFFF] dark:bg-[#090b10] p-6 sm:p-8 border-b border-[#131314]/10 dark:border-white/10">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-[#6B7280] dark:text-white/55">
                          <span className="flex h-5 w-5 items-center justify-center rounded-[5px] border border-[#131314]/15 dark:border-white/15 bg-[#EFEFEE] dark:bg-white/[0.06] text-[#4B5563] dark:text-white/70">
                            <X className="h-3 w-3" />
                          </span>
                          Traditional / Web2 Approach
                        </span>
                        <span className="font-mono text-[10.5px] font-bold text-[#e22b35]">
                          {item.no} · {item.topic}
                        </span>
                      </div>
                      <p className="mt-4 text-[15px] sm:text-[16px] font-medium leading-[1.6] text-[#374151] dark:text-white/80">
                        {item.web2}
                      </p>
                    </div>

                    {/* Bottom Crimson MST Solution Band */}
                    <div
                      className="flex-1 p-6 sm:p-8 text-white flex flex-col justify-between gap-6"
                      style={{
                        background:
                          "linear-gradient(150deg, #1b0509 0%, #3d0711 54%, #7d081e 100%)",
                      }}
                    >
                      <div>
                        <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-[#ff8a93]">
                          <span className="flex h-5 w-5 items-center justify-center rounded-[5px] bg-[#e22b35] text-white shadow-[0_0_12px_rgba(226,43,53,0.55)]">
                            <Check className="h-3 w-3" />
                          </span>
                          MST Blockchain Specific Advantage
                        </span>
                        <p
                          className="mt-4 text-[18px] sm:text-[21px] font-bold leading-[1.45] tracking-[-0.015em] text-white"
                          style={{ fontFamily: DISPLAY_FONT }}
                        >
                          {item.mst}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/15">
                        <PillarSchematic no={item.no} />
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#ff8a93]">
                          Verified On-Chain
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-bold text-[#e22b35]">
                          {item.no}
                        </span>
                        <span className="h-2 w-2 rounded-full bg-[#131314]/20 dark:bg-white/20" />
                      </div>

                      <h3
                        className="mt-5 text-[18px] font-black uppercase leading-[1.1] tracking-[-0.015em] text-[#131314] dark:text-white"
                        style={{ fontFamily: DISPLAY_FONT }}
                      >
                        {item.topic}
                      </h3>

                      <p className="mt-4 text-[13.5px] leading-[1.6] text-[#4B5563] dark:text-white/65 line-clamp-4">
                        {item.mst}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#131314]/10 dark:border-white/10 flex items-center justify-between font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#e22b35]">
                      <span>Inspect Comparison</span>
                      <span>→</span>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 4: Problem / Solution Split + MST Protocol Stack Explorer  */
/* ------------------------------------------------------------------ */

function ProblemAndProtocolsSection({ isLight }: { isLight: boolean }) {
  const [activeProtoIdx, setActiveProtoIdx] = useState(0);
  const activeProto = MST_PROTOCOLS[activeProtoIdx];

  return (
    <section
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
      style={{
        backgroundImage: isLight
          ? "linear-gradient(to right, rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.035) 1px, transparent 1px)"
          : "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        {/* Top Monolith: Problem vs Solution */}
        <div className="grid grid-cols-1 overflow-hidden rounded-[18px] border border-[#131314]/12 dark:border-white/12 lg:grid-cols-12">
          {/* Left: The Problem */}
          <div className="lg:col-span-6 bg-[#F8F9FA] dark:bg-[#07080b] p-7 sm:p-11 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#e22b35]">
                THE PROBLEM
              </span>
              <h2
                className="mt-3 text-[clamp(1.5rem,2.4vw,2.15rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Nobody Trusts Digital Voting
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#4B5563] dark:text-white/70">
                Even when digital voting systems work correctly, they are hard
                to trust because participants cannot see inside them. Results
                can be disputed. Administrators can be accused of bias. Systems
                can be hacked. Traditional paper voting is slow and expensive.
                The current state creates doubt, and doubt undermines the entire
                point of an election or governance decision.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#131314]/10 dark:border-white/10 pt-5">
              <div className="rounded-[10px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0c0e14] p-3.5">
                <div
                  className="text-[22px] font-black text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  $3.7B
                </div>
                <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/50">
                  Distrust Digital Systems
                </div>
              </div>
              <div className="rounded-[10px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0c0e14] p-3.5">
                <div
                  className="text-[22px] font-black text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  48
                </div>
                <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/50">
                  Countries Reporting Fraud
                </div>
              </div>
            </div>
          </div>

          {/* Right: How MST Specifically Solves It */}
          <div
            className="lg:col-span-6 p-7 sm:p-11 text-white flex flex-col justify-between"
            style={{
              background:
                "linear-gradient(150deg, #1b0509 0%, #3d0711 52%, #7d081e 100%)",
            }}
          >
            <div>
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#ff8a93]">
                ARCHITECTURE SOLUTION
              </span>
              <h2
                className="mt-3 text-[clamp(1.5rem,2.4vw,2.15rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                How MST Specifically Solves It
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-white/85">
                MST&apos;s Satva Shuffle Protocol randomly selects validators —
                making it impossible for any single entity to control the
                counting process. Klethesia maintains ballot secrecy while
                making the aggregate count publicly auditable — something no
                Web2 system has achieved. SARAL eliminates centralized voter
                databases. The result: a voting system where the integrity is
                mathematically provable, not just promised.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-2.5 border-t border-white/15 pt-5">
              {MST_PROTOCOLS.map((proto) => (
                <div
                  key={proto.id}
                  className="rounded-[10px] border border-white/15 bg-black/30 p-3 text-center"
                >
                  <span className="block font-mono text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#ff8a93]">
                    {proto.code}
                  </span>
                  <span className="mt-1 block text-[12px] font-bold text-white">
                    {proto.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Extra Section: What Makes MST the Right Blockchain for This */}
        <div className="mt-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                className="text-[clamp(1.85rem,3.2vw,2.8rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="text-[#131314] dark:text-white">
                  What Makes MST the{" "}
                </span>
                <span className="text-[#e22b35]">
                  Right Blockchain for This
                </span>
              </h2>
              <p className="mt-3 max-w-[660px] text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#4B5563] dark:text-white/65">
                MST was built specifically for real-world use cases — not
                adapted from DeFi tooling. Here is how MST&apos;s unique
                protocols give this application capabilities no generic
                blockchain solution can match.
              </p>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="inline-flex flex-wrap gap-1 rounded-[12px] border border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#07080b] p-1">
                {MST_PROTOCOLS.map((proto, idx) => {
                  const selected = idx === activeProtoIdx;
                  return (
                    <button
                      key={proto.id}
                      type="button"
                      onClick={() => setActiveProtoIdx(idx)}
                      className={`rounded-[8px] px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                        selected
                          ? "bg-[#e22b35] text-white"
                          : "text-[#4B5563] dark:text-white/60 hover:text-[#131314] dark:hover:text-white"
                      }`}
                    >
                      {proto.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {MST_PROTOCOLS.map((proto, idx) => {
              const selected = idx === activeProtoIdx;
              return (
                <button
                  key={proto.id}
                  type="button"
                  onClick={() => setActiveProtoIdx(idx)}
                  className={`text-left rounded-[16px] border p-6 sm:p-7 transition-all cursor-pointer flex flex-col justify-between ${
                    selected
                      ? "border-[#e22b35] bg-white dark:bg-[#0b0d13] shadow-[0_12px_32px_rgba(226,43,53,0.1)] dark:shadow-none"
                      : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] hover:border-[#e22b35]/45"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#e22b35]">
                        {proto.name}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#e22b35]/25 bg-[#e22b35]/[0.06] dark:bg-[#e22b35]/[0.12]">
                        <ProtocolGlyph id={proto.id} />
                      </span>
                    </div>

                    <h3
                      className="mt-5 text-[20px] font-bold leading-[1.2] tracking-[-0.015em] text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {proto.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.65] text-[#4B5563] dark:text-white/70">
                      {proto.body}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#131314]/10 dark:border-white/10 pt-4 font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                    <span className="text-[#6B7280] dark:text-white/50">
                      {proto.code}
                    </span>
                    <span
                      className={
                        selected ? "text-[#e22b35]" : "text-transparent"
                      }
                    >
                      ACTIVE
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-[12px] border border-[#131314]/10 dark:border-white/10 bg-white/90 dark:bg-[#07080b] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#e22b35]" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#e22b35]">
                {activeProto.name}
              </span>
              <span className="text-[13.5px] font-semibold text-[#131314] dark:text-white">
                {activeProto.title}
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B7280] dark:text-white/50">
              {activeProto.code}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 5: Proofs of Concept (Curved Wave Flow)                    */
/* ------------------------------------------------------------------ */

function ProofsOfConceptSection() {
  return (
    <ProofOfConceptFlow
      subtitle="Real-world applications showing how MST blockchain delivers this use case across different industries and contexts."
      ctaLabel="Book a Demo"
      ctaHref="/contact"
      tiles={[
        { label: "Ballot", icon: "shield" },
        { label: "SARAL", icon: "key" },
        { label: "Satva Shuffle", icon: "layers" },
        { label: "Klethesia", icon: "zap" },
        { label: "Governance", icon: "globe" },
      ]}
      cards={[
        {
          no: "01",
          title: "DAO Governance Voting",
          body: "Decentralized organization votes with on-chain proposals, discussion records, and immutable outcome logging — fully transparent to all token holders.",
        },
        {
          no: "02",
          title: "Corporate Shareholder Voting",
          body: "Board resolutions and shareholder decisions with fully auditable, tamper-proof electronic voting records accepted by regulators.",
        },
        {
          no: "03",
          title: "Institutional & Municipal Elections",
          body: "University, professional association, and local government elections with verifiable participation rates and publicly auditable results.",
        },
      ]}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 6: Creator & User Flows (Pure Reading Architecture)        */
/* ------------------------------------------------------------------ */

function VotingFlowsSection() {
  return (
    <DualReadingFlows
      id="flows"
      leftTitle="Creator / Issuer Flow"
      leftSteps={CREATOR_STEPS.map((body) => ({ body }))}
      rightTitle="User / Verifier Flow"
      rightSteps={VERIFIER_STEPS.map((body) => ({ body }))}
      metrics={SUMMARY_STATS}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Page Entry                                                         */
/* ------------------------------------------------------------------ */

export default function DecentralizedVotingPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      <VotingHeroSection isLight={isLight} />
      <OverviewVotingSection isLight={isLight} />
      <ComparisonSection />
      <ProblemAndProtocolsSection isLight={isLight} />
      <ProofsOfConceptSection />
      <VotingFlowsSection />

      <ReadyToBuildSection
        headingTop="Ready to Build Decentralized"
        headingBottom="Voting on MST?"
        description="Our team will walk you through how SARAL identity, Satva Shuffle validator selection, and Klethesia ballot secrecy deliver mathematically provable elections on MST."
        primaryCta={{ label: "Contact Our Experts", href: "/contact" }}
        secondaryCta={null}
        ariaLabel="Ready to Build Decentralized Voting on MST"
        className="pt-12 sm:pt-16 lg:pt-20"
      />

      <NewsletterSection />
    </main>
  );
}
