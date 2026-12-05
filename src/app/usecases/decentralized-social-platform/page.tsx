"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, X } from "lucide-react";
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
    value: "4.9B",
    label: "Users Currently Own Nothing",
    source: "We Are Social / Hootsuite",
    accent: false,
  },
  {
    value: "$131B",
    label: "Social Media Advertising Market",
    source: "Statista Digital Advertising",
    accent: false,
  },
  {
    value: "1%",
    label: "Creator Revenue Share from Platform Ad Revenue",
    source: "Platform Standard",
    accent: false,
  },
  {
    value: "$$$",
    label: "Creator Receives Directly on MST",
    source: "Smart Contract Monetization",
    accent: true,
  },
];

const CORE_PILLARS = [
  {
    id: "identity",
    no: "01",
    tag: "BRIDGE-KEY WALLET",
    title: "Your Identity — Owned by You on MST",
    body: "Your social profile is a verifiable credential in your Bridge-Key Wallet. No platform can delete it, suppress it, or restrict it without your consent — it is cryptographically yours on MST blockchain.",
    highlight: "Cryptographic Ownership",
  },
  {
    id: "authorship",
    no: "02",
    tag: "PORTABLE GRAPH",
    title: "Content Authorship Anchored On-Chain",
    body: "Content references and ownership are permanently recorded on MST. Your creative work has a verifiable authorship record — portable across any platform that reads MST blockchain.",
    highlight: "Permanent Authorship",
  },
  {
    id: "monetization",
    no: "03",
    tag: "DIRECT VALUE",
    title: "Direct Creator Monetization via Smart Contracts",
    body: "Monetization runs directly between creators and their audience via MST smart contracts. No platform takes a majority cut — 100% of agreed monetization flows to the creator who created the value.",
    highlight: "100% Direct Flow",
  },
];

const COMPARISON_CHAPTERS = [
  {
    no: "01",
    shortLabel: "Account Ownership",
    web2: "Platforms own your account — deletion can happen without warning or appeal",
    mst: "MST identity in Bridge-Key Wallet — no platform can delete what they never controlled",
  },
  {
    no: "02",
    shortLabel: "Creator Revenue",
    web2: "Creator content generates platform ad revenue — creators receive 0% of that revenue",
    mst: "MST smart contract monetization — creator and audience agree terms directly, zero platform cut",
  },
  {
    no: "03",
    shortLabel: "Follower Portability",
    web2: "Followers are owned by the platform — switching platforms means starting over from zero",
    mst: "On-chain community memberships travel with user — followers exist on MST, not on any platform",
  },
  {
    no: "04",
    shortLabel: "Community Rules",
    web2: "Moderation rules set unilaterally by platform — can change without notice or community consent",
    mst: "Community governance rules in smart contracts — same rules for every member, no unilateral platform changes",
  },
];

const MST_PROTOCOLS = [
  {
    id: "bridgekey",
    code: "SEAMLESS UX",
    name: "Bridge-Key Wallet",
    title: "Users Never Need to Know Its Blockchain",
    body: "The Bridge-Key Wallet gives customers a seamless loyalty app experience — they earn, hold, and spend tokens without any awareness that blockchain is powering it underneath.",
  },
  {
    id: "saral",
    code: "OPEN ADOPTION",
    name: "SARAL Protocol",
    title: "Any Social Platform Integrates MST Identity",
    body: "SARAL Protocol connectors enable any social platform to support MST-based portable identity and content ownership — giving existing platforms the option to adopt user ownership without rebuilding from scratch.",
  },
  {
    id: "klethesia",
    code: "PRIVACY + PROOF",
    name: "Klethesia Protocol",
    title: "Private User Data, Public Proof of Authorship",
    body: "Klethesia ensures user personal data remains private while content authorship and community membership proofs are publicly verifiable — protecting user privacy without sacrificing transparency.",
  },
];

const CREATOR_STEPS = [
  "User creates portable MST identity-linked social profile via Bridge-Key Wallet — familiar app interface",
  "Content authorship and community memberships anchored on MST as user engages — no extra steps",
  "Community governance smart contracts deployed — same rules enforced for every member on MST",
  "Creator configures monetization smart contract — sets terms directly with audience, platform not involved",
  "All identity, content, and community records on MST — user takes full history to any compatible platform",
];

const VERIFIER_STEPS = [
  "User signs up with Bridge-Key Wallet MST identity — no new account creation, no repeated verification",
  "Joins communities by acquiring on-chain membership tokens — membership is theirs, on MST, not the platform",
  "Consumes content and engages — interaction history built on MST, belongs to user not platform",
  "Supports creators directly via MST smart contract monetization — agreed terms, automatic execution",
  "Changes platform — full MST identity, all community memberships, complete content history travels with them",
];

const SUMMARY_STATS = [
  { label: "Users Currently Own Nothing", value: "4.9B", accent: false },
  { label: "Social Media Advertising Market", value: "100%", accent: false },
  {
    label: "Creator Revenue Share from Platform Ad Revenue",
    value: "Portable",
    accent: false,
  },
  { label: "Creator Receives Directly on MST", value: "Zero", accent: true },
];

const FAQ_ITEMS = [
  {
    qNo: "Q1",
    question: "What is a decentralized social platform?",
    answer:
      "It is a social platform where your profile, content and community memberships live on the blockchain instead of in a company's database.",
  },
  {
    qNo: "Q2",
    question:
      "Who owns my identity and content on a decentralized social platform?",
    answer:
      "You do. Your social profile is stored as a verifiable credential in your Bridge-Key Wallet and content authorship is permanently anchored on MST blockchain, so no platform can delete or restrict your identity without your consent.",
  },
  {
    qNo: "Q3",
    question:
      "How do creators earn money on a decentralized social platform?",
    answer:
      "Monetization runs directly between creators and their audience via MST smart contracts. Creators configure their own terms and receive 100% of agreed monetization without any platform taking a majority cut.",
  },
  {
    qNo: "Q4",
    question: "Can I keep my followers if I switch platforms?",
    answer:
      "Yes. On MST blockchain, your community memberships, followers, and complete content history live on-chain rather than inside a platform silo, so they travel with your Bridge-Key Wallet identity across any compatible platform.",
  },
  {
    qNo: "Q5",
    question: "Is my personal data private on a decentralized social platform?",
    answer:
      "Yes. MST's Klethesia Protocol keeps your personal data private while enabling publicly verifiable proofs of content authorship and community membership.",
  },
];

/* ------------------------------------------------------------------ */
/* Custom Single-Stroke Architectural SVG Marks                       */
/* ------------------------------------------------------------------ */

function PillarSvgMark({ id }: { id: string }) {
  const stroke = "#e22b35";
  if (id === "identity") {
    return (
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <circle cx="13" cy="14" r="5" stroke={stroke} strokeWidth="1.6" />
        <path
          d="M5.5 27c0-3.8 3.3-6.5 7.5-6.5s7.5 2.7 7.5 6.5"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M22.5 11.5h6M25.5 8.5v6"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === "authorship") {
    return (
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <rect x="6" y="7" width="14" height="20" rx="2.5" stroke={stroke} strokeWidth="1.6" />
        <path
          d="M10 13h6M10 17.5h4"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="24" cy="21" r="4.5" stroke={stroke} strokeWidth="1.6" />
        <path d="M20 21h-2" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <circle cx="9" cy="17" r="4" stroke={stroke} strokeWidth="1.6" />
      <circle cx="25" cy="17" r="4" fill={stroke} />
      <path
        d="M13 17h8M18.5 13.5 22 17l-3.5 3.5"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProtocolGlyph({ id }: { id: string }) {
  const stroke = "#e22b35";
  if (id === "bridgekey") {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <circle cx="9" cy="15" r="4.2" stroke={stroke} strokeWidth="1.6" />
        <path
          d="M12.2 12 21 3.5M18 6.5l3 3"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === "saral") {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <rect x="3.5" y="4.5" width="7.5" height="7.5" rx="1.8" stroke={stroke} strokeWidth="1.6" />
        <rect x="15" y="4.5" width="7.5" height="7.5" rx="1.8" stroke={stroke} strokeWidth="1.6" />
        <rect x="9.2" y="14.5" width="7.5" height="7.5" rx="1.8" stroke={stroke} strokeWidth="1.6" />
        <path
          d="M11 8.2h4M7.2 12v2.5h2M18.8 12v2.5h-2"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path
        d="M13 3 5.5 6.5v5.5c0 4.5 3.2 8.4 7.5 9.5 4.3-1.1 7.5-5 7.5-9.5V6.5L13 3Z"
        stroke={stroke}
        strokeWidth="1.6"
      />
      <circle cx="13" cy="12" r="2.3" stroke={stroke} strokeWidth="1.5" />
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

function SocialHeroSection({ isLight }: { isLight: boolean }) {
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
            <span className="block text-[#e22b35]">SOCIAL PLATFORMS.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[620px] text-[15.5px] sm:text-[18px] leading-[1.6] text-[#4B5563] dark:text-white/75">
            Your identity. Your content. Your community. All on MST blockchain.
            All permanently yours.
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
/* Section 2: Overview & Sovereign Social Pillars                     */
/* ------------------------------------------------------------------ */

function OverviewSovereigntySection({ isLight }: { isLight: boolean }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CORE_PILLARS[activeIdx];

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
                What is a Decentralized{" "}
              </span>
              <span className="text-[#e22b35]">Social Platform on MST?</span>
            </h2>
            <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.72] text-[#374151] dark:text-white/75">
              A decentralized social platform on MST is one where your profile,
              your content, and your community memberships live on the
              blockchain — not in a company&apos;s database the company controls.
              You cannot be deplatformed from your own identity. Your followers
              and content history travel with you. Community rules run in smart
              contracts that apply equally to everyone. Creator monetization
              flows directly — no platform taking the majority of advertising
              revenue generated from your content.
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
                  <PillarSvgMark id={current.id} />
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

        {/* 3 Selectable Sovereignty Pillars */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CORE_PILLARS.map((pillar, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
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
                    <PillarSvgMark id={pillar.id} />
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
/* Section 3: Horizontal Chapter-Bar + Twin Architectural Compare     */
/* (Distinct Creative Layout — Zero Static HTML Tables)               */
/* ------------------------------------------------------------------ */

function ChapterSchematic({
  no,
  variant,
}: {
  no: string;
  variant: "web2" | "mst";
}) {
  const isMst = variant === "mst";

  if (no === "01") {
    return (
      <svg width="140" height="46" viewBox="0 0 140 46" fill="none" aria-hidden="true">
        {isMst ? (
          <>
            <circle cx="28" cy="23" r="10" stroke="#ffffff" strokeWidth="1.5" fill="rgba(226,43,53,0.4)" />
            <path d="M24 23l3 3 5.5-5.5" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M44 23h78" stroke="#ff8a93" strokeWidth="1.4" strokeDasharray="3 3" />
            <rect x="96" y="13" width="24" height="20" rx="4" stroke="#ffffff" strokeWidth="1.4" fill="rgba(255,255,255,0.1)" />
          </>
        ) : (
          <>
            <rect x="20" y="12" width="26" height="22" rx="4" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" />
            <path d="M52 23h50" stroke="currentColor" strokeOpacity="0.28" strokeDasharray="4 4" strokeWidth="1.4" />
            <path d="M108 17l12 12M120 17l-12 12" stroke="currentColor" strokeOpacity="0.48" strokeWidth="1.6" strokeLinecap="round" />
          </>
        )}
      </svg>
    );
  }

  if (no === "02") {
    return (
      <svg width="140" height="46" viewBox="0 0 140 46" fill="none" aria-hidden="true">
        {isMst ? (
          <>
            <circle cx="22" cy="23" r="6" fill="#ffffff" />
            <path d="M34 23h74" stroke="#ff8a93" strokeWidth="2" />
            <path d="M100 17l8 6-8 6" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="118" cy="23" r="8" fill="#e22b35" stroke="#ffffff" strokeWidth="1.5" />
          </>
        ) : (
          <>
            <circle cx="22" cy="23" r="6" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
            <path d="M32 23h24" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
            <rect x="60" y="12" width="26" height="22" rx="4" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" />
            <path d="M92 23h26" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="3 4" strokeWidth="1.4" />
          </>
        )}
      </svg>
    );
  }

  if (no === "03") {
    return (
      <svg width="140" height="46" viewBox="0 0 140 46" fill="none" aria-hidden="true">
        {isMst ? (
          <>
            {[24, 70, 116].map((cx) => (
              <circle
                key={cx}
                cx={cx}
                cy="23"
                r="8"
                fill="rgba(226,43,53,0.35)"
                stroke="#ffffff"
                strokeWidth="1.4"
              />
            ))}
            <path d="M32 23h30M78 23h30" stroke="#ff8a93" strokeWidth="1.6" />
          </>
        ) : (
          <>
            <rect x="20" y="10" width="38" height="26" rx="5" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" />
            <circle cx="33" cy="23" r="3" fill="currentColor" fillOpacity="0.4" />
            <circle cx="45" cy="23" r="3" fill="currentColor" fillOpacity="0.4" />
            <line x1="68" y1="12" x2="68" y2="34" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 3" strokeWidth="1.4" />
            <circle cx="96" cy="23" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.4" />
          </>
        )}
      </svg>
    );
  }

  return (
    <svg width="140" height="46" viewBox="0 0 140 46" fill="none" aria-hidden="true">
      {isMst ? (
        <>
          <line x1="20" y1="23" x2="120" y2="23" stroke="#ff8a93" strokeOpacity="0.6" strokeWidth="1.5" />
          {[32, 70, 108].map((cx) => (
            <polygon
              key={cx}
              points={`${cx},13 ${cx + 9},23 ${cx},33 ${cx - 9},23`}
              fill="#e22b35"
              stroke="#ffffff"
              strokeWidth="1.3"
            />
          ))}
        </>
      ) : (
        <>
          <rect x="22" y="13" width="22" height="20" rx="3" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
          <path d="M52 23h64" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}

function ComparisonSection() {
  const [chapterIdx, setChapterIdx] = useState(0);
  const current = COMPARISON_CHAPTERS[chapterIdx];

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

        {/* Interactive 4-Chapter Selector Rail across Top */}
        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {COMPARISON_CHAPTERS.map((chap, idx) => {
            const active = idx === chapterIdx;
            return (
              <button
                key={chap.no}
                type="button"
                onClick={() => setChapterIdx(idx)}
                className={`relative overflow-hidden rounded-[14px] border px-5 py-4 text-left transition-all cursor-pointer ${
                  active
                    ? "border-[#e22b35] bg-white dark:bg-[#0b0d13] shadow-[0_10px_28px_rgba(226,43,53,0.12)] dark:shadow-none"
                    : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] hover:border-[#e22b35]/45"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[10.5px] font-bold tracking-[0.12em] ${
                      active
                        ? "text-[#e22b35]"
                        : "text-[#6B7280] dark:text-white/45"
                    }`}
                  >
                    {chap.no}
                  </span>
                  <span
                    className={`h-1.5 w-6 rounded-full transition-colors ${
                      active
                        ? "bg-[#e22b35]"
                        : "bg-[#131314]/12 dark:bg-white/12"
                    }`}
                  />
                </div>
                <div
                  className={`mt-2 text-[15px] font-bold tracking-[-0.01em] ${
                    active
                      ? "text-[#131314] dark:text-white"
                      : "text-[#4B5563] dark:text-white/70"
                  }`}
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {chap.shortLabel}
                </div>
              </button>
            );
          })}
        </div>

        {/* Side-by-Side Twin Architectural Comparison Stage */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-11 lg:items-stretch">
          {/* Left Chamber: Traditional / Web2 Approach */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-[18px] border border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#080a0f] p-7 sm:p-9 shadow-[0_10px_32px_rgba(15,23,42,0.05)] dark:shadow-none">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-[#131314]/10 dark:border-white/10 pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.13em] text-[#6B7280] dark:text-white/55">
                  <span className="flex h-6 w-6 items-center justify-center rounded-[6px] border border-[#131314]/15 dark:border-white/15 bg-[#EFEFEE] dark:bg-white/[0.06] text-[#4B5563] dark:text-white/70">
                    <X className="h-3.5 w-3.5" />
                  </span>
                  Traditional / Web2 Approach
                </span>
                <span className="font-mono text-[10px] font-bold text-[#9CA3AF] dark:text-white/35">
                  {current.no}
                </span>
              </div>

              <p className="mt-6 text-[17px] sm:text-[19px] font-medium leading-[1.6] text-[#374151] dark:text-white/80">
                {current.web2}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#131314]/8 dark:border-white/[0.08] flex items-center justify-between text-[#4B5563] dark:text-white/60">
              <ChapterSchematic no={current.no} variant="web2" />
              <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#6B7280] dark:text-white/45">
                Platform Controlled
              </span>
            </div>
          </div>

          {/* Center Transformation Bridge */}
          <div className="lg:col-span-1 flex items-center justify-center py-2 lg:py-0">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e22b35]/40 bg-white dark:bg-[#0b0d12] text-[#e22b35] shadow-[0_0_20px_rgba(226,43,53,0.22)]">
              <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
            </div>
          </div>

          {/* Right Chamber: MST Blockchain Specific Advantage */}
          <div
            className="lg:col-span-5 flex flex-col justify-between rounded-[18px] border border-[#e22b35]/45 p-7 sm:p-9 text-white shadow-[0_16px_44px_rgba(226,43,53,0.16)] dark:shadow-none"
            style={{
              background:
                "linear-gradient(148deg, #1b0509 0%, #3d0711 52%, #7d081e 100%)",
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.13em] text-[#ff8a93]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#e22b35] text-white shadow-[0_0_14px_rgba(226,43,53,0.55)]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  MST Blockchain Specific Advantage
                </span>
                <span className="font-mono text-[10px] font-bold text-white/55">
                  {current.no}
                </span>
              </div>

              <p
                className="mt-6 text-[18px] sm:text-[21px] font-bold leading-[1.5] tracking-[-0.015em] text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                {current.mst}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-white/15 flex items-center justify-between">
              <ChapterSchematic no={current.no} variant="mst" />
              <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#ff8a93]">
                User Owned
              </span>
            </div>
          </div>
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
                4.9 Billion People Own Nothing on Social Platforms They Built
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#4B5563] dark:text-white/70">
                On every major social platform, the company owns everything —
                your account, your followers, your content, your monetization
                access. Accounts are deleted without due process. Algorithmic
                suppression happens without explanation. Creators build audiences
                over years only to have access revoked overnight. The platform
                captures 100% of advertising revenue generated from your content.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#131314]/10 dark:border-white/10 pt-5">
              <div className="rounded-[10px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0c0e14] p-3.5">
                <div
                  className="text-[22px] font-black text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  4.9B
                </div>
                <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/50">
                  Own Nothing on Web2
                </div>
              </div>
              <div className="rounded-[10px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0c0e14] p-3.5">
                <div
                  className="text-[22px] font-black text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  $131B
                </div>
                <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/50">
                  Social Ad Market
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
                Bridge-Key Wallet makes the user experience identical to any
                existing social app — users manage on-chain identity without
                knowing what a blockchain is. SARAL Protocol means existing
                platforms can adopt MST identity without rebuilding. Klethesia
                protects privacy while enabling public proof of authorship.
                Smart contract monetization eliminates the platform intermediary
                — the $131B advertising market gets redistributed toward the
                creators who generate the content.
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
        { label: "Identity", icon: "key" },
        { label: "Bridge-Key", icon: "wallet" },
        { label: "SARAL", icon: "layers" },
        { label: "Klethesia", icon: "shield" },
        { label: "Community", icon: "globe" },
      ]}
      cards={[
        {
          no: "01",
          title: "Creator Community Platform",
          body: "Content creator communities with MST on-chain membership tokens, direct audience monetization via smart contracts, and portable reputation across compatible platforms.",
        },
        {
          no: "02",
          title: "Professional Network with Verified Credentials",
          body: "Professional profiles with MST-verified credential display, skill reputation scores, and connection history — independent of any single professional network platform.",
        },
        {
          no: "03",
          title: "Fan Membership Communities",
          body: "Artist and creator fan clubs with blockchain membership tokens, exclusive on-chain access rights, and transparent governance over community rules via MST voting smart contracts.",
        },
      ]}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 6: Creator & User Flows (Pure Reading Architecture)        */
/* ------------------------------------------------------------------ */

function SocialFlowsSection() {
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
/* Section 7: FAQ Accordion                                           */
/* ------------------------------------------------------------------ */

function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#F5F7FA] dark:bg-[#000000] py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1000px] px-6 sm:px-10">
        <div className="text-center">
          <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#e22b35]">
            FAQ
          </span>
          <h2
            className="mt-3 text-[clamp(2rem,3.5vw,3rem)] font-black uppercase leading-[1] tracking-[-0.025em] text-[#131314] dark:text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            Frequently Asked{" "}
            <span className="text-[#e22b35]">Questions</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[600px] text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4B5563] dark:text-white/60">
            Everything you need to know about decentralized social platforms
            and creator ownership on MST Blockchain.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.qNo}
                className="overflow-hidden rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#07080b]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[11px] font-bold text-[#e22b35]">
                      {item.qNo}
                    </span>
                    <span
                      className="text-[16px] sm:text-[17px] font-bold text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#4B5563] dark:text-white/60 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#e22b35]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[#131314]/8 dark:border-white/[0.06] px-6 py-5 pl-14 text-[14.5px] leading-[1.7] text-[#4B5563] dark:text-white/75">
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
/* Page Entry                                                         */
/* ------------------------------------------------------------------ */

export default function DecentralizedSocialPlatformPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      <SocialHeroSection isLight={isLight} />
      <OverviewSovereigntySection isLight={isLight} />
      <ComparisonSection />
      <ProblemAndProtocolsSection isLight={isLight} />
      <ProofsOfConceptSection />
      <SocialFlowsSection />
      <FaqSection />

      <ReadyToBuildSection
        headingTop="Ready to Build Decentralized"
        headingBottom="Social Platforms on MST?"
        description="Discover how MST's sovereign identity, smart contract monetization, and content anchoring let you build platforms owned by creators and communities."
        primaryCta={{ label: "Contact Our Experts", href: "/contact" }}
        secondaryCta={null}
        ariaLabel="Ready to Build Decentralized Social Platforms on MST"
        className="pt-12 sm:pt-16 lg:pt-20"
      />

      <NewsletterSection />
    </main>
  );
}
