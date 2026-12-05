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
    label: "Cost of Healthcare Inefficiency",
    value: "$450B",
    unit: "WHO Report 2024",
    accent: false,
  },
  {
    label: "Mistakes due to Miscommunication",
    value: "86%",
    unit: "Joint Commission Report",
    accent: false,
  },
  {
    label: "Patients Want Digital Control",
    value: "72%",
    unit: "Accenture Health Survey 2024",
    accent: false,
  },
  {
    label: "Unauthorized Breaches on MST",
    value: "Zero",
    unit: "Industry Standard",
    accent: true,
  },
];

const CORE_PILLARS = [
  {
    id: "control",
    no: "01",
    title: "Your Data, Your Control",
    body: "Only you decide who can access your medical records. You grant access, you revoke it — no hospital or third party controls this on your behalf.",
  },
  {
    id: "accountability",
    no: "02",
    title: "Complete Accountability",
    body: "Every time someone accesses your records, it is permanently logged on the blockchain. You can see the full history of who viewed your data and when.",
  },
  {
    id: "care",
    no: "03",
    title: "Faster, Better Care",
    body: "Authorised doctors get your complete and accurate medical history instantly — no delays, no repeated tests, no decisions based on incomplete information.",
  },
];

const COMPARISON_ROWS = [
  {
    no: "01",
    web2: "Records scattered across multiple providers with no central patient control",
    mst: "Patient controls a single source of truth for their entire medical history",
  },
  {
    no: "02",
    web2: "Accessing history during emergencies is slow and relies on manual faxing/calls",
    mst: "Emergency access granted instantly via secure, automated blockchain protocols",
  },
  {
    no: "03",
    web2: "No transparency on who accessed your sensitive data or why",
    mst: "Every access event is permanently logged on the immutable MST blockchain",
  },
  {
    no: "04",
    web2: "High risk of data breaches in centralized hospital databases",
    mst: "Decentralized storage and permission layer eliminates single points of failure",
  },
];

const PROTOCOL_CARDS = [
  {
    id: "wasmify",
    no: "01",
    protocol: "WASMify Protocol",
    title: "Authorized Provider Access",
    body: "WASMify enables seamless integration with existing hospital management systems, allowing providers to securely interact with on-chain record permissions without rebuilding their core infrastructure.",
  },
  {
    id: "fortunax",
    no: "02",
    protocol: "FortunaX Consensus",
    title: "Sub-Second Record Verification",
    body: "In emergency medical situations, every second counts. MST's FortunaX consensus provides near-instant verification of record permissions, ensuring doctors get the data they need when it matters most.",
  },
  {
    id: "klethesia",
    no: "03",
    protocol: "Klethesia Privacy Protection",
    title: "Klethesia Privacy Protection",
    body: "Klethesia ensures that patient identity and sensitive medical data remain private on-chain. Only cryptographic proofs of permission are public, maintaining total HIPAA-compliant privacy.",
  },
];

const CREATOR_FLOW = [
  "Healthcare provider issues a record reference and integrity proof to the patient's MST profile",
  "Patient receives a secure notification and sets their own access permissions",
  "Smart contract manages who has access, for how long, and with what level of detail",
  "WASMify connects existing hospital software systems to the blockchain permission layer",
  "Every access event and record interaction is permanently logged for accountability",
];

const VERIFIER_FLOW = [
  "Patient opens their health app and sees their complete medical profile",
  "They grant access to a specific doctor for a defined treatment period",
  "The doctor requests access and the system verifies their identity and logs the interaction",
  "The doctor views authorized records through their existing clinical software",
  "Access automatically expires after the defined period; patient can review the full access history",
];

const SUMMARY_METRICS = [
  { label: "Patient Access", value: "100% Control", accent: false },
  { label: "Wait Times", value: "Zero Delays", accent: false },
  { label: "Data Integrity", value: "Immutable", accent: false },
  { label: "Privacy Status", value: "Zero-Knowledge", accent: true },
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

function HealthcarePillarSvg({ id, active }: { id: string; active: boolean }) {
  const stroke = active ? "#ffffff" : "#e22b35";
  const fill = active ? "rgba(255,255,255,0.14)" : "rgba(226,43,53,0.12)";

  if (id === "control") {
    return (
      <svg width="112" height="44" viewBox="0 0 112 44" fill="none" aria-hidden="true">
        <circle cx="24" cy="22" r="9" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <path d="M33 22h56" stroke={stroke} strokeWidth="1.5" />
        <path d="M74 22v7M84 22v5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        <rect x="88" y="13" width="16" height="18" rx="3" stroke={stroke} strokeWidth="1.5" fill={fill} />
      </svg>
    );
  }

  if (id === "accountability") {
    return (
      <svg width="112" height="44" viewBox="0 0 112 44" fill="none" aria-hidden="true">
        {[18, 56, 94].map((cx, idx) => (
          <g key={cx}>
            {idx < 2 && (
              <line x1={cx + 8} y1="22" x2={cx + 30} y2="22" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.4" />
            )}
            <circle cx={cx} cy="22" r="8" stroke={stroke} strokeWidth="1.5" fill={fill} />
            <circle cx={cx} cy="22" r="3" fill={stroke} />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg width="112" height="44" viewBox="0 0 112 44" fill="none" aria-hidden="true">
      <rect x="12" y="11" width="22" height="22" rx="4" stroke={stroke} strokeWidth="1.5" fill={fill} />
      <path d="M23 17v10M18 22h10" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M40 22h42" stroke={stroke} strokeWidth="1.5" />
      <path d="M76 16l7 6-7 6" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="96" cy="22" r="8" stroke={stroke} strokeWidth="1.5" fill={fill} />
    </svg>
  );
}

function ProtocolSvg({ id, active }: { id: string; active: boolean }) {
  const stroke = active ? "#ffffff" : "#e22b35";
  const fill = active ? "rgba(255,255,255,0.14)" : "rgba(226,43,53,0.12)";

  if (id === "wasmify") {
    return (
      <svg width="108" height="40" viewBox="0 0 108 40" fill="none" aria-hidden="true">
        <rect x="8" y="9" width="24" height="22" rx="3" stroke={stroke} strokeWidth="1.4" fill={fill} />
        <line x1="36" y1="20" x2="50" y2="20" stroke={stroke} strokeWidth="1.4" />
        <polygon points="58,9 68,15 68,25 58,31 48,25 48,15" stroke={stroke} strokeWidth="1.4" fill={fill} />
        <line x1="70" y1="20" x2="80" y2="20" stroke={stroke} strokeWidth="1.4" />
        <rect x="82" y="9" width="20" height="22" rx="3" stroke={stroke} strokeWidth="1.4" fill={fill} />
      </svg>
    );
  }

  if (id === "fortunax") {
    return (
      <svg width="108" height="40" viewBox="0 0 108 40" fill="none" aria-hidden="true">
        <line x1="12" y1="20" x2="96" y2="20" stroke={stroke} strokeOpacity="0.5" strokeWidth="1.4" />
        {[20, 54, 88].map((cx, i) => (
          <rect
            key={cx}
            x={cx - 7}
            y="13"
            width="14"
            height="14"
            rx="3"
            stroke={stroke}
            strokeWidth="1.4"
            fill={i === 2 ? stroke : fill}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg width="108" height="40" viewBox="0 0 108 40" fill="none" aria-hidden="true">
      <rect x="16" y="16" width="22" height="16" rx="3" stroke={stroke} strokeWidth="1.4" fill={fill} />
      <path d="M21 16v-4a6 6 0 0 1 12 0v4" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M44 24h30" stroke={stroke} strokeOpacity="0.6" strokeDasharray="3 3" strokeWidth="1.4" />
      <circle cx="88" cy="24" r="9" stroke={stroke} strokeWidth="1.4" fill={fill} />
      <path d="M84.5 24l2.5 2.5 4.5-4.5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Section 1: Hero + 4-Column Telemetry Strip                         */
/* ------------------------------------------------------------------ */

function HealthcareHeroSection({ isLight }: { isLight: boolean }) {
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
              HEALTHCARE
            </span>
            <span className="block text-[#e22b35]">RECORDS.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[660px] text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#4B5563] dark:text-white/75">
            Patients control their medical data. Doctors get what they need
            instantly.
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

function HealthcareOverviewSection({ isLight }: { isLight: boolean }) {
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
                What are Blockchain Healthcare Records?
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[16px] leading-[1.68] text-white/85">
                Imagine if all your medical records — from every hospital,
                clinic, and lab you have ever visited — were available in one
                secure place that only you control. You decide who can see them.
                Your doctor can access your complete history in seconds instead
                of waiting days for faxes and phone calls. MST Blockchain makes
                this possible by creating a secure permission layer — a digital
                gatekeeper that ensures only the right people see your records
                at the right time.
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
                  <HealthcarePillarSvg id={pillar.id} active={active} />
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

                {/* Center Transformation Bridge */}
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
        @keyframes hr-pulse-line {
          from { stroke-dashoffset: 20; }
          to   { stroke-dashoffset: -100; }
        }
        .hr-pulse-stroke {
          stroke-dasharray: 20 100;
          animation: hr-pulse-line 2.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hr-pulse-stroke { animation: none; }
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
                  <rect x="6" y="5" width="14" height="14" rx="2" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.3" />
                  <path d="M24 12h22" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 3" strokeWidth="1.3" />
                  <path d="M54 7l10 10M64 7L54 17" stroke="#e22b35" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>

              <h2
                className="mt-6 text-[clamp(1.6rem,2.5vw,2.25rem)] font-black uppercase leading-[1.06] tracking-[-0.02em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                The Problem: Fragmented Data
              </h2>

              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#4B5563] dark:text-white/65">
                Medical records are currently trapped in &ldquo;data
                silos&rdquo; across different hospitals and clinics. When you
                visit a new doctor, they often don&apos;t have access to your
                previous tests or history, leading to repeated procedures and
                dangerous delays. Patients have visibility into who is
                accessing their records, and centralized hospital databases are
                prime targets for ransomware and data breaches.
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
                className="hr-pulse-stroke"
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
                  <rect x="6" y="7" width="14" height="12" rx="2" stroke="#ffffff" strokeWidth="1.4" fill="rgba(226,43,53,0.4)" />
                  <line x1="24" y1="13" x2="50" y2="13" stroke="#ff8a93" strokeWidth="1.5" />
                  <circle cx="60" cy="13" r="7" stroke="#ffffff" strokeWidth="1.4" fill="rgba(226,43,53,0.4)" />
                  <path d="M57 13l2 2 4-4" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <h2
                className="mt-6 text-[clamp(1.6rem,2.5vw,2.25rem)] font-black uppercase leading-[1.06] tracking-[-0.02em] text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                How MST Fixes It
              </h2>

              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-white/85">
                MST provides a universal, patient-controlled permission layer.
                Instead of records being &ldquo;stored&rdquo; on the blockchain,
                the blockchain manages the &ldquo;keys&rdquo; to those records.
                Patients grant specific, time-limited access to providers. All
                interactions are logged on an immutable audit trail. This
                ensures that the right provider has the right data at the right
                time, while the patient remains the ultimate owner of their
                medical identity.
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
            MST was built specifically for real-world use cases — not adapted
            from DeFi tooling. Here is how MST&apos;s unique protocols give this
            application capabilities no generic blockchain solution can match.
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
                  <ProtocolSvg id={card.id} active={active} />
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
        { label: "Permissions", icon: "key" },
        { label: "WASMify", icon: "code" },
        { label: "FortunaX", icon: "zap" },
        { label: "Klethesia", icon: "shield" },
        { label: "Global Pass", icon: "globe" },
      ]}
      cards={[
        {
          no: "01",
          title: "International Health Pass",
          body: "Cross-border medical record sharing for travelers, allowing instant verification of vaccination status and health history globally.",
        },
        {
          no: "02",
          title: "Medicare Data Portability",
          body: "Enabling patients to transition between insurance providers while maintaining a single, immutable health profile they own.",
        },
        {
          no: "03",
          title: "Verified Lab Reports",
          body: "On-chain integrity proofs for diagnostic tests, preventing forgery and ensuring doctors receive untampered medical results.",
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
      id="healthcare-flows"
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
              Provider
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
              Patient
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
                className={`text-[22px] sm:text-[26px] font-black tracking-[-0.02em] ${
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

export default function HealthcareRecordsPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      <HealthcareHeroSection isLight={isLight} />
      <HealthcareOverviewSection isLight={isLight} />
      <ComparisonSection />
      <ProblemAndSolutionSection />
      <ProtocolStackSection isLight={isLight} />
      <ProofsOfConceptSection />
      <StepByStepFlowsSection />

      <ReadyToBuildSection
        headingTop="See How MST Protects"
        headingBottom="Patient Medical Records"
        description="Secure, patient-controlled healthcare records with instant provider access and full audit trails."
        primaryCta={{ label: "Contact Our Experts", href: "/contact" }}
        secondaryCta={null}
        ariaLabel="See How MST Protects Patient Medical Records"
        className="pt-12 sm:pt-16 lg:pt-20"
      />

      <NewsletterSection />
    </main>
  );
}
