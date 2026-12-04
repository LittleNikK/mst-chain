"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Coins,
  Compass,
  Plus,
  Rocket,
  Server,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";
import RevealText from "./RevealText";

const STATS = [
  { label: "SET", value: "13", sublabel: "validator nodes listed" },
  { label: "EPOCH", value: "24h", sublabel: "re-election cycle" },
  { label: "BLOCK", value: "3.0s", sublabel: "block time" },
  { label: "LOG", value: "2", sublabel: "validators in recent blocks" },
];

const VALIDATE_PATHS = [
  {
    path: "PATH 01",
    badge: "MOST PEOPLE",
    icon: Coins,
    title: "Fractional validator",
    description: "Own part of a validator node without running hardware.",
    bullets: [
      "Sign up and complete KYC",
      "Choose and pay for a fraction",
      "Earn your share of rewards",
    ],
  },
  {
    path: "PATH 02",
    badge: "OPERATORS",
    icon: Server,
    title: "Full validator",
    description: "Stake MSTC and operate your own node in the active set.",
    bullets: [
      "Stake MSTC",
      "Run and monitor a node",
      "Bootstrap from public snapshots",
    ],
    featured: true,
  },
];

const POSA_STEPS = [
  {
    num: "01",
    title: "Stake",
    description: "Validators lock MSTC to join the candidate pool.",
    footerTag: "CANDIDATE POOL",
  },
  {
    num: "02",
    title: "Elect",
    description: "The active set is re-elected every 24 hours.",
    footerTag: "24H RE-ELECTION",
  },
  {
    num: "03",
    title: "Produce",
    description:
      "Elected validators take turns sealing blocks about every 3 seconds.",
    footerTag: "3.0S BLOCK TIME",
  },
  {
    num: "04",
    title: "Earn",
    description:
      "Block rewards and fees go to validators and their fraction owners.",
    footerTag: "REWARD DISTRIBUTION",
  },
];

const VALIDATOR_RULES = [
  {
    icon: AlertTriangle,
    badge: "SLASHED",
    title: "Double signing",
    description: "Signing two blocks at the same height is slashed.",
  },
  {
    icon: ShieldAlert,
    badge: "SLASHED",
    title: "Malicious votes",
    description: "Votes that attack consensus are slashed.",
  },
  {
    icon: Activity,
    badge: "LOST REWARDS",
    title: "Downtime",
    description: "Offline validators miss blocks and lose those rewards.",
  },
];

const VALIDATOR_FAQS = [
  {
    question: "How do I become a validator?",
    answer:
      "Choose a fractional share through the validator portal (sign up, complete KYC, pay for your fraction) or stake MSTC and run a full node. Contact the team to get started.",
  },
  {
    question: "What is PoSA?",
    answer:
      "Proof of Staked Authority combines Proof of Authority and delegated Proof of Stake: known validators produce blocks in turn, giving fast blocks with accountability.",
  },
  {
    question: "How often is the validator set chosen?",
    answer: "The active set is re-elected every 24 hours.",
  },
];

export function CommunitiesContent() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const posaScrollRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = posaScrollRef.current;
    if (!section) return;

    let rafId = 0;
    const updateOnScroll = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const stickyOffset = window.innerWidth < 1024 ? 56 : 64;
      const scrollable = rect.height - window.innerHeight - stickyOffset;
      if (scrollable <= 0) return;
      const progress = Math.max(
        0,
        Math.min(0.999, (stickyOffset - rect.top) / scrollable)
      );
      const nextIdx = Math.min(
        POSA_STEPS.length - 1,
        Math.floor(progress * POSA_STEPS.length)
      );
      setActivePhaseIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const activeStep = POSA_STEPS[activePhaseIdx] ?? POSA_STEPS[0];

  return (
    <main className="flex-1 bg-[#FFFFFF] dark:bg-[#000000] text-[#131314] dark:text-[#F5F5F5] overflow-x-clip">
      {/* 1. Hero & Stats Strip */}
      <section className="relative pt-24 pb-4 lg:pt-28 lg:pb-6">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Left Headline */}
            <div className="lg:col-span-7">
              <RevealText
                as="h1"
                delay={0.1}
                stagger={0.11}
                lines={[
                  <>
                    <span className="text-[#131314] dark:text-[#FFFFFF]">
                      SECURE THE{" "}
                    </span>
                    <span className="text-[#9CA3AF] dark:text-[#6B7280]">
                      CHAIN.
                    </span>
                  </>,
                  "SHARE THE REWARDS.",
                ]}
                lineClassNames={["", "text-[#E22B35]"]}
                className="text-[34px] sm:text-[50px] lg:text-[62px] font-black uppercase leading-[0.96] tracking-[-0.03em]"
                style={{
                  fontFamily:
                    'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
                }}
              />
            </div>

            {/* Right Subtitle & BrandButtons */}
            <div className="lg:col-span-5 lg:pb-1">
              <p className="w-full max-w-[460px] text-[14px] sm:text-[15px] leading-[1.55] text-[#4B5563] dark:text-[#C6CCCD]">
                MST runs on Proof of Staked Authority. Run a full validator or
                co-own one through the fractional validator portal.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <BrandButton
                  href="#how-posa-works"
                  tone="dark"
                  size="default"
                >
                  How to stake
                </BrandButton>
                <BrandButton
                  href="https://mstscan.com/"
                  external
                  tone="light"
                  size="default"
                >
                  See the validator set
                </BrandButton>
              </div>
            </div>
          </div>

          {/* Full-width Hero Image */}
          <div className="mt-8 overflow-hidden rounded-[16px] border border-black/10 dark:border-white/10 bg-[#F3F4F6] dark:bg-[#0A0A0C]">
            <img
              src="/images/section-validators.jpg"
              alt="MST Chain Validators"
              className="h-[240px] sm:h-[340px] lg:h-[400px] w-full object-cover"
            />
          </div>

          {/* 4-Column Stats Strip */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 border-y border-black/10 dark:border-white/10">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-4 sm:py-5 px-3.5 sm:px-6 border-black/10 dark:border-white/10 ${
                  idx % 2 === 0 ? "border-r" : ""
                } ${idx < 2 ? "border-b lg:border-b-0" : ""} ${
                  idx < STATS.length - 1 ? "lg:border-r" : "lg:border-r-0"
                }`}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#6B7280] dark:text-[#9AA3A6]">
                  {stat.label}
                </div>
                <div className="mt-1.5 sm:mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-[22px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#131314] dark:text-[#FFFFFF]">
                    {stat.value}
                  </span>
                  <span className="text-[11px] sm:text-[12px] text-[#6B7280] dark:text-[#9AA3A6]">
                    {stat.sublabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Two ways to validate. */}
      <section className="py-14 lg:py-20 border-t border-black/10 dark:border-white/10">
        <div className="editorial-container">
          <RevealText
            as="h2"
            delay={0.08}
            stagger={0.1}
            lines={["Two ways", "to validate."]}
            lineClassNames={[
              "text-[#131314] dark:text-[#FFFFFF]",
              "text-[#E22B35]",
            ]}
            className="text-[32px] sm:text-[44px] lg:text-[52px] font-black leading-[1.04] tracking-[-0.025em]"
            style={{
              fontFamily:
                'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
            }}
          />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {VALIDATE_PATHS.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.path}
                  className={`group relative overflow-hidden rounded-[18px] border p-6 sm:p-8 transition-all duration-300 ${
                    item.featured
                      ? "border-[#E22B35]/35 bg-[#FFFFFF] dark:bg-[#0D0A0B] hover:border-[#E22B35]/60"
                      : "border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#0A0A0C] hover:border-[#E22B35]/45"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                      item.featured
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                    style={{
                      background:
                        "radial-gradient(ellipse 85% 65% at 50% 0%, rgba(226, 43, 53, 0.2) 0%, transparent 75%)",
                    }}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-[10px] border transition-colors duration-300 ${
                        item.featured
                          ? "border-[#E22B35]/40 bg-[#E22B35]/15 text-[#E22B35]"
                          : "border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] text-[#4B5563] dark:text-[#9AA3A6] group-hover:border-[#E22B35]/40 group-hover:bg-[#E22B35]/15 group-hover:text-[#E22B35]"
                      }`}
                    >
                      <IconComp className="h-4 w-4" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#6B7280] dark:text-[#9AA3A6]">
                      {item.badge}
                    </span>
                  </div>

                  <div className="relative z-10 mt-6">
                    <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#E22B35]">
                      {item.path}
                    </div>
                    <h3 className="mt-2 text-[22px] sm:text-[24px] font-bold text-[#131314] dark:text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13px] sm:text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                      {item.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-black/10 dark:border-white/10 pt-5">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-2.5 text-[13px] text-[#374151] dark:text-[#C6CCCD]"
                        >
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E22B35]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            <BrandButton
              href="#faq"
              tone="dark"
              size="default"
              className="!h-[40px] !pl-3 !pr-[46px] !text-[11px] sm:!h-[48px] sm:!pl-5 sm:!pr-[56px] sm:!text-[13px]"
            >
              Talk to the validator team
            </BrandButton>
            <BrandButton
              href="https://github.com/mst-chain"
              external
              tone="light"
              size="default"
              className="!h-[40px] !pl-3 !pr-[46px] !text-[11px] sm:!h-[48px] sm:!pl-5 sm:!pr-[56px] sm:!text-[13px]"
            >
              Node snapshots on GitHub
            </BrandButton>
          </div>
        </div>
      </section>

      {/* 3. How PoSA Works — Stake, elect, produce. (Scroll-Driven 4-Phase Timeline) */}
      <section
        id="how-posa-works"
        ref={posaScrollRef}
        className="relative border-t border-black/10 dark:border-white/10 min-h-[260vh] lg:min-h-[280vh]"
      >
        <div className="editorial-container py-10 sm:py-12 lg:py-20 sticky top-14 lg:top-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <RevealText
              as="h2"
              delay={0.08}
              stagger={0.1}
              lines={["Stake, elect,", "produce."]}
              lineClassNames={[
                "text-[#131314] dark:text-[#FFFFFF]",
                "text-[#E22B35]",
              ]}
              className="text-[28px] sm:text-[38px] lg:text-[44px] font-black leading-[1.04] tracking-[-0.025em]"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            />
            {activeStep && (
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9AA3A6]">
                PHASE {activeStep.num} · {activeStep.title.toUpperCase()}
              </span>
            )}
          </div>

          <div className="mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-4 gap-5">
            {POSA_STEPS.map((step, idx) => {
              const isActive = idx === activePhaseIdx;
              const PhaseIcon = [Compass, Terminal, Rocket, ShieldCheck][
                idx % 4
              ];
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActivePhaseIdx(idx)}
                  className={`relative overflow-hidden text-left rounded-[16px] border p-7 lg:p-6 flex-col justify-between min-h-[340px] sm:min-h-[360px] lg:min-h-[220px] transition-all duration-300 cursor-pointer ${
                    isActive ? "flex" : "hidden lg:flex"
                  } ${
                    isActive
                      ? "border-[#E22B35]/75 bg-[#FFF5F5] dark:bg-[#0F0A0B] shadow-[0_0_28px_rgba(226,43,53,0.14)]"
                      : "border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#0A0A0C] hover:border-black/25 dark:hover:border-white/25"
                  }`}
                >
                  {isActive && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, transparent 35%, rgba(226, 43, 53, 0.14) 100%), radial-gradient(ellipse 90% 70% at 25% 100%, rgba(226, 43, 53, 0.12) 0%, transparent 75%)",
                      }}
                    />
                  )}
                  <div className="relative z-10">
                    <h3 className="text-[22px] lg:text-[18px] font-bold text-[#131314] dark:text-[#FFFFFF]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15px] lg:text-[13px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                      {step.description}
                    </p>
                  </div>
                  <div className="relative z-10 mt-8 flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] border transition-colors ${
                        isActive
                          ? "border-[#E22B35]/55 bg-[#E22B35]/15 text-[#E22B35]"
                          : "border-black/10 bg-black/[0.03] text-[#6B7280] dark:border-white/10 dark:bg-white/[0.03] dark:text-[#9AA3A6]"
                      }`}
                    >
                      <PhaseIcon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#6B7280] dark:text-[#9AA3A6] text-right">
                      {step.footerTag}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Horizontal Progress Line with Phase Pills */}
          <div className="relative mt-10">
            <div className="h-[2px] w-full bg-black/10 dark:bg-white/10" />
            <div
              className="absolute top-0 left-0 h-[2px] bg-[#E22B35] shadow-[0_0_10px_rgba(226,43,53,0.6)] transition-all duration-300"
              style={{
                width: `${(activePhaseIdx / Math.max(1, POSA_STEPS.length - 1)) * 100}%`,
              }}
            />
            <div className="flex items-center justify-between">
              {POSA_STEPS.map((step, idx) => {
                const isActive = idx === activePhaseIdx;
                const reached = idx <= activePhaseIdx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActivePhaseIdx(idx)}
                    className="relative flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className={`-mt-[12px] inline-flex items-center justify-center rounded-[5px] px-2.5 py-0.5 font-mono text-[10px] font-semibold transition-all duration-300 ${
                        isActive
                          ? "bg-[#E22B35] text-[#FFFFFF] shadow-[0_0_16px_rgba(226,43,53,0.65)]"
                          : reached
                            ? "border border-[#E22B35]/50 bg-[#FFFFFF] dark:bg-[#0A0A0C] text-[#131314] dark:text-[#FFFFFF]"
                            : "border border-black/15 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#0A0A0C] text-[#6B7280]"
                      }`}
                    >
                      {step.num}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Accountability — Rules every validator follows. */}
      <section className="py-14 lg:py-20 border-t border-black/10 dark:border-white/10">
        <div className="editorial-container">
          <RevealText
            as="h2"
            delay={0.08}
            stagger={0.1}
            lines={["Rules every", "validator follows."]}
            lineClassNames={[
              "text-[#131314] dark:text-[#FFFFFF]",
              "text-[#E22B35]",
            ]}
            className="text-[32px] sm:text-[44px] lg:text-[52px] font-black leading-[1.04] tracking-[-0.025em]"
            style={{
              fontFamily:
                'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
            }}
          />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {VALIDATOR_RULES.map((rule) => {
              const IconComp = rule.icon;
              return (
                <div
                  key={rule.title}
                  className="group relative overflow-hidden rounded-[16px] border border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#0A0A0C] p-6 min-h-[168px] flex flex-col justify-between transition-all duration-300 hover:border-[#E22B35]/50"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(ellipse 85% 70% at 50% 0%, rgba(226, 43, 53, 0.22) 0%, transparent 75%)",
                    }}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] text-[#4B5563] dark:text-[#9AA3A6] transition-colors duration-300 group-hover:border-[#E22B35]/40 group-hover:bg-[#E22B35]/15 group-hover:text-[#E22B35]">
                      <IconComp className="h-4 w-4" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9AA3A6] transition-colors duration-300 group-hover:text-[#E22B35]">
                      {rule.badge}
                    </span>
                  </div>
                  <div className="relative z-10 mt-6">
                    <h3 className="text-[18px] font-bold text-[#131314] dark:text-[#FFFFFF]">
                      {rule.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#4B5563] dark:text-[#9AA3A6]">
                      {rule.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FAQ — Validator questions. */}
      <section
        id="faq"
        className="py-14 lg:py-20 border-t border-black/10 dark:border-white/10"
      >
        <div className="editorial-container">
          <RevealText
            as="h2"
            delay={0.08}
            stagger={0.1}
            lines={["Validator", "questions."]}
            lineClassNames={[
              "text-[#131314] dark:text-[#FFFFFF]",
              "text-[#E22B35]",
            ]}
            className="text-[32px] sm:text-[44px] lg:text-[52px] font-black leading-[1.04] tracking-[-0.025em]"
            style={{
              fontFamily:
                'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
            }}
          />

          <div className="mt-8 divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
            {VALIDATOR_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[16px] sm:text-[18px] font-semibold text-[#131314] dark:text-[#FFFFFF]">
                      {faq.question}
                    </span>
                    <span className="shrink-0 text-[#E22B35]">
                      {isOpen ? (
                        <X className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 max-w-[760px] text-[13px] sm:text-[14px] leading-[1.65] text-[#4B5563] dark:text-[#9AA3A6]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ReadyToBuildSection />
    </main>
  );
}
