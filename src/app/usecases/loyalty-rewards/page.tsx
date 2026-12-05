"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ShieldAlert, ShieldCheck, X } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { ProofOfConceptFlow } from "@/components/sections/ProofOfConceptFlow";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const HERO_TELEMETRY = [
  {
    label: "Value of Unredeemed Loyalty Points Globally",
    value: "$48B",
    unit: "Bond Brand Loyalty 2024",
    accent: false,
  },
  {
    label: "Consumers Frustrated by Loyalty Limitations",
    value: "73%",
    unit: "McKinsey Loyalty Survey 2024",
    accent: false,
  },
  {
    label: "Annual Loyalty Programme Market Spend",
    value: "$2T",
    unit: "Deloitte Insights 2024",
    accent: false,
  },
  {
    label: "Higher Retention with Blockchain Loyalty",
    value: "45%",
    unit: "Gartner Research 2024",
    accent: true,
  },
];

const CORE_PILLARS = [
  {
    id: "ownership",
    no: "01",
    title: "Tokens Customers Actually Own",
    body: "MST loyalty tokens are digital assets in the customer's own Bridge-Key Wallet — not points in a brand's database. The brand cannot expire them without the customer's consent.",
  },
  {
    id: "rules",
    no: "02",
    title: "Rules Written in Code, Never Changed",
    body: "Earn conditions, expiry logic, tier upgrades, and redemption terms are encoded in MST smart contracts. Brands literally cannot change the rules after a customer has earned their tokens.",
  },
  {
    id: "partner",
    no: "03",
    title: "Spend Across the Entire Partner Network",
    body: "MST tokens can be redeemed across any brand in the partner ecosystem. Customers build value that works for them — not points locked to one overpriced catalogue.",
  },
];

const COMPARISON_ROWS = [
  {
    no: "01",
    web2: "Points quietly expire — $48B worth goes unclaimed globally every year",
    mst: "Expiry logic is in smart contract code — transparent, immutable, enforced exactly as agreed",
  },
  {
    no: "02",
    web2: "Redemption locked to one brand's limited catalogue — rarely what customers want",
    mst: "Cross-brand redemption across the entire MST partner ecosystem — real flexibility",
  },
  {
    no: "03",
    web2: "Brands change reward rules after points are earned — customers have no recourse",
    mst: "Rules encoded in smart contracts — brands cannot modify terms retroactively ever",
  },
  {
    no: "04",
    web2: "No secondary market — points are worthless if you leave the brand",
    mst: "MST tokens can be transferred to friends, family, or sold — they have real market value",
  },
];

const PROTOCOL_CARDS = [
  {
    id: "bridgekey",
    no: "01",
    protocol: "Bridge-Key Wallet",
    title: "Customers Never Need to Know It's Blockchain",
    body: "The Bridge-Key Wallet gives customers a seamless loyalty app experience — they earn, hold, and spend tokens without any awareness that blockchain is powering it underneath.",
  },
  {
    id: "usdce",
    no: "02",
    protocol: "USDC.e Stablecoin",
    title: "Stable Token Value Across Brands",
    body: "MST loyalty tokens can be denominated in OUSD — the stablecoin used within the MST ecosystem — giving cross-brand token value that remains stable across redemption environments.",
  },
  {
    id: "saral",
    no: "03",
    protocol: "SARAL Protocol",
    title: "Brands Launch in Days Not Months",
    body: "SARAL Protocol's simple integration framework means any retail brand can launch a blockchain-powered loyalty programme in days — connecting their existing POS and CRM systems.",
  },
];

const CREATOR_FLOW = [
  "Brand sets up a loyalty campaign with earn rules, token supply, and reward tiers",
  "Smart contract encodes all conditions — expiry logic, partner redemption terms, and tier upgrades",
  "Customers automatically earn tokens through qualifying purchases or actions",
  "Tokens appear instantly in the customer's wallet or loyalty app account",
  "Brand dashboard tracks all token activity, redemptions, and real-time campaign performance",
];

const VERIFIER_FLOW = [
  "Customer completes a qualifying action — a purchase, referral, or engagement activity",
  "Tokens are credited to their loyalty wallet instantly via smart contract",
  "Customer browses available rewards across the brand and its partner network",
  "They redeem tokens for offers, exclusive access, or partner brand benefits",
  "Full transaction history is visible in their profile — every earn and spend recorded",
];

const SUMMARY_METRICS = [
  {
    label: "Points Wasted Annually (Old Way)",
    value: "$48B",
    accent: false,
  },
  {
    label: "Rule Changes After Earning",
    value: "Zero",
    accent: false,
  },
  {
    label: "Redemption Network",
    value: "Cross-Brand",
    accent: false,
  },
  {
    label: "Customer Ownership",
    value: "100%",
    accent: true,
  },
];

/* ------------------------------------------------------------------ */
/* Hero Canvas Backdrop                                               */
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
/* Custom Single-Stroke Architectural Wireframes (Non-AI)             */
/* ------------------------------------------------------------------ */

function LoyaltyPillarSvg({ id, active }: { id: string; active: boolean }) {
  const stroke = active ? "#ffffff" : "#e22b35";
  const fill = active ? "rgba(255,255,255,0.14)" : "rgba(226,43,53,0.12)";

  if (id === "ownership") {
    return (
      <svg width="112" height="44" viewBox="0 0 112 44" fill="none" aria-hidden="true">
        <rect x="12" y="10" width="38" height="24" rx="4" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <circle cx="40" cy="22" r="3" fill={stroke} />
        <path d="M56 22h24" stroke={stroke} strokeWidth="1.4" />
        <polygon points="94,10 105,16 105,28 94,34 83,28 83,16" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <path d="M90 22l3 3 5-5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (id === "rules") {
    return (
      <svg width="112" height="44" viewBox="0 0 112 44" fill="none" aria-hidden="true">
        <rect x="12" y="9" width="32" height="26" rx="4" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <path d="M22 18l-4 4 4 4M34 18l4 4-4 4" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="50" y1="22" x2="74" y2="22" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.4" />
        <rect x="78" y="16" width="20" height="14" rx="3" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <path d="M83 16v-3a5 5 0 0 1 10 0v3" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="112" height="44" viewBox="0 0 112 44" fill="none" aria-hidden="true">
      <circle cx="56" cy="22" r="7" fill={stroke} />
      {[
        [18, 10],
        [18, 34],
        [94, 10],
        [94, 34],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <line x1={cx} y1={cy} x2="56" y2="22" stroke={stroke} strokeOpacity="0.45" strokeWidth="1.3" />
          <circle cx={cx} cy={cy} r="5" stroke={stroke} strokeWidth="1.4" fill={fill} />
        </g>
      ))}
    </svg>
  );
}

function LoyaltyProtoSvg({ id, active }: { id: string; active: boolean }) {
  const stroke = active ? "#ffffff" : "#e22b35";
  const fill = active ? "rgba(255,255,255,0.14)" : "rgba(226,43,53,0.12)";

  if (id === "bridgekey") {
    return (
      <svg width="108" height="40" viewBox="0 0 108 40" fill="none" aria-hidden="true">
        <rect x="10" y="9" width="26" height="22" rx="4" stroke={stroke} strokeWidth="1.4" fill={fill} />
        <path d="M42 20h26" stroke={stroke} strokeWidth="1.5" />
        <circle cx="84" cy="20" r="9" stroke={stroke} strokeWidth="1.4" fill={fill} />
        <path d="M80.5 20l2.5 2.5 4.5-4.5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (id === "usdce") {
    return (
      <svg width="108" height="40" viewBox="0 0 108 40" fill="none" aria-hidden="true">
        <circle cx="24" cy="20" r="10" stroke={stroke} strokeWidth="1.4" fill={fill} />
        <line x1="38" y1="20" x2="70" y2="20" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.4" />
        <circle cx="84" cy="20" r="10" stroke={stroke} strokeWidth="1.4" fill={fill} />
        <circle cx="24" cy="20" r="3.5" fill={stroke} />
        <circle cx="84" cy="20" r="3.5" fill={stroke} />
      </svg>
    );
  }

  return (
    <svg width="108" height="40" viewBox="0 0 108 40" fill="none" aria-hidden="true">
      {[16, 54, 92].map((cx, i) => (
        <g key={cx}>
          {i < 2 && (
            <line x1={cx + 8} y1="20" x2={cx + 30} y2="20" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.4" />
          )}
          <rect
            x={cx - 8}
            y="12"
            width="16"
            height="16"
            rx="3"
            stroke={stroke}
            strokeWidth="1.4"
            fill={i === 2 ? stroke : fill}
          />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Section 1: Hero + 4-Column Telemetry Strip                         */
/* ------------------------------------------------------------------ */

function LoyaltyHeroSection({ isLight }: { isLight: boolean }) {
  return (
    <section className="relative flex flex-col justify-between min-h-[640px] sm:min-h-screen bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-white overflow-hidden pt-24 sm:pt-32">
      <HalftoneCrimsonWave isLight={isLight} />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1000px]">
          <h1
            className="text-[clamp(2.4rem,6.8vw,4.9rem)] font-black uppercase leading-[0.94] tracking-[-0.03em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="block text-[#131314] dark:text-white">
              LOYALTY &amp;
            </span>
            <span className="block text-[#e22b35]">REWARDS.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[660px] text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#4B5563] dark:text-white/75">
            Loyalty tokens with real value. No expiry surprises. No locked-in
            redemptions.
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

      {/* Bottom 4-Column Telemetry Strip */}
      <div className="relative z-10 w-full border-y border-[#131314]/12 dark:border-white/15 bg-white/85 dark:bg-[#060608]/95 backdrop-blur-sm">
        <div className="w-full grid grid-cols-2 lg:grid-cols-4">
          {HERO_TELEMETRY.map((item, idx) => (
            <div
              key={item.label}
              className={`px-4 py-4 sm:px-8 sm:py-6 border-[#131314]/10 dark:border-white/10 ${
                idx < 2 ? "border-b lg:border-b-0" : ""
              } ${idx % 2 === 0 ? "border-r" : "lg:border-r"} lg:last:border-r-0 ${
                item.accent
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
                  className={`text-[20px] sm:text-[28px] font-bold tracking-[-0.02em] ${
                    item.accent
                      ? "text-[#e22b35]"
                      : "text-[#131314] dark:text-white"
                  }`}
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
/* Section 2: Overview + Stepped Architectural Hover Cards            */
/* ------------------------------------------------------------------ */

function LoyaltyOverviewSection({ isLight }: { isLight: boolean }) {
  const [hoveredPillar, setHoveredPillar] = useState<number | null>(null);

  return (
    <section
      id="overview"
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        {/* Top Editorial Banner */}
        <div
          className="rounded-[18px] border border-[#e22b35]/30 p-7 sm:p-11 text-white relative overflow-hidden"
          style={{
            background:
              "linear-gradient(130deg, #160408 0%, #3a0711 52%, #7c081f 100%)",
          }}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2
                className="text-[clamp(1.9rem,3.4vw,2.9rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                What are Blockchain Loyalty Rewards?
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[16px] leading-[1.68] text-white/85">
                Most loyalty points are basically monopoly money — locked to one
                brand, with confusing terms, and a habit of quietly expiring
                before you use them. Blockchain loyalty rewards are different.
                When a brand issues tokens on MST Blockchain, those tokens
                belong to you just like cash in a wallet. You can spend them,
                transfer them, or stack them across multiple partner brands. The
                rules are written in smart contracts — code that cannot be
                changed secretly by the brand after the fact.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {HERO_TELEMETRY.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[12px] border border-white/15 bg-black/35 p-4"
                >
                  <div
                    className="text-[22px] sm:text-[26px] font-black text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {item.value}
                  </div>
                  <div className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-white/70">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 3 Hover-Interactive Architectural Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CORE_PILLARS.map((pillar, idx) => {
            const active = hoveredPillar === idx;
            return (
              <div
                key={pillar.no}
                onMouseEnter={() => setHoveredPillar(idx)}
                onMouseLeave={() => setHoveredPillar(null)}
                className={`relative overflow-hidden rounded-[18px] border transition-all duration-300 flex flex-col justify-between ${
                  active
                    ? "border-[#e22b35] text-white shadow-[0_18px_42px_rgba(226,43,53,0.16)] dark:shadow-none -translate-y-0.5"
                    : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] text-[#131314] dark:text-white"
                }`}
                style={
                  active
                    ? {
                        background:
                          "linear-gradient(150deg, #1b0509 0%, #3d0711 54%, #7d081e 100%)",
                      }
                    : undefined
                }
              >
                <div
                  className={`flex items-center justify-between px-7 py-5 border-b ${
                    active
                      ? "border-white/15 bg-black/25"
                      : "border-[#131314]/8 dark:border-white/[0.08] bg-white dark:bg-[#0b0d13]"
                  }`}
                >
                  <span
                    className={`text-[28px] font-black leading-none tracking-[-0.04em] ${
                      active ? "text-white" : "text-[#e22b35]"
                    }`}
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {pillar.no}
                  </span>
                  <LoyaltyPillarSvg id={pillar.id} active={active} />
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className={`text-[21px] font-bold leading-[1.2] tracking-[-0.015em] ${
                        active ? "text-white" : "text-[#131314] dark:text-white"
                      }`}
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`mt-3 text-[14.5px] leading-[1.68] ${
                        active
                          ? "text-white/85"
                          : "text-[#4B5563] dark:text-white/65"
                      }`}
                    >
                      {pillar.body}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between pt-4 border-t border-current/10">
                    <span
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        active ? "w-14 bg-white" : "w-6 bg-[#e22b35]/40"
                      }`}
                    />
                    <span
                      className={`h-2 w-2 rounded-full ${
                        active ? "bg-[#ff8a93]" : "bg-[#e22b35]"
                      }`}
                    />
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
/* Section 3: Comparison Matrix (Creative Non-Table Hover Layout)     */
/* ------------------------------------------------------------------ */

function ComparisonSection() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  return (
    <section
      id="comparison"
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#F5F7FA] dark:bg-[#000000] py-16 sm:py-24"
    >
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

        {/* Desktop Column Headers */}
        <div className="hidden lg:grid lg:grid-cols-11 lg:items-center gap-4 mt-10 mb-4">
          <div className="lg:col-span-5 flex items-center gap-2.5 px-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/55">
            <span className="flex h-6 w-6 items-center justify-center rounded-[6px] border border-[#131314]/15 dark:border-white/15 bg-white dark:bg-white/[0.06]">
              <X className="h-3.5 w-3.5" />
            </span>
            Traditional / Web2 Approach
          </div>
          <div className="lg:col-span-1" />
          <div className="lg:col-span-5 flex items-center gap-2.5 px-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#e22b35]">
            <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#e22b35] text-white">
              <Check className="h-3.5 w-3.5" />
            </span>
            MST Blockchain Specific Advantage
          </div>
        </div>

        {/* 4 Hover-Synced Twin Transformation Rows (Zero HTML Table) */}
        <div className="mt-8 lg:mt-0 space-y-4">
          {COMPARISON_ROWS.map((row, idx) => {
            const active = hoveredRow === idx;
            return (
              <div
                key={row.no}
                onMouseEnter={() => setHoveredRow(idx)}
                onMouseLeave={() => setHoveredRow(null)}
                className="grid grid-cols-1 gap-3 lg:grid-cols-11 lg:items-stretch lg:gap-4"
              >
                {/* Web2 Chamber */}
                <div
                  className={`lg:col-span-5 rounded-[16px] border p-5 sm:p-6 flex items-start gap-3.5 transition-all duration-250 ${
                    active
                      ? "border-[#131314]/30 dark:border-white/30 bg-white dark:bg-[#0e1118]"
                      : "border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#07080b]"
                  }`}
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] border border-[#131314]/12 dark:border-white/12 bg-[#EFEFEE] dark:bg-white/[0.05] text-[#6B7280] dark:text-white/60">
                    <X className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="lg:hidden block mb-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#6B7280] dark:text-white/50">
                      Traditional / Web2 Approach
                    </span>
                    <p className="text-[15px] sm:text-[15.5px] leading-[1.6] text-[#4B5563] dark:text-white/75">
                      {row.web2}
                    </p>
                  </div>
                </div>

                {/* Center Bridge */}
                <div className="hidden lg:flex lg:col-span-1 items-center justify-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-250 ${
                      active
                        ? "border-[#e22b35] bg-[#e22b35] text-white scale-110 shadow-[0_0_20px_rgba(226,43,53,0.45)]"
                        : "border-[#e22b35]/35 bg-white dark:bg-[#0b0d12] text-[#e22b35]"
                    }`}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>

                {/* MST Advantage Chamber */}
                <div
                  className={`lg:col-span-5 rounded-[16px] border p-5 sm:p-6 flex items-start gap-3.5 transition-all duration-250 ${
                    active
                      ? "border-[#e22b35] text-white shadow-[0_14px_36px_rgba(226,43,53,0.2)] dark:shadow-none"
                      : "border-[#e22b35]/30 bg-white dark:bg-[#0b0d13] text-[#131314] dark:text-white"
                  }`}
                  style={
                    active
                      ? {
                          background:
                            "linear-gradient(148deg, #1b0509 0%, #3d0711 54%, #7d081e 100%)",
                        }
                      : undefined
                  }
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] transition-colors ${
                      active
                        ? "bg-white text-[#e22b35]"
                        : "bg-[#e22b35] text-white"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span
                      className={`lg:hidden block mb-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] ${
                        active ? "text-[#ff9aa2]" : "text-[#e22b35]"
                      }`}
                    >
                      MST Blockchain Specific Advantage
                    </span>
                    <p
                      className={`text-[15.5px] sm:text-[16.5px] font-semibold leading-[1.55] ${
                        active ? "text-white" : "text-[#131314] dark:text-white"
                      }`}
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {row.mst}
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
/* Section 4: Problem & Solution Visual (Signal-Bridged Dual Stage)   */
/* ------------------------------------------------------------------ */

function ProblemAndSolutionSection() {
  return (
    <section
      id="problem-solution"
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
    >
      <style>{`
        @keyframes lr-pulse-line {
          from { stroke-dashoffset: 20; }
          to   { stroke-dashoffset: -100; }
        }
        .lr-pulse-stroke {
          stroke-dasharray: 20 100;
          animation: lr-pulse-line 2.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .lr-pulse-stroke { animation: none; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-11 lg:items-stretch">
          {/* Left: The Problem */}
          <div className="lg:col-span-5 rounded-[20px] border border-[#131314]/12 dark:border-white/12 bg-[#F8F9FA] dark:bg-[#07080b] p-7 sm:p-11 flex flex-col justify-between transition-colors hover:border-[#e22b35]/45">
            <div>
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#131314]/10 dark:border-white/10">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/55">
                  <ShieldAlert className="h-4 w-4 text-[#e22b35]" />
                  THE PROBLEM
                </div>
                <svg width="72" height="24" viewBox="0 0 72 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="7" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.3" />
                  <path d="M23 12h24" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 3" strokeWidth="1.3" />
                  <path d="M55 7l10 10M65 7L55 17" stroke="#e22b35" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>

              <h2
                className="mt-6 text-[clamp(1.6rem,2.5vw,2.25rem)] font-black uppercase leading-[1.06] tracking-[-0.02em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                The Problem: Nobody Actually Uses Their Loyalty Points
              </h2>

              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#4B5563] dark:text-white/65">
                Research consistently shows that billions of loyalty points
                expire unused every single year. Customers find redemption
                options too limited, conditions too complicated, or points too
                small to bother with. Brands spend significant money running
                programmes that generate almost no genuine loyalty. The existing
                system benefits neither the customer nor the business in any
                meaningful way.
              </p>
            </div>
          </div>

          {/* Center Signal Bridge */}
          <div className="lg:col-span-1 flex items-center justify-center py-1 lg:py-0">
            <svg
              width="64"
              height="32"
              viewBox="0 0 64 32"
              fill="none"
              className="rotate-90 lg:rotate-0"
              aria-hidden="true"
            >
              <line
                x1="4"
                y1="16"
                x2="60"
                y2="16"
                stroke="#e22b35"
                strokeOpacity="0.28"
                strokeWidth="2"
              />
              <line
                x1="4"
                y1="16"
                x2="60"
                y2="16"
                pathLength="100"
                stroke="#e22b35"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="lr-pulse-stroke"
              />
              <circle cx="56" cy="16" r="4" fill="#e22b35" />
            </svg>
          </div>

          {/* Right: How MST Fixes It */}
          <div
            className="lg:col-span-5 rounded-[20px] border border-[#e22b35]/40 p-7 sm:p-11 text-white flex flex-col justify-between"
            style={{
              background:
                "linear-gradient(155deg, #1b0509 0%, #3d0711 50%, #7d081e 100%)",
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-white/15">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">
                  <ShieldCheck className="h-4 w-4 text-white" />
                  HOW MST FIXES IT
                </div>
                <svg width="72" height="24" viewBox="0 0 72 24" fill="none" aria-hidden="true">
                  <rect x="6" y="6" width="16" height="12" rx="3" stroke="#ffffff" strokeWidth="1.4" fill="rgba(226,43,53,0.4)" />
                  <line x1="26" y1="12" x2="50" y2="12" stroke="#ff8a93" strokeWidth="1.5" />
                  <circle cx="60" cy="12" r="7" stroke="#ffffff" strokeWidth="1.4" fill="rgba(226,43,53,0.4)" />
                  <path d="M57 12l2 2 4-4" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <h2
                className="mt-6 text-[clamp(1.6rem,2.5vw,2.25rem)] font-black uppercase leading-[1.06] tracking-[-0.02em] text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                How MST Fixes It
              </h2>

              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-white/85">
                On MST Blockchain, loyalty tokens are real digital assets — not
                points in a database that a brand controls. Customers earn them
                through purchases or engagement, and they sit in a wallet that
                belongs to the customer. Redemption options can span multiple
                partner brands. Earn conditions and expiry rules are written
                into smart contracts — the brand cannot change them
                retroactively. Customers can even transfer tokens to friends or
                family.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 5: What Makes MST the Right Blockchain for This            */
/* ------------------------------------------------------------------ */

function ProtocolStackSection({ isLight }: { isLight: boolean }) {
  const [hoveredProto, setHoveredProto] = useState<number | null>(null);

  return (
    <section
      id="protocols"
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#F5F7FA] dark:bg-[#000000] py-16 sm:py-24"
      style={{
        backgroundImage: isLight
          ? "linear-gradient(to right, rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.035) 1px, transparent 1px)"
          : "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="max-w-[780px]">
          <h2
            className="text-[clamp(1.9rem,3.5vw,3rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="text-[#131314] dark:text-white">
              What Makes MST{" "}
            </span>
            <span className="text-[#e22b35]">
              the Right Blockchain for This
            </span>
          </h2>
          <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#4B5563] dark:text-white/65">
            MST Blockchain is designed for real-world applications through
            purpose-built protocols that simplify onboarding, improve
            transparency, and bridge traditional systems with decentralized
            infrastructure.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PROTOCOL_CARDS.map((card, idx) => {
            const active = hoveredProto === idx;
            return (
              <div
                key={card.id}
                onMouseEnter={() => setHoveredProto(idx)}
                onMouseLeave={() => setHoveredProto(null)}
                className={`relative overflow-hidden rounded-[18px] border transition-all duration-300 flex flex-col justify-between ${
                  active
                    ? "border-[#e22b35] text-white shadow-[0_18px_42px_rgba(226,43,53,0.16)] dark:shadow-none -translate-y-0.5"
                    : "border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#07080b] text-[#131314] dark:text-white"
                }`}
                style={
                  active
                    ? {
                        background:
                          "linear-gradient(150deg, #1b0509 0%, #3d0711 54%, #7d081e 100%)",
                      }
                    : undefined
                }
              >
                <div
                  className={`flex items-center justify-between px-7 py-5 border-b ${
                    active
                      ? "border-white/15 bg-black/25"
                      : "border-[#131314]/8 dark:border-white/[0.08] bg-[#F8F9FA] dark:bg-[#0b0d13]"
                  }`}
                >
                  <span
                    className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] ${
                      active ? "text-[#ff9aa2]" : "text-[#e22b35]"
                    }`}
                  >
                    {card.protocol}
                  </span>
                  <LoyaltyProtoSvg id={card.id} active={active} />
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className={`text-[21px] font-bold leading-[1.2] tracking-[-0.015em] ${
                        active ? "text-white" : "text-[#131314] dark:text-white"
                      }`}
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={`mt-3 text-[14.5px] leading-[1.68] ${
                        active
                          ? "text-white/85"
                          : "text-[#4B5563] dark:text-white/65"
                      }`}
                    >
                      {card.body}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between pt-4 border-t border-current/10">
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        active
                          ? "text-white/75"
                          : "text-[#6B7280] dark:text-white/45"
                      }`}
                    >
                      {card.no}
                    </span>
                    <span
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        active ? "w-14 bg-white" : "w-6 bg-[#e22b35]/40"
                      }`}
                    />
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
/* Section 6: Proofs of Concept (Curved Wave Flow)                    */
/* ------------------------------------------------------------------ */

function ProofsOfConceptSection() {
  return (
    <ProofOfConceptFlow
      subtitle="Real-world examples showing how this use case works in practice across different industries and regions."
      ctaLabel="Book a Demo"
      ctaHref="/contact"
      tiles={[
        { label: "Bridge-Key", icon: "wallet" },
        { label: "SARAL", icon: "layers" },
        { label: "USDC.e", icon: "zap" },
        { label: "Partners", icon: "globe" },
        { label: "Rewards", icon: "award" },
      ]}
      cards={[
        {
          no: "01",
          title: "Retail Rewards Programme",
          body: "Tokenized loyalty points earned across retail purchases — redeemable with partner brands and fully tracked on-chain.",
        },
        {
          no: "02",
          title: "Hospitality & Travel Rewards",
          body: "Hotel and airline loyalty tokens with transparent tier structures and cross-partner redemption built into smart contracts.",
        },
        {
          no: "03",
          title: "Community Engagement Tokens",
          body: "Rewards for active community participation, referrals, and contributions — with transparent on-chain leaderboards.",
        },
      ]}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 7: Synchronized Dual-Lane Flows (Hover-Synced)             */
/* ------------------------------------------------------------------ */

function StepByStepFlowsSection() {
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);

  return (
    <section
      id="loyalty-flows"
      className="relative w-full py-16 sm:py-20 lg:py-24"
    >
      <div className="editorial-container">
        {/* Desktop Lane Headers */}
        <div className="hidden lg:grid lg:grid-cols-11 lg:items-center gap-4 mb-6">
          <div className="lg:col-span-5 flex items-center justify-between rounded-[14px] border border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#0B0D12] px-6 py-4">
            <h2
              className="text-[20px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Creator / Issuer Flow
            </h2>
            <span className="rounded-full bg-[#131314] dark:bg-white px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white dark:text-[#131314]">
              Brand
            </span>
          </div>

          <div className="lg:col-span-1 flex items-center justify-center">
            <span className="h-3 w-3 rotate-45 border border-[#e22b35] bg-[#e22b35]/20" />
          </div>

          <div className="lg:col-span-5 flex items-center justify-between rounded-[14px] border border-[#e22b35]/30 bg-white dark:bg-[#0B0D12] px-6 py-4">
            <h2
              className="text-[20px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              User / Verifier Flow
            </h2>
            <span className="rounded-full bg-[#e22b35]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
              Customer
            </span>
          </div>
        </div>

        {/* Mobile Track Titles */}
        <div className="lg:hidden mb-6 flex items-center justify-between gap-3 rounded-[14px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0B0D12] px-5 py-4">
          <h2
            className="text-[17px] font-bold text-[#131314] dark:text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            Creator / Issuer Flow
          </h2>
          <span className="font-mono text-[11px] font-bold text-[#e22b35]">
            ↔
          </span>
          <h2
            className="text-[17px] font-bold text-[#131314] dark:text-white text-right"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            User / Verifier Flow
          </h2>
        </div>

        {/* 5 Paired Stages */}
        <div className="relative space-y-4">
          <span
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute left-1/2 top-6 bottom-6 w-px -translate-x-1/2 bg-gradient-to-b from-[#e22b35]/50 via-[#e22b35]/25 to-transparent"
          />

          {CREATOR_FLOW.map((creatorStep, i) => {
            const verifierStep = VERIFIER_FLOW[i];
            const active = hoveredStage === i;

            return (
              <div
                key={i}
                onMouseEnter={() => setHoveredStage(i)}
                onMouseLeave={() => setHoveredStage(null)}
                className="relative grid grid-cols-1 gap-3 lg:grid-cols-11 lg:items-stretch lg:gap-4"
              >
                {/* Left Lane: Creator / Issuer Step */}
                <div
                  className={`lg:col-span-5 relative overflow-hidden rounded-[16px] border p-5 sm:p-6 transition-all duration-250 flex items-center gap-4 ${
                    active
                      ? "border-[#e22b35] bg-white dark:bg-[#0f1219] shadow-[0_12px_32px_rgba(226,43,53,0.12)] dark:shadow-none"
                      : "border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0B0D12]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-[3px] transition-colors duration-250 ${
                      active ? "bg-[#e22b35]" : "bg-[#131314]/15 dark:bg-white/15"
                    }`}
                  />
                  <div className="pl-2 min-w-0 flex-1">
                    <div className="lg:hidden mb-1.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#6B7280] dark:text-white/50">
                      Creator / Issuer Flow · 0{i + 1}
                    </div>
                    <p
                      className={`text-[14.5px] leading-relaxed transition-colors duration-200 ${
                        active
                          ? "font-medium text-[#131314] dark:text-white"
                          : "text-[#4B5563] dark:text-white/70"
                      }`}
                    >
                      {creatorStep}
                    </p>
                  </div>
                </div>

                {/* Center Spine Checkpoint Node */}
                <div className="hidden lg:flex lg:col-span-1 items-center justify-center relative">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-1/2 h-px transition-colors duration-250 ${
                      active ? "bg-[#e22b35]" : "bg-[#131314]/15 dark:bg-white/15"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 right-0 h-px transition-colors duration-250 ${
                      active ? "bg-[#e22b35]" : "bg-[#131314]/15 dark:bg-white/15"
                    }`}
                  />
                  <span
                    className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-[10px] border font-mono text-[11.5px] font-bold transition-all duration-250 ${
                      active
                        ? "border-[#e22b35] bg-[#e22b35] text-white scale-105 shadow-[0_0_20px_rgba(226,43,53,0.45)]"
                        : "border-[#131314]/15 dark:border-white/15 bg-[#EFEFEE] dark:bg-[#07080b] text-[#131314] dark:text-white"
                    }`}
                  >
                    0{i + 1}
                  </span>
                </div>

                {/* Right Lane: User / Verifier Step */}
                <div
                  className={`lg:col-span-5 relative overflow-hidden rounded-[16px] border p-5 sm:p-6 transition-all duration-250 flex items-center gap-4 ${
                    active
                      ? "border-[#e22b35] text-white shadow-[0_14px_36px_rgba(226,43,53,0.18)] dark:shadow-none"
                      : "border-[#131314]/10 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b]"
                  }`}
                  style={
                    active
                      ? {
                          background:
                            "linear-gradient(148deg, #1b0509 0%, #3d0711 54%, #7d081e 100%)",
                        }
                      : undefined
                  }
                >
                  <span
                    aria-hidden="true"
                    className={`hidden lg:block absolute right-0 top-0 bottom-0 w-[3px] transition-colors duration-250 ${
                      active ? "bg-white" : "bg-[#e22b35]/35"
                    }`}
                  />
                  <div className="pr-2 min-w-0 flex-1">
                    <div
                      className={`lg:hidden mb-1.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] ${
                        active ? "text-[#ff9aa2]" : "text-[#e22b35]"
                      }`}
                    >
                      User / Verifier Flow · 0{i + 1}
                    </div>
                    <p
                      className={`text-[14.5px] leading-relaxed transition-colors duration-200 ${
                        active
                          ? "font-medium text-white"
                          : "text-[#4B5563] dark:text-white/70"
                      }`}
                    >
                      {verifierStep}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4-Column Summary Strip */}
        <dl className="mt-8 grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-[18px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0B0D12] divide-[#131314]/10 dark:divide-white/10">
          {SUMMARY_METRICS.map((m, i) => (
            <div
              key={m.label}
              className={`flex flex-col-reverse gap-1.5 p-5 sm:p-6 ${
                i % 2 === 1 ? "border-l" : ""
              } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l" : ""
              } border-[#131314]/10 dark:border-white/10 ${
                m.accent ? "bg-[#e22b35]/[0.06]" : ""
              }`}
            >
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6B7280] dark:text-white/50">
                {m.label}
              </dt>
              <dd
                className={`text-[22px] sm:text-[28px] font-black tracking-[-0.02em] ${
                  m.accent ? "text-[#e22b35]" : "text-[#131314] dark:text-white"
                }`}
                style={{ fontFamily: DISPLAY_FONT }}
              >
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page Entry                                                         */
/* ------------------------------------------------------------------ */

export default function LoyaltyRewardsPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      <LoyaltyHeroSection isLight={isLight} />
      <LoyaltyOverviewSection isLight={isLight} />
      <ComparisonSection />
      <ProblemAndSolutionSection />
      <ProtocolStackSection isLight={isLight} />
      <ProofsOfConceptSection />
      <StepByStepFlowsSection />

      <ReadyToBuildSection
        headingTop="See How MST Transforms"
        headingBottom="Loyalty & Rewards"
        description="Tokenized rewards with real value, cross-brand redemption, and transparent on-chain rules."
        primaryCta={{ label: "Contact Our Experts", href: "/contact" }}
        secondaryCta={null}
        ariaLabel="See How MST Transforms Loyalty & Rewards"
        className="pt-12 sm:pt-16 lg:pt-20"
      />

      <NewsletterSection />
    </main>
  );
}
