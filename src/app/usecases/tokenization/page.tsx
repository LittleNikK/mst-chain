"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  ShieldCheck,
  Coins,
  Landmark,
  ArrowUpRight,
  X,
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
    label: "GLOBAL REAL ESTATE MARKET VALUE",
    value: "$326T",
    unit: "SAVILLS WORLD RESEARCH 2024",
    accentBg: false,
  },
  {
    label: "TOKENIZED ASSET MARKET BY 2030",
    value: "$4T",
    unit: "GRAND VIEW RESEARCH",
    accentBg: false,
  },
  {
    label: "PROPERTY TRANSACTIONS HAVE TITLE ISSUES",
    value: "43%",
    unit: "ALTA 2024 SURVEY",
    accentBg: false,
  },
  {
    label: "REDUCTION IN SETTLEMENT TIME VIA BLOCKCHAIN",
    value: "92%",
    unit: "WORLD ECONOMIC FORUM",
    accentBg: true,
  },
];

/* ------------------------------------------------------------------ */
/* Core Value Pillars (Crimson flip cards matching Payments aesthetic) */
/* ------------------------------------------------------------------ */

type PillarShape = "rosette" | "squares" | "rings";

interface PillarCardData {
  no: string;
  tag: string;
  title: string;
  backTitle: string;
  body: string;
  shape: PillarShape;
}

const PILLAR_CARDS: PillarCardData[] = [
  {
    no: "01",
    tag: "ACCESSIBILITY · ₹1,000+",
    title: "Fractional Ownership, Any Amount",
    backTitle: "Removes the ₹50 lakh minimum barrier.",
    body: "Any investor can hold a fractional stake in premium real estate — verified, liquid, and tradeable on-chain.",
    shape: "rosette",
  },
  {
    no: "02",
    tag: "FORTUNAX CONSENSUS",
    title: "Title Fraud is Structurally Impossible",
    backTitle: "Duplicate titles cannot coexist on MST.",
    body: "The FortunaX consensus mechanism rejects any ownership record inconsistent with the verified chain of title.",
    shape: "squares",
  },
  {
    no: "03",
    tag: "SMART CONTRACT YIELD",
    title: "Automated Rental Distribution",
    backTitle: "Payments on schedule every time.",
    body: "Smart contracts distribute rental income to token holders proportionally and automatically — no property manager, no delay, no errors.",
    shape: "rings",
  },
];

const WIRE = "rgba(255,150,165,0.55)";

function polygonPoints(sides: number, radius: number, rotationDeg: number) {
  const rot = (rotationDeg * Math.PI) / 180;
  return Array.from({ length: sides }, (_, i) => {
    const a = rot + (i / sides) * Math.PI * 2 - Math.PI / 2;
    return `${(Math.cos(a) * radius).toFixed(2)},${(Math.sin(a) * radius).toFixed(2)}`;
  }).join(" ");
}

function WireShape({
  kind,
  reverse,
}: {
  kind: PillarShape;
  reverse?: boolean;
}) {
  let content: React.ReactNode = null;

  if (kind === "rosette") {
    content = (
      <>
        {Array.from({ length: 24 }, (_, i) => (
          <ellipse
            key={i}
            rx="38"
            ry="14"
            transform={`rotate(${(i * 180) / 24})`}
          />
        ))}
        <circle r="14" fill="rgba(60,5,15,0.85)" />
      </>
    );
  } else if (kind === "squares") {
    content = Array.from({ length: 17 }, (_, i) => (
      <polygon
        key={i}
        points={polygonPoints(4, 40 * Math.pow(0.88, i), i * 9 + 45)}
      />
    ));
  } else {
    content = (
      <>
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={+(Math.cos(a) * 16).toFixed(3)}
              cy={+(Math.sin(a) * 16).toFixed(3)}
              r="20"
            />
          );
        })}
        <circle r="7" fill="rgba(60,5,15,0.9)" />
      </>
    );
  }

  return (
    <svg
      viewBox="-50 -50 100 100"
      width="88"
      height="88"
      aria-hidden="true"
      fill="none"
      stroke={WIRE}
      strokeWidth="0.35"
      className="rwa-wire"
      style={{ animationDirection: reverse ? "reverse" : "normal" }}
    >
      {content}
    </svg>
  );
}

function PillarFlipCard({
  card,
  index,
  active,
  setActive,
}: {
  card: PillarCardData;
  index: number;
  active: number | null;
  setActive: React.Dispatch<React.SetStateAction<number | null>>;
}) {
  const flipped = active === index;

  return (
    <div
      className="relative h-[310px] sm:h-[304px] cursor-pointer"
      style={{ perspective: "1400px" }}
      onMouseEnter={() => setActive(index)}
      onMouseLeave={() => setActive(null)}
      onFocus={() => setActive(index)}
      onBlur={() => setActive(null)}
      onClick={() => setActive(flipped ? null : index)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActive(flipped ? null : index);
        }
      }}
      aria-pressed={flipped}
    >
      <div
        className="relative h-full w-full"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          transition: "transform 0.85s cubic-bezier(0.22, 0.8, 0.25, 1)",
        }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[16px] border border-[#d6173a]/30 p-6"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            background:
              "linear-gradient(158deg, #2a050b 0%, #4a0714 35%, #7a0620 72%, #92061f 100%)",
          }}
        >
          <div className="flex flex-1 items-center justify-center sm:pt-3">
            <WireShape kind={card.shape} reverse={index % 2 === 1} />
          </div>
          <div>
            <span className="block font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-white/60">
              {card.no} · {card.tag}
            </span>
            <h3
              className="mt-2 text-[20px] font-bold leading-[1.15] tracking-[-0.02em] text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              {card.title}
            </h3>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-[16px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#0a0b0f] p-6 shadow-[0_12px_32px_rgba(15,23,42,0.08)] dark:shadow-none"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <span className="block font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#e0173b]">
            {card.no} · {card.tag}
          </span>
          <h3
            className="mt-3 text-[19px] font-bold leading-[1.2] tracking-[-0.02em] text-[#131314] dark:text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {card.backTitle}
          </h3>
          <p className="mt-3 text-[13.5px] leading-[1.6] text-[#4B5563] dark:text-white/60">
            {card.body}
          </p>

          <Link
            href="/contact"
            tabIndex={flipped ? 0 : -1}
            onClick={(e) => e.stopPropagation()}
            className="mt-auto inline-flex w-fit items-center gap-3 rounded-[8px] bg-[#131314] dark:bg-white py-1 pl-3 pr-1 text-[11.5px] font-medium text-white dark:text-[#0a0b0f] shadow-[0_0_0_1px_rgba(19,19,20,0.18)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.4)] transition-transform hover:scale-[1.03]"
          >
            Talk to an expert
            <span className="flex h-[22px] w-[22px] items-center justify-center rounded-[6px] bg-[#d6173a] text-white">
              <ArrowUpRight className="h-3 w-3" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Comparison Data                                                     */
/* ------------------------------------------------------------------ */

const COMPARISON_ROWS = [
  {
    category: "CAPITAL ACCESS",
    traditional:
      "Minimum property investment starts at ₹50L+ — most Indians are excluded entirely",
    mst: "Tokenization allows ₹1,000 fractional investments — any Indian can participate",
  },
  {
    category: "TITLE VERIFICATION",
    traditional:
      "Title searches take 7–15 days and still miss historical fraud in many registries",
    mst: "Instant on-chain ownership verification — complete 100-year history in one lookup",
  },
  {
    category: "YIELD PAYOUTS",
    traditional:
      "Rental income distribution requires property managers, accountants, and bank transfers",
    mst: "Smart contracts distribute rental income automatically to every token holder on schedule",
  },
  {
    category: "ASSET SETTLEMENT",
    traditional:
      "Property sales take 45–90 days of paperwork, lawyers, and stamp duty complexity",
    mst: "On-chain transfer of property tokens executes in minutes with transparent fee structure",
  },
];

/* ------------------------------------------------------------------ */
/* Case Study Walkthrough Data                                         */
/* ------------------------------------------------------------------ */

const ISSUER_STEPS = [
  {
    step: "01",
    title: "Issuer: Step 1",
    body: "Real estate asset is registered, legally verified, and tokenized through the MST platform via SARAL Protocol",
  },
  {
    step: "02",
    title: "Issuer: Step 2",
    body: "FortunaX consensus anchors the ownership record permanently — no duplicate title can be created",
  },
  {
    step: "03",
    title: "Issuer: Step 3",
    body: "Smart contract defines fractional ownership, income distribution schedule, and governance rights",
  },
  {
    step: "04",
    title: "Issuer: Step 4",
    body: "Tokens issued to investors at any fraction size — recorded on-chain at moment of transfer",
  },
  {
    step: "05",
    title: "Issuer: Step 5",
    body: "All subsequent transfers, income events, and governance decisions logged permanently on MST",
  },
];

const USER_STEPS = [
  {
    step: "01",
    title: "User: Step 1",
    body: "Investor accesses property token in their Bridge-Key Wallet or MST investor portal",
  },
  {
    step: "02",
    title: "User: Step 2",
    body: "Views fractional stake, co-investor count, rental yield history, and upcoming distributions",
  },
  {
    step: "03",
    title: "User: Step 3",
    body: "Scans property title QR to verify legal document authenticity against blockchain record",
  },
  {
    step: "04",
    title: "User: Step 4",
    body: "Checks complete on-chain ownership history — every transfer since tokenization visible",
  },
  {
    step: "05",
    title: "User: Step 5",
    body: "Receives USDC.e rental distributions automatically at scheduled intervals via smart contract",
  },
];

const WALKTHROUGH_STATS = [
  { label: "MARKET BEING DISRUPTED", value: "$326T" },
  { label: "FRAUD-PROOF TITLE", value: "100%" },
  { label: "SETTLEMENT TIME", value: "Minutes" },
  { label: "MINIMUM INVESTMENT", value: "Any ₹" },
];

const FAQ_ITEMS = [
  {
    qNo: "Q1",
    question: "What is real estate tokenization?",
    answer:
      "Real estate tokenization converts property ownership or assets into digital tokens recorded on a blockchain.",
  },
  {
    qNo: "Q2",
    question: "How does real estate tokenization work?",
    answer:
      "A property is legally verified and tokenized via MST's SARAL Protocol, permanently anchored under FortunaX consensus, and governed by smart contracts that divide ownership into fractional shares and distribute rental income automatically.",
  },
  {
    qNo: "Q3",
    question: "What are the benefits of real estate tokenization?",
    answer:
      "It lowers entry barriers from ₹50L+ down to ₹1,000 fractional shares, compresses 7–15 day title searches into instant 100-year history lookups, automates scheduled USDC.e rental payouts, and settles transfers in minutes instead of 45–90 days.",
  },
  {
    qNo: "Q4",
    question: "Can real estate be tokenized on a blockchain?",
    answer:
      "Yes. MST Blockchain supports compliant tokenization across commercial properties, residential crowdfunding developments, and immutable land title registries with full transfer and governance tracking.",
  },
  {
    qNo: "Q5",
    question: "Is real estate tokenization secure?",
    answer:
      "Yes. FortunaX consensus structurally rejects duplicate or conflicting title records, Klethesia Protocol protects investor KYC privacy off-chain with public cryptographic proofs, and decentralized fractional nodes prevent single-entity control.",
  },
];

/* ------------------------------------------------------------------ */
/* Hero Halftone Wave (matches Payments page background aesthetic)     */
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
/* Section 2: What is Tokenized Real Estate on MST?                    */
/* ------------------------------------------------------------------ */

function OverviewAndPillarsSection({ isLight }: { isLight: boolean }) {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section
      id="overview"
      className="relative w-full overflow-hidden border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 text-[#131314] dark:text-white sm:py-24"
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      <style>{`
        @keyframes rwa-spin { to { transform: rotate(360deg); } }
        .rwa-wire { animation: rwa-spin 48s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .rwa-wire { animation: none; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
              TOKENIZED REAL ESTATE
            </span>
            <h2
              className="mt-3 text-[clamp(2rem,3.5vw,3.1rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="text-[#131314] dark:text-white">
                What is Tokenized{" "}
              </span>
              <span className="text-[#e22b35]">Real Estate on MST?</span>
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#4B5563] dark:text-white/65">
              Tokenizing real estate means turning a physical property into
              digital tokens on MST blockchain. Think of it like dividing a
              building into thousands of digital shares — each representing real,
              verifiable ownership. Anyone can buy a fraction, whether that&apos;s
              worth ₹1,000 or ₹1 crore. Ownership is permanently recorded and
              cannot be disputed, forged, or manipulated. Property transfers that
              used to take weeks of paperwork happen in minutes.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLAR_CARDS.map((card, i) => (
            <PillarFlipCard
              key={card.no}
              card={card}
              index={i}
              active={activeCard}
              setActive={setActiveCard}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 3: Why Build This on MST, Not the Traditional Way?          */
/* ------------------------------------------------------------------ */

function ComparisonSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = COMPARISON_ROWS[activeIdx];

  return (
    <section
      id="comparison"
      className="relative w-full overflow-hidden border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 text-[#131314] dark:text-white sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[760px]">
            <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
              PARADIGM SHIFT
            </span>
            <h2
              className="mt-3 text-[clamp(1.9rem,3.4vw,3rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="text-[#131314] dark:text-white">
                Why Build This on MST,{" "}
              </span>
              <span className="text-[#e22b35]">Not the Traditional Way?</span>
            </h2>
            <p className="mt-4 max-w-[600px] text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4B5563] dark:text-white/60">
              Solutions like this exist in Web2 today. Here is exactly why MST
              blockchain changes the outcome — and why MST specifically is the
              right choice.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-1.5 rounded-[10px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-1">
            {COMPARISON_ROWS.map((row, idx) => (
              <button
                key={row.category}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-[7px] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                  activeIdx === idx
                    ? "bg-[#e22b35] text-white"
                    : "text-[#4B5563] dark:text-white/60 hover:text-[#131314] dark:hover:text-white"
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Split Delta Stage */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Selector Rail */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {COMPARISON_ROWS.map((row, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={row.category}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`group relative overflow-hidden rounded-[14px] border p-5 text-left transition-all cursor-pointer ${
                    selected
                      ? "border-[#e22b35] bg-white dark:bg-[#0d0f15] shadow-[0_10px_28px_rgba(226,43,53,0.10)] dark:shadow-none"
                      : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] hover:border-[#e22b35]/40"
                  }`}
                >
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1 bg-[#e22b35] transition-transform duration-300 origin-top ${
                      selected ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                  <div className="flex items-center justify-between pl-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#e22b35]">
                      0{idx + 1} · {row.category}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        selected
                          ? "bg-[#e22b35] scale-125"
                          : "bg-[#131314]/15 dark:bg-white/15"
                      }`}
                    />
                  </div>
                  <p className="mt-2 pl-2 text-[13.5px] font-medium leading-[1.5] text-[#131314] dark:text-white/85 line-clamp-2">
                    {row.mst}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Animated Contrast Stage */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Web2 Bottleneck Card */}
            <div className="rounded-[16px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7280] dark:text-white/50">
                  <span className="flex h-6 w-6 items-center justify-center rounded-[6px] border border-[#131314]/12 dark:border-white/15 bg-white dark:bg-white/[0.04]">
                    <X className="h-3.5 w-3.5" />
                  </span>
                  Traditional / Web2 Approach
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/40">
                  {active.category}
                </span>
              </div>

              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.6] text-[#4B5563] dark:text-white/70">
                {active.traditional}
              </p>

              {/* Animated Bottleneck Progress Bar */}
              <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-[#131314]/10 dark:bg-white/10">
                <div
                  key={`web2-${activeIdx}`}
                  className="h-full rounded-full bg-[#6B7280]/55 dark:bg-white/30 transition-all duration-700"
                  style={{ width: `${88 - activeIdx * 6}%` }}
                />
              </div>
            </div>

            {/* MST Advantage Card */}
            <div
              className="relative overflow-hidden rounded-[16px] border border-[#e22b35]/40 p-6 sm:p-8 text-white flex-1 flex flex-col justify-between"
              style={{
                background:
                  "linear-gradient(148deg, #1b0509 0%, #3d0711 52%, #82081e 100%)",
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white/85">
                    <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#e22b35] text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    MST Blockchain Specific Advantage
                  </span>
                  <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                </div>

                <p
                  className="mt-4 text-[17px] sm:text-[20px] font-bold leading-[1.55] text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {active.mst}
                </p>
              </div>

              {/* Animated Velocity Sweep Bar */}
              <div className="mt-6">
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    key={`mst-${activeIdx}`}
                    className="h-full rounded-full bg-white transition-all duration-700"
                    style={{ width: "100%" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 4: The Problem & How MST Specifically Solves It             */
/* ------------------------------------------------------------------ */

function ProblemSolutionSection({ isLight }: { isLight: boolean }) {
  return (
    <section
      id="problem-solution"
      className="relative w-full overflow-hidden border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 text-[#131314] dark:text-white sm:py-24"
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* The Problem */}
          <div className="lg:col-span-6 rounded-[16px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-7 sm:p-9 flex flex-col justify-between shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/50">
                  01 · THE PROBLEM
                </span>
                <span className="rounded-full border border-[#131314]/12 dark:border-white/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#e22b35]">
                  $13B ANNUAL LOSS
                </span>
              </div>

              <h3
                className="mt-5 text-[clamp(1.5rem,2.4vw,2.1rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                India&apos;s Real Estate Market Has a Trust and Access Crisis
              </h3>

              <p className="mt-4 text-[14.5px] leading-[1.68] text-[#4B5563] dark:text-white/60">
                Property transactions involve mountains of paperwork, expensive
                legal fees, and long waiting periods. Most Indians are
                completely locked out as investors. Land records in many states
                are still paper-based — duplicate titles, forged deeds, and
                ownership disputes drain courts and families alike. The World
                Bank estimates India loses $13 billion annually to land
                disputes.
              </p>
            </div>

            {/* Visual Signal Strip */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#131314]/10 dark:border-white/10 pt-5">
              <div>
                <span className="block font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/45">
                  BARRIER
                </span>
                <span
                  className="mt-1 block text-[17px] font-bold text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  ₹50L+
                </span>
              </div>
              <div>
                <span className="block font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/45">
                  RECORDS
                </span>
                <span
                  className="mt-1 block text-[17px] font-bold text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  Paper-Based
                </span>
              </div>
              <div>
                <span className="block font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/45">
                  SETTLEMENT
                </span>
                <span
                  className="mt-1 block text-[17px] font-bold text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  45–90 Days
                </span>
              </div>
            </div>
          </div>

          {/* How MST Specifically Solves It */}
          <div
            className="lg:col-span-6 relative overflow-hidden rounded-[16px] border border-[#e22b35]/35 p-7 sm:p-9 flex flex-col justify-between text-white"
            style={{
              background:
                "linear-gradient(155deg, #1b0509 0%, #3a0710 42%, #68081b 80%, #86081e 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#e22b35]/30 blur-3xl"
            />
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
                  02 · THE MST SOLUTION
                </span>
                <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
                  LAYER-1 INFRASTRUCTURE
                </span>
              </div>

              <h3
                className="mt-5 text-[clamp(1.5rem,2.4vw,2.1rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                How MST Specifically Solves It
              </h3>

              <p className="mt-4 text-[14.5px] leading-[1.68] text-white/80">
                MST&apos;s FortunaX consensus makes duplicate titles technically
                impossible — the chain only accepts ownership records consistent
                with the existing verified history. USDC.e stablecoin means
                rental distributions are stable in value — not subject to crypto
                price swings. Fractional node ownership on MST means even the
                validation of these property records is decentralized and not
                controlled by any single government or corporation.
              </p>
            </div>

            <div className="relative z-10 mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-5">
              <div>
                <span className="block font-mono text-[9.5px] uppercase tracking-[0.1em] text-white/60">
                  CONSENSUS
                </span>
                <span
                  className="mt-1 block text-[17px] font-bold text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  FortunaX
                </span>
              </div>
              <div>
                <span className="block font-mono text-[9.5px] uppercase tracking-[0.1em] text-white/60">
                  PAYOUT RAIL
                </span>
                <span
                  className="mt-1 block text-[17px] font-bold text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  USDC.e
                </span>
              </div>
              <div>
                <span className="block font-mono text-[9.5px] uppercase tracking-[0.1em] text-white/60">
                  VALIDATION
                </span>
                <span
                  className="mt-1 block text-[17px] font-bold text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  Fractional Nodes
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 5: What Makes MST the Right Blockchain (Bento Grid)         */
/* ------------------------------------------------------------------ */

function ProtocolArchitectureSection({ isLight }: { isLight: boolean }) {
  return (
    <section
      id="protocols"
      className="relative w-full overflow-hidden border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24 text-[#131314] dark:text-white"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="mx-auto max-w-[760px] text-center">
          <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
            PROTOCOL STACK
          </span>
          <h2
            className="mt-3 text-[clamp(2rem,4vw,3.15rem)] font-black uppercase leading-[0.98] tracking-[-0.025em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="text-[#131314] dark:text-white">
              What Makes MST{" "}
            </span>
            <span className="text-[#e22b35]">The Right Blockchain.</span>
          </h2>
          <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4B5563] dark:text-white/60">
            MST was built specifically for real-world use cases — not adapted
            from DeFi tooling. Here is how MST&apos;s unique protocols give this
            application capabilities no generic blockchain solution can match.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Card 1: FortunaX Consensus */}
          <div className="rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-6 sm:p-7 flex flex-col justify-between min-h-[300px] shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
                  FORTUNAX CONSENSUS
                </span>
                <ShieldCheck className="h-4 w-4 text-[#e22b35]" />
              </div>
              <h3
                className="mt-3 text-[20px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Fraud-Proof Title Chain
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#4B5563] dark:text-white/55">
                FortunaX&apos;s energy-efficient consensus permanently rejects
                duplicate title records. Historical fraudulent titles cannot
                coexist with the verified on-chain record — ever.
              </p>
            </div>

            {/* Chain Integrity Visual */}
            <div
              className="relative mt-6 flex h-[116px] items-center justify-center rounded-[10px]"
              style={{
                backgroundImage: isLight
                  ? "radial-gradient(rgba(15,23,42,0.14) 1px, transparent 1px)"
                  : "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            >
              <svg
                width="240"
                height="86"
                viewBox="0 0 240 86"
                fill="none"
                aria-hidden="true"
              >
                <line
                  x1="34"
                  y1="43"
                  x2="206"
                  y2="43"
                  stroke="#e22b35"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                />
                <path
                  d="M120 43 L162 16"
                  stroke={isLight ? "rgba(15,23,42,0.22)" : "rgba(255,255,255,0.2)"}
                  strokeDasharray="3 3"
                  strokeWidth="1.2"
                />
                <circle
                  cx="162"
                  cy="16"
                  r="6"
                  fill={isLight ? "#EFEFEE" : "#07080b"}
                  stroke="#e22b35"
                  strokeOpacity="0.5"
                />
                <path
                  d="M159.5 13.5 L164.5 18.5 M164.5 13.5 L159.5 18.5"
                  stroke="#e22b35"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                {[34, 88, 142, 206].map((cx, i) => (
                  <g key={cx}>
                    <circle
                      cx={cx}
                      cy="43"
                      r={i === 3 ? "8" : "6"}
                      fill="#e22b35"
                      fillOpacity={i === 3 ? "0.35" : "0.25"}
                    />
                    <circle
                      cx={cx}
                      cy="43"
                      r={i === 3 ? "4" : "3"}
                      fill={isLight ? "#e22b35" : "#ffffff"}
                    />
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Card 2: USDC.e Stablecoin */}
          <div className="rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-6 sm:p-7 flex flex-col justify-between min-h-[300px] shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
                  USDC.E STABLECOIN
                </span>
                <Coins className="h-4 w-4 text-[#e22b35]" />
              </div>
              <h3
                className="mt-3 text-[20px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Rupee-Stable Distributions
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#4B5563] dark:text-white/55">
                Rental income and property sale proceeds are distributed in
                USDC.e — MST&apos;s hybrid reserve-backed stablecoin — protecting
                investors from crypto volatility on their returns.
              </p>
            </div>

            {/* Crosshair + Glowing USDC.e Chip (signature Payments aesthetic) */}
            <div className="relative mt-6 h-[116px] flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#131314]/15 dark:via-white/15 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-2 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#131314]/15 dark:via-white/15 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute h-20 w-20 rounded-full bg-[#e22b35]/25 dark:bg-[#e22b35]/30 blur-xl"
              />
              <div className="relative flex h-12 px-4 items-center justify-center rounded-[12px] border border-[#ff6b73]/40 bg-gradient-to-br from-[#e22b35] to-[#7c0a15] shadow-[0_0_24px_rgba(226,43,53,0.45)]">
                <span className="font-mono text-[11px] font-bold tracking-[0.04em] text-white">
                  USDC.e
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Klethesia Protocol */}
          <div className="rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-6 sm:p-7 flex flex-col justify-between min-h-[300px] shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
                  KLETHESIA PROTOCOL
                </span>
                <Landmark className="h-4 w-4 text-[#e22b35]" />
              </div>
              <h3
                className="mt-3 text-[20px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Private Investor Identities
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#4B5563] dark:text-white/55">
                Klethesia ensures investor identities remain private while
                ownership records stay fully verifiable. KYC data is kept
                off-chain; only cryptographic proofs are public.
              </p>
            </div>

            {/* Isometric Layered Privacy Proof Visual */}
            <div className="mt-6 flex h-[116px] items-center justify-center gap-6">
              <svg
                width="116"
                height="96"
                viewBox="0 0 116 96"
                fill="none"
                aria-hidden="true"
              >
                {[64, 48, 32].map((yOffset, i) => (
                  <polygon
                    key={yOffset}
                    points={`58,${yOffset - 16} 94,${yOffset} 58,${yOffset + 16} 22,${yOffset}`}
                    fill={isLight ? "#E5E7EB" : "#14161d"}
                    fillOpacity={0.55 + i * 0.14}
                    stroke={
                      isLight
                        ? "rgba(15,23,42,0.14)"
                        : "rgba(255,255,255,0.12)"
                    }
                    strokeWidth="1"
                  />
                ))}
                <polygon
                  points="58,2 94,18 58,34 22,18"
                  fill="#e22b35"
                  stroke="#ff6b73"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
              </svg>
              <div className="space-y-2 text-left">
                <div className="rounded-[6px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-white/[0.04] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#131314] dark:text-white/80">
                  KYC · OFF-CHAIN
                </div>
                <div className="rounded-[6px] border border-[#e22b35]/35 bg-[#e22b35]/10 px-2.5 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#e22b35]">
                  PROOF · PUBLIC
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 6: Proofs of Concept                                        */
/* ------------------------------------------------------------------ */

function ProofsOfConceptSection() {
  return (
    <ProofOfConceptFlow
      subtitle="Real-world applications showing how MST blockchain delivers this use case across different industries and contexts."
      ctaLabel="Book a Demo"
      ctaHref="/contact"
      tiles={[
        { label: "SARAL", icon: "layers" },
        { label: "Land Title", icon: "shield" },
        { label: "FortunaX", icon: "key" },
        { label: "Commercial", icon: "building" },
        { label: "Residential", icon: "globe" },
      ]}
      cards={[
        {
          no: "01",
          title: "Land Title Verification System",
          body: "Property titles anchored on MST — buyers, banks, and legal firms verify authenticity and ownership history in seconds, not days.",
        },
        {
          no: "02",
          title: "Fractional Commercial Real Estate",
          body: "Premium commercial property divided into accessible tokens — with automated rental income distribution to all fractional holders.",
        },
        {
          no: "03",
          title: "Residential Crowdfunding",
          body: "Residential development projects tokenized for community co-investment — transparent on-chain progress tracking and proportional return distribution.",
        },
      ]}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 7: Case Study: End-to-End Walkthrough                       */
/* ------------------------------------------------------------------ */

function WalkthroughSection() {
  return (
    <DualReadingFlows
      id="walkthrough"
      eyebrow="END-TO-END LIFECYCLE"
      titleLead="Case Study: "
      titleAccent="End-to-End Walkthrough."
      leftTitle="Issuer Workflow"
      leftBadge="SARAL + FORTUNAX"
      leftSteps={ISSUER_STEPS.map((s) => ({ title: s.title, body: s.body }))}
      rightTitle="Investor / User Workflow"
      rightBadge="BRIDGE-KEY + USDC.E"
      rightSteps={USER_STEPS.map((s) => ({ title: s.title, body: s.body }))}
      metrics={WALKTHROUGH_STATS}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 8: FAQ Accordion                                            */
/* ------------------------------------------------------------------ */

function FaqSection({ isLight }: { isLight: boolean }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative w-full overflow-hidden border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 text-[#131314] dark:text-white sm:py-24"
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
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
            Everything you need to know about real estate tokenization on MST
            Blockchain.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.qNo}
                className="overflow-hidden rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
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

export default function TokenizationPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      {/* Hero Section */}
      <section className="relative flex flex-col justify-between min-h-[640px] sm:min-h-screen bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-white overflow-hidden pt-24 sm:pt-32">
        <HalftoneCrimsonWave isLight={isLight} />

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-6 py-12 sm:py-20">
          <div className="max-w-[820px] mx-auto">
            <h1
              className="text-[clamp(2.2rem,8.5vw,4.6rem)] font-black uppercase leading-[0.95] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="block text-[#131314] dark:text-white">
                REAL ESTATE
              </span>
              <span className="block text-[#e22b35]">TOKENIZATION.</span>
            </h1>

            <p className="mt-5 max-w-[560px] mx-auto text-[14.5px] sm:text-[16px] leading-[1.6] text-[#4B5563] dark:text-white/75">
              Real estate on MST blockchain — fractional, transparent, and
              permanently verifiable.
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
                <span className="block font-mono text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/50">
                  {item.label}
                </span>
                <div className="mt-1.5 sm:mt-2 flex flex-wrap items-baseline gap-1.5 sm:gap-2">
                  <span
                    className="text-[20px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {item.value}
                  </span>
                  <span className="font-mono text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.08em] text-[#e22b35]">
                    {item.unit}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is Tokenized Real Estate + 3 Core Pillars */}
      <OverviewAndPillarsSection isLight={isLight} />

      {/* Traditional / Web2 vs MST Blockchain Comparison */}
      <ComparisonSection />

      {/* The Problem & How MST Specifically Solves It */}
      <ProblemSolutionSection isLight={isLight} />

      {/* What Makes MST the Right Blockchain (FortunaX, USDC.e, Klethesia) */}
      <ProtocolArchitectureSection isLight={isLight} />

      {/* Proofs of Concept */}
      <ProofsOfConceptSection />

      {/* Case Study: End-to-End Walkthrough */}
      <WalkthroughSection />

      {/* Frequently Asked Questions */}
      <FaqSection isLight={isLight} />

      {/* Bottom CTA */}
      <ReadyToBuildSection
        headingTop="Ready to Tokenize"
        headingBottom="Real Estate on MST?"
        description="Our team will walk you through exactly how MST's protocols — SARAL, WASMify, Klethesia, and FortunaX — deliver fractional property ownership and automated rental distribution."
        primaryCta={{ label: "Contact Our Experts", href: "/contact" }}
        secondaryCta={null}
        ariaLabel="Ready to tokenize real estate on MST"
        className="pt-12 sm:pt-16 lg:pt-20"
      />

      {/* Newsletter Band */}
      <NewsletterSection />
    </main>
  );
}
