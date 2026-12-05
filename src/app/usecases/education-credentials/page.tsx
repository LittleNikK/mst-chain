"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import { Check, QrCode, ShieldAlert, ShieldCheck, X } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { ProofOfConceptFlow } from "@/components/sections/ProofOfConceptFlow";
import { DualReadingFlows } from "@/components/sections/DualReadingFlows";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
    'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const OUTCOME_METRICS = [
    { value: "Global", label: "Verification Access", accent: false },
    { value: "Instant", label: "Result", accent: false },
    { value: "Zero", label: "Forgeries Possible", accent: false },
    { value: "Forever", label: "Credential Validity", accent: true },
];

const CORE_PILLARS = [
    {
        id: "forge",
        no: "01",
        title: "Impossible to Forge",
        body: "Every credential is anchored permanently on MST. If a single detail is changed, verification instantly fails — making forgery structurally impossible.",
    },
    {
        id: "speed",
        no: "02",
        title: "Verified Anywhere in Seconds",
        body: "Employers worldwide verify credentials instantly with a QR scan — no international calls, no waiting for institution replies, no uncertainty.",
    },
    {
        id: "scale",
        no: "03",
        title: "Affordable for Every Institution",
        body: "MST's low transaction fees make blockchain credentialing affordable at any scale — from a small training academy to a national university system.",
    },
];

const CREATOR_FLOW = [
    "Institution creates the credential in the MST-integrated credentialing platform",
    "MST generates a unique hash and anchors it permanently on the blockchain",
    "A QR code is embedded in the credential PDF stored on the institutions secure server",
    "Student receives their verified digital credential and can share it with any employer or institution",
    "Any future revocations or status updates are logged transparently on-chain",
];

const VERIFIER_FLOW = [
    "The employer or institution scans the QR code on the credential to quickly view and verify its authenticity and related information.",
    "They are taken to a results page displaying full credential details and issuing institution",
    "They compare what they see with the original blockchain record — match means authentic",
    "They can independently validate the unique hash directly on the MST blockchain",
    "The event log shows if the credential has ever been updated, reissued, or revoked",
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
/* Bespoke Single-Stroke Architectural Wireframes                     */
/* ------------------------------------------------------------------ */

function PillarWireframe({
    id,
    active,
}: {
    id: string;
    active: boolean;
}) {
    const stroke = active ? "#ffffff" : "#e22b35";
    const muted = active ? "rgba(255,255,255,0.45)" : "currentColor";

    if (id === "forge") {
        return (
            <svg width="112" height="44" viewBox="0 0 112 44" fill="none" aria-hidden="true">
                <polygon
                    points="24,6 39,14 39,28 24,38 9,28 9,14"
                    stroke={stroke}
                    strokeWidth="1.5"
                    fill={active ? "rgba(255,255,255,0.12)" : "rgba(226,43,53,0.12)"}
                />
                <path
                    d="M18 22l4 4 8-8"
                    stroke={stroke}
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path d="M44 22h42" stroke={muted} strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="3 3" />
                <rect x="90" y="14" width="16" height="16" rx="3" stroke={stroke} strokeWidth="1.4" />
            </svg>
        );
    }

    if (id === "speed") {
        return (
            <svg width="112" height="44" viewBox="0 0 112 44" fill="none" aria-hidden="true">
                <rect x="8" y="10" width="24" height="24" rx="3" stroke={stroke} strokeWidth="1.5" />
                <rect x="13" y="15" width="5" height="5" fill={stroke} />
                <rect x="22" y="24" width="5" height="5" fill={stroke} />
                <path d="M38 22h34" stroke={stroke} strokeOpacity="0.7" strokeWidth="1.5" />
                <path d="M67 17l6 5-6 5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="92" cy="22" r="10" stroke={stroke} strokeWidth="1.5" fill={active ? "rgba(255,255,255,0.12)" : "rgba(226,43,53,0.12)"} />
                <path d="M88 22l3 3 5.5-5.5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        );
    }

    return (
        <svg width="112" height="44" viewBox="0 0 112 44" fill="none" aria-hidden="true">
            <circle cx="56" cy="22" r="6" fill={stroke} />
            {[
                [18, 10],
                [18, 34],
                [94, 10],
                [94, 34],
            ].map(([cx, cy]) => (
                <g key={`${cx}-${cy}`}>
                    <line x1={cx} y1={cy} x2="56" y2="22" stroke={muted} strokeOpacity="0.45" strokeWidth="1.3" />
                    <circle cx={cx} cy={cy} r="4" stroke={stroke} strokeWidth="1.4" fill={active ? "#ffffff" : "none"} />
                </g>
            ))}
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/* Section 1: Centered Hero + Metric Strip                            */
/* ------------------------------------------------------------------ */

function EducationHeroSection({ isLight }: { isLight: boolean }) {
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
                            EDUCATION
                        </span>
                        <span className="block text-[#e22b35]">CREDENTIALS.</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-[660px] text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#4B5563] dark:text-white/75">
                        Degrees that cannot be faked. Records that last forever. Trust that
                        travels globally.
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
                                className={`px-4 sm:px-7 py-5 sm:py-6 text-center ${item.accent ? "bg-[#e22b35]/5 dark:bg-[#e22b35]/10" : ""
                                    }`}
                            >
                                <div
                                    className={`text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-none tracking-[-0.02em] ${item.accent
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
/* Section 2: Overview + Interactive QR Card + Interactive 3-Card Deck*/
/* ------------------------------------------------------------------ */

function CredentialIntroSection({ isLight }: { isLight: boolean }) {
    const [tampered, setTampered] = useState(false);
    const [activePillar, setActivePillar] = useState(0);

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
                {/* Top Interactive Split: Editorial Copy + Interactive QR Fingerprint Seal */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
                    <div
                        className="lg:col-span-7 rounded-[18px] border border-[#e22b35]/30 p-7 sm:p-11 text-white flex flex-col justify-between"
                        style={{
                            background:
                                "linear-gradient(130deg, #160408 0%, #3a0711 52%, #7c081f 100%)",
                        }}
                    >
                        <div>
                            <h2
                                className="text-[clamp(1.9rem,3.3vw,2.85rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                What are Blockchain Education Credentials?
                            </h2>
                            <p className="mt-5 text-[14.5px] sm:text-[16px] leading-[1.7] text-white/85">
                                A blockchain education credential is simply a degree,
                                certificate, or transcript that has been issued with a permanent
                                on-chain verification record. When a university issues a
                                qualification on MST Blockchain, it locks a unique fingerprint
                                of that credential permanently. The student receives a digital
                                certificate with a QR code. When an employer in any country
                                scans that QR code, they instantly know whether the
                                qualification is genuine — without calling the university,
                                without waiting, without doubt.
                            </p>
                        </div>

                        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-6 border-t border-white/15">
                            {OUTCOME_METRICS.map((item) => (
                                <div
                                    key={item.label}
                                    className="rounded-[10px] border border-white/15 bg-black/35 px-3.5 py-3"
                                >
                                    <div
                                        className="text-[20px] sm:text-[22px] font-black text-white"
                                        style={{ fontFamily: DISPLAY_FONT }}
                                    >
                                        {item.value}
                                    </div>
                                    <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-white/70">
                                        {item.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Interactive QR Verification Card */}
                    <div className="lg:col-span-5 rounded-[18px] border border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#07080b] p-6 sm:p-8 flex flex-col justify-between">
                        <div>
                            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#131314]/10 dark:border-white/10">
                                <div className="flex items-center gap-2">
                                    <QrCode className="h-4 w-4 text-[#e22b35]" />
                                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#131314] dark:text-white">
                                        QR Verification
                                    </span>
                                </div>

                                <div className="inline-flex rounded-[8px] border border-[#131314]/12 dark:border-white/12 bg-[#EFEFEE] dark:bg-[#0e1017] p-0.5">
                                    <button
                                        type="button"
                                        onClick={() => setTampered(false)}
                                        className={`rounded-[6px] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.06em] cursor-pointer transition-colors ${!tampered
                                                ? "bg-[#e22b35] text-white"
                                                : "text-[#4B5563] dark:text-white/60"
                                            }`}
                                    >
                                        Original
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setTampered(true)}
                                        className={`rounded-[6px] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.06em] cursor-pointer transition-colors ${tampered
                                                ? "bg-[#131314] dark:bg-white text-white dark:text-[#07080b]"
                                                : "text-[#4B5563] dark:text-white/60"
                                            }`}
                                    >
                                        Detail Changed
                                    </button>
                                </div>
                            </div>

                            <div
                                className={`mt-5 rounded-[14px] border p-5 transition-colors ${tampered
                                        ? "border-[#e22b35] bg-[#e22b35]/8 dark:bg-[#2a070d]"
                                        : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#0c0e14]"
                                    }`}
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <span
                                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] ${tampered
                                                    ? "bg-[#e22b35]/15 text-[#e22b35]"
                                                    : "bg-[#e22b35] text-white"
                                                }`}
                                        >
                                            {tampered ? (
                                                <X className="h-4 w-4" />
                                            ) : (
                                                <Check className="h-4 w-4" />
                                            )}
                                        </span>
                                        <div>
                                            <div
                                                className="text-[17px] font-bold text-[#131314] dark:text-white"
                                                style={{ fontFamily: DISPLAY_FONT }}
                                            >
                                                {tampered ? "Verification Fails" : "Genuine Credential"}
                                            </div>
                                            <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#e22b35]">
                                                {tampered ? "Mismatch" : "Instant Match"}
                                            </div>
                                        </div>
                                    </div>
                                    <QrCode className="h-9 w-9 text-[#e22b35] shrink-0" />
                                </div>

                                <div className="mt-4 rounded-[8px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#07080b] px-3.5 py-2.5 font-mono text-[11px] break-all text-[#4B5563] dark:text-white/75">
                                    {tampered
                                        ? "0x9f4a8c12e7b0...3d81e4f1 != 0x9f4a8c12e7b0...3d81e4f0"
                                        : "0x9f4a8c12e7b0...3d81e4f0 == 0x9f4a8c12e7b0...3d81e4f0"}
                                </div>
                            </div>
                        </div>

                        <div className="mt-5 grid grid-cols-3 gap-2 pt-4 border-t border-[#131314]/10 dark:border-white/10 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#6B7280] dark:text-white/50">
                            <span>01 Hash Locked</span>
                            <span className="text-center">02 QR Embedded</span>
                            <span className="text-right text-[#e22b35]">
                                {tampered ? "03 Rejected" : "03 Verified"}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Bottom 3 Cards: Interactive Expanding Architectural Deck */}
                <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-stretch">
                    {CORE_PILLARS.map((pillar, idx) => {
                        const active = idx === activePillar;
                        return (
                            <div
                                key={pillar.no}
                                onMouseEnter={() => setActivePillar(idx)}
                                className={`group relative text-left overflow-hidden rounded-[18px] border p-7 flex flex-col justify-between transition-all duration-300 ${active
                                        ? "lg:flex-[1.35] border-[#e22b35]/50 text-white shadow-[0_18px_42px_rgba(226,43,53,0.16)] dark:shadow-none"
                                        : "lg:flex-1 border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] text-[#131314] dark:text-white hover:border-[#e22b35]/40"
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
                                <div>
                                    <div className="flex items-center justify-between gap-4 pb-5 border-b border-current/10">
                                        <span
                                            className={`text-[34px] font-black leading-none tracking-[-0.04em] ${active ? "text-white/90" : "text-[#e22b35]"
                                                }`}
                                            style={{ fontFamily: DISPLAY_FONT }}
                                        >
                                            {pillar.no}
                                        </span>
                                        <div className={active ? "text-white" : "text-[#131314] dark:text-white"}>
                                            <PillarWireframe id={pillar.id} active={active} />
                                        </div>
                                    </div>

                                    <h3
                                        className={`mt-6 text-[22px] font-bold leading-[1.18] tracking-[-0.015em] ${active ? "text-white" : "text-[#131314] dark:text-white"
                                            }`}
                                        style={{ fontFamily: DISPLAY_FONT }}
                                    >
                                        {pillar.title}
                                    </h3>

                                    <p
                                        className={`mt-3 text-[14.5px] leading-[1.68] ${active
                                                ? "text-white/85"
                                                : "text-[#4B5563] dark:text-white/65"
                                            }`}
                                    >
                                        {pillar.body}
                                    </p>
                                </div>

                                <div className="mt-7 flex items-center justify-between pt-4 border-t border-current/10">
                                    <span
                                        className={`h-1.5 rounded-full transition-all duration-300 ${active ? "w-14 bg-white" : "w-6 bg-[#e22b35]/40"
                                            }`}
                                    />
                                    <span
                                        className={`h-2 w-2 rounded-full ${active ? "bg-[#ff8a93]" : "bg-[#e22b35]"
                                            }`}
                                    />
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
/* Section 3: Problem and Solution Interactive Dual-Chamber Stage     */
/* ------------------------------------------------------------------ */

function ProblemAndSolutionSection() {
    const [focusSide, setFocusSide] = useState<"split" | "problem" | "solution">(
        "split"
    );

    return (
        <section
            id="problem-solution"
            className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
        >
            <style>{`
        @keyframes edu-pulse-line {
          from { stroke-dashoffset: 20; }
          to   { stroke-dashoffset: -100; }
        }
        .edu-pulse-stroke {
          stroke-dasharray: 20 100;
          animation: edu-pulse-line 2.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .edu-pulse-stroke { animation: none; }
        }
      `}</style>

            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
                {/* Interactive View Switcher */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex rounded-[10px] border border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#07080b] p-1">
                        {(
                            [
                                { id: "split", label: "Side-by-Side" },
                                { id: "problem", label: "The Problem" },
                                { id: "solution", label: "How MST Fixes It" },
                            ] as const
                        ).map((mode) => (
                            <button
                                key={mode.id}
                                type="button"
                                onClick={() => setFocusSide(mode.id)}
                                className={`rounded-[7px] px-3.5 py-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${focusSide === mode.id
                                        ? "bg-[#e22b35] text-white"
                                        : "text-[#4B5563] dark:text-white/60 hover:text-[#131314] dark:hover:text-white"
                                    }`}
                            >
                                {mode.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-11 lg:items-stretch">
                    {/* Left: The Problem */}
                    {focusSide !== "solution" && (
                        <div
                            className={`${focusSide === "problem" ? "lg:col-span-11" : "lg:col-span-5"
                                } rounded-[20px] border border-[#131314]/12 dark:border-white/12 bg-[#F8F9FA] dark:bg-[#07080b] p-7 sm:p-11 flex flex-col justify-between transition-all`}
                        >
                            <div>
                                <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#131314]/10 dark:border-white/10">
                                    <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/55">
                                        <ShieldAlert className="h-4 w-4 text-[#e22b35]" />
                                        THE PROBLEM
                                    </div>
                                    <svg width="72" height="24" viewBox="0 0 72 24" fill="none" aria-hidden="true">
                                        <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.3" />
                                        <path d="M26 12h20" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 3" strokeWidth="1.3" />
                                        <path d="M54 7l10 10M64 7L54 17" stroke="#e22b35" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                </div>

                                <h2
                                    className="mt-6 text-[clamp(1.65rem,2.6vw,2.35rem)] font-black uppercase leading-[1.05] tracking-[-0.02em] text-[#131314] dark:text-white"
                                    style={{ fontFamily: DISPLAY_FONT }}
                                >
                                    The Problem: Fake Qualifications are a Global Crisis
                                </h2>

                                <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#4B5563] dark:text-white/65">
                                    Fraudulent academic credentials are a worldwide problem that
                                    affects employers, institutions, and honest graduates alike.
                                    Verifying qualifications manually is slow and expensive,
                                    particularly across borders. Even when institutions run
                                    verification services, the process can take days. Many
                                    employers simply cannot afford the time and skip proper checks
                                    — which is exactly what fraudsters rely on.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Center Signal Bridge */}
                    {focusSide === "split" && (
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
                                    className="edu-pulse-stroke"
                                />
                                <circle cx="56" cy="16" r="4" fill="#e22b35" />
                            </svg>
                        </div>
                    )}

                    {/* Right: How MST Fixes It */}
                    {focusSide !== "problem" && (
                        <div
                            className={`${focusSide === "solution" ? "lg:col-span-11" : "lg:col-span-5"
                                } rounded-[20px] border border-[#e22b35]/40 p-7 sm:p-11 text-white flex flex-col justify-between transition-all`}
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
                                        <circle cx="12" cy="12" r="7" stroke="#ffffff" strokeWidth="1.4" fill="rgba(226,43,53,0.4)" />
                                        <path d="M9 12l2 2 4-4" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                        <line x1="22" y1="12" x2="54" y2="12" stroke="#ff8a93" strokeWidth="1.4" />
                                        <rect x="56" y="6" width="12" height="12" rx="2" stroke="#ffffff" strokeWidth="1.4" />
                                    </svg>
                                </div>

                                <h2
                                    className="mt-6 text-[clamp(1.65rem,2.6vw,2.35rem)] font-black uppercase leading-[1.05] tracking-[-0.02em] text-white"
                                    style={{ fontFamily: DISPLAY_FONT }}
                                >
                                    How MST Fixes It
                                </h2>

                                <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-white/85">
                                    MST enables institutions to issue credentials with a
                                    permanently locked blockchain verification record. Each
                                    credential gets a unique hash anchored on-chain and a QR code
                                    on the document. Anyone can scan to verify instantly. The
                                    institution does not need to maintain a separate verification
                                    hotline — the blockchain does the verification automatically,
                                    globally, and free of charge at the point of checking.
                                </p>
                            </div>
                        </div>
                    )}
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
                { label: "Degrees", icon: "award" },
                { label: "QR Code", icon: "shield" },
                { label: "SARAL", icon: "layers" },
                { label: "WASMify", icon: "code" },
                { label: "FortunaX", icon: "zap" },
            ]}
            cards={[
                {
                    no: "01",
                    title: "University Degree Verification",
                    body: "University degrees issued with MST blockchain verification — employers globally confirm authenticity in seconds.",
                },
                {
                    no: "02",
                    title: "Online Learning Certificates",
                    body: "Completion certificates from digital courses anchored on-chain — as trusted as a traditional paper qualification.",
                },
                {
                    no: "03",
                    title: "Professional Skill Records",
                    body: "Industry-specific skill and competency certifications issued and verified on MST blockchain for hiring and regulatory compliance.",
                },
            ]}
        />
    );
}

/* ------------------------------------------------------------------ */
/* Section 5: See How it Works Step by Step (Synchronized Dual Spine) */
/* ------------------------------------------------------------------ */

function StepByStepFlowsSection() {
    return (
        <DualReadingFlows
            id="credential-flows"
            eyebrow="HOW IT WORKS"
            titleLead="See How it Works "
            titleAccent="Step by Step."
            subtitle="Two simple flows, one for the issuer or creator, and one for the verifier or user. Both powered by MST Blockchain behind the scenes."
            leftTitle="Creator / Issuer Flow"
            leftBadge="Issuer"
            leftSteps={CREATOR_FLOW.map((body) => ({ body }))}
            rightTitle="User / Verifier Flow"
            rightBadge="Verifier"
            rightSteps={VERIFIER_FLOW.map((body) => ({ body }))}
            metrics={OUTCOME_METRICS}
        />
    );
}

/* ------------------------------------------------------------------ */
/* Page Entry                                                         */
/* ------------------------------------------------------------------ */

export default function EducationCredentialsPage() {
    const { theme } = useTheme();
    const isLight = theme === "light";

    return (
        <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
          <SectionReveal />
            <EducationHeroSection isLight={isLight} />
            <CredentialIntroSection isLight={isLight} />
            <ProblemAndSolutionSection />
            <ProofsOfConceptSection />
            <StepByStepFlowsSection />

            <ReadyToBuildSection
                headingTop="Ready to Build"
                headingBottom="Education Credentials on MST?"
                description="Our team will walk you through exactly how MST's protocols — SARAL, WASMify, Klethesia, and FortunaX — deliver this use case for your organization."
                primaryCta={{ label: "Contact Our Experts", href: "/contact" }}
                secondaryCta={null}
                ariaLabel="Ready to Build Education Credentials on MST"
                className="pt-12 sm:pt-16 lg:pt-20"
            />

            <NewsletterSection />
        </main>
    );
}
