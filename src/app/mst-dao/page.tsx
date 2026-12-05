"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Blocks,
  CheckCircle2,
  Coins,
  FileCode2,
  GitPullRequest,
  Lock,
  Scale,
  Settings2,
  ShieldCheck,
  Users,
  Vote,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const HERO_PILLARS = [
  {
    index: "01",
    title: "Transaction Validation",
    description:
      "Every transaction is verified before entering the blockchain.",
    icon: ShieldCheck,
  },
  {
    index: "02",
    title: "Trusted Validators",
    description: "Validators ensure network security and authenticity.",
    icon: Users,
  },
  {
    index: "03",
    title: "Block Creation",
    description: "Approved transactions are grouped into secure blocks.",
    icon: Blocks,
  },
  {
    index: "04",
    title: "Immutable Ledger",
    description: "Once recorded, data cannot be altered or removed.",
    icon: Lock,
  },
];

const CONSENSUS_FEATURES = [
  {
    index: "01",
    tag: "GOVERNANCE",
    title: "Community Driven",
    description:
      "MST Chain's DAO lets the community shape the future of the network.",
    icon: Users,
  },
  {
    index: "02",
    tag: "PARTICIPATION",
    title: "Open Proposals",
    description:
      "Validators, developers, and token holders can submit proposals.",
    icon: GitPullRequest,
  },
  {
    index: "03",
    tag: "CONSENSUS",
    title: "Democratic Voting",
    description:
      "Every decision, from upgrades to reward changes, is voted on.",
    icon: Vote,
  },
  {
    index: "04",
    tag: "AUDITABILITY",
    title: "On-Chain Truth",
    description: "All votes are recorded on-chain for full transparency.",
    icon: CheckCircle2,
  },
];

const DAO_PROCESS_STEPS = [
  {
    step: "1",
    code: "STAGE 01",
    title: "Proposal Creation",
    description: "A member submits a change idea.",
  },
  {
    step: "2",
    code: "STAGE 02",
    title: "Community Review",
    description: "Proposal is discussed openly.",
  },
  {
    step: "3",
    code: "STAGE 03",
    title: "Voting Period",
    description: "Token holders cast votes based on stake.",
  },
  {
    step: "4",
    code: "STAGE 04",
    title: "Implementation",
    description: "Code is automatically updated on-chain.",
  },
];

const DECENTRALIZATION_PILLARS = [
  {
    index: "01",
    title: "Transparency",
    description: "Every decision is entirely public.",
  },
  {
    index: "02",
    title: "Fairness",
    description: "No single entity controls it.",
  },
  {
    index: "03",
    title: "Voice",
    description: "Token holders always decide.",
  },
  {
    index: "04",
    title: "Adaptability",
    description: "Evolves with the community.",
  },
];

const VOTING_SCOPES = [
  {
    id: "block-rewards",
    index: "01",
    title: "Block Rewards",
    tag: "INCENTIVES",
    summary:
      "Adjust validator and fractional node reward emissions to keep network security sustainable.",
    icon: Coins,
  },
  {
    id: "validator-req",
    index: "02",
    title: "Validator Req.",
    tag: "STAKING",
    summary:
      "Refine minimum stake thresholds, uptime standards, and validator participation rules.",
    icon: ShieldCheck,
  },
  {
    id: "ecosystem-fund",
    index: "03",
    title: "Ecosystem Fund",
    tag: "TREASURY",
    summary:
      "Direct community treasury allocations toward builder grants, tooling, and ecosystem growth.",
    icon: Scale,
  },
  {
    id: "fee-structures",
    index: "04",
    title: "Fee Structures",
    tag: "ECONOMICS",
    summary:
      "Calibrate gas parameters and network fee distribution to preserve predictable transactions.",
    icon: Settings2,
  },
  {
    id: "protocol-upgrades",
    index: "05",
    title: "Protocol Upgrades",
    tag: "RUNTIME",
    summary:
      "Approve EVM runtime enhancements, consensus refinements, and on-chain parameter updates.",
    icon: FileCode2,
  },
];

const PARTICIPATION_STEPS = [
  { step: "Step 01", text: "Hold MSTC tokens." },
  { step: "Step 02", text: "Connect your wallet." },
  { step: "Step 03", text: "View active proposals." },
  { step: "Step 04", text: "Cast your vote." },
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

function DaoCtaSection() {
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
      id="participate"
      ref={sectionRef}
      aria-label="Participate in MST DAO governance"
      className="relative z-[35] w-full bg-[#EFEFEE] dark:bg-[#000000] pt-10 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 overflow-x-clip"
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
          <div className="relative z-10 w-full max-w-[580px]">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/85 mb-3">
              YOUR VOTE, YOUR VOICE
            </p>
            <h2
              className="text-[28px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.02em] text-[#FFFFFF]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="block font-black">
                Participating in governance is simple.
              </span>
              <span className="block font-normal text-[#FFFFFF]/95">
                Start shaping the future today.
              </span>
            </h2>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <BrandButton
                href="https://mstblockchain.com/portal"
                external
                tone="light"
                size="default"
                className="w-full max-w-[280px] sm:w-auto sm:max-w-none"
              >
                Open Governance Portal
              </BrandButton>
            </div>
          </div>
        </div>

        {/* 4 Small Step Boxes Below CTA */}
        <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {PARTICIPATION_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-[8px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] px-5 py-4 transition-colors hover:border-[#E22B35]/60"
            >
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#E22B35]">
                {item.step}
              </span>
              <p
                className="mt-1.5 text-[16px] sm:text-[17px] font-bold text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MstDaoPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [activeScopeId, setActiveScopeId] = useState<string>(
    VOTING_SCOPES[0].id
  );

  const activeScope =
    VOTING_SCOPES.find((s) => s.id === activeScopeId) ?? VOTING_SCOPES[0];

  return (
    <main className="w-full bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-[#FFFFFF]">
      <SectionReveal />
      {/* ============================================================
          SECTION 1: HERO & LEDGER GUARANTEES
          ============================================================ */}
      <section className="relative w-full overflow-hidden border-b border-black/10 dark:border-white/10 bg-[#E6E7E9] dark:bg-[#000000]">
        {/* Architectural micro-dots backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-micro-dots opacity-75 dark:opacity-35"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 80% at 50% 40%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 50% 40%, black 40%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14 pt-24 sm:pt-32 lg:pt-36 pb-10 sm:pb-14 lg:pb-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E22B35] mb-3 sm:mb-4">
                COMMUNITY DRIVEN · MST DAO
              </p>

              <h1
                className="text-[34px] sm:text-[54px] lg:text-[66px] font-black tracking-[-0.03em] leading-[1.03] text-[#131314] dark:text-white max-w-[740px]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Shape the Future of{" "}
                <span className="text-[#E22B35]">MST Chain</span>
              </h1>

              <p className="mt-4 sm:mt-6 text-[15px] sm:text-[18px] leading-[1.6] text-[#4B5563] dark:text-[#C6CCCD] max-w-[610px]">
                Empowering the community through decentralized decision-making.
                MST Chain&apos;s DAO ensures every stakeholder has a voice in
                the network&apos;s evolution. From grants to protocol upgrades,
                we build with transparency and accountability.
              </p>

              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
                <BrandButton
                  href="#participate"
                  tone={isLight ? "dark" : "light"}
                  size="default"
                  className="w-full sm:w-auto"
                >
                  Start Participating
                </BrandButton>
                <a
                  href="#process"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-3 font-mono text-[12px] uppercase tracking-[0.16em] text-[#131314] dark:text-[#C6CCCD] hover:text-[#E22B35] dark:hover:text-[#FF3842] transition-colors"
                >
                  Explore DAO Process
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Framed Visual */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-[8px] border border-[#D1D5DB] dark:border-[#242731] overflow-hidden bg-[#07080c] shadow-[0_20px_55px_rgba(19,19,20,0.08)] dark:shadow-[0_24px_65px_rgba(0,0,0,0.7)]">
                <img
                  src="/images/section-architecture.jpg"
                  alt="MST Chain Decentralized Autonomous Organization"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF3842]">
                      DAO HERO
                    </span>
                    <span
                      className="mt-1 block text-[18px] sm:text-[20px] font-bold text-white leading-tight"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      Decentralized Autonomous Organization
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Ledger Guarantees Strip */}
        <div className="relative z-10 border-t border-black/10 dark:border-white/10 bg-white/85 dark:bg-[#060608]/95 backdrop-blur-sm">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/10 dark:divide-white/10">
              {HERO_PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`py-5 sm:p-6 lg:py-6 ${
                      idx === 0
                        ? "lg:pl-0 lg:pr-7"
                        : idx === 3
                          ? "lg:pl-7 lg:pr-0"
                          : "lg:px-7"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#E22B35]">
                        {item.index}
                      </span>
                      <Icon className="w-4 h-4 text-[#6B7280] dark:text-[#8f96a3]" />
                    </div>
                    <h2
                      className="text-[17px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#4B5563] dark:text-[#9AA3A6]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: CONSENSUS MECHANISM
          ============================================================ */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#000000] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Editorial Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-3">
                CONSENSUS MECHANISM
              </p>
              <h2
                className="text-[32px] sm:text-[42px] lg:text-[46px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Governance Built Into The Blockchain
              </h2>
              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6] max-w-[440px]">
                The secure, transparent, and decentralized consensus mechanism
                that powers the MST Blockchain.
              </p>

              <div className="mt-7 relative aspect-[16/10] w-full rounded-[6px] border border-[#D1D5DB] dark:border-[#262626] overflow-hidden bg-[#07080c]">
                <img
                  src="/images/section-validators.jpg"
                  alt="MST Blockchain Consensus Governance"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-white/90">
                  <span>ON-CHAIN GOVERNANCE</span>
                  <span className="text-[#FF3842]">VERIFIED BY POSA</span>
                </div>
              </div>
            </div>

            {/* Right 2x2 Feature Cards */}
            <div className="lg:col-span-7 lg:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {CONSENSUS_FEATURES.map((item) => {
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
          SECTION 3: THE PROCESS (HOW DAO WORKS ON MST CHAIN)
          ============================================================ */}
      <section
        id="process"
        className="w-full border-b border-black/10 dark:border-white/10 py-20 lg:py-28"
        style={{
          background: isLight
            ? "linear-gradient(135deg, #EAECEF 0%, #F5F6F8 52%, #E4E6EA 100%)"
            : "linear-gradient(135deg, #000000 0%, #090b10 52%, #030305 100%)",
        }}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-3">
                THE PROCESS
              </p>
              <h2
                className="text-[32px] sm:text-[42px] lg:text-[48px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                How DAO Works on MST Chain
              </h2>
            </div>
            <p className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-[#8f96a3]">
              PROPOSAL → REVIEW → VOTE → ON-CHAIN EXECUTION
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DAO_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="group relative rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] p-7 transition-colors hover:border-[#E22B35]/70"
              >
                <div className="flex items-center justify-between pb-5 border-b border-black/10 dark:border-white/10">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E22B35]">
                    {item.code}
                  </span>
                  <span
                    className="text-[28px] font-black leading-none text-[#131314]/20 dark:text-white/15 group-hover:text-[#E22B35] transition-colors"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {item.step}
                  </span>
                </div>

                <h3
                  className="mt-6 text-[21px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: DECENTRALIZATION MATTERS & VOTING POWER
          ============================================================ */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#000000] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          {/* Top: Decentralization Matters */}
          <div className="pb-16 lg:pb-20 border-b border-black/10 dark:border-white/10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-3">
              PRINCIPLES
            </p>
            <h2
              className="text-[30px] sm:text-[40px] font-black tracking-[-0.03em] text-[#131314] dark:text-white mb-10"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Decentralization Matters
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/10 dark:divide-white/10 rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c]">
              {DECENTRALIZATION_PILLARS.map((pillar) => (
                <div key={pillar.title} className="p-6 sm:p-7">
                  <span className="font-mono text-[11px] text-[#E22B35]">
                    {pillar.index}
                  </span>
                  <h3
                    className="mt-3 text-[20px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom: Voting Power */}
          <div className="pt-16 lg:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-3">
                VOTING POWER
              </p>
              <h2
                className="text-[30px] sm:text-[40px] lg:text-[44px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                What Can Be Decided Through MST DAO?
              </h2>
              <p className="mt-4 text-[15px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                Select any governance domain to inspect how stakeholder votes
                directly shape MST Chain parameters.
              </p>

              {/* Active Scope Detail Card */}
              <div className="mt-7 rounded-[6px] border border-[#E22B35]/50 bg-white dark:bg-[#07080c] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#E22B35]">
                    {activeScope.index} · {activeScope.tag}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#8f96a3]">
                    ON-CHAIN VOTE
                  </span>
                </div>
                <h3
                  className="mt-3 text-[22px] font-bold text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {activeScope.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                  {activeScope.summary}
                </p>
              </div>
            </div>

            {/* Right Interactive Scope Selector */}
            <div className="lg:col-span-7 space-y-3">
              {VOTING_SCOPES.map((scope) => {
                const Icon = scope.icon;
                const isSelected = scope.id === activeScope.id;
                return (
                  <button
                    key={scope.id}
                    type="button"
                    onClick={() => setActiveScopeId(scope.id)}
                    className={`w-full text-left rounded-[6px] border px-4 sm:px-6 py-3.5 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 transition-all ${
                      isSelected
                        ? "border-[#E22B35] bg-white dark:bg-[#0d0f15] shadow-[0_8px_28px_rgba(226,43,53,0.10)]"
                        : "border-[#D1D5DB] dark:border-[#1c1f26] bg-white/75 dark:bg-[#07080c] hover:border-[#E22B35]/50"
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border ${
                          isSelected
                            ? "border-[#E22B35] bg-[#E22B35] text-white"
                            : "border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#0d1016] text-[#131314] dark:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-[#8f96a3]">
                          {scope.index} · {scope.tag}
                        </span>
                        <span
                          className="block text-[16px] sm:text-[20px] font-bold text-[#131314] dark:text-white truncate"
                          style={{ fontFamily: DISPLAY_FONT }}
                        >
                          {scope.title}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] ${
                        isSelected
                          ? "text-[#E22B35]"
                          : "text-[#6B7280] dark:text-[#8f96a3]"
                      }`}
                    >
                      {isSelected ? "SELECTED" : "VIEW"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: YOUR VOTE, YOUR VOICE (4 PARTICIPATION STEPS)
          ============================================================ */}
      <DaoCtaSection />

      <NewsletterSection />
    </main>
  );
}
