"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Coins,
  Cpu,
  Layers,
  Lock,
  ShieldCheck,
  UserCheck,
  Wallet,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const PLUS_GREY = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cpath d='M19 16v8M15 20h8' stroke='%23ffffff' stroke-opacity='0.14' stroke-width='1.15' stroke-linecap='square'/%3E%3C/svg%3E")`;
const PLUS_GREY_LIGHT = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cpath d='M19 16v8M15 20h8' stroke='%23131314' stroke-opacity='0.10' stroke-width='1.15' stroke-linecap='square'/%3E%3C/svg%3E")`;

const PORTAL_URL = "https://mstblockchain.com/portal";

const HERO_SPECS = [
  { label: "CONSENSUS", value: "PoSA", note: "3.0s block finality" },
  { label: "HARDWARE", value: "0", note: "zero server setup" },
  { label: "OWNERSHIP", value: "On-Chain", note: "verifiable on MST Scan" },
  { label: "REWARDS", value: "Per Block", note: "pro-rata MSTC share" },
];

const ONBOARDING_STEPS = [
  {
    index: "01",
    tag: "PORTAL · KYC",
    title: "Create Account",
    description: "Sign up on our portal and complete KYC verification.",
    icon: UserCheck,
    meta: "~2 min verification",
  },
  {
    index: "02",
    tag: "Payment",
    title: "Make Payment",
    description: "Pay securely in your preferred currency.",
    icon: Wallet,
    meta: "Instant settlement",
  },
  {
    index: "03",
    tag: "MST SCAN · LIVE",
    title: "Own Your Fraction",
    description:
      "After confirmation, get on-chain ownership and validator rewards.",
    icon: ShieldCheck,
    meta: "Permanent on-chain record",
  },
];

const WHY_FRACTIONAL = [
  {
    index: "01",
    tag: "TRANSPARENCY",
    title: "Fully on-chain ownership",
    description:
      "Ownership is recorded on-chain with transparent reward distribution.",
    icon: Lock,
  },
  {
    index: "02",
    tag: "ZERO DEVOPS",
    title: "No expensive hardware",
    description:
      "No costly equipment or 24/7 uptime requirements to get started.",
    icon: Cpu,
  },
  {
    index: "03",
    tag: "YIELD",
    title: "Share in block rewards",
    description:
      "Receive a share of MST block rewards per validated block.",
    icon: Coins,
  },
  {
    index: "04",
    tag: "ACCESSIBLE",
    title: "Start small",
    description:
      "Purchase as little as a single fraction and scale up anytime.",
    icon: Layers,
  },
];

const BARRIER_FREE_POINTS = [
  "No command line, no complex software setup.",
  "Manage your fractions and rewards via a simple web dashboard.",
  "Monitor validator performance, rewards, and payout history instantly.",
];

const GRID_COLS = 36;
const GRID_ROWS = 18;

interface BoxCell {
  id: number;
  isMosaic: boolean;
  bgClass: string;
}

function buildMosaicBoxes(): BoxCell[] {
  const cells: BoxCell[] = [];
  let id = 0;

  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const seed = Math.sin(col * 127.1 + row * 311.7) * 43758.5453;
      const rand = seed - Math.floor(seed);

      const xProgress = Math.max(
        0,
        (col / Math.max(1, GRID_COLS - 1) - 0.04) / 0.96
      );
      const density = Math.pow(xProgress, 1.2) * 0.92;
      const isMosaic = rand <= density;

      const toneSeed = Math.sin(col * 269.5 + row * 183.3) * 19432.1234;
      const tone = toneSeed - Math.floor(toneSeed);

      let bgClass = "";
      if (isMosaic) {
        if (tone < 0.2) {
          bgClass = "bg-white/55";
        } else if (tone < 0.46) {
          bgClass = "bg-white/42";
        } else if (tone < 0.68) {
          bgClass = "bg-white/30";
        } else if (tone < 0.86) {
          bgClass = "bg-white/22";
        } else {
          bgClass = "bg-white/14";
        }
      }

      cells.push({ id: id++, isMosaic, bgClass });
    }
  }

  return cells;
}

const MOSAIC_BOXES = buildMosaicBoxes();
const ACTIVE_BOX_COUNT = MOSAIC_BOXES.filter((b) => b.isMosaic).length;

function ValidatorCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [inView, setInView] = useState(false);

  const physicsRef = useRef({
    mouseX: 0,
    mouseY: 0,
    isHovering: false,
    tx: new Float32Array(ACTIVE_BOX_COUNT),
    ty: new Float32Array(ACTIVE_BOX_COUNT),
    glow: new Float32Array(ACTIVE_BOX_COUNT),
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    const repelRadius = 170;
    const maxPush = 48;

    const tick = () => {
      const card = cardRef.current;
      const p = physicsRef.current;

      if (card) {
        const cardRect = card.getBoundingClientRect();

        for (let i = 0; i < ACTIVE_BOX_COUNT; i++) {
          const el = boxRefs.current[i];
          if (!el) continue;

          let targetX = 0;
          let targetY = 0;
          let targetGlow = 0;

          if (p.isHovering) {
            const rect = el.getBoundingClientRect();
            const restCx =
              rect.left - cardRect.left + rect.width * 0.5 - p.tx[i];
            const restCy =
              rect.top - cardRect.top + rect.height * 0.5 - p.ty[i];

            const dx = restCx - p.mouseX;
            const dy = restCy - p.mouseY;
            const dist = Math.hypot(dx, dy);

            if (dist < repelRadius) {
              const strength = Math.pow(1 - dist / repelRadius, 1.35);
              const dirX = dist > 0.5 ? dx / dist : 1;
              const dirY = dist > 0.5 ? dy / dist : 0;
              targetX = dirX * strength * maxPush;
              targetY = dirY * strength * maxPush;
              targetGlow = strength;
            }
          }

          p.tx[i] += (targetX - p.tx[i]) * 0.34;
          p.ty[i] += (targetY - p.ty[i]) * 0.34;
          p.glow[i] += (targetGlow - p.glow[i]) * 0.34;

          if (
            Math.abs(p.tx[i]) < 0.05 &&
            Math.abs(p.ty[i]) < 0.05 &&
            p.glow[i] < 0.02 &&
            !p.isHovering
          ) {
            p.tx[i] = 0;
            p.ty[i] = 0;
            p.glow[i] = 0;
          }

          el.style.transform = `translate3d(${p.tx[i].toFixed(2)}px, ${p.ty[i].toFixed(2)}px, 0)`;

          if (p.glow[i] > 0.02) {
            const g = p.glow[i];
            el.style.filter = `brightness(${(1 + g * 1.6).toFixed(2)})`;
            el.style.backgroundColor = `rgba(255, 255, 255, ${(0.45 + g * 0.55).toFixed(2)})`;
          } else {
            el.style.filter = "";
            el.style.backgroundColor = "";
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    physicsRef.current.mouseX = e.clientX - rect.left;
    physicsRef.current.mouseY = e.clientY - rect.top;
    physicsRef.current.isHovering = true;
  };

  const handleMouseLeave = () => {
    physicsRef.current.isHovering = false;
  };

  let activeIdx = 0;

  return (
    <section
      ref={sectionRef}
      aria-label="Secure your validator fraction"
      className="relative z-[35] w-full bg-[#EFEFEE] dark:bg-[#000000] py-14 sm:py-16 lg:py-20 overflow-x-clip"
    >
      {/* Subtle Ambient Crimson Halo Behind Card in Light Mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none dark:hidden absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 70% at 50% 50%, rgba(226, 43, 53, 0.09) 0%, rgba(15, 23, 42, 0.03) 45%, transparent 78%)",
        }}
      />

      {/* Architectural Micro-Dots Backdrop With Radial Gradient Mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-micro-dots opacity-85 dark:opacity-35"
        style={{
          maskImage:
            "radial-gradient(ellipse 82% 88% at 50% 50%, black 42%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 82% 88% at 50% 50%, black 42%, transparent 100%)",
        }}
      />

      <div className="editorial-container relative z-10">
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`relative overflow-hidden rounded-[20px] border border-white/10 px-5 py-9 sm:px-12 sm:py-14 lg:px-16 lg:py-16 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
          style={{
            background:
              "linear-gradient(105deg, #A3141C 0%, #C81E28 42%, #E22B35 100%)",
          }}
        >
          {/* Subtle Top-Left Depth Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 85% at 12% 30%, rgba(105, 8, 14, 0.34) 0%, transparent 70%)",
            }}
          />

          {/* Right-Side Repelling Small Mosaic Boxes */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-y-0 right-0 w-[68%] sm:w-[58%] lg:w-[54%] grid opacity-50 sm:opacity-80 lg:opacity-100"
            style={{
              gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
            }}
          >
            {MOSAIC_BOXES.map((cell) => {
              if (!cell.isMosaic) {
                return <div key={cell.id} />;
              }
              const refIndex = activeIdx++;
              return (
                <div
                  key={cell.id}
                  ref={(el) => {
                    boxRefs.current[refIndex] = el;
                  }}
                  className={`w-full h-full will-change-transform ${cell.bgClass}`}
                />
              );
            })}
          </div>

          {/* Left Content */}
          <div className="relative z-10 w-full max-w-[560px]">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/85 mb-3">
              LIMITED ALLOCATION
            </p>
            <h2
              className="text-[28px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.02em] text-[#FFFFFF] font-black"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Secure Your Fraction Today
            </h2>

            <p className="mt-3 sm:mt-4 max-w-[490px] text-[13.5px] sm:text-[15px] leading-[1.55] text-[#FFFFFF]/85">
              Validator node fractions are limited. Once sold out, rewards are
              distributed to the holders, permanently recorded on-chain.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <BrandButton
                href={PORTAL_URL}
                external
                tone="light"
                size="default"
                className="w-full max-w-[260px] sm:w-auto sm:max-w-none"
              >
                Start Earning
              </BrandButton>
              <BrandButton
                href="https://mstscan.com/"
                external
                tone="dark"
                size="default"
                className="w-full max-w-[260px] sm:w-auto sm:max-w-none"
              >
                Verify on MST Scan
              </BrandButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ValidatorPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="w-full bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-[#FFFFFF]">
      <SectionReveal />
      {/* ============================================================
          SECTION 1: HERO
          ============================================================ */}
      <section className="relative w-full overflow-hidden border-b border-black/10 dark:border-white/10 bg-[#E6E7E9] dark:bg-[#000000]">
        {/* Subtle plus grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: isLight ? PLUS_GREY_LIGHT : PLUS_GREY,
            backgroundSize: "40px 40px",
          }}
        />
        {/* Subtle crimson ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[10%] h-[420px] w-[420px] rounded-full opacity-25 dark:opacity-20 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(226,43,53,0.45) 0%, transparent 70%)",
          }}
        />

        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <h1
                className="text-[40px] sm:text-[54px] lg:text-[66px] font-black tracking-[-0.03em] leading-[1.03] text-[#131314] dark:text-white max-w-[740px]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Own a piece of{" "}
                <span className="text-[#E22B35]">MST Blockchain</span>
              </h1>

              <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.6] text-[#4B5563] dark:text-[#C6CCCD] max-w-[590px]">
                Start receiving validator rewards by owning a fraction of a
                node. Secure the network and earn yields with zero technical
                setup.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <BrandButton
                  href={PORTAL_URL}
                  external
                  tone={isLight ? "dark" : "light"}
                  size="default"
                >
                  Start Earning
                </BrandButton>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 px-4 py-3 font-mono text-[12px] uppercase tracking-[0.16em] text-[#131314] dark:text-[#C6CCCD] hover:text-[#E22B35] dark:hover:text-[#FF3842] transition-colors"
                >
                  How it works
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-[6px] border border-[#D1D5DB] dark:border-[#262626] overflow-hidden bg-[#07080c] shadow-[0_18px_50px_rgba(19,19,20,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                <img
                  src="/images/section-validators.jpg"
                  alt="MST Blockchain Fractional Validator Node"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Anchored Telemetry Spec Strip */}
        <div className="relative border-t border-black/10 dark:border-white/10 bg-white/85 dark:bg-[#060608]/95 backdrop-blur-sm">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-black/10 dark:divide-white/10">
              {HERO_SPECS.map((spec, idx) => (
                <div
                  key={spec.label}
                  className={`py-5 lg:py-6 ${
                    idx % 2 === 1 ? "pl-5 lg:pl-7" : "pr-5 lg:pr-7"
                  } ${idx > 0 && idx < 3 ? "lg:px-7" : ""} ${
                    idx === 3 ? "lg:pl-7" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B7280] dark:text-[#8f96a3]">
                      {spec.label}
                    </span>
                    <span className="font-mono text-[10px] text-[#E22B35]">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span
                      className="whitespace-nowrap text-[22px] sm:text-[26px] font-black tracking-[-0.02em] text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {spec.value}
                    </span>
                    <span className="font-mono text-[11px] text-[#4B5563] dark:text-[#8f96a3]">
                      {spec.note}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: FROM SIGN-UP TO REWARDS IN MINUTES
          ============================================================ */}
      <section
        id="how-it-works"
        className="w-full border-b border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#000000] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-3">
                ONBOARDING FLOW
              </p>
              <h2
                className="text-[32px] sm:text-[42px] lg:text-[48px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                From Sign-Up to Rewards in Minutes
              </h2>
            </div>
            <p className="text-[15px] text-[#4B5563] dark:text-[#8f96a3] max-w-[380px]">
              Three verified steps from portal registration to receiving
              pro-rata block rewards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ONBOARDING_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.index}
                  className="group relative flex flex-col justify-between rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] p-7 sm:p-8 transition-colors duration-200 hover:border-[#E22B35]/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-5 border-b border-black/10 dark:border-white/10">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E22B35]">
                        {step.index} / {step.tag}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#0d1016] text-[#131314] dark:text-white group-hover:border-[#E22B35]/40 group-hover:text-[#E22B35] transition-colors">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>

                    <h3
                      className="mt-6 text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-black/5 dark:border-white/[0.06] flex items-center justify-between font-mono text-[11px] text-[#6B7280] dark:text-[#8f96a3]">
                    <span>{step.meta}</span>
                    <span className="text-[#E22B35]">STEP {step.index}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: WHY FRACTIONAL VALIDATORS?
          ============================================================ */}
      <section
        className="relative w-full border-b border-black/10 dark:border-white/10 py-20 lg:py-28 overflow-hidden"
        style={{
          background: isLight
            ? "linear-gradient(135deg, #EAECEF 0%, #F5F6F8 52%, #E4E6EA 100%)"
            : "linear-gradient(135deg, #000000 0%, #090b10 52%, #030305 100%)",
        }}
      >
        {/* Subtle architectural hairline grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: isLight
              ? "linear-gradient(to right, rgba(19,19,20,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(19,19,20,0.045) 1px, transparent 1px)"
              : "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 85% 85% at 65% 50%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 85% at 65% 50%, #000 35%, transparent 100%)",
          }}
        />

        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Editorial Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-3">
                ARCHITECTURE
              </p>
              <h2
                className="text-[32px] sm:text-[42px] lg:text-[46px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Why Fractional Validators?
              </h2>
              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6] max-w-[440px]">
                Built for participants who want direct Proof of Staked Authority
                rewards and verifiable ownership without managing bare-metal
                validator nodes.
              </p>

              {/* Framed visual */}
              <div className="mt-7 relative aspect-[16/10] w-full rounded-[6px] border border-[#D1D5DB] dark:border-[#262626] overflow-hidden bg-[#07080c]">
                <img
                  src="/images/section-architecture.jpg"
                  alt="MST Validator Infrastructure"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-white/90">
                  <span>MST POSA INFRASTRUCTURE</span>
                  <span className="text-[#FF3842]">AUDITED ON-CHAIN</span>
                </div>
              </div>
            </div>

            {/* Right 2x2 Feature Cards */}
            <div className="lg:col-span-7 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_FRACTIONAL.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.index}
                    className="rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#E22B35]/60"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B7280] dark:text-[#8f96a3]">
                          {item.index} · {item.tag}
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#E22B35]/10 text-[#E22B35]">
                          <Icon className="w-4 h-4" />
                        </span>
                      </div>

                      <h3
                        className="text-[20px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white"
                        style={{ fontFamily: DISPLAY_FONT }}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: BLOCKCHAIN REWARDS WITHOUT TECHNICAL BARRIERS
          ============================================================ */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#000000] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Checklist */}
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-3">
                WEB DASHBOARD
              </p>
              <h2
                className="text-[32px] sm:text-[42px] lg:text-[44px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Blockchain Rewards Without Technical Barriers
              </h2>

              <ul className="mt-7 space-y-4">
                {BARRIER_FREE_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3.5">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] bg-[#E22B35] text-white">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </span>
                    <span className="text-[15px] sm:text-[16px] leading-[1.55] text-[#374151] dark:text-[#C6CCCD]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <BrandButton
                  href={PORTAL_URL}
                  external
                  tone={isLight ? "dark" : "light"}
                  size="default"
                >
                  Open Validator Portal
                </BrandButton>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full rounded-[8px] border border-[#D1D5DB] dark:border-[#262626] overflow-hidden bg-[#07080c] shadow-[0_20px_60px_rgba(19,19,20,0.08)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.7)]">
                <img
                  src="/images/section-enterprise.jpg"
                  alt="MST Validator Web Portal Experience"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: SECURE YOUR FRACTION TODAY
          ============================================================ */}
      <ValidatorCtaSection />
    </main>
  );
}
