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
  { value: "Locked", label: "Escrow From Day One", accent: false },
  { value: "Auto", label: "Payment on Approval", accent: false },
  { value: "Zero", label: "Invoice Chasing", accent: false },
  { value: "Full", label: "Agreement Transparency", accent: true },
];

const CORE_PILLARS = [
  {
    id: "escrow",
    no: "01",
    title: "Escrow That Works for Both Sides",
    body: "Client funds are locked in smart contract escrow from day one. Freelancers know the money exists. Clients know it only releases when work is approved.",
  },
  {
    id: "agreement",
    no: "02",
    title: "Transparent Agreement on Chain",
    body: "The project scope, milestone definitions, and payment terms are all recorded on-chain at the start. No he-said-she-said — the blockchain has the original agreement.",
  },
  {
    id: "release",
    no: "03",
    title: "Automatic Payment Release",
    body: "When a milestone is approved, the corresponding payment releases automatically — no chasing invoices, no waiting for bank transfers, no platform delays.",
  },
];

const CREATOR_FLOW = [
  "Client creates a project agreement with milestones, deliverables, and payment amounts for each stage",
  "Total payment is locked in smart contract escrow — freelancer sees the funds are secured",
  "Freelancer completes the first milestone and submits work through the platform",
  "Client reviews and approves the milestone — smart contract automatically releases that milestone's payment",
  "Process repeats for each milestone until project is complete — full record on-chain throughout",
];

const VERIFIER_FLOW = [
  "Freelancer sees an available project with transparent terms and locked escrow confirmed",
  "They accept the agreement — terms are recorded on-chain and both parties are bound",
  "They complete the first milestone and submit their work for client review",
  "Client approves — payment for that milestone releases to the freelancer's wallet automatically",
  "Freelancer can see the complete payment history and outstanding milestone schedule at any time",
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
/* Custom Architectural SVG Wireframes (Non-AI, Single-Stroke)        */
/* ------------------------------------------------------------------ */

function PillarSchematic({ id, active }: { id: string; active: boolean }) {
  const stroke = active ? "#ffffff" : "#e22b35";
  const fill = active ? "rgba(255,255,255,0.14)" : "rgba(226,43,53,0.12)";

  if (id === "escrow") {
    return (
      <svg width="116" height="44" viewBox="0 0 116 44" fill="none" aria-hidden="true">
        <circle cx="18" cy="22" r="7" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <line x1="25" y1="22" x2="46" y2="22" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.4" />
        <rect x="48" y="13" width="20" height="18" rx="3" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <path d="M53 13v-3a5 5 0 0 1 10 0v3" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="68" y1="22" x2="91" y2="22" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.4" />
        <circle cx="98" cy="22" r="7" stroke={stroke} strokeWidth="1.5" fill={fill} />
      </svg>
    );
  }

  if (id === "agreement") {
    return (
      <svg width="116" height="44" viewBox="0 0 116 44" fill="none" aria-hidden="true">
        <rect x="14" y="8" width="38" height="28" rx="4" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <line x1="22" y1="16" x2="44" y2="16" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        <line x1="22" y1="22" x2="40" y2="22" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="22" y1="28" x2="36" y2="28" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M58 22h20" stroke={stroke} strokeWidth="1.4" strokeDasharray="3 3" />
        <polygon
          points="92,10 104,17 104,27 92,34 80,27 80,17"
          stroke={stroke}
          strokeWidth="1.5"
          fill={fill}
        />
        <path d="M87 22l3.5 3.5 6-6" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg width="116" height="44" viewBox="0 0 116 44" fill="none" aria-hidden="true">
      <rect x="10" y="13" width="18" height="18" rx="3" stroke={stroke} strokeWidth="1.4" fill={fill} />
      <path d="M15 22l3 3 5-5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="34" y1="22" x2="80" y2="22" stroke={stroke} strokeWidth="1.6" />
      <path d="M74 16l7 6-7 6" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="96" cy="22" r="10" stroke={stroke} strokeWidth="1.5" fill={fill} />
      <circle cx="96" cy="22" r="3.5" fill={stroke} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Section 1: Hero + 4-Column Metric Strip                            */
/* ------------------------------------------------------------------ */

function FreelanceHeroSection({ isLight }: { isLight: boolean }) {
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
              FREELANCE
            </span>
            <span className="block text-[#e22b35]">MARKETPLACE.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[660px] text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#4B5563] dark:text-white/75">
            Work, deliver, get paid. Smart contracts make it automatic, fair,
            and transparent.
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
/* Section 2: Intro Banner + Hover-Interactive 3-Card Split Deck      */
/* ------------------------------------------------------------------ */

function MarketplaceIntroSection({ isLight }: { isLight: boolean }) {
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
              <h2
                className="text-[clamp(1.9rem,3.4vw,2.9rem)] font-black uppercase leading-[1.02] tracking-[-0.025em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                What is a Blockchain Freelance Marketplace?
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[16px] leading-[1.68] text-white/85">
                A blockchain freelance marketplace uses smart contracts to
                replace the need for a trusted middleman between a client and a
                freelancer. Instead of hoping the client will pay after
                delivery, the payment is locked in a smart contract escrow at
                the start. Once the defined milestones are completed and
                approved, the contract automatically releases the payment to the
                freelancer. No chasing invoices. No disputes about whether
                payment was due. No platform taking 20% for being in the middle.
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

        {/* Bottom 3 Cards: New Corner-Ruled Hover Architectural Cards */}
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
                {/* Left Vertical Accent Bar */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-[3px] transition-colors duration-300 ${
                    active ? "bg-white" : "bg-[#e22b35]"
                  }`}
                />

                <div className="p-7 pl-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 pb-5 border-b border-current/10">
                      <span
                        className={`text-[30px] font-black leading-none tracking-[-0.04em] ${
                          active ? "text-white" : "text-[#e22b35]"
                        }`}
                        style={{ fontFamily: DISPLAY_FONT }}
                      >
                        {pillar.no}
                      </span>
                      <PillarSchematic id={pillar.id} active={active} />
                    </div>

                    <h3
                      className={`mt-6 text-[21px] font-bold leading-[1.2] tracking-[-0.015em] ${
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
        @keyframes fm-pulse-line {
          from { stroke-dashoffset: 20; }
          to   { stroke-dashoffset: -100; }
        }
        .fm-pulse-stroke {
          stroke-dasharray: 20 100;
          animation: fm-pulse-line 2.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .fm-pulse-stroke { animation: none; }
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
                <svg
                  width="76"
                  height="24"
                  viewBox="0 0 76 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="7"
                    stroke="currentColor"
                    strokeOpacity="0.35"
                    strokeWidth="1.3"
                  />
                  <path
                    d="M23 12h26"
                    stroke="currentColor"
                    strokeOpacity="0.25"
                    strokeDasharray="3 3"
                    strokeWidth="1.3"
                  />
                  <path
                    d="M57 7l10 10M67 7L57 17"
                    stroke="#e22b35"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <h2
                className="mt-6 text-[clamp(1.6rem,2.5vw,2.25rem)] font-black uppercase leading-[1.06] tracking-[-0.02em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                The Problem: Freelancers Often Do Not Get Paid — and Clients
                Often Get Burned Too
              </h2>

              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#4B5563] dark:text-white/65">
                The global freelance economy is enormous — but it runs on
                informal trust that frequently breaks down. Freelancers complete
                work and wait weeks for payment. Clients pay upfront and receive
                work that does not match what was agreed. Disputes spiral with
                no fair resolution mechanism. Existing platforms charge high fees
                to provide basic trust infrastructure — and still do not
                guarantee outcomes.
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
                className="fm-pulse-stroke"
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
                <svg
                  width="76"
                  height="24"
                  viewBox="0 0 76 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="6"
                    y="5"
                    width="14"
                    height="14"
                    rx="3"
                    stroke="#ffffff"
                    strokeWidth="1.4"
                    fill="rgba(226,43,53,0.4)"
                  />
                  <line
                    x1="24"
                    y1="12"
                    x2="52"
                    y2="12"
                    stroke="#ff8a93"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="62"
                    cy="12"
                    r="7"
                    stroke="#ffffff"
                    strokeWidth="1.4"
                    fill="rgba(226,43,53,0.4)"
                  />
                  <path
                    d="M59 12l2 2 4-4"
                    stroke="#ffffff"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h2
                className="mt-6 text-[clamp(1.6rem,2.5vw,2.25rem)] font-black uppercase leading-[1.06] tracking-[-0.02em] text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                How MST Fixes It
              </h2>

              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-white/85">
                On MST Blockchain, a client creates a project with clearly
                defined milestones and payment amounts for each. The total
                payment is locked into a smart contract escrow. As the
                freelancer completes each milestone and the client confirms it,
                the corresponding payment is automatically released — no delay,
                no argument, no invoice. If a dispute arises, the transparent
                on-chain record of exactly what was agreed and what was
                delivered provides a clear basis for fair resolution.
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
        { label: "Escrow", icon: "shield" },
        { label: "Milestones", icon: "layers" },
        { label: "Agreement", icon: "key" },
        { label: "Auto Pay", icon: "zap" },
        { label: "Global", icon: "globe" },
      ]}
      cards={[
        {
          no: "01",
          title: "Global Software Development",
          body: "International client-developer projects with milestone-based smart contract escrow — automatic payment on delivery confirmation.",
        },
        {
          no: "02",
          title: "Creative Services Marketplace",
          body: "Design, writing, and media projects with transparent deliverable definitions and automated payment release on approval.",
        },
        {
          no: "03",
          title: "Consulting & Professional Services",
          body: "Phased consulting engagements with on-chain agreements, milestone tracking, and automatic fee release at each stage.",
        },
      ]}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section 5: Synchronized Dual-Lane Milestone Spine (Hover-Synced)   */
/* ------------------------------------------------------------------ */

function StepByStepFlowsSection() {
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);

  return (
    <section
      id="marketplace-flows"
      className="relative w-full py-16 sm:py-20 lg:py-24"
    >
      <div className="editorial-container">
        {/* Top Dual-Track Header Strip (Desktop) */}
        <div className="hidden lg:grid lg:grid-cols-11 lg:items-center gap-4 mb-6">
          <div className="lg:col-span-5 flex items-center justify-between rounded-[14px] border border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#0B0D12] px-6 py-4">
            <h2
              className="text-[20px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Creator / Issuer Flow
            </h2>
            <span className="rounded-full bg-[#131314] dark:bg-white px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white dark:text-[#131314]">
              Client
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
              Freelancer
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

        {/* 5 Paired Architectural Stage Rows */}
        <div className="relative space-y-4">
          {/* Continuous Vertical Spine on Desktop */}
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

export default function FreelanceMarketplacePage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      <FreelanceHeroSection isLight={isLight} />
      <MarketplaceIntroSection isLight={isLight} />
      <ProblemAndSolutionSection />
      <ProofsOfConceptSection />
      <StepByStepFlowsSection />

      <ReadyToBuildSection className="pt-12 sm:pt-16 lg:pt-20" />

      <NewsletterSection />
    </main>
  );
}
