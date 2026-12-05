"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import {
    ChevronDown,
    Eye,
    ShieldAlert,
    ShieldCheck,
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

const INSURANCE_METRICS = [
    { value: "Auto", label: "Claim Triggering", accent: false },
    { value: "Hours", label: "Payout Speed", accent: false },
    { value: "Zero", label: "Paperwork Required", accent: false },
    { value: "Full%", label: "Policy Transparency", accent: true },
];

const CORE_PILLARS = [
    {
        no: "01",
        title: "Automatic Claim Triggering",
        body: "Define conditions in the smart contract. When verified events occur — delay, weather event, medical procedure — the payout triggers automatically with no forms required.",
        icon: Zap,
    },
    {
        no: "02",
        title: "Full Policy Transparency",
        body: "Policy terms are written in smart contract code that is publicly verifiable. Policyholders see exactly what conditions trigger their coverage — no fine print surprises.",
        icon: Eye,
    },
    {
        no: "03",
        title: "Faster Payouts",
        body: "Automated claims eliminate weeks of manual processing. Eligible policyholders receive payouts in hours instead of weeks — dramatically improving trust and satisfaction.",
        icon: ShieldCheck,
    },
];

const CREATOR_ISSUER_STEPS = [
    "Insurance policy terms and trigger conditions are written into an MST smart contract",
    "Policy is issued to the customer with all terms transparently recorded on-chain",
    "Claim event occurs — data from oracles or verified sources is submitted to the smart contract",
    "Smart contract evaluates the data against policy conditions automatically",
    "If conditions are met, payout is triggered and executed automatically; full record logged on-chain",
];

const USER_VERIFIER_STEPS = [
    "Policyholder purchases insurance — policy terms and coverage immediately visible on-chain",
    "Triggering event occurs — policyholder or oracle data submits the event to the smart contract",
    "Smart contract evaluates eligibility in real time with no manual review required",
    "Policyholder receives instant notification of outcome — approved or details of why not met",
    "Payout credited automatically if approved; complete audit trail available for any review",
];

const FAQ_ITEMS = [
    {
        qNo: "Q1",
        question: "What is blockchain insurance automation?",
        answer:
            "It is a system where policy conditions are written into a smart contract that automatically triggers claims and payouts when verified conditions are met.",
    },
    {
        qNo: "Q2",
        question: "How do smart contracts speed up insurance claims?",
        answer:
            "Smart contracts evaluate verified oracle or on-chain event data against policy conditions automatically in real time, eliminating manual reviews and reducing payout times from weeks to hours.",
    },
    {
        qNo: "Q3",
        question: "What is parametric insurance?",
        answer:
            "Parametric insurance triggers payouts automatically when predefined measurable conditions are met — such as a flight delay exceeding two hours or weather oracle data crossing a threshold.",
    },
    {
        qNo: "Q4",
        question: "Do I need to file a claim or upload documents?",
        answer:
            "No. When verified events occur — such as a delay, weather event, or verified medical procedure — the smart contract triggers the payout automatically with zero paperwork required.",
    },
    {
        qNo: "Q5",
        question: "Is blockchain insurance transparent and safe to trust?",
        answer:
            "Yes. Policy terms are written in publicly verifiable smart contract code with no fine-print surprises, and every stage and payout is logged with a complete on-chain audit trail.",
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
/* Section 1: Hero + 4-Column Metric Strip                             */
/* ------------------------------------------------------------------ */

function InsuranceHeroSection({ isLight }: { isLight: boolean }) {
  return (
    <section className="relative flex flex-col justify-between min-h-[640px] sm:min-h-screen bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-white overflow-hidden pt-24 sm:pt-32">
      <HalftoneCrimsonWave isLight={isLight} />

            <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-6 py-12 sm:py-20">
                <div className="max-w-[860px] mx-auto">
                    <h1
                        className="text-[clamp(2.1rem,7.2vw,4.5rem)] font-black uppercase leading-[0.96] tracking-[-0.025em]"
                        style={{ fontFamily: DISPLAY_FONT }}
                    >
                        <span className="block text-[#131314] dark:text-white">
                            BLOCKCHAIN-POWERED
                        </span>
                        <span className="block text-[#e22b35]">INSURANCE AUTOMATION.</span>
                    </h1>

                    <p className="mt-5 max-w-[600px] mx-auto text-[15px] sm:text-[17px] leading-[1.6] text-[#4B5563] dark:text-white/75">
                        Smart contracts replace slow manual claims. When conditions are met,
                        payment happens automatically.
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

            {/* Bottom 4-Column Metric Strip */}
            <div className="relative z-10 w-full border-y border-[#131314]/12 dark:border-white/15 bg-white/85 dark:bg-[#060608]/95 backdrop-blur-sm">
                <div className="w-full grid grid-cols-2 lg:grid-cols-4">
                    {INSURANCE_METRICS.map((item, idx) => (
                        <div
                            key={item.label}
                            className={`px-4 py-4 sm:px-8 sm:py-6 border-[#131314]/10 dark:border-white/10 ${idx < 2 ? "border-b lg:border-b-0" : ""
                                } ${idx % 2 === 0 ? "border-r" : "lg:border-r"} lg:last:border-r-0 ${item.accent
                                    ? isLight
                                        ? "bg-gradient-to-br from-[#e22b35]/[0.08] via-[#e22b35]/[0.04] to-transparent"
                                        : "bg-gradient-to-br from-[#2a090d]/85 via-[#170609]/90 to-[#080406]"
                                    : ""
                                }`}
                        >
                            <span
                                className="block text-[22px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                {item.value}
                            </span>
                            <span className="mt-1 block font-mono text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#6B7280] dark:text-white/55">
                                {item.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Section 2: Interactive Overview + Rule Engine Cards                 */
/* ------------------------------------------------------------------ */

function OverviewAndPillarsSection({ isLight }: { isLight: boolean }) {
    const [activePillar, setActivePillar] = useState(0);
    const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  return (
    <section
      id="overview"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpotlight({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }}
      className="relative w-full overflow-hidden border-b border-[#131314]/8 dark:border-white/[0.07] bg-[#FFFFFF] dark:bg-[#050608] py-16 text-[#131314] dark:text-white sm:py-24"
      style={{
        backgroundImage: isLight
          ? "repeating-linear-gradient(135deg, rgba(19,19,20,0.025) 0 1px, transparent 1px 28px)"
          : "repeating-linear-gradient(135deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 28px)",
      }}
    >
      {/* Interactive Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isLight
            ? `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, rgba(226, 43, 53, 0.08), transparent 60%)`
            : `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, rgba(226, 43, 53, 0.14), transparent 60%)`,
        }}
      />

            <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10">
                <div className="rounded-[18px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-7 sm:p-11 shadow-[0_6px_28px_rgba(15,23,42,0.04)] dark:shadow-none">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                        <div className="lg:col-span-5">
                            <h2
                                className="text-[clamp(1.95rem,3.4vw,3rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                <span className="text-[#131314] dark:text-white">
                                    What is Blockchain{" "}
                                </span>
                                <span className="text-[#e22b35]">Insurance Automation?</span>
                            </h2>
                        </div>

                        <div className="lg:col-span-7">
                            <p className="text-[14.5px] sm:text-[16px] leading-[1.7] text-[#4B5563] dark:text-white/70">
                                Blockchain insurance automation means writing your policy
                                conditions into a smart contract — self-executing code on the
                                blockchain that triggers claims automatically when defined
                                conditions are met. Imagine buying flight delay insurance.
                                Instead of filing a claim, uploading boarding passes, and
                                waiting two weeks for a decision, the smart contract monitors
                                your flight data. If your flight is delayed by more than two
                                hours, it automatically releases your payout. No forms. No
                                waiting. No dispute.
                            </p>
                        </div>
                    </div>
                </div>

                {/* 3 Interactive Expandable Feature Cards */}
                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                    {CORE_PILLARS.map((pillar, idx) => {
                        const Icon = pillar.icon;
                        const isActive = activePillar === idx;
                        return (
                            <button
                                key={pillar.no}
                                type="button"
                                onMouseEnter={() => setActivePillar(idx)}
                                onClick={() => setActivePillar(idx)}
                                className={`group rounded-[16px] border p-7 text-left transition-all cursor-pointer flex flex-col justify-between ${isActive
                                    ? "border-[#e22b35] text-white shadow-[0_14px_36px_rgba(226,43,53,0.22)]"
                                    : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] text-[#131314] dark:text-white hover:border-[#e22b35]/50"
                                    }`}
                                style={
                                    isActive
                                        ? {
                                            background:
                                                "linear-gradient(150deg, #1b0509 0%, #440813 52%, #82081e 100%)",
                                        }
                                        : undefined
                                }
                            >
                                <div>
                                    <div className="flex items-center justify-between">
                                        <span
                                            className={`font-mono text-[10.5px] font-bold tracking-[0.14em] ${isActive ? "text-white/75" : "text-[#e22b35]"
                                                }`}
                                        >
                                            {pillar.no}
                                        </span>
                                        <span
                                            className={`flex h-10 w-10 items-center justify-center rounded-[10px] ${isActive
                                                ? "bg-white/15 text-white"
                                                : "bg-[#e22b35]/10 text-[#e22b35]"
                                                }`}
                                        >
                                            <Icon className="h-5 w-5" />
                                        </span>
                                    </div>

                                    <h3
                                        className={`mt-6 text-[20px] font-bold leading-[1.2] tracking-[-0.015em] ${isActive
                                            ? "text-white"
                                            : "text-[#131314] dark:text-white"
                                            }`}
                                        style={{ fontFamily: DISPLAY_FONT }}
                                    >
                                        {pillar.title}
                                    </h3>

                                    <p
                                        className={`mt-3 text-[14px] leading-[1.65] ${isActive
                                            ? "text-white/85"
                                            : "text-[#4B5563] dark:text-white/60"
                                            }`}
                                    >
                                        {pillar.body}
                                    </p>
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
/* Section 3: Problem vs How MST Fixes It                              */
/* ------------------------------------------------------------------ */

function ProblemAndSolutionSection({ isLight }: { isLight: boolean }) {
  return (
    <section
      id="problem-solution"
      className="relative w-full border-b border-[#131314]/8 dark:border-white/[0.07] bg-[#F4F6F9] dark:bg-[#000000] py-16 sm:py-24"
      style={{
        backgroundImage: isLight
          ? "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(226,43,53,0.06), transparent 70%)"
          : "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(226,43,53,0.10), transparent 70%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* The Problem */}
          <div className="lg:col-span-6 rounded-[18px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-7 sm:p-10 flex flex-col justify-between shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#e22b35]/12 text-[#e22b35]">
                <ShieldAlert className="h-5 w-5" />
              </span>

                            <h2
                                className="mt-5 text-[clamp(1.55rem,2.4vw,2.15rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-[#131314] dark:text-white"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                The Problem: Insurance Claims are Slow
                            </h2>

                            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#4B5563] dark:text-white/65">
                                Most people who have filed an insurance claim know the
                                frustration — gathering documents, filling long forms, waiting
                                for assessment, arguing with adjusters, and still not knowing
                                when or whether they will be paid. This process is expensive for
                                insurers to run and genuinely painful for customers to navigate.
                                It erodes trust in insurance as a concept, and leaves many
                                legitimate claimants without timely support.
                            </p>
                        </div>
                    </div>

                    {/* How MST Fixes It */}
                    <div
                        className="lg:col-span-6 relative overflow-hidden rounded-[18px] border border-[#e22b35]/35 p-7 sm:p-10 text-white flex flex-col justify-between"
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
                                className="mt-5 text-[clamp(1.55rem,2.4vw,2.15rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-white"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                How MST Fixes It
                            </h2>

                            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-white/85">
                                An insurance policy on MST is built as a smart contract with
                                clearly defined trigger conditions written into the code. When
                                an event occurs — a flight delay, a weather threshold, a
                                verified medical procedure — the trigger condition is checked
                                against on-chain or oracle-sourced data. If conditions are met,
                                the payout executes automatically. The policyholder can track
                                every stage in real time and always knows exactly where their
                                claim stands.
                            </p>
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
                { label: "Smart Policy", icon: "layers" },
                { label: "Flight Delay", icon: "zap" },
                { label: "Oracles", icon: "globe" },
                { label: "Microcover", icon: "shield" },
                { label: "Weather", icon: "leaf" },
            ]}
            cards={[
                {
                    no: "01",
                    title: "Flight Delay Insurance",
                    body: "Policies that automatically pay out when verified flight delay data meets the defined threshold — no claims process required from the policyholder.",
                },
                {
                    no: "02",
                    title: "Microinsurance for Low-Income Markets",
                    body: "Low-premium, high-frequency insurance products made economically viable by smart contract automation and MST's low transaction fees.",
                },
                {
                    no: "03",
                    title: "Parametric Weather Insurance",
                    body: "Agricultural and business insurance that pays automatically when weather oracle data crosses defined thresholds — protecting farmers and businesses from crop loss.",
                },
            ]}
        />
    );
}

/* ------------------------------------------------------------------ */
/* Section 5: Dual Reading Flows (Creator & Verifier)                 */
/* ------------------------------------------------------------------ */

function StepByStepMatrixSection() {
  return (
    <DualReadingFlows
      id="how-it-works"
      titleLead="See How It Works "
      titleAccent="Step by Step."
      subtitle="Two simple flows — one for whoever is issuing or creating, and one for whoever is verifying or using. Both powered by MST blockchain behind the scenes."
      leftTitle="Creator / Issuer Flow"
      leftSteps={CREATOR_ISSUER_STEPS.map((body) => ({ body }))}
      rightTitle="User / Verifier Flow"
      rightSteps={USER_VERIFIER_STEPS.map((body) => ({ body }))}
      metrics={INSURANCE_METRICS}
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
      className="relative w-full border-b border-[#131314]/8 dark:border-white/[0.07] bg-[#FFFFFF] dark:bg-[#050608] py-16 sm:py-24"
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
            Everything you need to know about blockchain-powered insurance
            automation on MST Blockchain.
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

export default function InsuranceAutomationPage() {
    const { theme } = useTheme();
    const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#F7F8FA] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      <InsuranceHeroSection isLight={isLight} />
      <OverviewAndPillarsSection isLight={isLight} />
      <ProblemAndSolutionSection isLight={isLight} />
      <ProofsOfConceptSection />
      <StepByStepMatrixSection />
      <FaqSection />

      <ReadyToBuildSection
        headingTop="Ready to Build Insurance"
        headingBottom="Automation on MST?"
        description="Our team will walk you through exactly how MST's protocols — SARAL, WASMify, Klethesia, and FortunaX — deliver parametric claims and automated settlements."
        primaryCta={{ label: "Contact Our Experts", href: "/contact" }}
        secondaryCta={null}
        ariaLabel="Ready to Build Insurance Automation on MST"
        className="pt-12 sm:pt-16 lg:pt-20 !bg-[#F7F8FA] dark:!bg-[#000000]"
      />

            <NewsletterSection />
        </main>
    );
}
