"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Check, X } from "lucide-react";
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
        value: "₹26,000Cr",
        label: "Charitable Donations in India Annually",
        source: "CAF India Giving Report 2024",
        accent: false,
    },
    {
        value: "63%",
        label: "Donors Stop Giving Due to Lack of Transparency",
        source: "Giving Evidence 2024",
        accent: false,
    },
    {
        value: "30%",
        label: "Average Charity Admin Cost (Old Model)",
        source: "Charity Navigator",
        accent: false,
    },
    {
        value: "2%",
        label: "Overhead on MST Smart Contract Campaigns",
        source: "Blockchain by Design",
        accent: true,
    },
];

const CORE_PILLARS = [
    {
        id: "traceable",
        no: "01",
        tag: "LIVE PIPELINE",
        title: "Every Rupee is Traceable in Real Time",
        body: "All donations, transfers, and disbursements are recorded on MST the moment they happen. Donors log in and see their money's exact location in the pipeline — not just a year-end report.",
        highlight: "Real-Time Ledger",
    },
    {
        id: "milestones",
        no: "02",
        tag: "SMART ESCROW",
        title: "Funds Release Only on Verified Milestones",
        body: "Smart contracts hold donations in escrow. They cannot be touched until a defined milestone is genuinely achieved and verified. Organizations cannot access funds ahead of their intended purpose.",
        highlight: "Milestone-Locked",
    },
    {
        id: "audit",
        no: "03",
        tag: "PUBLIC RECORD",
        title: "Permanent Public Audit Trail",
        body: "The complete disbursement history is permanently on MST blockchain — accessible to donors, tax authorities, regulators, and the general public for full independent verification at any time.",
        highlight: "Independent Verification",
    },
];

const COMPARISON_ROWS = [
    {
        no: "01",
        web2: "Donors receive an annual report — no way to verify how funds were actually used",
        mst: "Live on-chain tracking — donors see every transaction the moment it occurs",
    },
    {
        no: "02",
        web2: "Admin costs average 20–30% of donations — platforms and banks take their share",
        mst: "Smart contract automation reduces overhead to under 2% — more reaches beneficiaries",
    },
    {
        no: "03",
        web2: "No mechanism to enforce milestone-based fund release — organizations access funds freely",
        mst: "Escrow smart contracts hold funds until milestone verification — structurally enforced",
    },
    {
        no: "04",
        web2: "Donation receipts are PDFs any organization can fabricate — unverifiable",
        mst: "MST receipts are on-chain records — every rupee's movement independently verifiable",
    },
];

const MST_PROTOCOLS = [
    {
        id: "fortunax",
        code: "CONSENSUS",
        name: "FortunaX Consensus",
        title: "Instant Transaction Confirmation",
        body: "Donation transactions are confirmed on MST in seconds via FortunaX — donors receive real-time confirmation and the on-chain record is immediately visible to all authorized parties.",
    },
    {
        id: "usdce",
        code: "STABLE VALUE",
        name: "USDC.e Stablecoin",
        title: "Stable Donation Value in Rupees",
        body: "Donations made in USDC.e maintain stable rupee value throughout the campaign — donors know their contribution is not subject to crypto volatility before it reaches beneficiaries.",
    },
    {
        id: "saral",
        code: "NO-CODE LAUNCH",
        name: "SARAL Protocol",
        title: "Any NGO Can Launch in Minutes",
        body: "MST's SARAL Protocol means any registered NGO, regardless of technical capacity, can launch a fully transparent on-chain donation campaign — with no blockchain expertise required.",
    },
];

const CREATOR_STEPS = [
    "Campaign created using SARAL Protocol — any NGO launches in minutes with no blockchain expertise needed",
    "Smart contract configured with funding goals, milestone definitions, and beneficiary payment structure",
    "USDC.e stablecoin used for donations — ensures stable value throughout campaign duration",
    "Donations received and recorded on MST via FortunaX consensus — real-time on-chain confirmation for donors",
    "Smart contract evaluates milestones and auto-releases funds — every disbursement permanently publicly logged",
];

const VERIFIER_STEPS = [
    "Donor views campaign page with live on-chain funding progress and milestone status — not static estimates",
    "Donates in USDC.e (rupee-stable) — transaction confirmed on MST in seconds with on-chain receipt",
    "Donor dashboard shows real-time fund pipeline — sees their rupees moving toward the milestone",
    "Milestone completion verified on-chain; beneficiary payout confirmed and publicly visible immediately",
    "Donor receives permanent on-chain record of contribution — provable impact for tax purposes and personal records",
];

const SUMMARY_STATS = [
    { label: "Charitable Donations in India Annually", value: "₹26,000Cr", accent: false },
    { label: "Donors Stop Giving Due to Lack of Transparency", value: "63%", accent: false },
    { label: "Average Charity Admin Cost (Old Model)", value: "30%", accent: false },
    { label: "Overhead on MST Smart Contract Campaigns", value: "2%", accent: true },
];

const FAQ_ITEMS = [
    {
        qNo: "Q1",
        question: "What is blockchain charity donation?",
        answer:
            "Blockchain charity donation uses blockchain technology to make donations more transparent, traceable, and verifiable.",
    },
    {
        qNo: "Q2",
        question: "How does blockchain improve charity donations?",
        answer:
            "MST records every donation and disbursement on-chain in real time via FortunaX consensus, holds funds in milestone-locked smart contract escrow, preserves rupee value using USDC.e, and reduces campaign overhead to under 2% compared to traditional 20–30% administrative costs.",
    },
    {
        qNo: "Q3",
        question: "Are blockchain charity donations transparent?",
        answer:
            "Yes. Every donation, transfer, milestone verification, and beneficiary payout is permanently recorded on MST blockchain, making the full disbursement history independently verifiable by donors, tax authorities, regulators, and the general public at any time.",
    },
    {
        qNo: "Q4",
        question: "Can blockchain track charity donations?",
        answer:
            "Yes. Instead of waiting for vague annual reports, donors receive on-chain confirmation in seconds and track their contribution in real time across every milestone right through to verified beneficiary disbursement.",
    },
    {
        qNo: "Q5",
        question: "How can blockchain prevent charity donation fraud?",
        answer:
            "Milestone-locked smart contracts structurally hold donated funds in escrow so organizations cannot touch them before defined milestones are verified. In addition, permanent on-chain records replace PDF donation receipts that could otherwise be fabricated.",
    },
];

/* ------------------------------------------------------------------ */
/* Custom Architectural SVG Marks (Non-Generic, Single-Stroke)        */
/* ------------------------------------------------------------------ */

function PillarDiagram({ id }: { id: string }) {
    const stroke = "#e22b35";
    if (id === "traceable") {
        return (
            <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
            >
                <circle cx="7" cy="18" r="3.5" stroke={stroke} strokeWidth="1.6" />
                <circle cx="18" cy="10" r="3.5" stroke={stroke} strokeWidth="1.6" />
                <circle cx="29" cy="18" r="3.5" fill={stroke} />
                <path
                    d="M10.2 16.2 14.8 11.8M21.2 11.8 25.8 16.2M7 26h22"
                    stroke={stroke}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
                <path
                    d="M25 22.5 29 26l-4 3.5"
                    stroke={stroke}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        );
    }
    if (id === "milestones") {
        return (
            <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
            >
                <rect
                    x="7"
                    y="15"
                    width="22"
                    height="15"
                    rx="3"
                    stroke={stroke}
                    strokeWidth="1.6"
                />
                <path
                    d="M12.5 15V11.5a5.5 5.5 0 0 1 11 0V15"
                    stroke={stroke}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                />
                <path
                    d="M14.5 22.5 17 25l5-5"
                    stroke={stroke}
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        );
    }
    return (
        <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M8 7h14l6 6v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"
                stroke={stroke}
                strokeWidth="1.6"
            />
            <path d="M22 7v6h6" stroke={stroke} strokeWidth="1.6" />
            <path
                d="M11.5 19h11M11.5 24h7"
                stroke={stroke}
                strokeWidth="1.6"
                strokeLinecap="round"
            />
        </svg>
    );
}

function ProtocolGlyph({ id }: { id: string }) {
    const stroke = "#e22b35";
    if (id === "fortunax") {
        return (
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                <polygon
                    points="13,2 23,7.5 23,18.5 13,24 3,18.5 3,7.5"
                    stroke={stroke}
                    strokeWidth="1.6"
                />
                <path
                    d="M9.5 13.2 12 15.8 17 10.5"
                    stroke={stroke}
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        );
    }
    if (id === "usdce") {
        return (
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                <circle cx="13" cy="13" r="9.5" stroke={stroke} strokeWidth="1.6" />
                <path
                    d="M9.5 9h7M9.5 12.2h7M11.5 9c1.8 0 3 .9 3 2.6s-1.2 2.6-3 2.6H9.8l4.9 4.8"
                    stroke={stroke}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        );
    }
    return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
            <rect x="3" y="4" width="8" height="8" rx="1.8" stroke={stroke} strokeWidth="1.6" />
            <rect x="15" y="4" width="8" height="8" rx="1.8" stroke={stroke} strokeWidth="1.6" />
            <rect x="3" y="15" width="8" height="8" rx="1.8" stroke={stroke} strokeWidth="1.6" />
            <path
                d="M19 15v8M15 19h8"
                stroke={stroke}
                strokeWidth="1.7"
                strokeLinecap="round"
            />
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

function CharityHeroSection({ isLight }: { isLight: boolean }) {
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
                            CHARITY DONATIONS
                        </span>
                        <span className="block text-[#e22b35]">&amp; TRANSPARENCY.</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-[600px] text-[15.5px] sm:text-[18px] leading-[1.6] text-[#4B5563] dark:text-white/75">
                        Complete transparency in charitable giving. Donors watch their money
                        reach its destination in real time.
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
                                    className={`text-[clamp(1.6rem,3vw,2.45rem)] font-bold leading-none tracking-[-0.02em] ${item.accent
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
/* Section 2: Overview & Interactive Milestone Escrow Inspector       */
/* ------------------------------------------------------------------ */

function OverviewEscrowSection({ isLight }: { isLight: boolean }) {
    const [selectedIdx, setSelectedIdx] = useState(0);
    const selected = CORE_PILLARS[selectedIdx];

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
                {/* Top Asymmetric Intro + Active Pillar Spotlight */}
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-6">
                        <h2
                            className="text-[clamp(2rem,3.6vw,3.2rem)] font-black uppercase leading-[0.98] tracking-[-0.025em]"
                            style={{ fontFamily: DISPLAY_FONT }}
                        >
                            <span className="text-[#131314] dark:text-white">
                                What is Blockchain{" "}
                            </span>
                            <span className="text-[#e22b35]">Charity on MST?</span>
                        </h2>
                        <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.72] text-[#374151] dark:text-white/75">
                            When you donate to a cause, you usually just have to trust that
                            the money is being used properly. MST changes this completely.
                            Every rupee of every donation is traceable — in real time, by
                            anyone. Fundraising is recorded on-chain. Fund releases are
                            automated by smart contracts that only unlock money when defined
                            milestones are genuinely met. Donors do not just receive a
                            thank-you email — they watch their money move, milestone by
                            milestone, to the beneficiary.
                        </p>
                    </div>

                    {/* Interactive Pillar Architectural Spotlight */}
                    <div className="lg:col-span-6">
                        <div
                            className="relative overflow-hidden rounded-[18px] border border-[#e22b35]/35 p-7 sm:p-9 text-white"
                            style={{
                                background: isLight
                                    ? "linear-gradient(150deg, #1b0509 0%, #3d0711 52%, #7d081e 100%)"
                                    : "linear-gradient(150deg, #160408 0%, #2f060e 52%, #590716 100%)",
                            }}
                        >
                            <div className="flex items-center justify-between border-b border-white/15 pb-4">
                                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff8a93]">
                                    {selected.no} · {selected.tag}
                                </span>
                                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white">
                                    {selected.highlight}
                                </span>
                            </div>

                            <div className="mt-6 flex items-start gap-4">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] border border-white/15 bg-black/35">
                                    <PillarDiagram id={selected.id} />
                                </div>
                                <div>
                                    <h3
                                        className="text-[20px] sm:text-[23px] font-bold leading-[1.2] text-white"
                                        style={{ fontFamily: DISPLAY_FONT }}
                                    >
                                        {selected.title}
                                    </h3>
                                    <p className="mt-3 text-[14.5px] leading-[1.68] text-white/85">
                                        {selected.body}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3 Selectable Pillar Cards */}
                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                    {CORE_PILLARS.map((pillar, idx) => {
                        const active = idx === selectedIdx;
                        return (
                            <button
                                key={pillar.id}
                                type="button"
                                onClick={() => setSelectedIdx(idx)}
                                className={`group text-left rounded-[16px] border p-6 sm:p-7 transition-all cursor-pointer flex flex-col justify-between ${active
                                        ? "border-[#e22b35] bg-white dark:bg-[#0b0d13] shadow-[0_12px_32px_rgba(226,43,53,0.1)] dark:shadow-none"
                                        : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] hover:border-[#e22b35]/50"
                                    }`}
                            >
                                <div>
                                    <div className="flex items-center justify-between">
                                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#e22b35]">
                                            {pillar.no} · {pillar.tag}
                                        </span>
                                        <PillarDiagram id={pillar.id} />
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
/* Section 3: Interactive Master-Detail Outcome Stage (Web2 vs MST)   */
/* ------------------------------------------------------------------ */

function ChamberSchematic({
    no,
    side,
}: {
    no: string;
    side: "web2" | "mst";
}) {
    const isMst = side === "mst";

    if (no === "01") {
        return (
            <svg width="112" height="44" viewBox="0 0 112 44" fill="none" aria-hidden="true">
                {isMst ? (
                    <>
                        <line x1="12" y1="22" x2="100" y2="22" stroke="#ff8a93" strokeOpacity="0.45" strokeWidth="1.5" />
                        {[16, 44, 72, 98].map((cx, i) => (
                            <g key={cx}>
                                <circle cx={cx} cy="22" r="7" fill="#e22b35" fillOpacity={0.22 + i * 0.08} />
                                <circle cx={cx} cy="22" r="3" fill="#ffffff" />
                            </g>
                        ))}
                    </>
                ) : (
                    <>
                        <line x1="12" y1="22" x2="96" y2="22" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 4" strokeWidth="1.5" />
                        <circle cx="16" cy="22" r="3.5" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
                        <rect x="82" y="14" width="18" height="16" rx="3" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" />
                    </>
                )}
            </svg>
        );
    }

    if (no === "02") {
        return (
            <svg width="112" height="44" viewBox="0 0 112 44" fill="none" aria-hidden="true">
                {isMst ? (
                    <>
                        <rect x="8" y="17" width="96" height="10" rx="5" fill="rgba(255,255,255,0.14)" />
                        <rect x="8" y="17" width="94" height="10" rx="5" fill="#e22b35" />
                        <rect x="98" y="17" width="6" height="10" rx="3" fill="#ffffff" fillOpacity="0.45" />
                    </>
                ) : (
                    <>
                        <rect x="8" y="17" width="96" height="10" rx="5" fill="currentColor" fillOpacity="0.1" />
                        <rect x="8" y="17" width="32" height="10" rx="5" fill="currentColor" fillOpacity="0.38" />
                    </>
                )}
            </svg>
        );
    }

    if (no === "03") {
        return (
            <svg width="112" height="44" viewBox="0 0 112 44" fill="none" aria-hidden="true">
                {isMst ? (
                    <>
                        <path d="M14 22h24M74 22h24" stroke="#ff8a93" strokeOpacity="0.55" strokeWidth="1.5" />
                        <rect x="44" y="14" width="24" height="18" rx="4" stroke="#ffffff" strokeWidth="1.5" fill="rgba(226,43,53,0.35)" />
                        <path d="M50 14v-3a6 6 0 0 1 12 0v3" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M53 23l2.2 2.2L60 20.5" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </>
                ) : (
                    <>
                        <path d="M14 22h84" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" />
                        <circle cx="56" cy="22" r="7" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
                        <path d="M52 18l8 8M60 18l-8 8" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
                    </>
                )}
            </svg>
        );
    }

    return (
        <svg width="112" height="44" viewBox="0 0 112 44" fill="none" aria-hidden="true">
            {isMst ? (
                <>
                    <line x1="20" y1="22" x2="92" y2="22" stroke="#ff8a93" strokeOpacity="0.6" strokeWidth="1.5" />
                    {[18, 44, 70, 94].map((x) => (
                        <rect
                            key={x}
                            x={x - 7}
                            y="15"
                            width="14"
                            height="14"
                            rx="3"
                            fill="#e22b35"
                            stroke="#ffffff"
                            strokeOpacity="0.8"
                            strokeWidth="1.2"
                        />
                    ))}
                </>
            ) : (
                <>
                    <rect x="44" y="10" width="24" height="24" rx="3" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" />
                    <path d="M50 18h12M50 24h8" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />
                </>
            )}
        </svg>
    );
}

function ComparisonSection() {
    const [selectedIdx, setSelectedIdx] = useState(0);
    const current = COMPARISON_ROWS[selectedIdx];

    return (
        <section className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#F5F7FA] dark:bg-[#000000] py-16 sm:py-24">
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
                {/* Top Heading + Step Counter */}
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-[740px]">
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

                    <div className="flex items-center gap-2 font-mono text-[11px] font-bold">
                        {COMPARISON_ROWS.map((row, idx) => (
                            <button
                                key={row.no}
                                type="button"
                                onClick={() => setSelectedIdx(idx)}
                                className={`h-9 w-10 rounded-[8px] border transition-colors cursor-pointer ${idx === selectedIdx
                                        ? "border-[#e22b35] bg-[#e22b35] text-white"
                                        : "border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#07080b] text-[#4B5563] dark:text-white/60 hover:border-[#e22b35]/50"
                                    }`}
                            >
                                {row.no}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Interactive Master-Detail Architectural Stage */}
                <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
                    {/* Left Column: 4 Interactive Dimension Selectors */}
                    <div className="lg:col-span-5 flex flex-col gap-3">
                        {COMPARISON_ROWS.map((row, idx) => {
                            const selected = idx === selectedIdx;
                            return (
                                <button
                                    key={row.no}
                                    type="button"
                                    onClick={() => setSelectedIdx(idx)}
                                    className={`group flex-1 text-left rounded-[14px] border p-5 transition-all cursor-pointer flex items-start gap-4 ${selected
                                            ? "border-[#e22b35] border-l-[4px] bg-white dark:bg-[#0b0d13] shadow-[0_10px_28px_rgba(226,43,53,0.1)] dark:shadow-none"
                                            : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] hover:border-[#e22b35]/45"
                                        }`}
                                >
                                    <span
                                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] font-mono text-[11px] font-bold transition-colors ${selected
                                                ? "bg-[#e22b35] text-white"
                                                : "bg-[#131314]/8 dark:bg-white/[0.08] text-[#4B5563] dark:text-white/65"
                                            }`}
                                    >
                                        {row.no}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p
                                            className={`text-[13.5px] font-semibold leading-[1.5] ${selected
                                                    ? "text-[#131314] dark:text-white"
                                                    : "text-[#4B5563] dark:text-white/75"
                                                }`}
                                        >
                                            {row.mst}
                                        </p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right Column: Dual-Chamber Transformation Stage */}
                    <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-[20px] border border-[#131314]/14 dark:border-white/14 shadow-[0_18px_48px_rgba(15,23,42,0.08)] dark:shadow-none">
                        {/* Top Chamber: Traditional / Web2 Bottleneck */}
                        <div className="flex-1 bg-[#FFFFFF] dark:bg-[#080a0f] p-7 sm:p-9 border-b border-[#131314]/10 dark:border-white/10 flex flex-col justify-between gap-6">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <span className="inline-flex items-center gap-2.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/55">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-[6px] border border-[#131314]/15 dark:border-white/15 bg-[#EFEFEE] dark:bg-white/[0.06] text-[#4B5563] dark:text-white/70">
                                        <X className="h-3.5 w-3.5" />
                                    </span>
                                    Traditional / Web2 Approach
                                </span>
                                <div className="text-[#4B5563] dark:text-white/60">
                                    <ChamberSchematic no={current.no} side="web2" />
                                </div>
                            </div>

                            <p className="text-[16.5px] sm:text-[18.5px] font-medium leading-[1.55] text-[#374151] dark:text-white/80">
                                {current.web2}
                            </p>
                        </div>

                        {/* Bottom Chamber: MST Blockchain Specific Advantage */}
                        <div
                            className="relative flex-1 p-7 sm:p-9 text-white flex flex-col justify-between gap-6"
                            style={{
                                background:
                                    "linear-gradient(150deg, #1b0509 0%, #3d0711 52%, #7d081e 100%)",
                            }}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <span className="inline-flex items-center gap-2.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#ff8a93]">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#e22b35] text-white shadow-[0_0_16px_rgba(226,43,53,0.6)]">
                                        <Check className="h-3.5 w-3.5" />
                                    </span>
                                    MST Blockchain Specific Advantage
                                </span>
                                <ChamberSchematic no={current.no} side="mst" />
                            </div>

                            <p
                                className="text-[18.5px] sm:text-[22px] font-bold leading-[1.45] tracking-[-0.015em] text-white"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                {current.mst}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Section 4: Problem / Solution Split + MST Protocol Stack Explorer  */
/* ------------------------------------------------------------------ */

function ProblemAndProtocolsSection({ isLight }: { isLight: boolean }) {
    const [activeProtoIdx, setActiveProtoIdx] = useState(0);
    const activeProto = MST_PROTOCOLS[activeProtoIdx];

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
                {/* Top Monolith: Problem vs Solution */}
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
                                63% of Donors Stop Giving Due to Opacity
                            </h2>
                            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#4B5563] dark:text-white/70">
                                The most common reason people stop donating is that they do not
                                know where their money went. Annual reports are vague.
                                Administrative costs are buried. Fund misuse is a documented
                                problem in large-scale charitable operations globally. Even
                                genuinely good organizations struggle to communicate their
                                impact because the systems to prove it simply do not exist.
                            </p>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#131314]/10 dark:border-white/10 pt-5">
                            <div className="rounded-[10px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0c0e14] p-3.5">
                                <div
                                    className="text-[22px] font-black text-[#131314] dark:text-white"
                                    style={{ fontFamily: DISPLAY_FONT }}
                                >
                                    63%
                                </div>
                                <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/50">
                                    Stop Giving Over Opacity
                                </div>
                            </div>
                            <div className="rounded-[10px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0c0e14] p-3.5">
                                <div
                                    className="text-[22px] font-black text-[#131314] dark:text-white"
                                    style={{ fontFamily: DISPLAY_FONT }}
                                >
                                    20–30%
                                </div>
                                <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/50">
                                    Old Model Admin Cost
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
                                MST&apos;s milestone-locked smart contracts structurally prevent
                                fund misuse — not by trusting the organization, but by making it
                                technically impossible to access funds before milestones are
                                met. USDC.e stablecoin ensures donation value is preserved in
                                rupees throughout the campaign. SARAL Protocol means any NGO
                                from a small village organization to a national foundation can
                                launch in minutes without technical help. The transparency is
                                not optional — it is built into the architecture.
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

                {/* Extra Section: What Makes MST the Right Blockchain for This (Interactive Protocol Band) */}
                <div className="mt-14">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                        <div className="lg:col-span-7">
                            <h2
                                className="text-[clamp(1.85rem,3.2vw,2.8rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                <span className="text-[#131314] dark:text-white">
                                    What Makes MST the{" "}
                                </span>
                                <span className="text-[#e22b35]">
                                    Right Blockchain for This
                                </span>
                            </h2>
                            <p className="mt-3 max-w-[660px] text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#4B5563] dark:text-white/65">
                                MST was built specifically for real-world use cases — not
                                adapted from DeFi tooling. Here is how MST&apos;s unique
                                protocols give this application capabilities no generic
                                blockchain solution can match.
                            </p>
                        </div>

                        {/* Clean Segmented Protocol Switcher */}
                        <div className="lg:col-span-5 flex lg:justify-end">
                            <div className="inline-flex flex-wrap gap-1 rounded-[12px] border border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#07080b] p-1">
                                {MST_PROTOCOLS.map((proto, idx) => {
                                    const selected = idx === activeProtoIdx;
                                    return (
                                        <button
                                            key={proto.id}
                                            type="button"
                                            onClick={() => setActiveProtoIdx(idx)}
                                            className={`rounded-[8px] px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors ${selected
                                                    ? "bg-[#e22b35] text-white"
                                                    : "text-[#4B5563] dark:text-white/60 hover:text-[#131314] dark:hover:text-white"
                                                }`}
                                        >
                                            {proto.name}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* 3 Interactive Protocol Cards + Synchronized Inspector Highlight */}
                    <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
                        {MST_PROTOCOLS.map((proto, idx) => {
                            const selected = idx === activeProtoIdx;
                            return (
                                <button
                                    key={proto.id}
                                    type="button"
                                    onClick={() => setActiveProtoIdx(idx)}
                                    className={`text-left rounded-[16px] border p-6 sm:p-7 transition-all cursor-pointer flex flex-col justify-between ${selected
                                            ? "border-[#e22b35] bg-white dark:bg-[#0b0d13] shadow-[0_12px_32px_rgba(226,43,53,0.1)] dark:shadow-none"
                                            : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] hover:border-[#e22b35]/45"
                                        }`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between">
                                            <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#e22b35]">
                                                {proto.name}
                                            </span>
                                            <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#e22b35]/25 bg-[#e22b35]/[0.06] dark:bg-[#e22b35]/[0.12]">
                                                <ProtocolGlyph id={proto.id} />
                                            </span>
                                        </div>

                                        <h3
                                            className="mt-5 text-[20px] font-bold leading-[1.2] tracking-[-0.015em] text-[#131314] dark:text-white"
                                            style={{ fontFamily: DISPLAY_FONT }}
                                        >
                                            {proto.title}
                                        </h3>
                                        <p className="mt-3 text-[14px] leading-[1.65] text-[#4B5563] dark:text-white/70">
                                            {proto.body}
                                        </p>
                                    </div>

                                    <div className="mt-6 flex items-center justify-between border-t border-[#131314]/10 dark:border-white/10 pt-4 font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                                        <span className="text-[#6B7280] dark:text-white/50">
                                            {proto.code}
                                        </span>
                                        <span
                                            className={
                                                selected ? "text-[#e22b35]" : "text-transparent"
                                            }
                                        >
                                            ACTIVE
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Protocol Callout Strip */}
                    <div className="mt-4 rounded-[12px] border border-[#131314]/10 dark:border-white/10 bg-white/90 dark:bg-[#07080b] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <span className="h-2 w-2 rounded-full bg-[#e22b35]" />
                            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#e22b35]">
                                {activeProto.name}
                            </span>
                            <span className="text-[13.5px] font-semibold text-[#131314] dark:text-white">
                                {activeProto.title}
                            </span>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B7280] dark:text-white/50">
                            {activeProto.code}
                        </span>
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
                { label: "NGOs", icon: "building" },
                { label: "Escrow", icon: "shield" },
                { label: "FortunaX", icon: "zap" },
                { label: "USDC.e", icon: "wallet" },
                { label: "SARAL", icon: "layers" },
            ]}
            cards={[
                {
                    no: "01",
                    title: "NGO Campaign Fundraising",
                    body: "Charitable campaigns with on-chain milestone gates, live fund tracking, and transparent donor impact dashboards — every rupee verifiable by any donor at any time.",
                },
                {
                    no: "02",
                    title: "Humanitarian Aid Distribution",
                    body: "Emergency relief management with verified beneficiary disbursements logged immutably at every distribution point — proving aid reached the right people.",
                },
                {
                    no: "03",
                    title: "Community Crowdfunding",
                    body: "Local community fundraising with full on-chain transparency and milestone-locked fund release — building local trust in small-scale organized giving.",
                },
            ]}
        />
    );
}

/* ------------------------------------------------------------------ */
/* Section 6: Creator & User Flows (Pure Reading Architecture)        */
/* ------------------------------------------------------------------ */

function CharityFlowsSection() {
    return (
        <DualReadingFlows
            id="flows"
            leftTitle="Creator / Issuer Flow"
            leftSteps={CREATOR_STEPS.map((body) => ({ body }))}
            rightTitle="User / Verifier Flow"
            rightSteps={VERIFIER_STEPS.map((body) => ({ body }))}
            metrics={SUMMARY_STATS}
        />
    );
}

/* ------------------------------------------------------------------ */
/* Section 7: FAQ Accordion                                           */
/* ------------------------------------------------------------------ */

function FaqSection() {
    const [openIdx, setOpenIdx] = useState<number | null>(0);

    return (
        <section
            id="faq"
            className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#F5F7FA] dark:bg-[#000000] py-16 sm:py-24"
        >
            <div className="mx-auto w-full max-w-[1000px] px-6 sm:px-10">
                <div className="text-center">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#e22b35]">
                        FAQ
                    </span>
                    <h2
                        className="mt-3 text-[clamp(2rem,3.5vw,3rem)] font-black uppercase leading-[1] tracking-[-0.025em] text-[#131314] dark:text-white"
                        style={{ fontFamily: DISPLAY_FONT }}
                    >
                        Frequently Asked{" "}
                        <span className="text-[#e22b35]">Questions</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-[600px] text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4B5563] dark:text-white/60">
                        Everything you need to know about transparent blockchain charity
                        donations and tracking on MST Blockchain.
                    </p>
                </div>

                <div className="mt-12 space-y-3">
                    {FAQ_ITEMS.map((item, idx) => {
                        const isOpen = openIdx === idx;
                        return (
                            <div
                                key={item.qNo}
                                className="overflow-hidden rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#07080b]"
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                                    aria-expanded={isOpen}
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="font-mono text-[11px] font-bold text-[#e22b35]">
                                            {item.qNo}
                                        </span>
                                        <span
                                            className="text-[16px] sm:text-[17px] font-bold text-[#131314] dark:text-white"
                                            style={{ fontFamily: DISPLAY_FONT }}
                                        >
                                            {item.question}
                                        </span>
                                    </div>
                                    <ChevronDown
                                        className={`h-4 w-4 shrink-0 text-[#4B5563] dark:text-white/60 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#e22b35]" : ""
                                            }`}
                                    />
                                </button>

                                {isOpen && (
                                    <div className="border-t border-[#131314]/8 dark:border-white/[0.06] px-6 py-5 pl-14 text-[14.5px] leading-[1.7] text-[#4B5563] dark:text-white/75">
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
/* Page Entry                                                         */
/* ------------------------------------------------------------------ */

export default function CharityDonationsPage() {
    const { theme } = useTheme();
    const isLight = theme === "light";

    return (
        <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
          <SectionReveal />
            <CharityHeroSection isLight={isLight} />
            <OverviewEscrowSection isLight={isLight} />
            <ComparisonSection />
            <ProblemAndProtocolsSection isLight={isLight} />
            <ProofsOfConceptSection />
            <CharityFlowsSection />
            <FaqSection />

            <ReadyToBuildSection
                headingTop="Ready to Build Transparent"
                headingBottom="Charity Giving on MST?"
                description="Our team will guide you on how MST's smart contracts and protocols ensure every donation is traceable from donor to beneficiary."
                primaryCta={{ label: "Contact Our Experts", href: "/contact" }}
                secondaryCta={null}
                ariaLabel="Ready to Build Transparent Charity Giving on MST"
                className="pt-12 sm:pt-16 lg:pt-20"
            />

            <NewsletterSection />
        </main>
    );
}
