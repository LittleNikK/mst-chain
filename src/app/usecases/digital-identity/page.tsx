"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import {
    Fingerprint,
    KeyRound,
    ShieldAlert,
    ShieldCheck,
    Sparkles,
    UserCheck,
    Wallet,
    XCircle,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { ProofOfConceptFlow } from "@/components/sections/ProofOfConceptFlow";
import { DualReadingFlows } from "@/components/sections/DualReadingFlows";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
    'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const CORE_PILLARS = [
    {
        no: "01",
        tag: "PORTABLE TRUST",
        title: "Verify Once, Use Everywhere",
        body: "Complete identity verification one time and carry a trusted digital credential to every new platform — no repeated forms, no repeated document uploads.",
        icon: Fingerprint,
        stat: "1x Verification",
    },
    {
        no: "02",
        tag: "SARAL PROTOCOL",
        title: "Your Data Stays Yours",
        body: "SARAL Protocol keeps credentials in your own wallet. Platforms get the verification confirmation they need — without ever holding your personal documents.",
        icon: Wallet,
        stat: "Zero DB Storage",
    },
    {
        no: "03",
        tag: "SUB-SECOND CLEARANCE",
        title: "Instant Onboarding",
        body: "New users verify in seconds instead of days. Platforms get compliance-ready confirmations instantly — without the overhead of running their own KYC.",
        icon: Sparkles,
        stat: "Seconds Not Days",
    },
];

const CREATOR_STEPS = [
    "User completes identity verification through an MST-approved onboarding flow",
    "A verifiable credential (digital proof of identity) is issued and anchored on MST blockchain",
    "User stores the credential in their own wallet via SARAL Protocol",
    "When signing up for a new service, user shares the credential — no documents sent",
    "The new service checks the blockchain to confirm the credential is valid and compliant",
];

const VERIFIER_STEPS = [
    "User arrives at a new platform's signup page",
    "Instead of uploading documents, they present their MST identity credential",
    "Platform checks the credential on the blockchain — instant verification result",
    "User gains access or compliance clearance without the traditional KYC wait",
    "All credential interactions are logged with user-controlled permissions for full auditability",
];

const OUTCOME_PILLARS = [
    { value: "One", label: "Verification Needed" },
    { value: "Instant", label: "Onboarding Speed" },
    { value: "Zero", label: "Repeated Document Uploads" },
    { value: "Full", label: "User Data Control" },
];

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
/* Section 1: Centered Hero + 4-Column Telemetry Strip                 */
/* ------------------------------------------------------------------ */

function DigitalIdentityHero({ isLight }: { isLight: boolean }) {
    return (
        <section className="relative flex flex-col justify-between min-h-[640px] sm:min-h-screen bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-white overflow-hidden pt-24 sm:pt-32">
            <HalftoneCrimsonWave isLight={isLight} />

            <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-6 py-12 sm:py-20">
                <div className="max-w-[820px] mx-auto">
                    <h1
                        className="text-[clamp(2.2rem,8.5vw,4.6rem)] font-black uppercase leading-[0.95] tracking-[-0.025em]"
                        style={{ fontFamily: DISPLAY_FONT }}
                    >
                        <span className="block text-[#131314] dark:text-white">
                            DIGITAL IDENTITY
                        </span>
                        <span className="block text-[#e22b35]">&amp; KYC.</span>
                    </h1>

                    <p className="mt-5 max-w-[540px] mx-auto text-[14.5px] sm:text-[16px] leading-[1.6] text-[#4B5563] dark:text-white/75">
                        One verification. Trusted everywhere. You stay in control.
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
                    {OUTCOME_PILLARS.map((item, idx) => (
                        <div
                            key={item.label}
                            className={`px-4 py-4 sm:px-8 sm:py-6 border-[#131314]/10 dark:border-white/10 ${
                                idx < 2 ? "border-b lg:border-b-0" : ""
                            } ${idx % 2 === 0 ? "border-r" : "lg:border-r"} lg:last:border-r-0 ${
                                idx === 3
                                    ? isLight
                                        ? "bg-gradient-to-br from-[#e22b35]/[0.08] via-[#e22b35]/[0.04] to-transparent"
                                        : "bg-gradient-to-br from-[#2a090d]/85 via-[#170609]/90 to-[#080406]"
                                    : ""
                            }`}
                        >
                            <span className="block font-mono text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/50">
                                {item.label}
                            </span>
                            <span
                                className="mt-1.5 sm:mt-2 block text-[20px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white"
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
/* Section 2: Sticky Left + Stacked Right Architectural Pillars        */
/* ------------------------------------------------------------------ */

function OverviewStickySection({ isLight }: { isLight: boolean }) {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <section
      id="overview"
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(15,23,42,0.07) 1px, transparent 1px)"
          : "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <style>{`
        @keyframes saral-orbit-cw { to { transform: rotate(360deg); } }
        @keyframes saral-orbit-ccw { to { transform: rotate(-360deg); } }
        .saral-ring-cw { animation: saral-orbit-cw 28s linear infinite; transform-origin: 100px 100px; }
        .saral-ring-ccw { animation: saral-orbit-ccw 20s linear infinite; transform-origin: 100px 100px; }
        @media (prefers-reduced-motion: reduce) {
          .saral-ring-cw, .saral-ring-ccw { animation: none; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial + Animated Orbital Credential Seal */}
          <div className="lg:col-span-5">
            <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
              THE SHIFT TO SELF-CUSTODY
            </span>
            <h2
              className="mt-3 text-[clamp(2rem,3.4vw,3rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="text-[#131314] dark:text-white">
                What is Blockchain-Based{" "}
              </span>
              <span className="text-[#e22b35]">Digital Identity?</span>
            </h2>

            <p className="mt-5 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#4B5563] dark:text-white/65">
              Every time you sign up for a new service — a bank, an exchange, a
              healthcare platform — you go through the same identity
              verification process all over again. Upload your ID, take a
              selfie, wait for approval. It is repetitive, slow, and your
              sensitive documents end up stored in dozens of different company
              databases.
            </p>
            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#131314] dark:text-white/90 font-medium">
              MST Blockchain makes it possible to verify your identity once, get
              a digital credential that lives in your own wallet, and simply
              present that credential to any new service — instantly, without
              sharing your documents again.
            </p>

            {/* Animated Orbital Vault Graphic */}
            <div className="mt-8 flex items-center gap-6 rounded-[16px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-5">
              <svg
                width="104"
                height="104"
                viewBox="0 0 200 200"
                fill="none"
                className="shrink-0"
                aria-hidden="true"
              >
                <g className="saral-ring-cw">
                  <circle
                    cx="100"
                    cy="100"
                    r="82"
                    stroke="#e22b35"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                    strokeDasharray="10 8"
                  />
                  <circle cx="100" cy="18" r="6" fill="#e22b35" />
                  <circle cx="171" cy="141" r="4.5" fill="#e22b35" fillOpacity="0.7" />
                </g>
                <g className="saral-ring-ccw">
                  <circle
                    cx="100"
                    cy="100"
                    r="56"
                    stroke={isLight ? "rgba(19,19,20,0.22)" : "rgba(255,255,255,0.22)"}
                    strokeWidth="1.2"
                    strokeDasharray="6 6"
                  />
                  <circle cx="44" cy="100" r="5" fill="#e22b35" />
                </g>
                <circle cx="100" cy="100" r="28" fill="#e22b35" fillOpacity="0.16" />
                <circle cx="100" cy="100" r="14" fill="#e22b35" />
              </svg>
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#e22b35]">
                  {CORE_PILLARS[activePillar].no} · {CORE_PILLARS[activePillar].tag}
                </span>
                <div
                  className="mt-1 text-[17px] font-bold text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {CORE_PILLARS[activePillar].title}
                </div>
                <span className="mt-1 inline-block font-mono text-[10px] text-[#6B7280] dark:text-white/55">
                  {CORE_PILLARS[activePillar].stat}
                </span>
              </div>
            </div>
          </div>

          {/* Right Interactive Vault Deck */}
          <div className="lg:col-span-7 space-y-4">
            {CORE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isSelected = activePillar === idx;
              return (
                <button
                  key={pillar.no}
                  type="button"
                  onClick={() => setActivePillar(idx)}
                  onMouseEnter={() => setActivePillar(idx)}
                  className={`group relative w-full overflow-hidden rounded-[16px] border p-6 sm:p-8 text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-[#e22b35] text-white shadow-[0_14px_38px_rgba(226,43,53,0.22)] -translate-y-0.5"
                      : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] text-[#131314] dark:text-white hover:border-[#e22b35]/50"
                  }`}
                  style={
                    isSelected
                      ? {
                          background:
                            "linear-gradient(148deg, #1b0509 0%, #3d0711 52%, #82081e 100%)",
                        }
                      : undefined
                  }
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] transition-colors ${
                        isSelected
                          ? "bg-white/15 text-white"
                          : "bg-[#e22b35]/12 text-[#e22b35]"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${
                            isSelected ? "text-white/75" : "text-[#e22b35]"
                          }`}
                        >
                          {pillar.no} · {pillar.tag}
                        </span>
                        <span
                          className={`rounded-full border px-3 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] ${
                            isSelected
                              ? "border-white/25 bg-white/10 text-white"
                              : "border-[#131314]/12 dark:border-white/15 text-[#4B5563] dark:text-white/65"
                          }`}
                        >
                          {pillar.stat}
                        </span>
                      </div>

                      <h3
                        className={`mt-2.5 text-[21px] font-bold tracking-[-0.015em] ${
                          isSelected
                            ? "text-white"
                            : "text-[#131314] dark:text-white"
                        }`}
                        style={{ fontFamily: DISPLAY_FONT }}
                      >
                        {pillar.title}
                      </h3>

                      <p
                        className={`mt-2.5 text-[14px] leading-[1.65] ${
                          isSelected
                            ? "text-white/85"
                            : "text-[#4B5563] dark:text-white/60"
                        }`}
                      >
                        {pillar.body}
                      </p>
                    </div>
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
/* Section 3: Interactive Problem vs Fix Architecture Board            */
/* ------------------------------------------------------------------ */

function ProblemVsFixBoard() {
    const [mode, setMode] = useState<"mst" | "legacy">("mst");

    return (
        <section
            id="problem-solution"
            className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
        >
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-[700px]">
                        <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
                            ARCHITECTURE COMPARISON
                        </span>
                        <h2
                            className="mt-3 text-[clamp(1.9rem,3.4vw,3rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
                            style={{ fontFamily: DISPLAY_FONT }}
                        >
                            <span className="text-[#131314] dark:text-white">
                                Why Legacy KYC Breaks —{" "}
                            </span>
                            <span className="text-[#e22b35]">And How MST Fixes It.</span>
                        </h2>
                    </div>

                    <div className="inline-flex w-fit rounded-[10px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-1">
                        <button
                            type="button"
                            onClick={() => setMode("legacy")}
                            className={`rounded-[7px] px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${mode === "legacy"
                                ? "bg-[#131314] dark:bg-white text-white dark:text-[#0a0b0f]"
                                : "text-[#4B5563] dark:text-white/60"
                                }`}
                        >
                            The Problem (Legacy KYC)
                        </button>
                        <button
                            type="button"
                            onClick={() => setMode("mst")}
                            className={`rounded-[7px] px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${mode === "mst"
                                ? "bg-[#e22b35] text-white"
                                : "text-[#4B5563] dark:text-white/60"
                                }`}
                        >
                            How MST Fixes It
                        </button>
                    </div>
                </div>

                {/* Visual Architecture Stage */}
                <div className="mt-10 rounded-[20px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-6 sm:p-10 shadow-[0_6px_28px_rgba(15,23,42,0.05)] dark:shadow-none">
                    {mode === "legacy" ? (
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                            <div className="lg:col-span-6">
                                <div className="inline-flex items-center gap-2 rounded-full border border-[#131314]/15 dark:border-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#e22b35]">
                                    <ShieldAlert className="h-3.5 w-3.5" />
                                    THE PROBLEM
                                </div>
                                <h3
                                    className="mt-4 text-[24px] sm:text-[30px] font-black uppercase leading-[1.08] tracking-[-0.02em] text-[#131314] dark:text-white"
                                    style={{ fontFamily: DISPLAY_FONT }}
                                >
                                    KYC is Repetitive, Expensive, and Insecure
                                </h3>
                                <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#4B5563] dark:text-white/65">
                                    Traditional Know Your Customer (KYC) processes cost businesses
                                    enormous time and money — and still fail regularly. Customers
                                    abandon signups because verification takes too long.
                                    Centralized identity databases become major targets for data
                                    breaches. Sensitive personal documents get stored by dozens of
                                    companies, most of which never needed to hold them in the
                                    first place.
                                </p>
                            </div>

                            <div className="lg:col-span-6 space-y-3">
                                {[
                                    {
                                        db: "Service A · Bank Database",
                                        risk: "Full Passport + Selfie Stored",
                                    },
                                    {
                                        db: "Service B · Crypto Exchange",
                                        risk: "Re-Uploaded ID + Proof of Address",
                                    },
                                    {
                                        db: "Service C · Healthcare Portal",
                                        risk: "Duplicate Record · Breach Target",
                                    },
                                ].map((item) => (
                                    <div
                                        key={item.db}
                                        className="flex items-center justify-between gap-4 rounded-[12px] border border-[#e22b35]/30 bg-white dark:bg-[#0d0f15] px-5 py-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <XCircle className="h-5 w-5 text-[#e22b35] shrink-0" />
                                            <span className="text-[14px] font-semibold text-[#131314] dark:text-white">
                                                {item.db}
                                            </span>
                                        </div>
                                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#e22b35]">
                                            {item.risk}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                            <div className="lg:col-span-6">
                                <div className="inline-flex items-center gap-2 rounded-full border border-[#e22b35]/35 bg-[#e22b35]/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#e22b35]">
                                    <ShieldCheck className="h-3.5 w-3.5" />
                                    HOW MST FIXES IT
                                </div>
                                <h3
                                    className="mt-4 text-[24px] sm:text-[30px] font-black uppercase leading-[1.08] tracking-[-0.02em] text-[#131314] dark:text-white"
                                    style={{ fontFamily: DISPLAY_FONT }}
                                >
                                    Verify Once. Store in SARAL. Confirm On-Chain.
                                </h3>
                                <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#4B5563] dark:text-white/65">
                                    With MST&apos;s Digital Identity system, a user goes through
                                    verification once with an approved provider. A verifiable
                                    credential is issued — essentially a digital proof that says
                                    &ldquo;this person&apos;s identity has been verified&rdquo; —
                                    and it is anchored on the blockchain. The user stores this in
                                    their own wallet via the SARAL Protocol. When they sign up for
                                    a new service, they simply share the credential. The new
                                    service checks the blockchain to confirm it is valid — no
                                    documents shared, no data stored.
                                </p>
                            </div>

                            {/* Clean 3-Node Visual Diagram */}
                            <div className="lg:col-span-6">
                                <div
                                    className="rounded-[16px] p-6 text-white space-y-4"
                                    style={{
                                        background:
                                            "linear-gradient(145deg, #1b0509 0%, #3d0711 55%, #74081d 100%)",
                                    }}
                                >
                                    <div className="flex items-center justify-between rounded-[12px] border border-white/15 bg-black/35 px-4 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <UserCheck className="h-5 w-5 text-[#ff8a93]" />
                                            <div>
                                                <div className="text-[13.5px] font-bold">
                                                    1. Approved Provider Verification
                                                </div>
                                                <div className="font-mono text-[10px] text-white/65">
                                                    ISSUES CRYPTOGRAPHIC CREDENTIAL
                                                </div>
                                            </div>
                                        </div>
                                        <span className="font-mono text-[10px] font-bold text-white/80">
                                            ONCE
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between rounded-[12px] border border-[#ff6b73]/40 bg-[#e22b35]/25 px-4 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <Wallet className="h-5 w-5 text-white" />
                                            <div>
                                                <div className="text-[13.5px] font-bold">
                                                    2. User Wallet via SARAL Protocol
                                                </div>
                                                <div className="font-mono text-[10px] text-white/75">
                                                    DOCUMENTS STAY WITH OWNER
                                                </div>
                                            </div>
                                        </div>
                                        <span className="font-mono text-[10px] font-bold text-white">
                                            PRIVATE
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between rounded-[12px] border border-white/15 bg-black/35 px-4 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <KeyRound className="h-5 w-5 text-[#ff8a93]" />
                                            <div>
                                                <div className="text-[13.5px] font-bold">
                                                    3. Any New Service Checks MST Chain
                                                </div>
                                                <div className="font-mono text-[10px] text-white/65">
                                                    VALIDATES PROOF · NO DATA STORED
                                                </div>
                                            </div>
                                        </div>
                                        <span className="font-mono text-[10px] font-bold text-white/80">
                                            INSTANT
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Section 4: Proofs of Concept (Curved Wave Flow)                     */
/* ------------------------------------------------------------------ */

function ProofsOfConceptShowcase() {
    return (
        <ProofOfConceptFlow
            subtitle="Real-world examples showing how this use case works in practice across different industries and regions."
            ctaLabel="Book a Demo"
            ctaHref="/contact"
            tiles={[
                { label: "SARAL", icon: "key" },
                { label: "Fintech", icon: "shield" },
                { label: "Wallet", icon: "wallet" },
                { label: "Healthcare", icon: "globe" },
                { label: "Gov Portals", icon: "building" },
            ]}
            cards={[
                {
                    no: "01",
                    title: "Fintech & Exchange Onboarding",
                    body: "Users verify once and onboard to multiple financial platforms without repeating KYC — dramatically reducing drop-off at signup.",
                },
                {
                    no: "02",
                    title: "Healthcare Provider Access",
                    body: "Verified patient identity credentials accepted across hospitals, clinics, and telemedicine providers without repeated registration.",
                },
                {
                    no: "03",
                    title: "Government Service Portals",
                    body: "Citizens use a single verified digital identity to access multiple government services — securely and instantly.",
                },
            ]}
        />
    );
}

/* ------------------------------------------------------------------ */
/* Section 5: Dual Reading Flows + Outcome Band                         */
/* ------------------------------------------------------------------ */

function StepperWalkthroughSection() {
    return (
        <DualReadingFlows
            id="how-it-works"
            eyebrow="STEP BY STEP"
            titleLead="See How It Works "
            titleAccent="Step by Step."
            subtitle="Two simple flows — one for whoever is issuing or creating, and one for whoever is verifying or using. Both powered by MST blockchain behind the scenes."
            leftTitle="Creator / Issuer Flow"
            leftSteps={CREATOR_STEPS.map((body) => ({ body }))}
            rightTitle="User / Verifier Flow"
            rightSteps={VERIFIER_STEPS.map((body) => ({ body }))}
            metrics={OUTCOME_PILLARS}
        />
    );
}

/* ------------------------------------------------------------------ */
/* Page Entry                                                          */
/* ------------------------------------------------------------------ */

export default function DigitalIdentityPage() {
    const { theme } = useTheme();
    const isLight = theme === "light";

    return (
        <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
          <SectionReveal />
            <DigitalIdentityHero isLight={isLight} />
            <OverviewStickySection isLight={isLight} />
            <ProblemVsFixBoard />
            <ProofsOfConceptShowcase />
            <StepperWalkthroughSection />

            <ReadyToBuildSection
                headingTop="Ready for Reusable"
                headingBottom="Digital Identity on MST?"
                description="Our team will show you how SARAL Protocol and MST's verifiable credentials deliver instant, privacy-first KYC onboarding without storing user documents."
                primaryCta={{ label: "Book a Demo", href: "/contact" }}
                secondaryCta={{ label: "Talk to an Expert", href: "/contact" }}
                ariaLabel="Ready for Digital Identity on MST"
                className="pt-12 sm:pt-16 lg:pt-20"
            />

            <NewsletterSection />
        </main>
    );
}
