"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { ProofOfConceptFlow } from "@/components/sections/ProofOfConceptFlow";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const OUTCOME_METRICS = [
  { value: "Zero", label: "Duplicate Titles Possible", accent: false },
  { value: "Instant", label: "Ownership Verification", accent: false },
  { value: "Full", label: "Historical Record", accent: false },
  { value: "100%", label: "Tamper-Proof", accent: true },
];

const CORE_PILLARS = [
  {
    id: "duplicate",
    no: "01",
    title: "No More Duplicate Titles",
    body: "Blockchain can only accept ownership records consistent with the existing chain. Fraudulent duplicate titles are rejected at the system level.",
  },
  {
    id: "verification",
    no: "02",
    title: "Instant Ownership Verification",
    body: "Any buyer, bank, or legal party can verify current ownership and the complete ownership history of any property in seconds.",
  },
  {
    id: "provenance",
    no: "03",
    title: "Permanent Historical Record",
    body: "Every ownership transfer is permanently recorded and linked to the previous record. The complete provenance of a property is always accessible and verifiable.",
  },
];

const CREATOR_FLOW = [
  "Land parcel is mapped and registered with a verified digital record on MST blockchain",
  "Ownership record is anchored with a unique hash linked to the registered owner",
  "Any ownership transfer is recorded on-chain with authorized government or legal validation",
  "WASMify connects existing government registry databases to the blockchain verification layer",
  "All updates, transfers, and access events are permanently logged with full accountability",
];

const VERIFIER_FLOW = [
  "Buyer, bank, or legal firm scans the QR code on the property title document",
  "They are taken to a results page showing current owner and full ownership history",
  "They verify the document appearance against the original blockchain record",
  "They can independently check the unique hash on the MST blockchain directly",
  "The event log shows every ownership change, update, and verification in chronological order",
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

function LandPillarSvg({ id, active }: { id: string; active: boolean }) {
  const stroke = active ? "#ffffff" : "#e22b35";
  const fill = active ? "rgba(255,255,255,0.14)" : "rgba(226,43,53,0.12)";

  if (id === "duplicate") {
    return (
      <svg width="116" height="44" viewBox="0 0 116 44" fill="none" aria-hidden="true">
        <polygon
          points="16,10 42,10 48,32 10,32"
          stroke={stroke}
          strokeWidth="1.5"
          fill={fill}
        />
        <line x1="54" y1="21" x2="78" y2="21" stroke={stroke} strokeWidth="1.4" />
        <polygon
          points="94,8 106,15 106,27 94,34 82,27 82,15"
          stroke={stroke}
          strokeWidth="1.5"
          fill={fill}
        />
        <path
          d="M89 21l3.5 3.5 6-6"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === "verification") {
    return (
      <svg width="116" height="44" viewBox="0 0 116 44" fill="none" aria-hidden="true">
        <rect x="10" y="10" width="24" height="24" rx="3" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <rect x="15" y="15" width="5" height="5" fill={stroke} />
        <rect x="24" y="24" width="5" height="5" fill={stroke} />
        <path d="M40 22h38" stroke={stroke} strokeWidth="1.5" />
        <path d="M72 16l7 6-7 6" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="96" cy="22" r="9" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <path d="M92 22l3 3 5.5-5.5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg width="116" height="44" viewBox="0 0 116 44" fill="none" aria-hidden="true">
      <line x1="18" y1="22" x2="98" y2="22" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.4" />
      {[20, 46, 72, 98].map((cx, i) => (
        <rect
          key={cx}
          x={cx - 7}
          y="15"
          width="14"
          height="14"
          rx="3"
          stroke={stroke}
          strokeWidth="1.4"
          fill={i === 3 ? stroke : fill}
        />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Section 1: Hero + 4-Column Metric Strip                            */
/* ------------------------------------------------------------------ */

function LandHeroSection({ isLight }: { isLight: boolean }) {
  return (
    <section className="relative flex flex-col justify-between min-h-[640px] sm:min-h-screen bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-white overflow-hidden pt-24 sm:pt-32">
      <HalftoneCrimsonWave isLight={isLight} />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1000px]">
          <h1
            className="text-[clamp(2.4rem,6.8vw,4.9rem)] font-black uppercase leading-[0.94] tracking-[-0.03em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="block text-[#131314] dark:text-white">LAND</span>
            <span className="block text-[#e22b35]">RECORDS.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[660px] text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#4B5563] dark:text-white/75">
            If it is on the blockchain, it cannot be forged, duplicated, or
            disputed.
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
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#131314]/10 dark:divide-white/10">
            {OUTCOME_METRICS.map((item) => (
              <div
                key={item.label}
                className={`px-4 sm:px-7 py-5 sm:py-6 text-center ${
                  item.accent ? "bg-[#e22b35]/5 dark:bg-[#e22b35]/10" : ""
                }`}
              >
                <div
                  className={`text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-none tracking-[-0.02em] ${
                    item.accent
                      ? "text-[#e22b35]"
                      : "text-[#131314] dark:text-white"
                  }`}
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {item.value}
                </div>
                <div className="mt-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#6B7280] dark:text-white/55">
                  {item.label}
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
/* Section 2: Intro Banner + Stepped Architectural Hover Cards        */
/* ------------------------------------------------------------------ */

function LandOverviewSection({ isLight }: { isLight: boolean }) {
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
                What are Blockchain Land Records?
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[16px] leading-[1.68] text-white/85">
                Blockchain land records work exactly like a traditional land
                registry — except that the records are stored permanently on the
                blockchain and cannot be altered, duplicated, or destroyed. When
                a property is registered on MST, the ownership record is locked
                with a unique digital fingerprint. Transfers of ownership create
                new records linked to the original. Buyers, governments, legal
                firms, and banks can verify the current and historical ownership
                of any property instantly — without relying on paper documents
                or a single centralized government database.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {OUTCOME_METRICS.map((item) => (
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
                  <LandPillarSvg id={pillar.id} active={active} />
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
/* Section 3: Problem & Solution Visual (Signal-Bridged Dual Stage)   */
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
                  <polygon points="8,6 28,6 32,18 4,18" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.3" />
                  <path d="M36 12h14" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 3" strokeWidth="1.3" />
                  <path d="M56 7l10 10M66 7L56 17" stroke="#e22b35" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>

              <h2
                className="mt-6 text-[clamp(1.6rem,2.5vw,2.25rem)] font-black uppercase leading-[1.06] tracking-[-0.02em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                The Problem: Land Disputes and Title Fraud
              </h2>

              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#4B5563] dark:text-white/65">
                In many regions across the world, land ownership records are
                still maintained on paper or in poorly secured digital systems.
                This creates enormous opportunities for fraud — duplicate
                titles, forged deeds, and deliberate ownership disputes. Legal
                battles over land can drag on for years and cost families their
                savings. In many cases, the fraudulent record is
                indistinguishable from the genuine one because both exist in the
                same vulnerable system.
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
                  <polygon points="8,6 28,6 32,18 4,18" stroke="#ffffff" strokeWidth="1.4" fill="rgba(226,43,53,0.4)" />
                  <line x1="36" y1="12" x2="50" y2="12" stroke="#ff8a93" strokeWidth="1.5" />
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
                MST anchors land ownership records on the blockchain with a
                unique hash. Whenever ownership transfers, the new ownership is
                recorded in a way that links directly to the previous record —
                creating an unbroken chain of provenance. Anyone can verify the
                current owner and the complete ownership history instantly.
                Duplicate titles cannot exist because the blockchain only
                accepts records that are consistent with the existing chain.
                Fraud becomes structurally impossible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 4: Proofs of Concept (Curved Wave Flow)                    */
/* ------------------------------------------------------------------ */

function ProofsOfConceptSection() {
  return (
    <ProofOfConceptFlow
      subtitle="Real-world examples showing how this use case works in practice across different industries and regions."
      ctaLabel="Book a Demo"
      ctaHref="/contact"
      tiles={[
        { label: "Land Parcel", icon: "layers" },
        { label: "Title Hash", icon: "shield" },
        { label: "WASMify", icon: "code" },
        { label: "QR Verify", icon: "key" },
        { label: "Registry", icon: "building" },
      ]}
      cards={[
        {
          no: "01",
          title: "Land Title Registration",
          body: "Government land titles secured with blockchain hashes — buyers and legal firms verify authenticity instantly without relying on paper documents.",
        },
        {
          no: "02",
          title: "Tanzania Revenue Authority",
          body: "TRA-issued tax and property documents secured with immutable blockchain records — eliminating counterfeiting and misuse.",
        },
        {
          no: "03",
          title: "Municipal Corporation Certificates",
          body: "Civic, compliance, and operational certificates from municipal authorities anchored on MST for instant verification and fraud prevention.",
        },
      ]}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 5: See How It Works Step by Step (Hover-Synced Dual Spine) */
/* ------------------------------------------------------------------ */

function StepByStepFlowsSection() {
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);

  return (
    <section
      id="land-flows"
      className="relative w-full py-16 sm:py-20 lg:py-24"
    >
      <div className="editorial-container">
        <div className="max-w-2xl mb-10">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e22b35]">
            HOW IT WORKS
          </span>
          <h2
            className="mt-3 text-[clamp(1.9rem,4.4vw,3.1rem)] font-black leading-[1.02] tracking-[-0.025em] text-[#131314] dark:text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            See How It Works{" "}
            <span className="text-[#e22b35]">Step by Step.</span>
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-[#4B5563] dark:text-white/65">
            Two simple flows — one for whoever is issuing or creating, and one
            for whoever is verifying or using. Both powered by MST blockchain
            behind the scenes.
          </p>
        </div>

        {/* Desktop Lane Headers */}
        <div className="hidden lg:grid lg:grid-cols-11 lg:items-center gap-4 mb-6">
          <div className="lg:col-span-5 flex items-center justify-between rounded-[14px] border border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#0B0D12] px-6 py-4">
            <h3
              className="text-[20px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Creator / Issuer Flow
            </h3>
            <span className="rounded-full bg-[#131314] dark:bg-white px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white dark:text-[#131314]">
              Registry
            </span>
          </div>

          <div className="lg:col-span-1 flex items-center justify-center">
            <span className="h-3 w-3 rotate-45 border border-[#e22b35] bg-[#e22b35]/20" />
          </div>

          <div className="lg:col-span-5 flex items-center justify-between rounded-[14px] border border-[#e22b35]/30 bg-white dark:bg-[#0B0D12] px-6 py-4">
            <h3
              className="text-[20px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              User / Verifier Flow
            </h3>
            <span className="rounded-full bg-[#e22b35]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
              Verifier
            </span>
          </div>
        </div>

        {/* Mobile Track Titles */}
        <div className="lg:hidden mb-6 flex items-center justify-between gap-3 rounded-[14px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0B0D12] px-5 py-4">
          <h3
            className="text-[17px] font-bold text-[#131314] dark:text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            Creator / Issuer Flow
          </h3>
          <span className="font-mono text-[11px] font-bold text-[#e22b35]">
            ↔
          </span>
          <h3
            className="text-[17px] font-bold text-[#131314] dark:text-white text-right"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            User / Verifier Flow
          </h3>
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

        {/* 4-Column Outcome Strip */}
        <dl className="mt-8 grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-[18px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0B0D12] divide-[#131314]/10 dark:divide-white/10">
          {OUTCOME_METRICS.map((m, i) => (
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
                className={`text-[24px] sm:text-[30px] font-black tracking-[-0.02em] ${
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

export default function LandRecordsPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      <LandHeroSection isLight={isLight} />
      <LandOverviewSection isLight={isLight} />
      <ProblemAndSolutionSection />
      <ProofsOfConceptSection />
      <StepByStepFlowsSection />

      <ReadyToBuildSection className="pt-12 sm:pt-16 lg:pt-20" />

      <NewsletterSection />
    </main>
  );
}
