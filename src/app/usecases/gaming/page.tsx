"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import {
    Coins,
    Gem,
    ShieldAlert,
    ShieldCheck,
    Swords,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { ProofOfConceptFlow } from "@/components/sections/ProofOfConceptFlow";
import { DualReadingFlows } from "@/components/sections/DualReadingFlows";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
    'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const GAMING_METRICS = [
    {
        value: "$3.7B",
        label: "In-Game Asset Market Size 2024",
        accent: false,
    },
    {
        value: "$184B",
        label: "In-Game Asset Market Size 2024",
        accent: false,
    },
    {
        value: "87%",
        label: "Players Believe They Should Own Assets",
        accent: false,
    },
    {
        value: "Zero",
        label: "Compensation When Games Shut Down (Today)",
        accent: true,
    },
];

const CORE_PILLARS = [
    {
        id: "ownership",
        no: "01",
        title: "Real Ownership — Not a Licence",
        body: "Every item on MST is a verifiable blockchain asset in the player's own wallet. The game company cannot take it away, modify its properties, or delete it — the player's ownership is cryptographic.",
        icon: Swords,
    },
    {
        id: "rarity",
        no: "02",
        title: "Rarity That is Mathematically Provable",
        body: "Scarcity is enforced by MST smart contracts. Rarity claims are verifiable on the blockchain explorer — players know for certain how many of an item exist, with no hidden minting by developers.",
        icon: Gem,
    },
    {
        id: "royalties",
        no: "03",
        title: "Developers Earn on Every Resale",
        body: "MST smart contracts automatically pay developer royalties on every secondary market sale. Developers build thriving economies where they earn ongoing revenue — not just initial sales.",
        icon: Coins,
    },
];

const CREATOR_ISSUER_STEPS = [
    "Developer mints the asset collection on MST with defined rarity tiers and utility rules",
    "Smart contract governs transfer conditions, secondary market royalties, and any burn mechanics",
    "Assets are linked to player accounts through an integrated game wallet or profile system",
    "Players earn or buy assets — ownership is recorded on the blockchain the moment of acquisition",
    "Developer dashboard tracks distribution, market activity, and automatic royalty accrual in real time",
];

const USER_VERIFIER_STEPS = [
    "Player views their owned assets in the in-game inventory or their blockchain wallet",
    "They check item rarity, full provenance history, and the complete previous ownership chain",
    "They list the item on a marketplace or initiate a direct peer-to-peer transfer",
    "Buyer confirms the purchase — smart contract executes the transfer and pays the developer royalty",
    "Both parties receive cryptographic confirmation; the full record is permanently logged on MST",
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
/* Section 1: Interactive Hero + 4-Metric Strip                        */
/* ------------------------------------------------------------------ */

function GamingHeroSection({ isLight }: { isLight: boolean }) {
    return (
        <section className="relative flex flex-col justify-between min-h-[640px] sm:min-h-screen bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-white overflow-hidden pt-24 sm:pt-32">
            <HalftoneCrimsonWave isLight={isLight} />

            <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-6 py-12 sm:py-20">
                <div className="max-w-[820px] mx-auto">
                    <h1
                        className="text-[clamp(2.25rem,8.2vw,4.7rem)] font-black uppercase leading-[0.95] tracking-[-0.025em]"
                        style={{ fontFamily: DISPLAY_FONT }}
                    >
                        <span className="block text-[#131314] dark:text-white">
                            GAMING ASSET
                        </span>
                        <span className="block text-[#e22b35]">OWNERSHIP.</span>
                    </h1>

                    <p className="mt-5 max-w-[580px] mx-auto text-[15px] sm:text-[17px] leading-[1.6] text-[#4B5563] dark:text-white/75">
                        Your sword. Your skin. Your character. Actually yours — on the
                        blockchain.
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
                    {GAMING_METRICS.map((item, idx) => (
                        <div
                            key={`${item.value}-${idx}`}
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
/* Section 2: Interactive Spotlight Pillar Deck + Overview             */
/* ------------------------------------------------------------------ */

function OverviewSpotlightSection({ isLight }: { isLight: boolean }) {
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

    const active = CORE_PILLARS[selectedIdx];
    const ActiveIcon = active.icon;

    return (
        <section
            id="overview"
            onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setMousePos({
                    x: ((e.clientX - rect.left) / rect.width) * 100,
                    y: ((e.clientY - rect.top) / rect.height) * 100,
                });
            }}
            className="relative w-full overflow-hidden border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 text-[#131314] dark:text-white sm:py-24"
        >
            {/* Interactive Cursor-Tracking Ambient Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                    background: isLight
                        ? `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(226, 43, 53, 0.08), transparent 60%)`
                        : `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(226, 43, 53, 0.14), transparent 60%)`,
                }}
            />

            <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10">
                {/* Top Overview Intro */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start pb-12 border-b border-[#131314]/10 dark:border-white/10">
                    <div className="lg:col-span-5">
                        <h2
                            className="text-[clamp(1.95rem,3.4vw,3rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
                            style={{ fontFamily: DISPLAY_FONT }}
                        >
                            <span className="text-[#131314] dark:text-white">
                                What is Blockchain{" "}
                            </span>
                            <span className="text-[#e22b35]">Gaming Asset Ownership?</span>
                        </h2>
                    </div>

                    <div className="lg:col-span-7">
                        <p className="text-[14.5px] sm:text-[16px] leading-[1.7] text-[#4B5563] dark:text-white/70">
                            In every traditional game, the items you earn or buy belong to the
                            game company — not you. They exist in that company&apos;s
                            database. If the game shuts down, a server goes offline, or your
                            account gets banned, everything is gone. Blockchain gaming changes
                            this completely. When game assets are minted on MST Blockchain,
                            they are yours — truly, permanently. They live in your wallet, not
                            in a company&apos;s database. You can sell them, trade them, or
                            hold them across any game that supports them.
                        </p>
                    </div>
                </div>

                {/* Interactive 3-Pillar Selector + Spotlight Stage */}
                <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Interactive Selector Tabs */}
                    <div className="lg:col-span-5 flex flex-col gap-3">
                        {CORE_PILLARS.map((pillar, idx) => {
                            const Icon = pillar.icon;
                            const isSelected = idx === selectedIdx;
                            return (
                                <button
                                    key={pillar.id}
                                    type="button"
                                    onClick={() => setSelectedIdx(idx)}
                                    className={`flex items-center gap-4 rounded-[14px] border p-5 text-left transition-all cursor-pointer ${isSelected
                                        ? "border-[#e22b35] bg-white dark:bg-[#0d0f15] shadow-[0_10px_28px_rgba(226,43,53,0.12)] dark:shadow-none"
                                        : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA]/80 dark:bg-[#07080b] hover:border-[#e22b35]/45"
                                        }`}
                                >
                                    <span
                                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] transition-colors ${isSelected
                                            ? "bg-[#e22b35] text-white"
                                            : "bg-[#EFEFEE] dark:bg-white/[0.06] text-[#e22b35]"
                                            }`}
                                    >
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#e22b35]">
                                            {pillar.no}
                                        </span>
                                        <span
                                            className="mt-0.5 block text-[17px] font-bold text-[#131314] dark:text-white"
                                            style={{ fontFamily: DISPLAY_FONT }}
                                        >
                                            {pillar.title}
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Spotlight Detail Panel */}
                    <div className="lg:col-span-7">
                        <div
                            className="h-full rounded-[18px] border border-[#e22b35]/30 p-7 sm:p-11 text-white flex flex-col justify-between relative overflow-hidden"
                            style={{
                                background:
                                    "linear-gradient(148deg, #1b0509 0%, #3d0711 50%, #7d081e 100%)",
                            }}
                        >
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-16 -bottom-16 h-60 w-60 rounded-full bg-[#e22b35]/30 blur-3xl"
                            />

                            <div className="relative z-10">
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                                        {active.no}
                                    </span>
                                    <span className="flex h-12 w-12 items-center justify-center rounded-[12px] border border-white/20 bg-white/10">
                                        <ActiveIcon className="h-6 w-6 text-white" />
                                    </span>
                                </div>

                                <h3
                                    className="mt-6 text-[clamp(1.6rem,2.6vw,2.3rem)] font-black leading-[1.1] tracking-[-0.02em] text-white"
                                    style={{ fontFamily: DISPLAY_FONT }}
                                >
                                    {active.title}
                                </h3>

                                <p className="mt-4 max-w-[560px] text-[15px] sm:text-[16px] leading-[1.7] text-white/85">
                                    {active.body}
                                </p>
                            </div>

                            {/* Interactive Step Indicator Dots */}
                            <div className="relative z-10 mt-8 flex items-center gap-2 pt-5 border-t border-white/15">
                                {CORE_PILLARS.map((p, idx) => (
                                    <button
                                        key={p.id}
                                        type="button"
                                        aria-label={p.title}
                                        onClick={() => setSelectedIdx(idx)}
                                        className={`h-2 rounded-full transition-all cursor-pointer ${idx === selectedIdx
                                            ? "w-10 bg-white"
                                            : "w-3 bg-white/30 hover:bg-white/60"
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
/* Section 3: Interactive Problem vs Fix Switcher                      */
/* ------------------------------------------------------------------ */

function ProblemVsFixSection() {
    const [focusSide, setFocusSide] = useState<"problem" | "fix">("fix");

    return (
        <section
            id="problem-solution"
            className="relative w-full border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-24"
        >
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Left: The Problem */}
                    <button
                        type="button"
                        onClick={() => setFocusSide("problem")}
                        className={`lg:col-span-6 rounded-[18px] border p-7 sm:p-10 text-left transition-all cursor-pointer flex flex-col justify-between ${focusSide === "problem"
                            ? "border-[#e22b35] bg-white dark:bg-[#0b0d13] shadow-[0_14px_38px_rgba(226,43,53,0.10)] dark:shadow-none"
                            : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] opacity-85 hover:opacity-100"
                            }`}
                    >
                        <div>
                            <div className="flex items-center justify-between">
                                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#e22b35]/12 text-[#e22b35]">
                                    <ShieldAlert className="h-5 w-5" />
                                </span>
                                <span
                                    className={`h-2.5 w-2.5 rounded-full ${focusSide === "problem"
                                        ? "bg-[#e22b35]"
                                        : "bg-[#131314]/20 dark:bg-white/20"
                                        }`}
                                />
                            </div>

                            <h2
                                className="mt-6 text-[clamp(1.5rem,2.4vw,2.15rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] text-[#131314] dark:text-white"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                The Problem: Players Own Nothing
                            </h2>

                            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#4B5563] dark:text-white/65">
                                The global gaming market generates hundreds of billions in
                                revenue — much of it from players buying in-game items. But
                                players own none of it. The items are just entries in a
                                company&apos;s database. Game studios can modify item values,
                                remove items entirely, or shut down the game with no
                                compensation to players. Meanwhile, thriving grey markets of
                                unregulated item trading expose players to fraud and scams with
                                zero protection.
                            </p>
                        </div>
                    </button>

                    {/* Right: How MST Fixes It */}
                    <button
                        type="button"
                        onClick={() => setFocusSide("fix")}
                        className={`lg:col-span-6 rounded-[18px] border p-7 sm:p-10 text-left transition-all cursor-pointer flex flex-col justify-between ${focusSide === "fix"
                            ? "border-[#e22b35] text-white shadow-[0_14px_38px_rgba(226,43,53,0.22)]"
                            : "border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] text-[#131314] dark:text-white opacity-90 hover:opacity-100"
                            }`}
                        style={
                            focusSide === "fix"
                                ? {
                                    background:
                                        "linear-gradient(150deg, #1b0509 0%, #3d0711 50%, #7d081e 100%)",
                                }
                                : undefined
                        }
                    >
                        <div>
                            <div className="flex items-center justify-between">
                                <span
                                    className={`inline-flex h-10 w-10 items-center justify-center rounded-[10px] ${focusSide === "fix"
                                        ? "bg-white/15 text-white"
                                        : "bg-[#e22b35]/12 text-[#e22b35]"
                                        }`}
                                >
                                    <ShieldCheck className="h-5 w-5" />
                                </span>
                                <span
                                    className={`h-2.5 w-2.5 rounded-full ${focusSide === "fix"
                                        ? "bg-white"
                                        : "bg-[#131314]/20 dark:bg-white/20"
                                        }`}
                                />
                            </div>

                            <h2
                                className={`mt-6 text-[clamp(1.5rem,2.4vw,2.15rem)] font-black uppercase leading-[1.08] tracking-[-0.02em] ${focusSide === "fix"
                                    ? "text-white"
                                    : "text-[#131314] dark:text-white"
                                    }`}
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                How MST Fixes It
                            </h2>

                            <p
                                className={`mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] ${focusSide === "fix"
                                    ? "text-white/85"
                                    : "text-[#4B5563] dark:text-white/65"
                                    }`}
                            >
                                MST allows game developers to mint in-game items as blockchain
                                assets. Rarity, utility, and transfer rules are defined in smart
                                contracts. Once minted, ownership transfers to the player and is
                                permanently recorded on the blockchain. Players can trade freely
                                on open marketplaces. Developers earn programmable royalties on
                                every secondary sale. When a game evolves, items can persist and
                                carry value across compatible platforms.
                            </p>
                        </div>
                    </button>
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Section 4: Dual Reading Flows (Creator & User Flows)                */
/* ------------------------------------------------------------------ */

function PlayableFlowDeck() {
    return (
        <DualReadingFlows
            leftTitle="Creator / Issuer Flow"
            leftSteps={CREATOR_ISSUER_STEPS.map((body) => ({ body }))}
            rightTitle="User / Verifier Flow"
            rightSteps={USER_VERIFIER_STEPS.map((body) => ({ body }))}
        />
    );
}

/* ------------------------------------------------------------------ */
/* Section 5: Proofs of Concept (Curved Wave Flow)                     */
/* ------------------------------------------------------------------ */

function ProofsOfConceptBanner() {
    return (
        <ProofOfConceptFlow
            subtitle="Explore live demonstrations and implementations of true asset ownership and Play-to-Earn gaming built on the MST Blockchain."
            ctaLabel="Play Now"
            ctaHref="https://mstblockchain.com/games"
            ctaExternal
            tiles={[
                { label: "Mint", icon: "layers" },
                { label: "Rarity", icon: "shield" },
                { label: "Play & Earn", icon: "gamepad" },
                { label: "Wallet", icon: "wallet" },
                { label: "Royalties", icon: "zap" },
            ]}
            cards={[
                {
                    no: "01",
                    title: "Play and Earn Showcase",
                    body: "Experience the integration of MST Blockchain's asset minting and verification technology inside live arcade and puzzle games. Play now to earn faucet-backed real-time rewards.",
                    ctaLabel: "Play Now",
                    ctaHref: "https://mstblockchain.com/games",
                    external: true,
                },
            ]}
        />
    );
}

/* ------------------------------------------------------------------ */
/* Page Entry                                                          */
/* ------------------------------------------------------------------ */

export default function GamingPage() {
    const { theme } = useTheme();
    const isLight = theme === "light";

    return (
        <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
          <SectionReveal />
            <GamingHeroSection isLight={isLight} />
            <OverviewSpotlightSection isLight={isLight} />
            <ProblemVsFixSection />
            <PlayableFlowDeck />
            <ProofsOfConceptBanner />

            <ReadyToBuildSection
                headingTop="Ready to Build Gaming"
                headingBottom="Asset Ownership on MST?"
                description="Our team will walk you through exactly how MST's protocols — SARAL, WASMify, Klethesia, and FortunaX — deliver this use case for your organization."
                primaryCta={{ label: "Contact Our Experts", href: "/contact" }}
                secondaryCta={null}
                ariaLabel="Ready to Build Gaming Asset Ownership on MST"
                className="pt-12 sm:pt-16 lg:pt-20"
            />

            <NewsletterSection />
        </main>
    );
}
