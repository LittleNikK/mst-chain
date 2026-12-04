"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Coins,
  Compass,
  Copy,
  CreditCard,
  GraduationCap,
  Home,
  Rocket,
  ShieldCheck,
  Smartphone,
  Terminal,
  Zap,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";
import RevealText from "./RevealText";

export interface SolutionStat {
  label: string;
  value: string;
  sublabel: string;
}

export interface SolutionCapabilityItem {
  num: string;
  title: string;
  description?: string;
  image?: string;
  code?: {
    filename: string;
    content: string;
  };
  ctaLabel?: string;
}

export interface SolutionDeploymentItem {
  title: string;
  description: string;
  meta: string;
  diagramType: "managed" | "hybrid" | "onprem";
}

export interface SolutionCaseStudyItem {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  ctaLabel: string;
}

export interface SolutionComplianceItem {
  title: string;
  badge: string;
  description: string;
  href?: string;
  links?: { label: string; href: string }[];
}

export interface SolutionPhaseItem {
  num: string;
  title: string;
  description: string;
  footerTag: string;
}

export interface SolutionNetworkRow {
  field: string;
  mainnet: string;
  testnet: string;
  copyable?: boolean;
}

export interface SolutionNetworkTable {
  eyebrow?: string;
  titleTop: string;
  titleAccent: string;
  rows: SolutionNetworkRow[];
}

export interface SolutionLearnCardItem {
  title: string;
  description: string;
  badge: string;
  icon: "zap" | "coins" | "home" | "graduation" | "card" | "smartphone";
  href: string;
  external?: boolean;
}

export interface SolutionHackFundCard {
  num: string;
  badge: string;
  icon: "zap" | "coins";
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  href: string;
  external?: boolean;
  featured?: boolean;
}

export interface SolutionHackFundSection {
  titleTop: string;
  titleAccent: string;
  cards: SolutionHackFundCard[];
}

export interface SolutionPageConfig {
  heroTitleWhite: string;
  heroTitleMuted: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroPrimaryHref?: string;
  heroPrimaryExternal?: boolean;
  heroSecondaryCta: string;
  heroSecondaryHref?: string;
  heroSecondaryExternal?: boolean;
  heroImage: string;
  stats: SolutionStat[];
  capabilitiesTitleTop: string;
  capabilitiesTitleAccent: string;
  capabilities: SolutionCapabilityItem[];
  deploymentTitleTop: string;
  deploymentTitleAccent: string;
  deploymentSubtitle: string;
  deployments: SolutionDeploymentItem[];
  networkTable?: SolutionNetworkTable;
  caseStudiesTitleTop: string;
  caseStudiesTitleAccent: string;
  caseStudies: SolutionCaseStudyItem[];
  learnCards?: SolutionLearnCardItem[];
  complianceTitleTop: string;
  complianceTitleAccent: string;
  complianceMeta: string;
  complianceItems: SolutionComplianceItem[];
  engageTitleTop: string;
  engageTitleAccent: string;
  engagePhases: SolutionPhaseItem[];
  hideEngage?: boolean;
  hackFundScale?: SolutionHackFundSection;
  hideContact?: boolean;
  contactTitleTop: string;
  contactTitleAccent: string;
  contactSubtitle: string;
  contactLocation: string;
  contactExploreLabel: string;
  contactNamePlaceholder: string;
  contactEmailPlaceholder: string;
  contactUseCaseLabel: string;
  contactUseCasePlaceholder: string;
  contactSubmitLabel: string;
}

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function IsometricDiagram({ type }: { type: SolutionDeploymentItem["diagramType"] }) {
  return (
    <svg
      viewBox="0 0 220 170"
      className="h-[155px] w-[195px] sm:h-[175px] sm:w-[220px] shrink-0 text-black/25 dark:text-white/25"
      fill="none"
      aria-hidden="true"
    >
      {type === "managed" && (
        <>
          <path d="M48 36 l4 4 m0 -4 l-4 4" stroke="currentColor" strokeWidth="1" />
          <path d="M164 88 l4 4 m0 -4 l-4 4" stroke="currentColor" strokeWidth="1" />
          {/* Red 3D bottom slab */}
          <path d="M70 124 L110 144 L150 124 L110 104 Z" fill="#C81E28" />
          <path d="M70 124 L110 144 L110 152 L70 132 Z" fill="#991118" />
          <path d="M150 124 L110 144 L110 152 L150 132 Z" fill="#E22B35" />
          {/* Dark 3D middle block */}
          <path d="M70 102 L110 122 L150 102 L110 82 Z" fill="#1E2028" stroke="rgba(255,255,255,0.22)" />
          <path d="M70 102 L110 122 L110 132 L70 112 Z" fill="#13141A" />
          <path d="M150 102 L110 122 L110 132 L150 112 Z" fill="#191B22" />
          {/* Wireframe upper layers */}
          <path d="M70 80 L110 100 L150 80 L110 60 Z" fill="#14151A" fillOpacity="0.65" stroke="rgba(255,255,255,0.18)" strokeDasharray="3 3" />
          <path d="M70 58 L110 78 L150 58 L110 38 Z" fill="#14151A" fillOpacity="0.45" stroke="rgba(255,255,255,0.18)" strokeDasharray="3 3" />
          <path d="M70 36 L110 56 L150 36 L110 16 Z" fill="#1A1B22" stroke="rgba(255,255,255,0.3)" />
          <path d="M98 36 L110 42 L122 36 L110 30 Z" stroke="#E22B35" strokeWidth="1.2" />
        </>
      )}
      {type === "hybrid" && (
        <>
          <path d="M166 48 l4 4 m0 -4 l-4 4" stroke="currentColor" strokeWidth="1" />
          <path d="M50 128 l4 4 m0 -4 l-4 4" stroke="currentColor" strokeWidth="1" />
          {/* Wide red isometric base slab */}
          <path d="M56 112 L114 142 L164 116 L106 86 Z" fill="#C81E28" />
          <path d="M56 112 L114 142 L114 149 L56 119 Z" fill="#991118" />
          <path d="M164 116 L114 142 L114 149 L164 123 Z" fill="#E22B35" />
          {/* Back-right dark server block */}
          <path d="M98 76 L130 92 L158 78 L126 62 Z" fill="#1E2028" stroke="rgba(255,255,255,0.22)" />
          <path d="M98 76 L130 92 L130 106 L98 90 Z" fill="#111217" />
          <path d="M158 78 L130 92 L130 106 L158 92 Z" fill="#171820" />
          <path d="M110 73 L134 85 M116 70 L140 82" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          {/* Front-left dark node block with red ring */}
          <path d="M64 98 L94 113 L122 99 L92 84 Z" fill="#1C1E26" stroke="rgba(255,255,255,0.25)" />
          <path d="M64 98 L94 113 L94 123 L64 108 Z" fill="#101116" />
          <path d="M122 99 L94 113 L94 123 L122 109 Z" fill="#16171E" />
          <ellipse cx="93" cy="98" rx="6" ry="3.4" stroke="#E22B35" strokeWidth="1.4" />
        </>
      )}
      {type === "onprem" && (
        <>
          <path d="M58 52 l4 4 m0 -4 l-4 4" stroke="currentColor" strokeWidth="1" />
          <path d="M164 96 l4 4 m0 -4 l-4 4" stroke="currentColor" strokeWidth="1" />
          {/* Red isometric base slab */}
          <path d="M70 118 L110 138 L150 118 L110 98 Z" fill="#C81E28" />
          <path d="M70 118 L110 138 L110 146 L70 126 Z" fill="#991118" />
          <path d="M150 118 L110 138 L110 146 L150 126 Z" fill="#E22B35" />
          {/* Centered dark sovereign cube */}
          <path d="M76 74 L110 91 L144 74 L110 57 Z" fill="#1C1E26" stroke="rgba(255,255,255,0.26)" />
          <path d="M76 74 L110 91 L110 108 L76 91 Z" fill="#101116" />
          <path d="M144 74 L110 91 L110 108 L144 91 Z" fill="#171820" />
          {/* Concentric red ring & core dot */}
          <ellipse cx="110" cy="74" rx="12" ry="6.5" stroke="#E22B35" strokeOpacity="0.7" strokeWidth="1.2" />
          <ellipse cx="110" cy="74" rx="5.5" ry="3" fill="#E22B35" />
        </>
      )}
    </svg>
  );
}

export function SolutionPageTemplate({ config }: { config: SolutionPageConfig }) {
  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedNetField, setCopiedNetField] = useState<string | null>(null);
  const [walletStatus, setWalletStatus] = useState<string | null>(null);
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    useCase: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const capScrollRef = useRef<HTMLElement>(null);
  const deployScrollRef = useRef<HTMLElement>(null);
  const engageScrollRef = useRef<HTMLElement>(null);
  const deployCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const capReveal = useInView();
  const deployReveal = useInView();
  const caseReveal = useInView();
  const compReveal = useInView();
  const engageReveal = useInView();
  const contactReveal = useInView();

  useEffect(() => {
    const section = capScrollRef.current;
    if (!section) return;

    let rafId = 0;
    const updateOnScroll = () => {
      rafId = 0;
      if (window.innerWidth < 1024) return;
      const rect = section.getBoundingClientRect();
      const stickyOffset = 64;
      const scrollable = rect.height - window.innerHeight - stickyOffset;
      if (scrollable <= 0) return;
      const progress = Math.max(
        0,
        Math.min(0.999, (stickyOffset - rect.top) / scrollable)
      );
      const nextIdx = Math.min(
        config.capabilities.length - 1,
        Math.floor(progress * config.capabilities.length)
      );
      setActiveCapIdx((prev) => (prev === nextIdx ? prev : nextIdx));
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
  }, [config.capabilities.length]);

  useEffect(() => {
    let rafId = 0;

    const updateDeployStack = () => {
      rafId = 0;
      const section = deployScrollRef.current;
      const cards = deployCardRefs.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const stickyOffset = window.innerWidth < 1024 ? 56 : 64;
      const scrollable = rect.height - window.innerHeight - stickyOffset;
      if (scrollable <= 0) return;

      const progress = Math.max(
        0,
        Math.min(1, (stickyOffset - rect.top) / scrollable)
      );
      const count = cards.length;
      if (count <= 1) return;

      // Map progress [0..1] across (count - 1) transitions
      const totalTransitions = count - 1;
      const scaled = progress * totalTransitions;

      for (let i = 0; i < count; i++) {
        const card = cards[i];
        if (!card) continue;

        if (i === 0) {
          // Card 0 starts at rest; dims & scales as Card 1 enters (scaled 0 -> 1)
          const t = Math.max(0, Math.min(1, scaled));
          const scale = 1 - t * 0.05;
          const opacity = Math.max(0, 1 - t * 1.15);
          card.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(4)})`;
          card.style.opacity = `${opacity.toFixed(3)}`;
        } else {
          // Card i enters during scaled in [i - 1, i], then dims during [i, i + 1]
          const enterT = Math.max(0, Math.min(1, scaled - (i - 1)));
          const exitT =
            i < count - 1 ? Math.max(0, Math.min(1, scaled - i)) : 0;

          const translateY = (1 - enterT) * 115;
          const scale = 1 - exitT * 0.05;
          const opacity =
            enterT === 0
              ? 0
              : exitT > 0
                ? Math.max(0, 1 - exitT * 1.15)
                : Math.min(1, enterT * 1.4);

          card.style.transform = `translate3d(0, ${translateY.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;
          card.style.opacity = `${opacity.toFixed(3)}`;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateDeployStack);
      }
    };

    updateDeployStack();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [config.deployments.length]);

  useEffect(() => {
    const section = engageScrollRef.current;
    if (!section) return;

    let rafId = 0;
    const updateEngageOnScroll = () => {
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
        config.engagePhases.length - 1,
        Math.floor(progress * config.engagePhases.length)
      );
      setActivePhaseIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateEngageOnScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [config.engagePhases.length]);

  const activeCap = config.capabilities[activeCapIdx] ?? config.capabilities[0];
  const activePhase =
    config.engagePhases[activePhaseIdx] ?? config.engagePhases[0];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
    setFormState({ name: "", email: "", useCase: "" });
  };

  return (
    <main className="flex-1 bg-[#FFFFFF] dark:bg-[#000000] text-[#131314] dark:text-[#F5F5F5] overflow-x-clip">
      {/* 1. Hero Section */}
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
                      {config.heroTitleWhite}{" "}
                    </span>
                    <span className="text-[#9CA3AF] dark:text-[#6B7280]">
                      {config.heroTitleMuted}
                    </span>
                  </>,
                  config.heroTitleAccent,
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
                {config.heroSubtitle}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <BrandButton
                  href={config.heroPrimaryHref ?? "#contact"}
                  external={config.heroPrimaryExternal}
                  tone="dark"
                  size="default"
                >
                  {config.heroPrimaryCta}
                </BrandButton>
                <BrandButton
                  href={config.heroSecondaryHref ?? "#compliance"}
                  external={config.heroSecondaryExternal}
                  tone="light"
                  size="default"
                >
                  {config.heroSecondaryCta}
                </BrandButton>
              </div>
            </div>
          </div>

          {/* Full-width Architectural Image */}
          <div className="mt-8 overflow-hidden rounded-[16px] border border-black/10 dark:border-white/10 bg-[#F3F4F6] dark:bg-[#0A0A0C]">
            <img
              src={config.heroImage}
              alt={config.heroTitleAccent}
              className="h-[240px] sm:h-[340px] lg:h-[400px] w-full object-cover"
            />
          </div>

          {/* 4-Column Stats Strip */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 border-y border-black/10 dark:border-white/10">
            {config.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-4 sm:py-5 px-3.5 sm:px-6 border-black/10 dark:border-white/10 ${
                  idx % 2 === 0 ? "border-r" : ""
                } ${
                  idx < 2 ? "border-b lg:border-b-0" : ""
                } ${
                  idx < config.stats.length - 1 ? "lg:border-r" : "lg:border-r-0"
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

      {/* 2. Capabilities Split Selector (Scroll-Driven on Desktop) */}
      <section ref={capScrollRef} className="relative lg:min-h-[340vh]">
        <div
          ref={capReveal.ref}
          className="editorial-container pt-8 pb-16 lg:pt-10 lg:pb-20 lg:sticky lg:top-16"
        >
          <div className="relative flex items-end justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-5">
            <RevealText
              as="h2"
              active={capReveal.inView}
              delay={0.08}
              stagger={0.1}
              lines={[
                <>
                  <span className="text-[#131314] dark:text-[#FFFFFF]">
                    {config.capabilitiesTitleTop}{" "}
                  </span>
                  <span className="text-[#E22B35]">
                    {config.capabilitiesTitleAccent}
                  </span>
                </>,
              ]}
              className="text-[26px] sm:text-[42px] lg:text-[52px] font-black uppercase leading-[1.04] tracking-[-0.025em]"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            />
            <span className="shrink-0 font-mono text-[22px] sm:text-[36px] lg:text-[44px] font-bold text-[#131314] dark:text-[#FFFFFF]">
              ({activeCap?.num ?? "01"})
            </span>

            {/* Red Progress Underline */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[1.5px] bg-[#E22B35] transition-all duration-300 ease-out"
              style={{
                width: `${((activeCapIdx + 1) / Math.max(1, config.capabilities.length)) * 100}%`,
              }}
            />
          </div>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Numbered List */}
            <div className="lg:col-span-5 space-y-2.5">
              {config.capabilities.map((cap, idx) => {
                const isActive = idx === activeCapIdx;
                return (
                  <button
                    key={cap.num}
                    type="button"
                    onClick={() => setActiveCapIdx(idx)}
                    className={`w-full flex items-center lg:items-baseline gap-4 sm:gap-6 py-2.5 sm:py-3 text-left transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#131314] dark:text-[#FFFFFF]"
                        : "text-[#9CA3AF] hover:text-[#4B5563] dark:text-[#6B7280] dark:hover:text-[#C6CCCD]"
                    }`}
                  >
                    <span
                      className={`font-mono w-8 sm:w-10 shrink-0 transition-all duration-200 ${
                        isActive
                          ? "text-[20px] sm:text-[26px] font-bold text-[#131314] dark:text-[#FFFFFF]"
                          : "text-[14px] sm:text-[16px] font-normal"
                      }`}
                    >
                      {cap.num}
                    </span>
                    <span
                      className={`tracking-[-0.02em] transition-all duration-200 ${
                        isActive
                          ? "text-[24px] sm:text-[34px] lg:text-[38px] font-bold"
                          : "text-[19px] sm:text-[24px] font-medium"
                      }`}
                    >
                      {cap.title}
                    </span>
                    <ArrowRight
                      className={`ml-auto h-4 w-4 shrink-0 lg:hidden transition-transform duration-200 ${
                        isActive
                          ? "rotate-90 text-[#E22B35]"
                          : "text-current opacity-70"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Preview (Code Block or Image Box + Text + BrandButton) */}
            {activeCap && (
              <div className="lg:col-span-7 flex lg:justify-end">
                <div
                  key={activeCap.num}
                  className="w-full max-w-[640px] animate-[fade-emerge_0.32s_ease-out]"
                >
                  {activeCap.code ? (
                    <div className="overflow-hidden rounded-[16px] border border-black/10 dark:border-white/10 bg-[#0B0C10] text-[#E5E7EB] shadow-sm">
                      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#E22B35]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                          </div>
                          <span className="font-mono text-[11px] text-[#9AA3A6]">
                            {activeCap.code.filename}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(
                                activeCap.code?.content ?? ""
                              );
                              setCopiedCode(true);
                              setTimeout(() => setCopiedCode(false), 1600);
                            } catch {
                              // Clipboard unavailable
                            }
                          }}
                          aria-label="Copy code snippet"
                          className="inline-flex items-center gap-1.5 rounded-[6px] border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#C6CCCD] hover:text-white transition-colors cursor-pointer"
                        >
                          {copiedCode ? (
                            <Check className="h-3.5 w-3.5 text-[#E22B35]" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                      <pre className="overflow-x-auto p-5 sm:p-6 font-mono text-[12px] sm:text-[13px] leading-[1.65] text-[#E5E7EB]">
                        <code>{activeCap.code.content}</code>
                      </pre>
                    </div>
                  ) : activeCap.image ? (
                    <div className="overflow-hidden rounded-[16px] border border-black/10 dark:border-white/10 bg-[#F3F4F6] dark:bg-[#0A0A0C]">
                      <img
                        src={activeCap.image}
                        alt={activeCap.title}
                        className="h-[250px] sm:h-[300px] lg:h-[330px] w-full object-cover"
                      />
                    </div>
                  ) : null}
                  {activeCap.description && (
                    <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                      {activeCap.description}
                    </p>
                  )}
                  {activeCap.ctaLabel && (
                    <div className="mt-4">
                      <BrandButton href="#contact" tone="light" size="default">
                        {activeCap.ctaLabel}
                      </BrandButton>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Network Details Table (when configured) OR Deployment Models */}
      {config.networkTable ? (
        <section
          id="network"
          className="py-16 lg:py-20 border-t border-black/10 dark:border-white/10"
        >
          <div ref={deployReveal.ref} className="editorial-container">
            {config.networkTable.eyebrow && (
              <div className="mb-4 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#E22B35]">
                <span className="h-[1.5px] w-5 bg-[#E22B35]" aria-hidden="true" />
                <span>{config.networkTable.eyebrow}</span>
              </div>
            )}
            <RevealText
              as="h2"
              active={deployReveal.inView}
              delay={0.08}
              stagger={0.1}
              lines={[
                config.networkTable.titleTop,
                config.networkTable.titleAccent,
              ]}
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

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Mainnet Card */}
              <div className="relative overflow-hidden rounded-[20px] border border-[#E22B35]/35 bg-[#FFFFFF] dark:bg-[#0D0A0B] p-6 sm:p-7 shadow-[0_8px_32px_rgba(226,43,53,0.06)]">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#E22B35]/[0.09] to-transparent"
                  aria-hidden="true"
                />
                <div className="relative flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#E22B35]" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E22B35]">
                      MAINNET
                    </span>
                  </div>
                </div>
                <dl className="relative mt-2 divide-y divide-black/10 dark:divide-white/10 text-[13px]">
                  {config.networkTable.rows.map((row) => (
                    <div
                      key={`m-${row.field}`}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 py-3.5"
                    >
                      <dt className="font-medium text-[#6B7280] dark:text-[#9AA3A6]">
                        {row.field}
                      </dt>
                      <dd className="font-mono text-[#131314] dark:text-[#FFFFFF] break-all">
                        <span className="inline-flex items-center gap-2">
                          <span>{row.mainnet}</span>
                          {row.copyable && row.mainnet !== "—" && (
                            <button
                              type="button"
                              onClick={async () => {
                                try {
                                  await navigator.clipboard.writeText(row.mainnet);
                                  setCopiedNetField(`m-${row.field}`);
                                  setTimeout(() => setCopiedNetField(null), 1600);
                                } catch {
                                  // Clipboard unavailable
                                }
                              }}
                              aria-label={`Copy mainnet ${row.field}`}
                              className="text-[#6B7280] hover:text-[#131314] dark:text-[#9AA3A6] dark:hover:text-white cursor-pointer"
                            >
                              {copiedNetField === `m-${row.field}` ? (
                                <Check className="h-3.5 w-3.5 text-[#E22B35]" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </button>
                          )}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Testnet Card */}
              <div className="relative overflow-hidden rounded-[20px] border border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#0A0A0C] p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#6B7280] dark:bg-[#9AA3A6]" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#374151] dark:text-[#C6CCCD]">
                      TESTNET
                    </span>
                  </div>
                </div>
                <dl className="mt-2 divide-y divide-black/10 dark:divide-white/10 text-[13px]">
                  {config.networkTable.rows.map((row) => (
                    <div
                      key={`t-${row.field}`}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 py-3.5"
                    >
                      <dt className="font-medium text-[#6B7280] dark:text-[#9AA3A6]">
                        {row.field}
                      </dt>
                      <dd className="font-mono text-[#374151] dark:text-[#E5E7EB] break-all">
                        <span className="inline-flex items-center gap-2">
                          <span>{row.testnet}</span>
                          {row.copyable && (
                            <button
                              type="button"
                              onClick={async () => {
                                try {
                                  await navigator.clipboard.writeText(row.testnet);
                                  setCopiedNetField(`t-${row.field}`);
                                  setTimeout(() => setCopiedNetField(null), 1600);
                                } catch {
                                  // Clipboard unavailable
                                }
                              }}
                              aria-label={`Copy testnet ${row.field}`}
                              className="text-[#6B7280] hover:text-[#131314] dark:text-[#9AA3A6] dark:hover:text-white cursor-pointer"
                            >
                              {copiedNetField === `t-${row.field}` ? (
                                <Check className="h-3.5 w-3.5 text-[#E22B35]" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </button>
                          )}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-3.5">
              <BrandButton
                tone="dark"
                size="default"
                className="!h-[40px] !pl-3 !pr-[46px] !text-[11px] sm:!h-[48px] sm:!pl-5 sm:!pr-[56px] sm:!text-[13px]"
                onClick={async () => {
                  const eth = (
                    window as unknown as {
                      ethereum?: { request: (args: unknown) => Promise<unknown> };
                    }
                  ).ethereum;
                  if (!eth) {
                    setWalletStatus("Open MetaMask or an EVM wallet to add MST Mainnet.");
                    setTimeout(() => setWalletStatus(null), 3000);
                    return;
                  }
                  try {
                    await eth.request({
                      method: "wallet_addEthereumChain",
                      params: [
                        {
                          chainId: "0x1226",
                          chainName: "MST Mainnet",
                          nativeCurrency: { name: "MST", symbol: "MSTC", decimals: 18 },
                          rpcUrls: ["https://mstcrpc.mstblockchain.com"],
                          blockExplorerUrls: ["https://mstscan.com"],
                        },
                      ],
                    });
                    setWalletStatus("MST Mainnet added.");
                  } catch {
                    setWalletStatus("Wallet request dismissed.");
                  }
                  setTimeout(() => setWalletStatus(null), 3000);
                }}
              >
                Add mainnet to wallet
              </BrandButton>
              <BrandButton
                href="https://faucet.mstblockchain.com/"
                external
                tone="light"
                size="default"
                className="!h-[40px] !pl-3 !pr-[46px] !text-[11px] sm:!h-[48px] sm:!pl-5 sm:!pr-[56px] sm:!text-[13px]"
              >
                Faucet &amp; explorer
              </BrandButton>
              {walletStatus && (
                <span className="text-[12px] text-[#4B5563] dark:text-[#9AA3A6]">
                  {walletStatus}
                </span>
              )}
            </div>
          </div>
        </section>
      ) : (
        <section
          ref={deployScrollRef}
          className="relative border-t border-black/10 dark:border-white/10 min-h-[240vh] lg:min-h-[260vh]"
        >
          <div
            ref={deployReveal.ref}
            className="editorial-container py-10 sm:py-12 lg:py-16 sticky top-14 lg:top-16"
          >
            <div className="text-center pb-5 lg:pb-8">
              <RevealText
                as="h2"
                active={deployReveal.inView}
                delay={0.08}
                stagger={0.1}
                lines={[
                  <>
                    <span className="text-[#131314] dark:text-[#FFFFFF]">
                      {config.deploymentTitleTop}{" "}
                    </span>
                    <span className="text-[#E22B35]">
                      {config.deploymentTitleAccent}
                    </span>
                  </>,
                ]}
                className="text-[30px] sm:text-[42px] lg:text-[48px] font-black uppercase leading-[1.04] tracking-[-0.025em]"
                style={{
                  fontFamily:
                    'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
                }}
              />
              <p className="mx-auto mt-3 w-full max-w-[520px] text-[13px] sm:text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                {config.deploymentSubtitle}
              </p>
            </div>

            <div className="mx-auto mt-2 max-w-[960px] relative h-[430px] sm:h-[450px] md:h-[370px] overflow-hidden">
              {config.deployments.map((item, idx) => (
                <div
                  key={item.title}
                  ref={(el) => {
                    deployCardRefs.current[idx] = el;
                  }}
                  style={{ zIndex: 10 + idx }}
                  className="absolute inset-0 origin-top rounded-[18px] border border-black/10 dark:border-white/12 bg-[#F8F9FB] dark:bg-[#0B0B0E] grid grid-cols-1 md:grid-cols-12 items-stretch shadow-[0_-12px_36px_rgba(0,0,0,0.08)] dark:shadow-[0_-16px_48px_rgba(0,0,0,0.85)] transition-colors duration-300 hover:border-[#E22B35]/45 overflow-hidden will-change-transform"
                >
                  <div className="md:col-span-6 p-5 sm:p-8 lg:p-11 flex flex-col justify-between">
                    <div>
                      <h3 className="text-[22px] sm:text-[28px] lg:text-[30px] font-bold text-[#131314] dark:text-[#FFFFFF]">
                        {item.title}
                      </h3>
                      <p className="mt-2 sm:mt-3 text-[13px] sm:text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-4 md:mt-10 font-mono text-[10px] sm:text-[11px] leading-[1.6] text-[#6B7280] dark:text-[#9AA3A6]">
                      {item.meta}
                    </div>
                  </div>
                  <div className="md:col-span-6 p-4 sm:p-8 flex items-center justify-center border-t border-black/10 dark:border-white/10 md:border-t-0 md:border-l md:border-black/10 dark:md:border-white/10">
                    <IsometricDiagram type={item.diagramType} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Learn Cards (when configured) OR Case Studies (3 Image Cards) */}
      {config.learnCards ? (
        <section className="py-16 lg:py-20 border-t border-black/10 dark:border-white/10">
          <div ref={caseReveal.ref} className="editorial-container">
            <RevealText
              as="h2"
              active={caseReveal.inView}
              delay={0.08}
              stagger={0.1}
              lines={[
                config.caseStudiesTitleTop,
                config.caseStudiesTitleAccent,
              ]}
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

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {config.learnCards.map((card, idx) => {
                const IconComp =
                  card.icon === "zap"
                    ? Zap
                    : card.icon === "coins"
                      ? Coins
                      : card.icon === "home"
                        ? Home
                        : card.icon === "graduation"
                          ? GraduationCap
                          : card.icon === "card"
                            ? CreditCard
                            : Smartphone;
                return (
                  <a
                    key={card.title}
                    href={card.href}
                    target={card.external ? "_blank" : undefined}
                    rel={card.external ? "noopener noreferrer" : undefined}
                    style={{ transitionDelay: `${idx * 60}ms` }}
                    className={`group relative overflow-hidden rounded-[16px] border border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#0A0A0C] p-6 min-h-[188px] flex flex-col justify-between transition-all duration-300 hover:border-[#E22B35]/50 ${
                      caseReveal.inView
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(ellipse 85% 70% at 50% 0%, rgba(226, 43, 53, 0.22) 0%, transparent 75%)",
                      }}
                    />
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <div className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] text-[#4B5563] dark:text-[#9AA3A6] transition-colors duration-300 group-hover:border-[#E22B35]/40 group-hover:bg-[#E22B35]/15 group-hover:text-[#E22B35]">
                        <IconComp className="h-4 w-4" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#6B7280] dark:text-[#6D7378]">
                        {card.badge}
                      </span>
                    </div>

                    <div className="relative z-10 mt-8 flex items-end justify-between gap-4">
                      <div>
                        <h3 className="text-[18px] sm:text-[19px] font-bold leading-[1.25] text-[#131314] dark:text-[#FFFFFF]">
                          {card.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] leading-[1.5] text-[#4B5563] dark:text-[#8E9599]">
                          {card.description}
                        </p>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 dark:border-white/15 bg-transparent text-[#374151] dark:text-[#9AA3A6] transition-all duration-300 group-hover:border-[#E22B35] group-hover:bg-[#E22B35] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      ) : (
        <section className="py-16 lg:py-20 border-t border-black/10 dark:border-white/10">
        <div ref={caseReveal.ref} className="editorial-container">
          <RevealText
            as="h2"
            active={caseReveal.inView}
            delay={0.08}
            stagger={0.1}
            lines={[
              <>
                <span className="text-[#131314] dark:text-[#FFFFFF]">
                  {config.caseStudiesTitleTop}{" "}
                </span>
                <span className="text-[#E22B35]">
                  {config.caseStudiesTitleAccent}
                </span>
              </>,
            ]}
            className="text-[32px] sm:text-[42px] lg:text-[48px] font-black uppercase leading-[1.04] tracking-[-0.025em]"
            style={{
              fontFamily:
                'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
            }}
          />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.caseStudies.map((cs, idx) => (
              <div
                key={cs.title}
                style={{ transitionDelay: `${idx * 75}ms` }}
                className={`group relative overflow-hidden rounded-[18px] border border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#0A0A0C] min-h-0 lg:min-h-[460px] flex flex-col justify-between transition-all duration-500 hover:border-[#E22B35]/45 ${
                  caseReveal.inView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-52 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(ellipse 90% 70% at 50% 100%, rgba(226, 43, 53, 0.18) 0%, transparent 75%)",
                  }}
                />
                <div className="relative z-10">
                  <div className="relative h-[210px] sm:h-[230px] overflow-hidden">
                    <img
                      src={cs.image}
                      alt={cs.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#F8F9FB] via-[#F8F9FB]/20 dark:from-[#0A0A0C] dark:via-[#0A0A0C]/20 to-transparent"
                    />
                  </div>
                  <div className="px-7 pt-2 pb-6">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E22B35]">
                      {cs.eyebrow}
                    </div>
                    <h3 className="mt-2.5 text-[22px] sm:text-[24px] font-bold text-[#131314] dark:text-[#FFFFFF]">
                      {cs.title}
                    </h3>
                    <p className="mt-2 text-[13px] sm:text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                      {cs.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {cs.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-black/10 bg-black/[0.03] text-[#374151] dark:border-white/10 dark:bg-white/[0.03] px-3 py-1 font-mono text-[10px] dark:text-[#C6CCCD]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="relative z-10 px-7 pb-7">
                  <BrandButton href="#contact" tone="light" size="default">
                    {cs.ctaLabel}
                  </BrandButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* 5. Certified & Audited (3x2 Grid) */}
      <section id="compliance" className="py-16 lg:py-20 border-t border-black/10 dark:border-white/10">
        <div ref={compReveal.ref} className="editorial-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <RevealText
              as="h2"
              active={compReveal.inView}
              delay={0.08}
              stagger={0.1}
              lines={[
                <>
                  <span className="text-[#131314] dark:text-[#FFFFFF]">
                    {config.complianceTitleTop}{" "}
                  </span>
                  <span className="text-[#E22B35]">
                    {config.complianceTitleAccent}
                  </span>
                </>,
              ]}
              className="text-[28px] sm:text-[38px] lg:text-[44px] font-black uppercase leading-[1.04] tracking-[-0.025em]"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9AA3A6]">
              {config.complianceMeta}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {config.complianceItems.map((item, idx) => {
              const cardClassName = `group relative overflow-hidden rounded-[14px] border border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#0B0B0E] p-7 min-h-[126px] flex flex-col justify-between transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#E22B35]/55 ${
                item.href ? "cursor-pointer" : ""
              } ${
                compReveal.inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`;

              const cardContent = (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(ellipse 85% 75% at 50% 0%, rgba(226, 43, 53, 0.22) 0%, transparent 75%)",
                    }}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <h3 className="text-[17px] font-bold text-[#131314] dark:text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <span className="rounded-[4px] border border-black/10 bg-black/[0.04] text-[#4B5563] dark:border-white/10 dark:bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] dark:text-[#9AA3A6] transition-colors duration-300 group-hover:border-[#E22B35]/50 group-hover:bg-[#E22B35]/10 group-hover:text-[#E22B35]">
                      {item.badge}
                    </span>
                  </div>
                  <div className="relative z-10 mt-4">
                    <p className="text-[12px] text-[#4B5563] dark:text-[#9AA3A6]">
                      {item.description}
                    </p>
                    {item.links && item.links.length > 0 && (
                      <div className="mt-3 flex flex-wrap items-center gap-4">
                        {item.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#E22B35] hover:opacity-80"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              );

              if (item.href) {
                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ transitionDelay: `${idx * 80}ms` }}
                    className={cardClassName}
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <div
                  key={item.title}
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  className={cardClassName}
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. From Idea to Production (Scroll-Driven 4-Phase Timeline) */}
      {!config.hideEngage && (
      <section
        ref={engageScrollRef}
        className="relative border-t border-black/10 dark:border-white/10 min-h-[260vh] lg:min-h-[280vh]"
      >
        <div
          ref={engageReveal.ref}
          className="editorial-container py-10 sm:py-12 lg:py-20 sticky top-14 lg:top-16"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <RevealText
              as="h2"
              active={engageReveal.inView}
              delay={0.08}
              stagger={0.1}
              lines={[
                config.engageTitleTop,
                config.engageTitleAccent,
              ]}
              lineClassNames={["text-[#131314] dark:text-[#FFFFFF]", "text-[#E22B35]"]}
              className="text-[28px] sm:text-[38px] lg:text-[44px] font-black uppercase leading-[1.04] tracking-[-0.025em]"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            />
            {activePhase && (
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9AA3A6]">
                PHASE {activePhase.num} · {activePhase.title.toUpperCase()}
              </span>
            )}
          </div>

          <div className="mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-4 gap-5">
            {config.engagePhases.map((phase, idx) => {
              const isActive = idx === activePhaseIdx;
              const PhaseIcon = [Compass, Terminal, Rocket, ShieldCheck][
                idx % 4
              ];
              return (
                <button
                  key={phase.num}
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
                      {phase.title}
                    </h3>
                    <p className="mt-3 text-[15px] lg:text-[13px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                      {phase.description}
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
                      {phase.footerTag}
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
                width: `${(activePhaseIdx / Math.max(1, config.engagePhases.length - 1)) * 100}%`,
              }}
            />
            <div className="flex items-center justify-between">
              {config.engagePhases.map((phase, idx) => {
                const isActive = idx === activePhaseIdx;
                const reached = idx <= activePhaseIdx;
                return (
                  <button
                    key={phase.num}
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
                      {phase.num}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* 6b. Hack, fund, scale. (when configured, e.g. /builders) */}
      {config.hackFundScale && (
        <section className="py-16 lg:py-20 border-t border-black/10 dark:border-white/10">
          <div className="editorial-container">
            <RevealText
              as="h2"
              active={true}
              delay={0.08}
              stagger={0.1}
              lines={[
                config.hackFundScale.titleTop,
                config.hackFundScale.titleAccent,
              ]}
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
              {config.hackFundScale.cards.map((card) => {
                const IconComp = card.icon === "zap" ? Zap : Coins;
                return (
                  <a
                    key={card.title}
                    href={card.href}
                    target={card.external ? "_blank" : undefined}
                    rel={card.external ? "noopener noreferrer" : undefined}
                    className={`group relative overflow-hidden rounded-[20px] border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                      card.featured
                        ? "border-[#E22B35]/35 bg-[#FFFFFF] dark:bg-[#0D0A0B] hover:border-[#E22B35]/65 shadow-[0_8px_32px_rgba(226,43,53,0.06)]"
                        : "border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#0A0A0C] hover:border-[#E22B35]/45"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                        card.featured
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-100"
                      }`}
                      style={{
                        background:
                          "radial-gradient(ellipse 80% 60% at 85% 0%, rgba(226, 43, 53, 0.14) 0%, transparent 72%)",
                      }}
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] ${
                            card.featured
                              ? "border-[#E22B35]/35 bg-[#E22B35]/10 text-[#E22B35]"
                              : "border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] text-[#4B5563] dark:text-[#9AA3A6]"
                          }`}
                        >
                          <IconComp className="h-3.5 w-3.5 text-[#E22B35]" />
                          <span>{card.badge}</span>
                        </span>
                        <span className="font-mono text-[11px] font-medium text-[#9CA3AF] dark:text-[#555B61]">
                          {card.num}
                        </span>
                      </div>

                      <h3 className="mt-6 text-[22px] sm:text-[26px] font-bold leading-[1.2] text-[#131314] dark:text-[#FFFFFF]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6] max-w-[460px]">
                        {card.description}
                      </p>
                    </div>

                    <div className="relative z-10 mt-6 pt-5 border-t border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <ul className="space-y-2">
                        {card.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-[13px] text-[#374151] dark:text-[#C6CCCD]"
                          >
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E22B35]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <span
                        aria-label={card.ctaLabel}
                        className="flex h-8 w-8 shrink-0 items-center justify-center self-start sm:self-end rounded-full border border-black/10 dark:border-white/15 text-[#131314] dark:text-[#FFFFFF] transition-all duration-300 group-hover:border-[#E22B35] group-hover:bg-[#E22B35] group-hover:text-white"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 7. Bottom Inquiry Form Section */}
      {!config.hideContact && (
      <section
        id="contact"
        className="relative py-16 lg:py-24 border-t border-black/10 dark:border-white/10 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 75% at 70% 50%, rgba(226, 43, 53, 0.14) 0%, transparent 72%)",
          }}
        />
        <div ref={contactReveal.ref} className="editorial-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <RevealText
                as="h2"
                active={contactReveal.inView}
                delay={0.08}
                stagger={0.1}
                lines={[config.contactTitleTop, config.contactTitleAccent]}
                lineClassNames={["text-[#131314] dark:text-[#FFFFFF]", "text-[#E22B35]"]}
                className="text-[28px] sm:text-[40px] lg:text-[46px] font-black uppercase leading-[1.04] tracking-[-0.025em]"
                style={{
                  fontFamily:
                    'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
                }}
              />
              <p className="mt-4 w-full max-w-[420px] text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                {config.contactSubtitle}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 dark:border-white/10 pt-5 text-[12px]">
                <span className="text-[#6B7280] dark:text-[#9AA3A6]">
                  {config.contactLocation}
                </span>
                <a
                  href="#compliance"
                  className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#E22B35] hover:opacity-80"
                >
                  <span>{config.contactExploreLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-[20px] border border-black/10 dark:border-white/10 bg-[#F8F9FB]/95 dark:bg-[#0A0A0C]/95 p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] font-medium text-[#374151] dark:text-[#C6CCCD] mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder={config.contactNamePlaceholder}
                      className="w-full rounded-[10px] border border-black/12 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#050506] px-4 py-3 text-[13px] text-[#131314] dark:text-[#FFFFFF] placeholder:text-[#6B7280]/60 dark:placeholder:text-[#9AA3A6]/50 outline-none transition-colors focus:border-[#E22B35]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#374151] dark:text-[#C6CCCD] mb-2">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder={config.contactEmailPlaceholder}
                      className="w-full rounded-[10px] border border-black/12 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#050506] px-4 py-3 text-[13px] text-[#131314] dark:text-[#FFFFFF] placeholder:text-[#6B7280]/60 dark:placeholder:text-[#9AA3A6]/50 outline-none transition-colors focus:border-[#E22B35]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#374151] dark:text-[#C6CCCD] mb-2">
                    {config.contactUseCaseLabel}
                  </label>
                  <input
                    type="text"
                    value={formState.useCase}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, useCase: e.target.value }))
                    }
                    placeholder={config.contactUseCasePlaceholder}
                    className="w-full rounded-[10px] border border-black/12 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#050506] px-4 py-3 text-[13px] text-[#131314] dark:text-[#FFFFFF] placeholder:text-[#6B7280]/60 dark:placeholder:text-[#9AA3A6]/50 outline-none transition-colors focus:border-[#E22B35]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <BrandButton type="submit" tone="light" size="default">
                    {submitted ? "Inquiry Submitted" : config.contactSubmitLabel}
                  </BrandButton>
                  {submitted && (
                    <span className="text-[12px] text-[#4B5563] dark:text-[#9AA3A6]">
                      Our team will reach out shortly.
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      )}

      <ReadyToBuildSection />
    </main>
  );
}
