"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Radio,
  Satellite,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { ProofOfConceptFlow } from "@/components/sections/ProofOfConceptFlow";
import { DualReadingFlows } from "@/components/sections/DualReadingFlows";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const CARBON_METRICS = [
  { label: "Double-Counting Possible", value: "Zero", accent: false },
  { label: "Retirement Permanence%", value: "100%", accent: false },
  { label: "Lifecycle Visibility", value: "Full", accent: false },
  { label: "Audit Access", value: "Instant", accent: true },
];

const CORE_PILLARS = [
  {
    no: "01",
    title: "No More Double-Counting",
    body: "Once a carbon credit is retired on MST, the record is permanently locked. It cannot be re-used, re-sold, or claimed by any other party — ever.",
  },
  {
    no: "02",
    title: "Verifiable Sustainability Claims",
    body: "Organizations can prove their carbon offset claims by pointing to specific on-chain retirement records — accessible to regulators and the public.",
  },
  {
    no: "03",
    title: "Full Lifecycle Transparency",
    body: "Every credit's journey from issuance through transfer to retirement is permanently visible. Buyers know exactly what they purchased and where it came from.",
  },
];

const CREATOR_STEPS = [
  "Emission reduction activity is verified by an approved third-party auditor",
  "Carbon credits are issued as unique tokens on MST — one token per tonne of verified CO₂ reduction",
  "Issuance details and verification data are permanently anchored on-chain for public access",
  "Credits are transferred between buyers and sellers with every transaction logged immutably",
  "When a credit is retired by an organization, the retirement is permanently locked on-chain and publicly visible",
];

const VERIFIER_STEPS = [
  "Buyer browses available carbon credits with full issuance and verification details on-chain",
  "They purchase credits — transaction recorded on MST with complete provenance from issuance",
  "Credits appear in their organizational sustainability portfolio.",
  "When ready to offset, they initiate retirement — smart contract locks the credit permanently.",
  "Public retirement record is immediately visible on-chain — proof of genuine offset for any audit.",
];

const FAQ_ITEMS = [
  {
    qNo: "Q1",
    question: "What is carbon credit management?",
    answer:
      "Carbon credit management is the process of tracking, verifying, managing, and monitoring carbon credits throughout their lifecycle.",
  },
  {
    qNo: "Q2",
    question: "How does blockchain improve carbon credit management?",
    answer:
      "MST issues each carbon credit as a unique on-chain token representing one tonne of verified CO₂ reduction, logs every transfer immutably, and permanently locks retired credits so they cannot be double-counted or manipulated.",
  },
  {
    qNo: "Q3",
    question: "How can carbon credits be tracked?",
    answer:
      "Every credit's lifecycle — from third-party audited issuance and external satellite or IoT sensor verification via WASMify, through transfers, to permanent on-chain retirement — is recorded publicly on MST.",
  },
  {
    qNo: "Q4",
    question: "Why is carbon credit verification important?",
    answer:
      "Without reliable verification, credits can be double-counted across registries or fail to represent genuine emission reductions. On-chain verification proves to regulators and the public that purchased offsets were genuinely retired.",
  },
  {
    qNo: "Q5",
    question: "Can blockchain improve carbon credit transparency?",
    answer:
      "Yes. MST makes issuance data, verification records, ownership transfers, and permanent retirement proofs publicly auditable with instant access.",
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
/* Section 1: Centered Hero + Metric Strip                              */
/* ------------------------------------------------------------------ */

function CarbonHeroSection({ isLight }: { isLight: boolean }) {
  return (
    <section className="relative flex flex-col justify-between min-h-[640px] sm:min-h-screen bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-white overflow-hidden pt-24 sm:pt-32">
      <HalftoneCrimsonWave isLight={isLight} />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1000px]">
          <h1
            className="text-[clamp(2.2rem,6.5vw,4.55rem)] font-black uppercase leading-[0.95] tracking-[-0.025em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="block text-[#131314] dark:text-white">
              CARBON CREDIT
            </span>
            <span className="block text-[#e22b35]">
              MANAGEMENT SOLUTIONS.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-[580px] text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#4B5563] dark:text-white/75">
            No more double-counting. No more greenwashing. Carbon claims
            that are actually provable.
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

      {/* Bottom 4-Column Metric Strip */}
      <div className="relative z-10 w-full border-y border-[#131314]/12 dark:border-white/15 bg-white/85 dark:bg-[#060608]/95 backdrop-blur-sm">
        <div className="w-full grid grid-cols-2 lg:grid-cols-4">
          {CARBON_METRICS.map((item, idx) => (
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
              <span
                className="mt-1.5 block text-[22px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 2: Editorial Overview + Interactive Ledger Accordion Rows   */
/* ------------------------------------------------------------------ */

function OverviewLedgerSection() {
  const [activeRow, setActiveRow] = useState(0);

  return (
    <section
      id="overview"
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 text-[#131314] dark:text-white sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Overview */}
          <div className="lg:col-span-5">
            <h2
              className="text-[clamp(2rem,3.4vw,3rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="text-[#131314] dark:text-white">
                What is Blockchain{" "}
              </span>
              <span className="text-[#e22b35]">Carbon Credit Tracking?</span>
            </h2>

            <p className="mt-5 text-[14.5px] sm:text-[16px] leading-[1.7] text-[#4B5563] dark:text-white/70">
              A carbon credit represents one tonne of carbon dioxide reduced or
              removed from the atmosphere. Organizations buy these credits to
              offset their own emissions. The problem is that existing carbon
              markets are opaque — credits get double-counted, retirement
              records are unreliable, and organizations cannot always prove that
              the credits they bought are genuinely retired. MST Blockchain
              solves this by creating a transparent, permanent, publicly
              verifiable record for every carbon credit from issuance through to
              retirement.
            </p>
          </div>

          {/* Right: 3 Clean Hairline Architectural Rows */}
          <div className="lg:col-span-7 divide-y divide-[#131314]/12 dark:divide-white/10 border-y border-[#131314]/12 dark:border-white/10">
            {CORE_PILLARS.map((pillar, idx) => {
              const selected = activeRow === idx;
              return (
                <button
                  key={pillar.no}
                  type="button"
                  onClick={() => setActiveRow(idx)}
                  onMouseEnter={() => setActiveRow(idx)}
                  className={`w-full py-6 px-4 sm:px-6 text-left transition-colors cursor-pointer flex items-start gap-6 ${
                    selected
                      ? "bg-white dark:bg-[#07080b]"
                      : "hover:bg-white/50 dark:hover:bg-white/[0.02]"
                  }`}
                >
                  <span
                    className={`font-mono text-[14px] font-bold pt-1 transition-colors ${
                      selected
                        ? "text-[#e22b35]"
                        : "text-[#6B7280] dark:text-white/45"
                    }`}
                  >
                    {pillar.no}
                  </span>
                  <div className="flex-1">
                    <h3
                      className="text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[14px] sm:text-[15px] leading-[1.65] text-[#4B5563] dark:text-white/65">
                      {pillar.body}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 3: Problem vs How MST Fixes It + Data Verification Diagram  */
/* ------------------------------------------------------------------ */

function ProblemAndSolutionSection() {
  return (
    <section
      id="problem-solution"
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 overflow-hidden rounded-[18px] border border-[#131314]/12 dark:border-white/12 lg:grid-cols-12">
          {/* Left: The Problem */}
          <div className="lg:col-span-6 bg-[#F8F9FA] dark:bg-[#07080b] p-7 sm:p-11 border-b lg:border-b-0 lg:border-r border-[#131314]/10 dark:border-white/10 flex flex-col justify-between">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#e22b35]/12 text-[#e22b35]">
                <ShieldAlert className="h-5 w-5" />
              </span>
              <h2
                className="mt-5 text-[clamp(1.5rem,2.4vw,2.15rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                The Problem: Carbon Markets are Riddled with Credibility Issues
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#4B5563] dark:text-white/65">
                Studies have found that a significant portion of carbon credits
                sold on voluntary markets do not represent genuine emission
                reductions. Credits get double-counted across different
                registries. Retirement records are easy to manipulate. Companies
                claiming carbon neutrality often cannot actually prove that
                their purchased offsets were genuinely retired. This undermines
                the entire purpose of carbon markets and erodes public trust in
                corporate sustainability claims.
              </p>
            </div>
          </div>

          {/* Right: How MST Fixes It */}
          <div
            className="lg:col-span-6 p-7 sm:p-11 text-white flex flex-col justify-between"
            style={{
              background:
                "linear-gradient(150deg, #1b0509 0%, #3d0711 52%, #7d081e 100%)",
            }}
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-white/15 text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h2
                className="mt-5 text-[clamp(1.5rem,2.4vw,2.15rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                How MST Fixes It
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-white/85">
                Every carbon credit issued on MST gets a unique on-chain token
                representing one tonne of verified CO₂ reduction. Every transfer
                between organizations is recorded. When a credit is retired, the
                retirement is permanently locked on-chain — it cannot be used
                again, transferred, or claimed by anyone else. External data
                sources like satellite imagery, IoT sensors, and third-party
                auditor reports can be fed into the system via WASMify to verify
                the underlying emission reduction activities.
              </p>
            </div>

            {/* Clean Data Feed Strip (strictly from copy) */}
            <div className="mt-8 grid grid-cols-3 gap-2.5 border-t border-white/15 pt-5">
              <div className="rounded-[10px] border border-white/15 bg-black/30 p-3 text-center">
                <Satellite className="mx-auto h-4 w-4 text-[#ff8a93]" />
                <span className="mt-1.5 block font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-white">
                  Satellite Imagery
                </span>
              </div>
              <div className="rounded-[10px] border border-white/15 bg-black/30 p-3 text-center">
                <Radio className="mx-auto h-4 w-4 text-[#ff8a93]" />
                <span className="mt-1.5 block font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-white">
                  IoT Sensors
                </span>
              </div>
              <div className="rounded-[10px] border border-white/15 bg-black/30 p-3 text-center">
                <CheckCircle2 className="mx-auto h-4 w-4 text-[#ff8a93]" />
                <span className="mt-1.5 block font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-white">
                  Auditor Reports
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
/* Section 4: Proofs of Concept (Curved Wave Flow)                     */
/* ------------------------------------------------------------------ */

function ProofsOfConceptSection() {
  return (
    <ProofOfConceptFlow
      subtitle="Real-world examples showing how this use case works in practice across different industries and regions."
      ctaLabel="Book a Demo"
      ctaHref="/contact"
      tiles={[
        { label: "Auditor", icon: "shield" },
        { label: "Corporate", icon: "building" },
        { label: "WASMify", icon: "code" },
        { label: "Energy", icon: "zap" },
        { label: "Forestry", icon: "leaf" },
      ]}
      cards={[
        {
          no: "01",
          title: "Corporate Carbon Offsetting",
          body: "Companies purchase and retire verified carbon credits on MST — with publicly auditable retirement records for every tonne claimed.",
        },
        {
          no: "02",
          title: "Renewable Energy Certificates",
          body: "Energy producers issue renewable energy certificates on-chain — buyers can verify the source, generation date, and retirement status instantly.",
        },
        {
          no: "03",
          title: "Forest Conservation Credits",
          body: "Reforestation and conservation projects issue verified credits with satellite and on-ground verification data anchored to each credit on MST.",
        },
      ]}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 5: Dual Reading Flows (Creator & Verifier Flows)           */
/* ------------------------------------------------------------------ */

function RegistryFlowsSection() {
  return (
    <DualReadingFlows
      leftTitle="Creator / Issuer Flow"
      leftSteps={CREATOR_STEPS.map((body) => ({ body }))}
      rightTitle="User / Verifier Flow"
      rightSteps={VERIFIER_STEPS.map((body) => ({ body }))}
      metrics={CARBON_METRICS}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 6: FAQ Accordion                                            */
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
            Everything you need to know about carbon credit management and
            verification on MST Blockchain.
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

export default function CarbonCreditPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      <CarbonHeroSection isLight={isLight} />
      <OverviewLedgerSection />
      <ProblemAndSolutionSection />
      <ProofsOfConceptSection />
      <RegistryFlowsSection />
      <FaqSection />

      <ReadyToBuildSection
        headingTop="Ready to Build Carbon Credit"
        headingBottom="Management on MST?"
        description="Our team will walk you through exactly how MST's protocols — SARAL, WASMify, Klethesia, and FortunaX — eliminate double-counting and provide complete lifecycle traceability."
        primaryCta={{ label: "Contact Our Experts", href: "/contact" }}
        secondaryCta={null}
        ariaLabel="Ready to Build Carbon Credit Management on MST"
        className="pt-12 sm:pt-16 lg:pt-20"
      />

      <NewsletterSection />
    </main>
  );
}
