"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef } from "react";
import {
    CheckCircle2,
    ShieldAlert,
    ShieldCheck,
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

const CORE_BENTO_PILLARS = [
    {
        no: "01",
        tag: "END-TO-END LOG",
        title: "Complete Traceability",
        body: "Track every movement across suppliers, warehouses, and delivery checkpoints in one immutable stream.",
        accent: "24/7 STREAM",
    },
    {
        no: "02",
        tag: "PROVENANCE SHIELD",
        title: "Anti-Counterfeit Protection",
        body: "Verify authenticity with tamper-proof provenance and reduce the risk of fake goods entering the chain.",
        accent: "TAMPER-PROOF",
    },
    {
        no: "03",
        tag: "UNIFIED LEDGER",
        title: "Shared Source of Truth",
        body: "Give every stakeholder the same trusted ledger view for cleaner audits and faster decisions.",
        accent: "ZERO SILOS",
    },
];

const CREATOR_FLOW = [
    "Register the product batch and compliance metadata.",
    "Create a unique identity for each lot or serialized item.",
    "Attach transfer events at every custody change.",
    "Sync certifications, inspections, and quality records.",
    "Publish final verified status for downstream partners.",
];

const VERIFIER_FLOW = [
    "Scan the product code or shipment identifier.",
    "Open the full provenance and custody timeline.",
    "Validate certificates, handling, and movement records.",
    "Detect anomalies, gaps, or suspicious updates.",
    "Approve, flag, or trigger the next action instantly.",
];

const TELEMETRY_PILLARS = [
    { label: "REAL-TIME VISIBILITY", value: "24/7" },
    { label: "100% TAMPER-PROOF RECORDS", value: "Immutable" },
    { label: "ZERO BLIND SPOTS", value: "Unified" },
    { label: "INSTANT ANOMALY DETECTION", value: "Alerts" },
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
/* Section 1: Centered Hero + Metric Strip                              */
/* ------------------------------------------------------------------ */

function SupplyChainHero({ isLight }: { isLight: boolean }) {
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
                            SUPPLY CHAIN
                        </span>
                        <span className="block text-[#e22b35]">
                            TRANSPARENCY.
                        </span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-[660px] text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#4B5563] dark:text-white/75">
                        Know exactly where products are, where they came from, and who
                        handled them — with a modern blockchain layer built for trust,
                        traceability, and operational clarity.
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
                        {TELEMETRY_PILLARS.map((item, idx) => (
                            <div
                                key={item.label}
                                className={`px-4 sm:px-7 py-5 sm:py-6 text-center ${
                                    idx === TELEMETRY_PILLARS.length - 1
                                        ? "bg-[#e22b35]/5 dark:bg-[#e22b35]/10"
                                        : ""
                                }`}
                            >
                                <div
                                    className={`text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-none tracking-[-0.02em] ${
                                        idx === TELEMETRY_PILLARS.length - 1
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
/* Section 2: 12-Col Asymmetric Bento (Intro + 3 Pillars)              */
/* ------------------------------------------------------------------ */

function SupplyBentoSection({ isLight }: { isLight: boolean }) {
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
                {/* Top Full-Width Crimson-Accented Editorial Card */}
                <div
                    className="rounded-[18px] border border-[#e22b35]/30 p-7 sm:p-11 text-white relative overflow-hidden"
                    style={{
                        background:
                            "linear-gradient(130deg, #160408 0%, #3a0711 52%, #7c081f 100%)",
                    }}
                >
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                        <div className="lg:col-span-7">
                            <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#ff9aa2]">
                                SHARED PROVENANCE INFRASTRUCTURE
                            </span>
                            <h2
                                className="mt-3 text-[clamp(1.9rem,3.4vw,2.9rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                What is Blockchain Supply Chain Transparency?
                            </h2>
                            <p className="mt-4 text-[14.5px] sm:text-[16px] leading-[1.68] text-white/85">
                                Modern supply chains move products through factories,
                                warehouses, shipping routes, and retailers. Blockchain creates a
                                shared, verifiable trail that makes every handoff visible,
                                reducing ambiguity while improving trust, compliance, and
                                coordination.
                            </p>
                        </div>

                        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                            {TELEMETRY_PILLARS.map((item) => (
                                <div
                                    key={item.label}
                                    className="rounded-[12px] border border-white/15 bg-black/35 p-4 backdrop-blur-xs"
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

                {/* Bottom 3 Architectural Cards (Custom SVG graphics, no flip) */}
                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                    {CORE_BENTO_PILLARS.map((pillar, idx) => (
                        <div
                            key={pillar.no}
                            className="rounded-[16px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-7 flex flex-col justify-between shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none"
                        >
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#e22b35]">
                                        {pillar.no} · {pillar.tag}
                                    </span>
                                    <span className="rounded-full border border-[#e22b35]/30 bg-[#e22b35]/10 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#e22b35]">
                                        {pillar.accent}
                                    </span>
                                </div>

                                <h3
                                    className="mt-5 text-[21px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                                    style={{ fontFamily: DISPLAY_FONT }}
                                >
                                    {pillar.title}
                                </h3>

                                <p className="mt-3 text-[14px] leading-[1.65] text-[#4B5563] dark:text-white/60">
                                    {pillar.body}
                                </p>
                            </div>

                            {/* Distinct Bespoke SVG per card */}
                            <div className="mt-6 flex h-[76px] items-center justify-center rounded-[10px] border border-[#131314]/8 dark:border-white/[0.06] bg-white dark:bg-[#0b0d13]">
                                {idx === 0 && (
                                    <svg
                                        width="200"
                                        height="36"
                                        viewBox="0 0 200 36"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <line
                                            x1="20"
                                            y1="18"
                                            x2="180"
                                            y2="18"
                                            stroke="#e22b35"
                                            strokeOpacity="0.6"
                                            strokeWidth="1.5"
                                        />
                                        {[20, 73, 127, 180].map((cx) => (
                                            <g key={cx}>
                                                <circle
                                                    cx={cx}
                                                    cy="18"
                                                    r="6"
                                                    fill="#e22b35"
                                                    fillOpacity="0.25"
                                                />
                                                <circle cx={cx} cy="18" r="3" fill="#e22b35" />
                                            </g>
                                        ))}
                                    </svg>
                                )}
                                {idx === 1 && (
                                    <svg
                                        width="140"
                                        height="44"
                                        viewBox="0 0 140 44"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <polygon
                                            points="70,4 88,12 88,26 70,38 52,26 52,12"
                                            stroke="#e22b35"
                                            strokeWidth="1.5"
                                            fill="#e22b35"
                                            fillOpacity="0.14"
                                        />
                                        <path
                                            d="M64 21l4 4 8-8"
                                            stroke="#e22b35"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                )}
                                {idx === 2 && (
                                    <svg
                                        width="180"
                                        height="40"
                                        viewBox="0 0 180 40"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <circle cx="90" cy="20" r="6" fill="#e22b35" />
                                        <line
                                            x1="36"
                                            y1="10"
                                            x2="90"
                                            y2="20"
                                            stroke="#e22b35"
                                            strokeOpacity="0.55"
                                            strokeWidth="1.2"
                                        />
                                        <line
                                            x1="36"
                                            y1="30"
                                            x2="90"
                                            y2="20"
                                            stroke="#e22b35"
                                            strokeOpacity="0.55"
                                            strokeWidth="1.2"
                                        />
                                        <line
                                            x1="144"
                                            y1="10"
                                            x2="90"
                                            y2="20"
                                            stroke="#e22b35"
                                            strokeOpacity="0.55"
                                            strokeWidth="1.2"
                                        />
                                        <line
                                            x1="144"
                                            y1="30"
                                            x2="90"
                                            y2="20"
                                            stroke="#e22b35"
                                            strokeOpacity="0.55"
                                            strokeWidth="1.2"
                                        />
                                        {[
                                            [36, 10],
                                            [36, 30],
                                            [144, 10],
                                            [144, 30],
                                        ].map(([cx, cy]) => (
                                            <circle
                                                key={`${cx}-${cy}`}
                                                cx={cx}
                                                cy={cy}
                                                r="3.5"
                                                fill={isLight ? "#131314" : "#ffffff"}
                                            />
                                        ))}
                                    </svg>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Section 3: Blind-Spot Audit vs Live On-Chain Log                    */
/* ------------------------------------------------------------------ */

function BlindSpotsVsMstSection() {
    return (
        <section
            id="problem-solution"
            className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
        >
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
                <div className="grid grid-cols-1 overflow-hidden rounded-[20px] border border-[#131314]/12 dark:border-white/12 lg:grid-cols-12">
                    {/* Left: The Problem */}
                    <div className="lg:col-span-6 bg-[#F8F9FA] dark:bg-[#07080b] p-7 sm:p-11 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#131314]/10 dark:border-white/10">
                        <div>
                            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/55">
                                <ShieldAlert className="h-4 w-4 text-[#e22b35]" />
                                THE PROBLEM
                            </div>

                            <h2
                                className="mt-4 text-[clamp(1.65rem,2.6vw,2.35rem)] font-black uppercase leading-[1.05] tracking-[-0.02em] text-[#131314] dark:text-white"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                Supply Chains are Full of Blind Spots
                            </h2>

                            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#4B5563] dark:text-white/60">
                                Tracking failures, fraud, and inefficiencies are common when
                                data is siloed across multiple systems. Leaders often lack a
                                single source of truth for audits, recalls, and exception
                                handling.
                            </p>
                        </div>

                        <div className="mt-8 space-y-2.5">
                            {[
                                "Data siloed across disconnected partner systems",
                                "Tracking failures and counterfeiting blind spots",
                                "Delayed audits, recalls, and exception handling",
                            ].map((issue) => (
                                <div
                                    key={issue}
                                    className="flex items-center gap-3 rounded-[10px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0d0f15] px-4 py-3 text-[13.5px] text-[#4B5563] dark:text-white/70"
                                >
                                    <X className="h-4 w-4 text-[#e22b35] shrink-0" />
                                    <span>{issue}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: How MST Fixes It */}
                    <div
                        className="lg:col-span-6 p-7 sm:p-11 text-white flex flex-col justify-between relative overflow-hidden"
                        style={{
                            background:
                                "linear-gradient(155deg, #1b0509 0%, #3d0711 50%, #7d081e 100%)",
                        }}
                    >
                        <div>
                            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/75">
                                <ShieldCheck className="h-4 w-4 text-white" />
                                HOW MST FIXES IT
                            </div>

                            <h2
                                className="mt-4 text-[clamp(1.65rem,2.6vw,2.35rem)] font-black uppercase leading-[1.05] tracking-[-0.02em] text-white"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                Immutable Records Across Every Handoff
                            </h2>

                            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-white/85">
                                MST turns supply chain events into immutable on-chain records.
                                Every transfer, inspection, and certification update becomes
                                instantly auditable and accessible to authorized participants in
                                real time.
                            </p>
                        </div>

                        <div className="mt-8 space-y-2.5">
                            {[
                                { event: "Transfer Event", state: "IMMUTABLY RECORDED" },
                                { event: "Inspection Update", state: "INSTANTLY AUDITABLE" },
                                { event: "Certification Sync", state: "REAL-TIME ACCESS" },
                            ].map((log) => (
                                <div
                                    key={log.event}
                                    className="flex items-center justify-between gap-3 rounded-[10px] border border-white/15 bg-black/35 px-4 py-3"
                                >
                                    <div className="flex items-center gap-2.5 text-[13.5px] font-medium text-white">
                                        <CheckCircle2 className="h-4 w-4 text-[#ff8a93] shrink-0" />
                                        <span>{log.event}</span>
                                    </div>
                                    <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#ffb3b9]">
                                        {log.state}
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
/* Section 4: Proofs of Concept (Curved Wave Flow)                     */
/* ------------------------------------------------------------------ */

function ProofsOfConceptRows() {
    return (
        <ProofOfConceptFlow
            subtitle="Practical pilots that show how blockchain supply chain transparency improves traceability, trust, and operational performance."
            ctaLabel="Book a Demo"
            ctaHref="/contact"
            tiles={[
                { label: "Batch ID", icon: "layers" },
                { label: "Car Parts", icon: "shield" },
                { label: "Custody", icon: "key" },
                { label: "Express", icon: "truck" },
                { label: "Agri-Food", icon: "leaf" },
            ]}
            cards={[
                {
                    no: "01",
                    title: "National Car Manufacturer",
                    body: "Vehicle parts are tracked from production to delivery with a verified history for every batch.",
                },
                {
                    no: "02",
                    title: "Express Post & Shipping",
                    body: "Package custody and transfer events are recorded to improve transparency and dispute handling.",
                },
                {
                    no: "03",
                    title: "Food & Agriculture Tracking",
                    body: "Farm-to-shelf visibility helps reduce spoilage, fraud, and recall time with trusted provenance.",
                },
            ]}
        />
    );
}

/* ------------------------------------------------------------------ */
/* Section 5: Dual Reading Flows (Creator & Verifier)                 */
/* ------------------------------------------------------------------ */

function VerticalTimelineFlows() {
    return (
        <DualReadingFlows
            id="custody-flows"
            leftTitle="Creator / Issuer Flow"
            leftSteps={CREATOR_FLOW.map((body) => ({ body }))}
            rightTitle="User / Verifier Flow"
            rightSteps={VERIFIER_FLOW.map((body) => ({ body }))}
            metrics={TELEMETRY_PILLARS}
        />
    );
}

/* ------------------------------------------------------------------ */
/* Page Entry                                                          */
/* ------------------------------------------------------------------ */

export default function SupplyChainPage() {
    const { theme } = useTheme();
    const isLight = theme === "light";

    return (
        <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
          <SectionReveal />
            <SupplyChainHero isLight={isLight} />
            <SupplyBentoSection isLight={isLight} />
            <BlindSpotsVsMstSection />
            <ProofsOfConceptRows />
            <VerticalTimelineFlows />

            <ReadyToBuildSection
                headingTop="Ready to Upgrade"
                headingBottom="Supply Chain Trust?"
                description="Our team will show you how MST turns batch registrations, custody handoffs, and quality certifications into a real-time immutable ledger."
                primaryCta={{ label: "Book a Demo", href: "/contact" }}
                secondaryCta={{ label: "Talk to an Expert", href: "/contact" }}
                ariaLabel="Ready for Supply Chain Transparency on MST"
                className="pt-12 sm:pt-16 lg:pt-20"
            />

            <NewsletterSection />
        </main>
    );
}
