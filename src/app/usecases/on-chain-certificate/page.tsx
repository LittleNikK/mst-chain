"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  Cpu,
  FileCheck2,
  Layers,
  Lock,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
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
    value: "$30B+",
    label: "Credential Fraud Cost Annually",
    unit: "Accenture 2024",
    accentBg: false,
  },
  {
    value: "72%",
    label: "Employers Encounter Fake Credentials",
    unit: "HireRight Survey 2024",
    accentBg: false,
  },
  {
    value: "48hrs",
    label: "Average Manual Verification Time",
    unit: "SHRM Research",
    accentBg: false,
  },
  {
    value: "<2s",
    label: "MST Blockchain Verification Speed",
    unit: "MST Network",
    accentBg: true,
  },
];

const CORE_PILLARS = [
  {
    no: "01",
    title: "Impossible to Fake",
    body: "Every certificate gets a unique cryptographic hash locked permanently on MST blockchain. If even one character changes, verification fails instantly.",
    icon: Lock,
  },
  {
    no: "02",
    title: "Verify in Under 2 Seconds",
    body: "Scan the QR code on any certificate for an instant answer — real or fake. No calls, no waiting, no uncertainty — anywhere in the world.",
    icon: Zap,
  },
  {
    no: "03",
    title: "Batch Issuance at Scale",
    body: "Universities and training providers can issue thousands of credentials simultaneously through MST's smart contract infrastructure — at a fraction of traditional cost.",
    icon: Layers,
  },
];

const COMPARISON_ROWS = [
  {
    traditional:
      "Certificates stored in centralized databases — one breach exposes millions",
    mst: "MST anchors each certificate independently — no central point of failure",
  },
  {
    traditional:
      "Manual verification takes 2–5 days per request and costs institutions heavily",
    mst: "Instant QR verification by anyone, anywhere — zero cost at the point of checking",
  },
  {
    traditional:
      "PDF certificates can be edited in any design tool within minutes",
    mst: "Blockchain fingerprint makes any alteration immediately detectable — always",
  },
  {
    traditional:
      "Cross-border recognition requires expensive third-party verification agencies",
    mst: "One blockchain record — globally recognized, instantly verifiable by any party",
  },
];

const PROTOCOL_PILLARS = [
  {
    protocol: "SARAL PROTOCOL",
    title: "Easiest DApp Onboarding",
    body: "Institutions with no blockchain experience can issue verified credentials using MST's SARAL-powered tooling — no technical team required.",
    icon: Sparkles,
  },
  {
    protocol: "KLETHESIA PROTOCOL",
    title: "Privacy-Preserving Verification",
    body: "MST's Klethesia Protocol ensures sensitive personal data in credentials is protected while verification proofs remain public and auditable.",
    icon: ShieldCheck,
  },
  {
    protocol: "WASMIFY",
    title: "Integrates with Any System",
    body: "Existing student management systems, HR platforms, and government registries connect to MST through WASMify — no replacement of existing infrastructure needed.",
    icon: Cpu,
  },
];

const CREATOR_STEPS = [
  "Institution creates credential in the MST-integrated platform using SARAL Protocol tooling.",
  "MST FortunaX consensus anchors a unique hash permanently on-chain in under 2 seconds",
  "QR code embedded in the credential PDF stored on institution's own secure server",
  "Recipient receives credential and can share it digitally with any employer or authority",
  "All revocations, reissuances, and status changes are logged transparently on-chain forever",
];

const VERIFIER_STEPS = [
  "Recipient or verifier scans the QR code on the certificate — any standard QR reader works",
  "Redirected to MST results page showing all credential details from the blockchain",
  "Visual inspection confirms the document matches its blockchain record exactly",
  "Option to independently validate the unique hash directly on MST blockchain explorer",
  "Event history shows if the credential has ever been updated, revoked, or reissued",
];

const SUMMARY_KPIS = [
  { label: "Tamper-Proof", value: "100%" },
  { label: "Verification Speed", value: "<2s" },
  { label: "Forgeries Pass", value: "Zero" },
  { label: "Permanent Record", value: "Forever" },
];

const FAQ_ITEMS = [
  {
    qNo: "Q1",
    question: "What is an on-chain certificate?",
    answer:
      "It is a digital certificate that has a unique cryptographic fingerprint locked permanently on the blockchain, creating an unchangeable record that anyone can verify via QR code.",
  },
  {
    qNo: "Q2",
    question: "How does on-chain certificate verification work?",
    answer:
      "Any employer, university, or authority scans the QR code on the certificate with a standard QR reader to view the credential details from the blockchain and validate its unique hash in under 2 seconds.",
  },
  {
    qNo: "Q3",
    question: "Are on-chain certificates tamper-proof?",
    answer:
      "Yes. Blockchain records are designed to make unauthorized changes detectable, helping protect certificates from fraud.",
  },
  {
    qNo: "Q4",
    question: "How quickly can an on-chain certificate be verified?",
    answer:
      "Verification completes in under 2 seconds on the MST Network, replacing manual verification requests that traditionally take 2–5 days.",
  },
  {
    qNo: "Q5",
    question: "Who can issue on-chain certificates?",
    answer:
      "Universities, training providers, employers, and government bodies can issue certificates using SARAL Protocol tooling and connect existing systems through WASMify.",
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

function CertificateHeroSection({ isLight }: { isLight: boolean }) {
  return (
    <section className="relative flex flex-col justify-between min-h-[640px] sm:min-h-screen bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-white overflow-hidden pt-24 sm:pt-32">
      <HalftoneCrimsonWave isLight={isLight} />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-6 py-12 sm:py-20">
        <div className="max-w-[840px] mx-auto">
          <h1
            className="text-[clamp(2.15rem,7.6vw,4.6rem)] font-black uppercase leading-[0.95] tracking-[-0.025em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="block text-[#131314] dark:text-white">
              ON-CHAIN CERTIFICATE
            </span>
            <span className="block text-[#e22b35]">VERIFICATION.</span>
          </h1>

          <p className="mt-5 max-w-[600px] mx-auto text-[15px] sm:text-[17px] leading-[1.6] text-[#4B5563] dark:text-white/75">
            Every certificate gets a unique fingerprint locked on the
            blockchain. Fraud becomes structurally impossible.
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
/* Section 2: Interactive Certificate Tamper Lab + Overview            */
/* ------------------------------------------------------------------ */

function CertificateTamperLabSection({ isLight }: { isLight: boolean }) {
  const [tampered, setTampered] = useState(false);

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
          {/* Left: Overview */}
          <div className="lg:col-span-6">
            <h2
              className="text-[clamp(2rem,3.5vw,3.1rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="text-[#131314] dark:text-white">
                What is an{" "}
              </span>
              <span className="text-[#e22b35]">On-Chain Certificate?</span>
            </h2>

            <p className="mt-5 text-[14.5px] sm:text-[16px] leading-[1.7] text-[#4B5563] dark:text-white/70">
              Think of it like a digital certificate that has a unique
              fingerprint locked on the blockchain forever. When MST issues a
              degree, a professional licence, or a training badge, it gets a
              permanent, unchangeable record. Anyone — an employer, a
              university, a government body — can scan a simple QR code on the
              certificate and instantly know if it is real. No phone calls. No
              waiting for days. No guesswork.
            </p>
          </div>

          {/* Right: Interactive Tamper-Check Seal Demo */}
          <div className="lg:col-span-6">
            <div className="rounded-[18px] border border-[#131314]/12 dark:border-white/15 bg-white dark:bg-[#07080b] p-6 sm:p-8 shadow-[0_18px_48px_rgba(15,23,42,0.08)] dark:shadow-none">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#131314]/10 dark:border-white/10">
                <div className="flex items-center gap-2.5">
                  <FileCheck2 className="h-5 w-5 text-[#e22b35]" />
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#131314] dark:text-white">
                    QR Verification
                  </span>
                </div>

                <div className="inline-flex rounded-[8px] border border-[#131314]/12 dark:border-white/12 bg-[#EFEFEE] dark:bg-[#0e1017] p-0.5">
                  <button
                    type="button"
                    onClick={() => setTampered(false)}
                    className={`rounded-[6px] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                      !tampered
                        ? "bg-[#e22b35] text-white"
                        : "text-[#4B5563] dark:text-white/60"
                    }`}
                  >
                    Original
                  </button>
                  <button
                    type="button"
                    onClick={() => setTampered(true)}
                    className={`rounded-[6px] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                      tampered
                        ? "bg-[#131314] dark:bg-white text-white dark:text-[#07080b]"
                        : "text-[#4B5563] dark:text-white/60"
                    }`}
                  >
                    1 Char Changed
                  </button>
                </div>
              </div>

              {/* Hash Fingerprint Display */}
              <div
                className={`mt-6 rounded-[14px] border p-5 transition-colors ${
                  tampered
                    ? "border-[#e22b35] bg-[#e22b35]/8 dark:bg-[#2a070d]"
                    : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#0c0e14]"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {tampered ? (
                      <X className="h-6 w-6 text-[#e22b35]" />
                    ) : (
                      <Check className="h-6 w-6 text-[#e22b35]" />
                    )}
                    <div>
                      <div
                        className="text-[18px] font-bold text-[#131314] dark:text-white"
                        style={{ fontFamily: DISPLAY_FONT }}
                      >
                        {tampered ? "Fake" : "Real"}
                      </div>
                      <div className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/55">
                        {tampered
                          ? "Verification Fails Instantly"
                          : "Verified in <2s"}
                      </div>
                    </div>
                  </div>
                  <QrCode className="h-10 w-10 text-[#e22b35] shrink-0" />
                </div>

                <div className="mt-4 rounded-[8px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#07080b] px-3.5 py-2.5 font-mono text-[11px] break-all text-[#4B5563] dark:text-white/75">
                  {tampered
                    ? "0x9f4a8c12e7b0...3d81e4f0 -> 0x9f4a8c12e7b0...3d81e4f1"
                    : "0x9f4a8c12e7b0...3d81e4f0 == 0x9f4a8c12e7b0...3d81e4f0"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CORE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.no}
                className="rounded-[16px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-7 flex flex-col justify-between shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#e22b35]">
                      {pillar.no}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#e22b35]/10 text-[#e22b35]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3
                    className="mt-5 text-[20px] font-bold leading-[1.2] tracking-[-0.015em] text-[#131314] dark:text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#4B5563] dark:text-white/60">
                    {pillar.body}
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
/* Section 3: Why Build This on MST, Not the Traditional Way?          */
/* ------------------------------------------------------------------ */

function ComparisonSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = COMPARISON_ROWS[selectedIdx];

  return (
    <section
      id="comparison"
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
    >
      <style>{`
        @keyframes cert-pulse-line {
          from { stroke-dashoffset: 18; }
          to   { stroke-dashoffset: -100; }
        }
        .cert-pulse-stroke {
          stroke-dasharray: 18 100;
          animation: cert-pulse-line 2.1s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .cert-pulse-stroke { animation: none; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[740px]">
            <h2
              className="text-[clamp(1.9rem,3.4vw,3rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="text-[#131314] dark:text-white">
                Why Build This on MST,{" "}
              </span>
              <span className="text-[#e22b35]">Not the Traditional Way?</span>
            </h2>
            <p className="mt-4 max-w-[620px] text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4B5563] dark:text-white/60">
              Solutions like this exist in Web2 today. Here is exactly why MST
              blockchain changes the outcome — and why MST specifically is the
              right choice.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-1.5 rounded-[10px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-1">
            {COMPARISON_ROWS.map((row, idx) => (
              <button
                key={row.traditional}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`h-9 px-3.5 rounded-[7px] font-mono text-[10.5px] font-bold cursor-pointer transition-colors ${
                  selectedIdx === idx
                    ? "bg-[#e22b35] text-white"
                    : "text-[#4B5563] dark:text-white/60 hover:text-[#131314] dark:hover:text-white"
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Animated Bridge Diff Stage */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-11 lg:items-center">
          {/* Web2 Risk Node */}
          <div className="lg:col-span-5 rounded-[16px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#07080b] p-7 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#131314]/12 dark:border-white/15 bg-[#EFEFEE] dark:bg-white/[0.04] text-[#6B7280] dark:text-white/50">
                <X className="h-4 w-4" />
              </span>
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#6B7280] dark:text-white/50">
                Traditional / Web2 Approach
              </span>
            </div>
            <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.65] text-[#4B5563] dark:text-white/70">
              {current.traditional}
            </p>
          </div>

          {/* Animated Pulse Bridge */}
          <div className="lg:col-span-1 flex items-center justify-center py-2 lg:py-0">
            <svg
              width="72"
              height="36"
              viewBox="0 0 72 36"
              fill="none"
              className="rotate-90 lg:rotate-0"
              aria-hidden="true"
            >
              <line
                x1="4"
                y1="18"
                x2="68"
                y2="18"
                stroke="#e22b35"
                strokeOpacity="0.28"
                strokeWidth="2"
              />
              <line
                x1="4"
                y1="18"
                x2="68"
                y2="18"
                pathLength="100"
                stroke="#e22b35"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="cert-pulse-stroke"
              />
              <circle cx="64" cy="18" r="4" fill="#e22b35" />
            </svg>
          </div>

          {/* MST Advantage Node */}
          <div
            className="lg:col-span-5 rounded-[16px] border border-[#e22b35]/40 p-7 sm:p-8 text-white"
            style={{
              background:
                "linear-gradient(150deg, #1b0509 0%, #3d0711 52%, #7d081e 100%)",
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-3 font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-white/85">
                <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#e22b35] text-white">
                  <Check className="h-4 w-4" />
                </span>
                MST Blockchain Specific Advantage
              </span>
              <span className="font-mono text-[10px] font-bold text-white/60">
                0{selectedIdx + 1}
              </span>
            </div>
            <p
              className="mt-5 text-[16.5px] sm:text-[18px] font-bold leading-[1.6] text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              {current.mst}
            </p>
          </div>
        </div>

        {/* Interactive Row Strip */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {COMPARISON_ROWS.map((row, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={row.mst}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`rounded-[12px] border p-4 text-left transition-all cursor-pointer ${
                  active
                    ? "border-[#e22b35] bg-white dark:bg-[#0d0f15]"
                    : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] hover:border-[#e22b35]/40"
                }`}
              >
                <span className="block font-mono text-[10px] font-bold text-[#e22b35]">
                  0{idx + 1}
                </span>
                <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#4B5563] dark:text-white/70 line-clamp-2">
                  {row.mst}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 4: Problem, Solution & Interactive Protocol Explorer        */
/* ------------------------------------------------------------------ */

function ProblemAndProtocolsSection({ isLight }: { isLight: boolean }) {
  const [activeProto, setActiveProto] = useState(0);
  const currentProto = PROTOCOL_PILLARS[activeProto];
  const ProtoIcon = currentProto.icon;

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
        {/* Problem vs MST Solution */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-[18px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-7 sm:p-10 shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#e22b35]/12 text-[#e22b35]">
              <ShieldAlert className="h-5 w-5" />
            </span>
            <h2
              className="mt-5 text-[clamp(1.5rem,2.4vw,2.15rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              The Problem: Certificates Are Easy to Fake
            </h2>
            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#4B5563] dark:text-white/65">
              Every year, thousands of people use fake degrees and forged
              certificates to get jobs, access services, or cross borders.
              Manual checking is slow, expensive, and unreliable — especially
              across different countries. Even digital PDFs can be edited in
              minutes.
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
                MST uses its FortunaX protocol to ensure each certificate hash
                is anchored with near-instant finality. The SARAL Protocol
                allows any institution to integrate without blockchain
                expertise. FortunaX keeps credential data private while making
                proofs public. Unlike generic blockchain solutions, MST&apos;s
                entire stack was designed for real-world document verification —
                not adapted from DeFi tooling.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Protocol Stack Explorer */}
        <div className="mt-16 text-center max-w-[760px] mx-auto">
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

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col gap-3">
            {PROTOCOL_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              const selected = idx === activeProto;
              return (
                <button
                  key={item.protocol}
                  type="button"
                  onClick={() => setActiveProto(idx)}
                  className={`flex items-center gap-4 rounded-[14px] border p-5 text-left transition-all cursor-pointer ${
                    selected
                      ? "border-[#e22b35] bg-white dark:bg-[#0d0f15] shadow-[0_10px_28px_rgba(226,43,53,0.12)] dark:shadow-none"
                      : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] hover:border-[#e22b35]/45"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] ${
                      selected
                        ? "bg-[#e22b35] text-white"
                        : "bg-[#EFEFEE] dark:bg-white/[0.06] text-[#e22b35]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#e22b35]">
                      {item.protocol}
                    </span>
                    <span
                      className="mt-0.5 block text-[17px] font-bold text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {item.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="h-full rounded-[18px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#07080b] p-7 sm:p-11 flex flex-col justify-between shadow-[0_6px_28px_rgba(15,23,42,0.04)] dark:shadow-none">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#e22b35]">
                    {currentProto.protocol}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#e22b35]/12 text-[#e22b35]">
                    <ProtoIcon className="h-6 w-6" />
                  </span>
                </div>

                <h3
                  className="mt-6 text-[clamp(1.6rem,2.6vw,2.25rem)] font-black leading-[1.1] tracking-[-0.02em] text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {currentProto.title}
                </h3>

                <p className="mt-4 text-[15px] sm:text-[16.5px] leading-[1.7] text-[#4B5563] dark:text-white/70">
                  {currentProto.body}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-2 pt-5 border-t border-[#131314]/10 dark:border-white/10">
                {PROTOCOL_PILLARS.map((p, idx) => (
                  <button
                    key={p.protocol}
                    type="button"
                    aria-label={p.protocol}
                    onClick={() => setActiveProto(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeProto
                        ? "w-10 bg-[#e22b35]"
                        : "w-3 bg-[#131314]/15 dark:bg-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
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
        { label: "Degrees", icon: "award" },
        { label: "FortunaX", icon: "shield" },
        { label: "Pro Certs", icon: "layers" },
        { label: "Training", icon: "zap" },
      ]}
      cards={[
        {
          no: "01",
          title: "University Degree Certificates",
          body: "Universities issue degrees with MST blockchain verification built in — employers worldwide confirm authenticity in seconds without contacting the institution.",
        },
        {
          no: "02",
          title: "Professional Certifications",
          body: "Industry certifications for regulated sectors — verifiable, tamper-proof, accepted across borders without expensive third-party agencies.",
        },
        {
          no: "03",
          title: "Training & Event Completion",
          body: "Course completion and conference credentials issued as permanent on-chain records — as trusted as any institutional certificate.",
        },
      ]}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 6: Creator / Issuer & User / Verifier Flows + 4 KPIs        */
/* ------------------------------------------------------------------ */

function VerificationFlowsSection() {
  return (
    <DualReadingFlows
      id="flows"
      leftTitle="Creator / Issuer Flow"
      leftSteps={CREATOR_STEPS.map((body) => ({ body }))}
      rightTitle="User / Verifier Flow"
      rightSteps={VERIFIER_STEPS.map((body) => ({ body }))}
      metrics={SUMMARY_KPIS}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 7: FAQ Accordion                                            */
/* ------------------------------------------------------------------ */

function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(2);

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
            Everything you need to know about on-chain certificate issuance and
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

export default function CertificateVerificationPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      <CertificateHeroSection isLight={isLight} />
      <CertificateTamperLabSection isLight={isLight} />
      <ComparisonSection />
      <ProblemAndProtocolsSection isLight={isLight} />
      <ProofsOfConceptSection />
      <VerificationFlowsSection />
      <FaqSection />

      <ReadyToBuildSection
        headingTop="Ready to Build On-Chain"
        headingBottom="Certificate on MST?"
        description="Our team will walk you through exactly how MST's protocols — SARAL, WASMify, Klethesia, and FortunaX — deliver this use case for your organization."
        primaryCta={{ label: "Contact Our Experts", href: "/contact" }}
        secondaryCta={null}
        ariaLabel="Ready to Build On-Chain Certificate on MST"
        className="pt-12 sm:pt-16 lg:pt-20"
      />

      <NewsletterSection />
    </main>
  );
}
