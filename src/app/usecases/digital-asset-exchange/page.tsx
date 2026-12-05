"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { ProofOfConceptFlow } from "@/components/sections/ProofOfConceptFlow";
import { DualReadingFlows } from "@/components/sections/DualReadingFlows";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
    'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

/* ------------------------------------------------------------------ */
/* Content Data (Strictly Grounded in Provided Copy)                  */
/* ------------------------------------------------------------------ */

const HERO_METRICS = [
    {
        value: "$3B+",
        label: "Lost to Centralized Exchange Failures",
        source: "CoinGecko Exchange Report 2024",
        accent: false,
    },
    {
        value: "FTX: $8B",
        label: "Customer Funds Lost in Single Exchange Collapse",
        source: "US DOJ 2023",
        accent: false,
    },
    {
        value: "0.1-0.5%",
        label: "Average DEX Trading Fee",
        source: "Uniswap / DeFi Research",
        accent: false,
    },
    {
        value: "Non-Custodial",
        label: "MST Exchange Architecture",
        source: "By Design",
        accent: true,
    },
];

const CORE_PILLARS = [
    {
        id: "custody",
        no: "01",
        tag: "ATOMIC SWAP",
        title: "Non-Custodial — You Keep Your Assets",
        body: "Users maintain custody of all assets until the exact moment a trade executes — at which point an atomic on-chain swap occurs simultaneously. No exchange ever holds your funds.",
        highlight: "Zero Exchange Custody",
    },
    {
        id: "ledger",
        no: "02",
        tag: "ORDER BOOK ON-CHAIN",
        title: "Every Trade on MST Blockchain",
        body: "Every order, match, and settlement is permanently recorded on MST via FortunaX consensus. Market activity is fully transparent — any participant independently verifies any trade.",
        highlight: "Transparent Order Book",
    },
    {
        id: "finality",
        no: "03",
        tag: "FORTUNAX SPEED",
        title: "Fast Finality, Minimal Fees",
        body: "MST's FortunaX consensus provides near-instant finality — trades settle in seconds. Low network fees make high-frequency and small-value trading economically viable for all participants.",
        highlight: "Seconds Settlement",
    },
];

const COMPARISON_BRIDGES = [
    {
        no: "01",
        shiftBadge: "$8B Lost → Atomic Swap",
        web2: "FTX collapse cost customers $8B — centralized exchanges hold your funds with no accountability",
        mst: "MST non-custodial design — exchange never holds funds; atomic swap eliminates counterparty risk entirely",
    },
    {
        no: "02",
        shiftBadge: "Opaque → On-Chain",
        web2: "Centralized exchange price manipulation documented globally — order book opacity enables unfair practices",
        mst: "Every order and match on MST is on-chain — market manipulation visible to any participant instantly",
    },
    {
        no: "03",
        shiftBadge: "0.5–2% → Under 0.1%",
        web2: "High trading fees (0.5–2% on centralized exchanges) make small-value trading uneconomical",
        mst: "MST fees under 0.1% — micro-trades and frequent trading economically viable for retail participants",
    },
    {
        no: "04",
        shiftBadge: "1–3 Days → Seconds",
        web2: "Settlement takes 1–3 business days on traditional platforms — capital locked unproductively",
        mst: "FortunaX finality — MST trades settle in seconds, freeing capital for immediate redeployment",
    },
];

const MST_PROTOCOLS = [
    {
        id: "fortunax",
        code: "INSTANT FINALITY",
        name: "FortunaX Consensus",
        title: "Sub-Second Trade Settlement",
        body: "FortunaX provides near-instant finality for trade settlement — far faster than most blockchain competitors. Assets are in the buyer's wallet in seconds after a match is found.",
    },
    {
        id: "wasmify",
        code: "MULTI-ASSET LISTING",
        name: "WASMify Protocol",
        title: "Any Asset Type Can Be Listed",
        body: "WASMify's multi-language support enables any tokenized asset — real estate tokens, commodity tokens, gaming assets, carbon credits — to be traded on MST exchange using consistent smart contract infrastructure.",
    },
    {
        id: "satva",
        code: "ANTI-FRONT-RUNNING",
        name: "Satva Shuffle Protocol",
        title: "Fair and Random Validator Selection",
        body: "Satva Shuffle ensures the validators confirming trades are randomly selected — no entity can stack the validation process to front-run or manipulate trade settlement in their favor.",
    },
];

const ISSUER_STEPS = [
    {
        title: "Issuer: Step 1",
        body: "Assets listed in MST exchange smart contract — WASMify enables any tokenized asset type to be listed",
    },
    {
        title: "Issuer: Step 2",
        body: "Users connect Bridge-Key Wallet — assets remain fully in user custody, not transferred to any exchange",
    },
    {
        title: "Issuer: Step 3",
        body: "Order placed and submitted to smart contract order book — visible on-chain to all participants immediately",
    },
    {
        title: "Issuer: Step 4",
        body: "Smart contract matches best available counter-order — both sides verified eligible before execution",
    },
    {
        title: "Issuer: Step 5",
        body: "Atomic swap executes on MST via Fortunax — both parties receive assets simultaneously, no counterparty risk",
    },
];

const USER_STEPS = [
    {
        title: "User: Step 1",
        body: "Trader connects Bridge-Key Wallet — assets visible in wallet, not deposited to any exchange account",
    },
    {
        title: "User: Step 2",
        body: "Views MST on-chain order book — fully transparent, every order verifiable by any participant",
    },
    {
        title: "User: Step 3",
        body: "Places buy or sell order — submitted to smart contract, visible on MST blockchain immediately",
    },
    {
        title: "User: Step 4",
        body: "Smart contract matches order — atomic swap executes, Fortunax confirms settlement in seconds",
    },
    {
        title: "User: Step 5",
        body: "Asset appears in Bridge-Key Wallet immediately — no settlement delay, no withdrawal waiting period",
    },
];

const SUMMARY_STATS = [
    { label: "Zero Exchange Custody Risk", value: "Non-Custodial", accent: false },
    { label: "Trade Settlement", value: "Seconds", accent: false },
    { label: "Trade Transparency", value: "100%", accent: false },
    { label: "Zero Counterparty Risk", value: "Atomic", accent: true },
];

/* ------------------------------------------------------------------ */
/* Custom Single-Stroke Architectural SVG Marks                       */
/* ------------------------------------------------------------------ */

function ExchangePillarMark({ id }: { id: string }) {
    const stroke = "#e22b35";
    if (id === "custody") {
        return (
            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
                <rect x="6" y="9" width="22" height="16" rx="3" stroke={stroke} strokeWidth="1.6" />
                <path d="M20 17h8" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="14" cy="17" r="3" stroke={stroke} strokeWidth="1.6" />
            </svg>
        );
    }
    if (id === "ledger") {
        return (
            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
                <rect x="6" y="7" width="9" height="9" rx="2" stroke={stroke} strokeWidth="1.6" />
                <rect x="19" y="18" width="9" height="9" rx="2" stroke={stroke} strokeWidth="1.6" />
                <path
                    d="M15 11.5h7v6.5M19 22.5h-7V16"
                    stroke={stroke}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        );
    }
    return (
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
            <path
                d="M19 5 9.5 18.5H17l-2 10.5L24.5 15.5H17L19 5Z"
                stroke={stroke}
                strokeWidth="1.6"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function ProtocolGlyph({ id }: { id: string }) {
    const stroke = "#e22b35";
    if (id === "fortunax") {
        return (
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                <polygon points="13,2 23,7.5 23,18.5 13,24 3,18.5 3,7.5" stroke={stroke} strokeWidth="1.6" />
                <path d="M9.5 13.2 12 15.8 17 10.5" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        );
    }
    if (id === "wasmify") {
        return (
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                <path d="m8 7-5 6 5 6M18 7l5 6-5 6M15 5l-4 16" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        );
    }
    return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="2.5" stroke={stroke} strokeWidth="1.5" />
            <circle cx="19" cy="7" r="2.5" stroke={stroke} strokeWidth="1.5" />
            <circle cx="13" cy="19" r="2.5" fill={stroke} />
            <path d="M8.8 9.2 11.8 16.5M17.2 9.2 14.2 16.5M9.5 7h7" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/* Hero Background (Exact Match to Payments Page Halftone Wave)       */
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
/* Section 1: Centered Hero + 4-Column Stat Strip                     */
/* ------------------------------------------------------------------ */

function ExchangeHeroSection({ isLight }: { isLight: boolean }) {
    return (
        <section className="relative flex flex-col justify-between min-h-[640px] sm:min-h-screen bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-white overflow-hidden pt-24 sm:pt-32">
            <HalftoneCrimsonWave isLight={isLight} />

            <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-12 sm:py-16">
                <div className="mx-auto w-full max-w-[1000px]">
                    <h1
                        className="text-[clamp(2.3rem,6.6vw,4.7rem)] font-black uppercase leading-[0.95] tracking-[-0.025em]"
                        style={{ fontFamily: DISPLAY_FONT }}
                    >
                        <span className="block text-[#131314] dark:text-white">
                            DIGITAL ASSET
                        </span>
                        <span className="block text-[#e22b35]">EXCHANGE.</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-[620px] text-[15.5px] sm:text-[18px] leading-[1.6] text-[#4B5563] dark:text-white/75">
                        Trade on MST with confidence — non-custodial, instant settlement,
                        and every transaction permanently verifiable.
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

            {/* Bottom 4-Column Stat Strip */}
            <div className="relative z-10 w-full border-y border-[#131314]/12 dark:border-white/15 bg-white/85 dark:bg-[#060608]/95 backdrop-blur-sm">
                <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
                    <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#131314]/10 dark:divide-white/10">
                        {HERO_METRICS.map((item) => (
                            <div
                                key={item.label}
                                className={`px-4 sm:px-7 py-5 sm:py-6 text-center ${item.accent ? "bg-[#e22b35]/5 dark:bg-[#e22b35]/10" : ""
                                    }`}
                            >
                                <div
                                    className={`text-[clamp(1.45rem,2.7vw,2.25rem)] font-bold leading-none tracking-[-0.02em] ${item.accent
                                        ? "text-[#e22b35]"
                                        : "text-[#131314] dark:text-white"
                                        }`}
                                    style={{ fontFamily: DISPLAY_FONT }}
                                >
                                    {item.value}
                                </div>
                                <div className="mt-2 font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.11em] text-[#131314]/80 dark:text-white/75">
                                    {item.label}
                                </div>
                                <div className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#6B7280] dark:text-white/45">
                                    {item.source}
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
/* Section 2: Overview & Non-Custodial Atomic Pillars                 */
/* ------------------------------------------------------------------ */

function OverviewExchangeSection({ isLight }: { isLight: boolean }) {
    const [selectedIdx, setSelectedIdx] = useState(0);
    const current = CORE_PILLARS[selectedIdx];

    return (
        <section
            className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
            style={{
                backgroundImage: isLight
                    ? "radial-gradient(rgba(15,23,42,0.06) 1px, transparent 1px)"
                    : "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
                backgroundSize: "34px 34px",
            }}
        >
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-6">
                        <h2
                            className="text-[clamp(1.9rem,3.4vw,3rem)] font-black uppercase leading-[1] tracking-[-0.025em]"
                            style={{ fontFamily: DISPLAY_FONT }}
                        >
                            <span className="text-[#131314] dark:text-white">
                                What is a Blockchain Digital{" "}
                            </span>
                            <span className="text-[#e22b35]">Asset Exchange on MST?</span>
                        </h2>
                        <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.72] text-[#374151] dark:text-white/75">
                            A digital asset exchange on MST is a trading platform where
                            buying, selling, and settlement happen on-chain — with full
                            transparency and without any need to trust a centralized operator
                            with your funds. Think of it like a stock exchange where trades
                            are matched by smart contract logic and settled permanently on
                            MST — visible to anyone who wants to verify them. Users keep
                            custody of their assets until the exact moment a trade executes.
                        </p>
                    </div>

                    <div className="lg:col-span-6">
                        <div
                            className="relative overflow-hidden rounded-[18px] border border-[#e22b35]/35 p-7 sm:p-9 text-white"
                            style={{
                                background:
                                    "linear-gradient(150deg, #1b0509 0%, #3d0711 52%, #7d081e 100%)",
                            }}
                        >
                            <div className="flex items-center justify-between border-b border-white/15 pb-4">
                                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff8a93]">
                                    {current.no} · {current.tag}
                                </span>
                                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white">
                                    {current.highlight}
                                </span>
                            </div>

                            <div className="mt-6 flex items-start gap-4">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] border border-white/15 bg-black/35">
                                    <ExchangePillarMark id={current.id} />
                                </div>
                                <div>
                                    <h3
                                        className="text-[20px] sm:text-[23px] font-bold leading-[1.2] text-white"
                                        style={{ fontFamily: DISPLAY_FONT }}
                                    >
                                        {current.title}
                                    </h3>
                                    <p className="mt-3 text-[14.5px] leading-[1.68] text-white/85">
                                        {current.body}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3 Selectable Custody & Settlement Pillars */}
                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                    {CORE_PILLARS.map((pillar, idx) => {
                        const active = idx === selectedIdx;
                        return (
                            <button
                                key={pillar.id}
                                type="button"
                                onClick={() => setSelectedIdx(idx)}
                                className={`text-left rounded-[16px] border p-6 sm:p-7 transition-all cursor-pointer flex flex-col justify-between ${active
                                    ? "border-[#e22b35] bg-white dark:bg-[#0b0d13] shadow-[0_12px_32px_rgba(226,43,53,0.1)] dark:shadow-none"
                                    : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] hover:border-[#e22b35]/50"
                                    }`}
                            >
                                <div>
                                    <div className="flex items-center justify-between">
                                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#e22b35]">
                                            {pillar.no} · {pillar.tag}
                                        </span>
                                        <ExchangePillarMark id={pillar.id} />
                                    </div>
                                    <h3
                                        className="mt-4 text-[19px] font-bold leading-[1.25] tracking-[-0.015em] text-[#131314] dark:text-white"
                                        style={{ fontFamily: DISPLAY_FONT }}
                                    >
                                        {pillar.title}
                                    </h3>
                                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4B5563] dark:text-white/70">
                                        {pillar.body}
                                    </p>
                                </div>
                                <div className="mt-5 pt-4 border-t border-[#131314]/10 dark:border-white/10 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                                    <span
                                        className={
                                            active
                                                ? "text-[#e22b35]"
                                                : "text-[#6B7280] dark:text-white/50"
                                        }
                                    >
                                        {pillar.highlight}
                                    </span>
                                    <span
                                        className={`h-2 w-2 rounded-full ${active
                                            ? "bg-[#e22b35]"
                                            : "bg-[#131314]/15 dark:bg-white/20"
                                            }`}
                                    />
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
/* Section 3: Twin Monolith Towers Connected by SVG Circuit Bridges   */
/* (Distinct Creative Paired-Bridge Architecture — No HTML Table)     */
/* ------------------------------------------------------------------ */

function ComparisonSection() {
    const [focusedIdx, setFocusedIdx] = useState(0);

    return (
        <section className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#F5F7FA] dark:bg-[#000000] py-16 sm:py-24">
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

                {/* Desktop: Two Detached Floating Architectural Monoliths Bridged by Live Circuit Connectors */}
                <div className="mt-10 hidden lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-0">
                    {/* Left Monolith: Traditional / Web2 Approach */}
                    <div className="lg:col-span-5 flex flex-col rounded-[20px] border border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#080a0f] overflow-hidden shadow-[0_12px_36px_rgba(15,23,42,0.05)] dark:shadow-none">
                        <div className="border-b border-[#131314]/10 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#0b0d14] px-7 py-5 flex items-center justify-between">
                            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#4B5563] dark:text-white/65">
                                Traditional / Web2 Approach
                            </span>
                            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#9CA3AF] dark:text-white/40">
                                CUSTODIAL RISK
                            </span>
                        </div>

                        <div className="flex-1 divide-y divide-[#131314]/10 dark:divide-white/10">
                            {COMPARISON_BRIDGES.map((item, idx) => {
                                const active = idx === focusedIdx;
                                return (
                                    <button
                                        key={`web2-${item.no}`}
                                        type="button"
                                        onMouseEnter={() => setFocusedIdx(idx)}
                                        onClick={() => setFocusedIdx(idx)}
                                        className={`w-full h-[126px] px-7 flex items-center gap-4 text-left transition-all cursor-pointer ${active
                                            ? "bg-[#EFEFEE]/80 dark:bg-white/[0.04]"
                                            : "hover:bg-[#F8F9FA] dark:hover:bg-white/[0.02]"
                                            }`}
                                    >
                                        <span
                                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border transition-colors ${active
                                                ? "border-[#131314]/35 dark:border-white/30 bg-[#131314] dark:bg-white/15 text-white"
                                                : "border-[#131314]/15 dark:border-white/15 bg-[#EFEFEE] dark:bg-white/[0.05] text-[#6B7280] dark:text-white/50"
                                                }`}
                                        >
                                            <X className="h-3.5 w-3.5" />
                                        </span>
                                        <p
                                            className={`text-[14px] leading-[1.55] transition-colors ${active
                                                ? "font-semibold text-[#131314] dark:text-white"
                                                : "text-[#4B5563] dark:text-white/65"
                                                }`}
                                        >
                                            {item.web2}
                                        </p>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Center Conduit Column: 4 Animated Transformation Bridges */}
                    <div className="lg:col-span-2 flex flex-col pt-[61px]">
                        {COMPARISON_BRIDGES.map((item, idx) => {
                            const active = idx === focusedIdx;
                            return (
                                <button
                                    key={`bridge-${item.no}`}
                                    type="button"
                                    onMouseEnter={() => setFocusedIdx(idx)}
                                    onClick={() => setFocusedIdx(idx)}
                                    className="relative h-[126px] flex flex-col items-center justify-center px-2 cursor-pointer group"
                                >
                                    {/* Connecting Track Line */}
                                    <div
                                        aria-hidden="true"
                                        className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] transition-all duration-300 ${active
                                            ? "bg-gradient-to-r from-[#131314]/35 via-[#e22b35] to-[#e22b35] shadow-[0_0_12px_rgba(226,43,53,0.6)]"
                                            : "bg-[#131314]/12 dark:bg-white/12 group-hover:bg-[#e22b35]/40"
                                            }`}
                                    />

                                    <div
                                        className={`relative z-10 rounded-full border px-3 py-1.5 text-center font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] transition-all duration-300 whitespace-nowrap ${active
                                            ? "border-[#e22b35] bg-[#e22b35] text-white shadow-[0_4px_18px_rgba(226,43,53,0.45)] scale-105"
                                            : "border-[#131314]/15 dark:border-white/15 bg-white dark:bg-[#0b0d12] text-[#4B5563] dark:text-white/65"
                                            }`}
                                    >
                                        {item.shiftBadge}
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right Monolith: MST Blockchain Specific Advantage */}
                    <div
                        className="lg:col-span-5 flex flex-col rounded-[20px] border border-[#e22b35]/45 overflow-hidden text-white shadow-[0_18px_48px_rgba(226,43,53,0.16)] dark:shadow-none"
                        style={{
                            background:
                                "linear-gradient(155deg, #190408 0%, #360610 52%, #6e071a 100%)",
                        }}
                    >
                        <div className="border-b border-white/15 bg-black/25 px-7 py-5 flex items-center justify-between">
                            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#ff8a93]">
                                MST Blockchain Specific Advantage
                            </span>
                            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-white/75">
                                ATOMIC ON-CHAIN
                            </span>
                        </div>

                        <div className="flex-1 divide-y divide-white/12">
                            {COMPARISON_BRIDGES.map((item, idx) => {
                                const active = idx === focusedIdx;
                                return (
                                    <button
                                        key={`mst-${item.no}`}
                                        type="button"
                                        onMouseEnter={() => setFocusedIdx(idx)}
                                        onClick={() => setFocusedIdx(idx)}
                                        className={`w-full h-[126px] px-7 flex items-center gap-4 text-left transition-all cursor-pointer ${active
                                            ? "bg-white/[0.08]"
                                            : "hover:bg-white/[0.04]"
                                            }`}
                                    >
                                        <span
                                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] transition-all ${active
                                                ? "bg-[#e22b35] text-white shadow-[0_0_16px_rgba(226,43,53,0.75)] scale-105"
                                                : "bg-white/15 text-white/85"
                                                }`}
                                        >
                                            <Check className="h-3.5 w-3.5" />
                                        </span>
                                        <p
                                            className={`text-[14.5px] leading-[1.55] transition-colors ${active ? "font-bold text-white" : "text-white/80"
                                                }`}
                                        >
                                            {item.mst}
                                        </p>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Mobile / Tablet Paired Cards */}
                <div className="mt-10 space-y-4 lg:hidden">
                    {COMPARISON_BRIDGES.map((item) => (
                        <div
                            key={`mob-${item.no}`}
                            className="overflow-hidden rounded-[16px] border border-[#131314]/12 dark:border-white/12"
                        >
                            <div className="bg-white dark:bg-[#080a0f] p-5 border-b border-[#131314]/10 dark:border-white/10">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7280] dark:text-white/55">
                                        Traditional / Web2
                                    </span>
                                    <span className="rounded-full bg-[#e22b35]/10 px-2.5 py-0.5 font-mono text-[9.5px] font-bold text-[#e22b35]">
                                        {item.shiftBadge}
                                    </span>
                                </div>
                                <p className="text-[14px] leading-[1.6] text-[#374151] dark:text-white/75">
                                    {item.web2}
                                </p>
                            </div>
                            <div
                                className="p-5 text-white"
                                style={{
                                    background:
                                        "linear-gradient(150deg, #1b0509 0%, #3d0711 54%, #75071b 100%)",
                                }}
                            >
                                <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#ff8a93] mb-2">
                                    MST Blockchain Advantage
                                </span>
                                <p className="text-[14.5px] font-semibold leading-[1.6] text-white">
                                    {item.mst}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Section 4: Problem / Solution Split + Interactive Protocol Stage   */
/* ------------------------------------------------------------------ */

function ProtocolStageVisual({ id }: { id: string }) {
    if (id === "fortunax") {
        return (
            <svg
                viewBox="0 0 360 120"
                className="w-full max-w-[360px] h-auto"
                fill="none"
                aria-hidden="true"
            >
                <line
                    x1="44"
                    y1="60"
                    x2="316"
                    y2="60"
                    stroke="#ff8a93"
                    strokeOpacity="0.28"
                    strokeWidth="1.5"
                />
                <line
                    x1="44"
                    y1="60"
                    x2="316"
                    y2="60"
                    stroke="#e22b35"
                    strokeWidth="2"
                    strokeDasharray="10 14"
                    className="animate-[pulse_2s_ease-in-out_infinite]"
                />
                <circle cx="44" cy="60" r="16" fill="rgba(255,255,255,0.08)" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.4" />
                <circle cx="44" cy="60" r="5" fill="#ffffff" />

                <circle cx="180" cy="60" r="34" stroke="#e22b35" strokeOpacity="0.32" strokeWidth="1.2" />
                <circle cx="180" cy="60" r="24" stroke="#ff8a93" strokeOpacity="0.6" strokeWidth="1.4" />
                <circle cx="180" cy="60" r="12" fill="#e22b35" />
                <path
                    d="M174.5 60.2 178.2 63.8 185.8 56.2"
                    stroke="#ffffff"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                <circle cx="316" cy="60" r="16" fill="rgba(226,43,53,0.28)" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.4" />
                <circle cx="316" cy="60" r="5" fill="#ffffff" />
            </svg>
        );
    }

    if (id === "wasmify") {
        return (
            <svg
                viewBox="0 0 360 120"
                className="w-full max-w-[360px] h-auto"
                fill="none"
                aria-hidden="true"
            >
                {[24, 48, 72, 96].map((y, idx) => (
                    <g key={y}>
                        <path
                            d={`M 58 ${y} C 115 ${y}, 125 60, 180 60`}
                            stroke="#ff8a93"
                            strokeOpacity={0.35 + idx * 0.12}
                            strokeWidth="1.4"
                        />
                        <rect
                            x="28"
                            y={y - 8}
                            width="30"
                            height="16"
                            rx="4"
                            fill="rgba(255,255,255,0.08)"
                            stroke="rgba(255,255,255,0.45)"
                            strokeWidth="1.2"
                        />
                        <circle cx="43" cy={y} r="2.5" fill="#ff8a93" />
                    </g>
                ))}

                <polygon
                    points="206,36 226,48 226,72 206,84 186,72 186,48"
                    fill="#e22b35"
                    fillOpacity="0.28"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                />
                <circle cx="206" cy="60" r="7" fill="#ffffff" />
                <path d="M226 60h88" stroke="#ff8a93" strokeOpacity="0.6" strokeWidth="1.6" />
                <circle cx="322" cy="60" r="11" fill="#e22b35" stroke="#ffffff" strokeWidth="1.4" />
            </svg>
        );
    }

    return (
        <svg
            viewBox="0 0 360 120"
            className="w-full max-w-[360px] h-auto"
            fill="none"
            aria-hidden="true"
        >
            <circle cx="180" cy="60" r="42" stroke="#ff8a93" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="4 4" />
            {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
                const rad = (deg * Math.PI) / 180;
                const cx = +(180 + Math.cos(rad) * 42).toFixed(3);
                const cy = +(60 + Math.sin(rad) * 42).toFixed(3);
                const highlighted = idx % 2 === 0;
                return (
                    <g key={deg}>
                        <line
                            x1="180"
                            y1="60"
                            x2={cx}
                            y2={cy}
                            stroke="#ff8a93"
                            strokeOpacity={highlighted ? 0.65 : 0.22}
                            strokeWidth="1.3"
                        />
                        <circle
                            cx={cx}
                            cy={cy}
                            r={highlighted ? 8 : 5.5}
                            fill={highlighted ? "#e22b35" : "rgba(255,255,255,0.12)"}
                            stroke="#ffffff"
                            strokeOpacity={highlighted ? 0.95 : 0.4}
                            strokeWidth="1.3"
                        />
                    </g>
                );
            })}
            <circle cx="180" cy="60" r="11" fill="#ffffff" />
        </svg>
    );
}

function ProblemSolutionSection({ isLight }: { isLight: boolean }) {
  return (
    <section
      className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
      style={{
        backgroundImage: isLight
          ? "linear-gradient(to right, rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.035) 1px, transparent 1px)"
          : "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        {/* Monolith: Problem vs Solution */}
        <div className="grid grid-cols-1 overflow-hidden rounded-[18px] border border-[#131314]/12 dark:border-white/12 lg:grid-cols-12">
          {/* Left: The Problem */}
          <div className="lg:col-span-6 bg-[#F8F9FA] dark:bg-[#07080b] p-7 sm:p-11 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#e22b35]">
                THE PROBLEM
              </span>
              <h2
                className="mt-3 text-[clamp(1.5rem,2.4vw,2.15rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Centralized Exchanges Are a Single Point of Trust — That Keeps
                Failing
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#4B5563] dark:text-white/70">
                Traditional centralized exchanges require users to deposit funds
                into the exchange&apos;s control. FTX alone lost $8 billion in
                customer funds. Exchanges can manipulate prices, halt trading
                unfairly, or collapse without warning. Settlement is opaque.
                Users have no way to verify their funds actually exist until
                withdrawal — which may be blocked when they need it most.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#131314]/10 dark:border-white/10 pt-5">
              <div className="rounded-[10px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0c0e14] p-3.5">
                <div
                  className="text-[22px] font-black text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  $3B+
                </div>
                <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/50">
                  Lost to CEX Failures
                </div>
              </div>
              <div className="rounded-[10px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0c0e14] p-3.5">
                <div
                  className="text-[22px] font-black text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  $8B
                </div>
                <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/50">
                  Lost in FTX Collapse
                </div>
              </div>
            </div>
          </div>

          {/* Right: How MST Specifically Solves It */}
          <div
            className="lg:col-span-6 p-7 sm:p-11 text-white flex flex-col justify-between"
            style={{
              background:
                "linear-gradient(150deg, #1b0509 0%, #3d0711 52%, #7d081e 100%)",
            }}
          >
            <div>
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#ff8a93]">
                ARCHITECTURE SOLUTION
              </span>
              <h2
                className="mt-3 text-[clamp(1.5rem,2.4vw,2.15rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                How MST Specifically Solves It
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-white/85">
                MST&apos;s non-custodial architecture eliminates the fundamental
                vulnerability — no exchange ever holds user funds. WASMify
                enables any tokenized asset type to trade on the same
                infrastructure — real estate, commodities, gaming assets, carbon
                credits. Satva Shuffle prevents validator manipulation. FortunaX
                settles trades in seconds. The result is an exchange where the
                FTX scenario is structurally impossible.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-2.5 border-t border-white/15 pt-5">
              {MST_PROTOCOLS.map((proto) => (
                <div
                  key={proto.id}
                  className="rounded-[10px] border border-white/15 bg-black/30 p-3 text-center"
                >
                  <span className="block font-mono text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#ff8a93]">
                    {proto.code}
                  </span>
                  <span className="mt-1 block text-[12px] font-bold text-white">
                    {proto.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section 5: Proofs of Concept (Curved Wave Flow)                    */
/* ------------------------------------------------------------------ */

function ProofsOfConceptSection() {
  return (
    <ProofOfConceptFlow
      subtitle="Real-world applications showing how MST blockchain delivers this use case across different industries and contexts."
      ctaLabel="Book a Demo"
      ctaHref="/contact"
      tiles={[
        { label: "Bridge-Key", icon: "wallet" },
        { label: "WASMify", icon: "code" },
        { label: "FortunaX", icon: "zap" },
        { label: "Satva Shuffle", icon: "layers" },
        { label: "Custody", icon: "shield" },
      ]}
      cards={[
        {
          no: "01",
          title: "MST Ecosystem Token Exchange",
          body: "Native MST ecosystem tokens trade on-chain with fully transparent order books, smart contract matching, and instant FortunaX settlement.",
        },
        {
          no: "02",
          title: "Tokenized Real-World Asset Trading",
          body: "Property tokens, gold tokens, and commodity tokens trade on MST exchange with verified ownership transfer recorded on-chain at settlement.",
        },
        {
          no: "03",
          title: "Community Asset Marketplace",
          body: "Gaming assets, NFT tickets, and community tokens trade peer-to-peer with smart contract escrow and atomic settlement via MST.",
        },
      ]}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 6: What Makes MST the Right Blockchain for This            */
/* ------------------------------------------------------------------ */

function MstProtocolsSpotlightSection() {
  const [activeProtoIdx, setActiveProtoIdx] = useState(0);
  const activeProto = MST_PROTOCOLS[activeProtoIdx];

  return (
    <section className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#F5F7FA] dark:bg-[#000000] py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="rounded-[20px] border border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#07080b] p-5 sm:p-7 shadow-[0_12px_36px_rgba(15,23,42,0.05)] dark:shadow-none">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column: Header + Compact Protocol Selector List */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div>
                <h2
                  className="text-[clamp(1.5rem,2.3vw,2.05rem)] font-black uppercase leading-[1.04] tracking-[-0.02em]"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  <span className="text-[#131314] dark:text-white">
                    What Makes MST the{" "}
                  </span>
                  <span className="text-[#e22b35]">
                    Right Blockchain for This
                  </span>
                </h2>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#4B5563] dark:text-white/65">
                  MST was built specifically for real-world use cases — not
                  adapted from DeFi tooling. Here is how MST&apos;s unique
                  protocols give this application capabilities no generic
                  blockchain solution can match.
                </p>
              </div>

              <div className="space-y-2">
                {MST_PROTOCOLS.map((proto, idx) => {
                  const selected = idx === activeProtoIdx;
                  return (
                    <button
                      key={proto.id}
                      type="button"
                      onClick={() => setActiveProtoIdx(idx)}
                      className={`w-full flex items-center justify-between gap-3 rounded-[12px] border px-3.5 py-3 text-left transition-all cursor-pointer ${
                        selected
                          ? "border-[#e22b35] border-l-[3px] bg-[#F8F9FA] dark:bg-[#0d0f16] shadow-[0_4px_16px_rgba(226,43,53,0.08)] dark:shadow-none"
                          : "border-[#131314]/10 dark:border-white/10 bg-transparent hover:border-[#e22b35]/40"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] font-mono text-[10.5px] font-bold transition-colors ${
                            selected
                              ? "bg-[#e22b35] text-white"
                              : "bg-[#EFEFEE] dark:bg-white/[0.06] text-[#4B5563] dark:text-white/60"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`text-[14px] font-bold truncate ${
                              selected
                                ? "text-[#131314] dark:text-white"
                                : "text-[#4B5563] dark:text-white/75"
                            }`}
                            style={{ fontFamily: DISPLAY_FONT }}
                          >
                            {proto.name}
                          </div>
                          <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#e22b35]">
                            {proto.code}
                          </div>
                        </div>
                      </div>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[#e22b35]/20 bg-[#e22b35]/[0.05] dark:bg-[#e22b35]/10">
                        <ProtocolGlyph id={proto.id} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Compact Deep-Crimson Showcase Stage */}
            <div className="lg:col-span-7">
              <div
                className="relative flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#e22b35]/40 p-5 sm:p-7 text-white"
                style={{
                  background:
                    "linear-gradient(148deg, #170408 0%, #34060f 52%, #680718 100%)",
                }}
              >
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff8a93]">
                    {activeProto.name} · {activeProto.code}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-white/60">
                    0{activeProtoIdx + 1} / 0{MST_PROTOCOLS.length}
                  </span>
                </div>

                <div className="my-4 flex items-center justify-center rounded-[12px] border border-white/10 bg-black/25 px-4 py-4">
                  <div className="w-full max-w-[260px]">
                    <ProtocolStageVisual id={activeProto.id} />
                  </div>
                </div>

                <div>
                  <h3
                    className="text-[20px] sm:text-[23px] font-black leading-[1.15] tracking-[-0.02em] text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {activeProto.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] sm:text-[14.5px] leading-[1.62] text-white/85">
                    {activeProto.body}
                  </p>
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
/* Section 6: Issuer & User Flows (Pure Reading Architecture)         */
/* ------------------------------------------------------------------ */

function ExchangeFlowsSection() {
    return (
        <DualReadingFlows
            id="flows"
            leftTitle="Creator / Issuer Flow"
            leftSteps={ISSUER_STEPS}
            rightTitle="User / Verifier Flow"
            rightSteps={USER_STEPS}
            metrics={SUMMARY_STATS}
        />
    );
}

/* ------------------------------------------------------------------ */
/* Page Entry                                                         */
/* ------------------------------------------------------------------ */

export default function DigitalAssetExchangePage() {
    const { theme } = useTheme();
    const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      <ExchangeHeroSection isLight={isLight} />
      <OverviewExchangeSection isLight={isLight} />
      <ComparisonSection />
      <ProblemSolutionSection isLight={isLight} />
      <ProofsOfConceptSection />
      <MstProtocolsSpotlightSection />
      <ExchangeFlowsSection />

            <ReadyToBuildSection
                headingTop="Ready to Build Digital Asset"
                headingBottom="Exchange on MST?"
                description="Our team will walk you through how non-custodial atomic swaps, WASMify multi-asset listing, Satva Shuffle fairness, and FortunaX finality power high-integrity markets on MST."
                primaryCta={{ label: "Contact Our Experts", href: "/contact" }}
                secondaryCta={null}
                ariaLabel="Ready to Build Digital Asset Exchange on MST"
                className="pt-12 sm:pt-16 lg:pt-20"
            />

            <NewsletterSection />
        </main>
    );
}
