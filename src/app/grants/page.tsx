"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const PLUS_GREY = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cpath d='M19 16v8M15 20h8' stroke='%23ffffff' stroke-opacity='0.14' stroke-width='1.15' stroke-linecap='square'/%3E%3C/svg%3E")`;
const PLUS_GREY_LIGHT = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cpath d='M19 16v8M15 20h8' stroke='%23131314' stroke-opacity='0.10' stroke-width='1.15' stroke-linecap='square'/%3E%3C/svg%3E")`;

const GRANT_TRACKS = [
  { name: "initGrant()", amount: "$1,000" },
  { name: "buildGrant()", amount: "$10,000" },
  { name: "scaleGrant()", amount: "$50,000" },
];

const TRACK_CARDS = [
  {
    name: "initGrant()",
    stage: "01 · PROTOTYPE",
    amount: "$1,000",
    description:
      "Ideal for developers exploring new ideas, conducting experiments, or building early-stage prototypes on the MST Blockchain.",
    ctaLabel: "APPLY FOR INIT GRANT",
    image: "/images/section-developers.jpg",
    featured: false,
    items: [
      "Working prototype (dApp or smart contract)",
      "GitHub repository with structured codebase",
      "Testnet deployment on MST Blockchain",
      "Basic technical documentation",
    ],
  },
  {
    name: "buildGrant()",
    stage: "02 · TESTNET & AUDIT",
    amount: "$10,000",
    description:
      "Designed for testnet-ready projects with functional prototypes and a comprehensive technical execution roadmap.",
    ctaLabel: "APPLY FOR BUILD GRANT",
    image: "/images/section-architecture.jpg",
    featured: true,
    items: [
      "Stable, production-quality testnet application",
      "Finalized system architecture documentation",
      "Security assessment report & fixes",
      "User pilot results and insights report",
    ],
  },
  {
    name: "scaleGrant()",
    stage: "03 · MAINNET & SCALE",
    amount: "$50,000",
    description:
      "Targeting production-ready applications with established teams and infrastructure ready for global scaling.",
    ctaLabel: "APPLY FOR SCALE GRANT",
    image: "/images/resource-hub-burst.jpg",
    featured: false,
    items: [
      "Fully deployed Mainnet application",
      "Verified real-user traction metrics",
      "Live community and growth channels",
      "GTM execution report with results",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Supported across every stage (hover-rise staircase cards)           */
/* ------------------------------------------------------------------ */

const STAGE_CHIPS = [
  "initGrant()",
  "buildGrant()",
  "scaleGrant()",
  "Engineering Review",
  "Security Audit",
  "GTM Launch",
];

// `rest` = resting height (px) on desktop; the hovered card rises to full height.
const STAGE_CARDS = [
  {
    label: "OPEN APPLICATION",
    title: "Apply for MST Grants",
    sub: "UP TO $50,000 PER TEAM",
    rest: 120,
  },
  {
    label: "INITGRANT()",
    title: "01 · Prototype",
    sub: "WORKING DAPP & TESTNET DEPLOYMENT",
    rest: 157,
  },
  {
    label: "BUILDGRANT()",
    title: "02 · Audit & Beta",
    sub: "SECURITY REVIEW & CLOSED USER PILOT",
    rest: 194,
  },
  {
    label: "SCALEGRANT()",
    title: "03 · Mainnet Scale",
    sub: "LIVE LAUNCH, TRACTION & GTM GROWTH",
    rest: 231,
  },
];

function GrantsStagesSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="stages"
      className="relative w-full overflow-hidden border-t border-black/10 bg-[#E6E7E9] pb-12 pt-20 dark:border-white/10 dark:bg-[#020202] sm:pt-28 lg:pb-16"
      style={{
        backgroundImage: isLight
          ? undefined
          : "repeating-linear-gradient(0deg, rgba(128,128,128,0.07) 0px, rgba(128,128,128,0.07) 1px, transparent 1px, transparent 34px)",
      }}
    >
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-10">
        {/* Statement */}
        <p
          className="mx-auto max-w-[950px] text-center text-[clamp(1.5rem,2.15vw,2.6rem)] font-medium leading-[1.3] tracking-[-0.02em]"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          <span className="text-[#131314] dark:text-white">
            From early experiments on testnet to{" "}
          </span>
          <span className="text-[#6B7280] dark:text-[#9aa1a6]">
            global mainnet launches, MST empowers Web3 builders to ship
            products that are{" "}
          </span>
          <span className="text-[#131314] dark:text-white">
            scalable, secure, and real-world ready.
          </span>
        </p>

        {/* Supported across every stage */}
        <p className="mt-12 text-center text-[12px] font-medium uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9a9fa8]">
          Supported across every stage
        </p>

        <div
          className="mx-auto mt-5 flex max-w-[1100px] flex-wrap items-center justify-center gap-x-4 sm:gap-x-8 gap-y-2.5"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          {STAGE_CHIPS.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-1.5 sm:gap-2 text-[13.5px] sm:text-[15px] font-semibold text-[#131314] dark:text-white"
            >
              <span className="text-[12px] sm:text-[13px] font-normal text-[#E22B35]">[</span>
              {chip}
              <span className="text-[12px] sm:text-[13px] font-normal text-[#E22B35]">]</span>
            </span>
          ))}
        </div>

        {/* Staircase cards: bottom-aligned, hovered card rises and turns crimson */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-20 lg:flex lg:h-[305px] lg:items-end lg:gap-[15px]">
          {STAGE_CARDS.map((card) => (
            <a
              key={card.title}
              href="https://build.mstblockchain.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ "--rest": `${card.rest}px` } as React.CSSProperties}
              className="group relative flex min-h-[150px] flex-col justify-between overflow-hidden rounded-[12px] border border-black/10 bg-white px-5 py-5 sm:px-6 sm:pb-6 sm:pt-6 outline-none transition-[height,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,0.8,0.25,1)] hover:border-[#d11635] hover:bg-[#d11635] focus-visible:border-[#d11635] focus-visible:bg-[#d11635] dark:border-white/10 dark:bg-[#0a0c10] lg:min-w-0 lg:flex-1 lg:h-[var(--rest)] lg:hover:h-[305px] lg:focus-visible:h-[305px]"
            >
              {/* Visible on mobile/touch, revealed on hover on desktop */}
              <div className="flex items-start justify-between text-[#6B7280] dark:text-white/70 opacity-100 transition-all duration-300 group-hover:text-white group-focus-visible:text-white lg:text-white lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                <span className="text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.1em]">
                  {card.label}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </div>

              <div>
                <h3
                  className="text-[21px] font-semibold leading-none tracking-[-0.01em] text-[#131314] transition-colors duration-300 group-hover:text-white group-focus-visible:text-white dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[13px] font-medium uppercase tracking-[0.02em] text-[#6B7280] transition-colors duration-300 group-hover:text-white/85 group-focus-visible:text-white/85 dark:text-[#8f9bb3]">
                  {card.sub}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}


export default function GrantsPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="w-full min-h-screen bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-[#FFFFFF]">
      <SectionReveal />
      {/* ============================================================
          HERO SECTION (BENTO)
          ============================================================ */}
      <section className="relative w-full overflow-hidden bg-[#E6E7E9] dark:bg-[#000000] pt-24 sm:pt-28 lg:pt-32 pb-16 lg:pb-20">
        {/* Subtle plus-grid outer canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: isLight ? PLUS_GREY_LIGHT : PLUS_GREY,
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 w-full px-3 sm:px-4 lg:px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            {/* LEFT HERO CARD */}
            <div className="lg:col-span-8 relative min-h-[380px] sm:min-h-[520px] lg:min-h-[560px] rounded-[16px] border border-black/15 dark:border-white/10 bg-[#090a0d] overflow-hidden flex flex-col justify-end p-5 sm:p-11 lg:p-14 shadow-[0_24px_60px_rgba(0,0,0,0.28)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
              {/* Dark geometric architectural facets + crimson/amber fiber lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 85% 90% at 72% 40%, #1c1e24 0%, #0d0e12 48%, #07080a 100%)",
                }}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 900 580"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
              >
                <defs>
                  <linearGradient
                    id="facetDarkA"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#1b1d22" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#090a0d" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient
                    id="facetDarkB"
                    x1="100%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#262930" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#0b0c10" stopOpacity="0.1" />
                  </linearGradient>
                  <linearGradient
                    id="fiberGlow"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#E22B35" stopOpacity="0" />
                    <stop offset="50%" stopColor="#E22B35" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#FF7A45" stopOpacity="0.85" />
                  </linearGradient>
                </defs>

                {/* Angled metallic slabs */}
                <polygon
                  points="360,-20 920,-20 920,340 560,260"
                  fill="url(#facetDarkA)"
                />
                <polygon
                  points="460,210 920,80 920,580 340,580"
                  fill="url(#facetDarkB)"
                />
                <polygon
                  points="620,-20 920,-20 920,420 500,580 420,580"
                  fill="#0b0c10"
                  fillOpacity="0.55"
                />

                {/* Crisp facet edges */}
                <line
                  x1="360"
                  y1="-20"
                  x2="560"
                  y2="260"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1.5"
                />
                <line
                  x1="560"
                  y1="260"
                  x2="920"
                  y2="340"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                />
                <line
                  x1="670"
                  y1="-10"
                  x2="450"
                  y2="580"
                  stroke="rgba(255,255,255,0.09)"
                  strokeWidth="1.2"
                />

                {/* Diagonal glowing crimson/orange data lines */}
                <g stroke="url(#fiberGlow)" strokeWidth="1" fill="none">
                  <line x1="485" y1="580" x2="735" y2="30" opacity="0.5" />
                  <line x1="515" y1="580" x2="770" y2="65" opacity="0.7" />
                  <line x1="540" y1="580" x2="815" y2="120" opacity="0.45" />
                  <line x1="568" y1="580" x2="860" y2="175" opacity="0.65" />
                  <line x1="600" y1="580" x2="890" y2="215" opacity="0.4" />
                  <line x1="635" y1="580" x2="905" y2="290" opacity="0.55" />
                  <line x1="455" y1="540" x2="695" y2="85" opacity="0.35" />
                </g>

                {/* Glowing nodes along lines */}
                <circle cx="770" cy="65" r="2.2" fill="#FF8A5B" />
                <circle cx="735" cy="145" r="1.8" fill="#E22B35" />
                <circle cx="672" cy="245" r="2" fill="#FF7A45" />
                <circle cx="615" cy="360" r="1.6" fill="#E22B35" />
                <circle cx="815" cy="190" r="1.8" fill="#FF8A5B" />
                <circle cx="755" cy="325" r="2" fill="#E22B35" />
              </svg>

              {/* Bottom-left contrast scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#07080b]/95 via-[#07080b]/55 to-transparent"
              />

              {/* Left Copy */}
              <div className="relative z-10 max-w-[540px]">
                <h1
                  className="text-[34px] sm:text-[52px] lg:text-[60px] leading-[1.04] tracking-[-0.03em]"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  <span className="block font-normal text-[#A1A1AA]">
                    Grant Tracks
                  </span>
                  <span className="block font-black text-white">
                    Fuel Your Vision.
                  </span>
                </h1>

                <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-[15.5px] leading-[1.55] text-white/65 max-w-[445px]">
                  We provide the fuel for your decentralized vision. From
                  initial prototype to global scale, MST supports you at every
                  milestone.
                </p>

                <div className="mt-7">
                  <BrandButton
                    href="https://build.mstblockchain.com/"
                    external
                    tone="light"
                    size="default"
                    className="uppercase tracking-[0.04em] font-semibold"
                  >
                    APPLY FOR GRANTS
                  </BrandButton>
                </div>
              </div>
            </div>

            {/* RIGHT BENTO STACK */}
            <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-5">
              {/* TOP RIGHT CARD: Funding Up To $50K */}
              <a
                href="https://build.mstblockchain.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex-1 min-h-[225px] rounded-[16px] overflow-hidden p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  background:
                    "linear-gradient(145deg, #E42D37 0%, #DC2630 60%, #C91D27 100%)",
                }}
              >
                {/* Bottom half dot/square matrix pattern */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%]"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(120, 8, 16, 0.36) 2.2px, transparent 2.2px)",
                    backgroundSize: "14px 14px",
                    backgroundPosition: "8px 6px",
                  }}
                />

                {/* Top row */}
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="text-[13.5px] sm:text-[14px] leading-[1.35] font-medium text-white/95">
                    <span className="block">Funding Up To</span>
                    <span className="block text-white/85">Per Team</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/90 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                {/* Bottom right $50K */}
                <div
                  className="relative z-10 text-right leading-none text-white select-none"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  <span className="text-[48px] sm:text-[56px] font-black tracking-[-0.03em]">
                    $50
                  </span>
                  <span className="text-[26px] sm:text-[30px] font-bold ml-0.5">
                    K
                  </span>
                </div>
              </a>

              {/* BOTTOM RIGHT CARD: 3 Grant Tracks */}
              <div
                className="relative flex-1 min-h-[275px] rounded-[16px] border border-black/15 dark:border-white/10 overflow-hidden p-4 sm:p-5 flex flex-col justify-end"
                style={{
                  background:
                    "radial-gradient(circle at 72% 28%, #1d4e9e 0%, #0b2354 38%, #070b14 78%, #05070c 100%)",
                }}
              >
                {/* Decorative translucent 3D-style coin & capsules */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                  {/* Soft coin */}
                  <div
                    className="absolute top-6 left-[34%] w-24 h-24 rounded-full border border-white/15 flex items-center justify-center shadow-[inset_0_2px_16px_rgba(255,255,255,0.22)]"
                    style={{
                      background:
                        "linear-gradient(145deg, rgba(255,255,255,0.32) 0%, rgba(160,185,225,0.16) 100%)",
                    }}
                  >
                    <span
                      className="text-[42px] font-black text-[#0d2759]/45 select-none"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      $
                    </span>
                  </div>

                  {/* Blue capsules on upper right */}
                  <div
                    className="absolute -top-4 right-14 w-16 h-32 rounded-full opacity-80"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(118,174,255,0.75) 0%, rgba(30,78,168,0.25) 100%)",
                    }}
                  />
                  <div
                    className="absolute top-5 -right-5 w-28 h-24 rounded-full rotate-[-24deg] opacity-85"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(147,197,253,0.75) 0%, rgba(30,64,175,0.35) 100%)",
                    }}
                  />
                </div>

                {/* Embedded Dark Track Panel */}
                <div className="relative z-10 rounded-[12px] border border-white/10 bg-[#0b0d13]/90 backdrop-blur-md p-3.5 sm:p-4">
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 pb-3.5 border-b border-white/10">
                    {GRANT_TRACKS.map((track) => (
                      <div key={track.name} className="min-w-0">
                        <span className="block font-mono text-[9.5px] sm:text-[10px] text-[#E22B35] truncate">
                          {track.name}
                        </span>
                        <span
                          className="mt-0.5 block text-[12.5px] sm:text-[14px] font-bold text-white"
                          style={{ fontFamily: DISPLAY_FONT }}
                        >
                          {track.amount}
                        </span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="https://build.mstblockchain.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group pt-3 flex items-center justify-between gap-3"
                  >
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white/90 group-hover:text-white transition-colors">
                      EXPLORE 3 GRANT TRACKS
                    </span>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-[#E22B35] text-white transition-transform duration-150 group-hover:scale-105">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          GRANT TRACKS SECTION
          ============================================================ */}
      <section
        id="tracks"
        className="relative w-full overflow-hidden bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-20 lg:py-24 border-t border-black/10 dark:border-white/10"
      >
        {/* Subtle dot-matrix backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-micro-dots opacity-70 dark:opacity-35"
          style={{
            maskImage:
              "radial-gradient(ellipse 90% 90% at 50% 45%, black 50%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 90% at 50% 45%, black 50%, transparent 100%)",
          }}
        />

        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
            <div>
              <h2
                className="text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.025em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="block font-black uppercase text-[#131314] dark:text-white">
                  GRANT TRACKS.
                </span>
                <span className="block font-normal text-[#6B7280] dark:text-[#8E929B]">
                  Built for every milestone.
                </span>
              </h2>
            </div>

            <p className="max-w-[390px] text-[13.5px] sm:text-[14px] leading-[1.55] text-[#4B5563] dark:text-[#8E929B]">
              We provide the fuel for your decentralized vision. From initial
              prototype to global scale, MST supports you at every milestone.
            </p>
          </div>

          {/* 3 Track Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {TRACK_CARDS.map((track) => (
              <div
                key={track.name}
                className={`rounded-[14px] border bg-white dark:bg-[#090a0e] p-3 sm:p-3.5 flex flex-col justify-between transition-colors ${
                  track.featured
                    ? "border-[#E22B35]/75 shadow-[0_18px_48px_rgba(226,43,53,0.12)]"
                    : "border-black/15 dark:border-white/15"
                }`}
              >
                {/* Top Dark Visual Box */}
                <div className="relative rounded-[10px] overflow-hidden border border-white/10 bg-[#0b0d12] p-5 sm:p-6 flex flex-col justify-between min-h-[268px]">
                  <img
                    src={track.image}
                    alt={track.name}
                    className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: track.featured
                        ? "linear-gradient(160deg, rgba(18,7,10,0.88) 0%, rgba(10,11,15,0.82) 55%, rgba(45,10,16,0.72) 100%)"
                        : "linear-gradient(160deg, rgba(12,14,19,0.86) 0%, rgba(9,10,14,0.82) 100%)",
                    }}
                  />

                  <div className="relative z-10">
                    {/* Top bar */}
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="text-[14.5px] sm:text-[15px] font-semibold text-white"
                        style={{ fontFamily: DISPLAY_FONT }}
                      >
                        {track.name}
                      </span>
                      <span className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-[#E22B35]">
                        {track.stage}
                      </span>
                    </div>

                    {/* Amount */}
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span
                        className="text-[36px] sm:text-[42px] font-black tracking-[-0.03em] leading-none text-white"
                        style={{ fontFamily: DISPLAY_FONT }}
                      >
                        {track.amount}
                      </span>
                      <span className="text-[13px] font-normal text-white/60">
                        / up to
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mt-3 text-[13px] leading-[1.55] text-white/75">
                      {track.description}
                    </p>
                  </div>

                  {/* Full-width White CTA Pill */}
                  <a
                    href="https://build.mstblockchain.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative z-10 mt-6 w-full flex items-center justify-between rounded-[6px] bg-white pl-4 pr-1.5 py-1.5 text-[#131314] hover:bg-white/95 transition-colors"
                  >
                    <span className="font-mono text-[10.5px] sm:text-[11px] font-semibold tracking-[0.06em] uppercase">
                      {track.ctaLabel}
                    </span>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-[#E22B35] text-white transition-transform duration-150 group-hover:scale-105">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                </div>

                {/* Bottom Checklist + Learn More */}
                <div className="px-3 sm:px-3.5 pt-5 pb-2.5 flex-1 flex flex-col justify-between">
                  <ul className="space-y-3">
                    {track.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            track.featured
                              ? "text-[#E22B35]"
                              : "text-[#6B7280] dark:text-white/55"
                          }`}
                          strokeWidth={1.75}
                        />
                        <span className="text-[13px] leading-[1.45] text-[#374151] dark:text-[#C6CCCD]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="https://build.mstblockchain.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between"
                  >
                    <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#131314] dark:text-white/85 group-hover:text-[#E22B35] transition-colors">
                      LEARN MORE
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#E22B35] transition-transform duration-150 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Supported across every stage (from the video) */}
      <GrantsStagesSection />

      <NewsletterSection />
    </main>
  );
}