"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  Building2,
  Code2,
  Gamepad2,
  Globe,
  KeyRound,
  Layers,
  Leaf,
  ShieldCheck,
  Ticket,
  Truck,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const ICONS = {
  award: Award,
  building: Building2,
  code: Code2,
  gamepad: Gamepad2,
  globe: Globe,
  key: KeyRound,
  layers: Layers,
  leaf: Leaf,
  shield: ShieldCheck,
  ticket: Ticket,
  truck: Truck,
  wallet: Wallet,
  zap: Zap,
} satisfies Record<string, LucideIcon>;

export type ProofTileIcon = keyof typeof ICONS;

export interface ProofTile {
  label: string;
  icon: ProofTileIcon;
}

export interface ProofCard {
  no: string;
  title: string;
  body: string;
  ctaLabel?: string;
  ctaHref?: string;
  external?: boolean;
}

interface ProofOfConceptFlowProps {
  eyebrow?: string;
  titleLead?: string;
  titleAccent?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaExternal?: boolean;
  /** Up to 5 building-block tiles shown in the curved wave stage. */
  tiles?: ProofTile[];
  cards: ProofCard[];
  id?: string;
  className?: string;
}

const STAGE_W = 1000;
const STAGE_H = 680;

const TILE_POSITIONS = [
  { x: 180, y: 36 },
  { x: 340, y: 12 },
  { x: 500, y: 0 },
  { x: 660, y: 12 },
  { x: 820, y: 36 },
];

const INFLOW_PATHS = [
  "M 146 134 C 150 240, 360 300, 478 392",
  "M 320 110 C 335 220, 420 300, 490 392",
  "M 680 110 C 665 220, 580 300, 510 392",
  "M 863 134 C 850 240, 640 300, 522 392",
];

const CHAIN_PATHS = [
  "M 452 440 C 456 482, 486 490, 494 523",
  "M 478 440 C 480 486, 496 496, 498 523",
  "M 522 440 C 520 486, 504 496, 502 523",
  "M 548 440 C 544 482, 514 490, 506 523",
];

function CardHeaderVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg width="132" height="56" viewBox="0 0 132 56" fill="none" aria-hidden="true">
        <circle cx="24" cy="28" r="10" stroke="#e22b35" strokeWidth="1.4" fill="rgba(226,43,53,0.18)" />
        <path d="M20 28l3 3 5.5-5.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M38 28h50" stroke="#ff8a93" strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="4 4" />
        <polygon points="104,12 118,20 118,36 104,44 90,36 90,20" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.4" fill="rgba(226,43,53,0.28)" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg width="132" height="56" viewBox="0 0 132 56" fill="none" aria-hidden="true">
        <rect x="14" y="14" width="26" height="28" rx="4" stroke="#e22b35" strokeWidth="1.4" fill="rgba(226,43,53,0.18)" />
        <rect x="52" y="10" width="28" height="36" rx="4" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.4" fill="rgba(255,255,255,0.06)" />
        <rect x="92" y="14" width="26" height="28" rx="4" stroke="#e22b35" strokeWidth="1.4" fill="rgba(226,43,53,0.18)" />
        <circle cx="66" cy="28" r="5" fill="#e22b35" />
      </svg>
    );
  }
  return (
    <svg width="132" height="56" viewBox="0 0 132 56" fill="none" aria-hidden="true">
      <line x1="18" y1="28" x2="114" y2="28" stroke="#ff8a93" strokeOpacity="0.5" strokeWidth="1.4" />
      {[24, 66, 108].map((cx, i) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy="28"
            r={i === 1 ? 11 : 7}
            fill={i === 1 ? "rgba(226,43,53,0.45)" : "rgba(255,255,255,0.08)"}
            stroke={i === 1 ? "#ffffff" : "#e22b35"}
            strokeWidth="1.4"
          />
          {i === 1 && (
            <path d="M62 28l3 3 5.5-5.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </g>
      ))}
    </svg>
  );
}

/** "Proofs of concept" curved-waves flow + POC cards shared across use-case pages. */
export function ProofOfConceptFlow({
  eyebrow = "PROOFS OF CONCEPT",
  titleLead = "Proofs of ",
  titleAccent = "Concept.",
  subtitle,
  ctaLabel,
  ctaHref,
  ctaExternal,
  tiles = [],
  cards,
  id = "proofs-of-concept",
  className = "",
}: ProofOfConceptFlowProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const uid = useId().replace(/:/g, "");
  const glowId = `poc-glow-${uid}`;
  const inflowId = `poc-inflow-${uid}`;

  const isExternal = (href?: string, flag?: boolean) =>
    !!flag || !!href?.startsWith("http");

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const update = () =>
      setScale(Math.min(1, el.clientWidth / STAGE_W) || 1);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stageTiles = tiles.slice(0, 5).map((tile, i) => ({
    ...tile,
    x: TILE_POSITIONS[i]?.x ?? 500,
    y: TILE_POSITIONS[i]?.y ?? 0,
  }));

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative w-full overflow-hidden border-y border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 text-[#131314] dark:text-white sm:py-24 ${className}`}
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      <style>{`
        @keyframes poc-flow {
          from { stroke-dashoffset: 14; }
          to   { stroke-dashoffset: -100; }
        }
        @keyframes poc-node-glow {
          0%, 100% { opacity: 0.65; transform: translate(-50%, -50%) scale(0.94); }
          50%      { opacity: 1;    transform: translate(-50%, -50%) scale(1.06); }
        }
        .poc-pulse {
          stroke-dasharray: 14 100;
          stroke-dashoffset: 14;
          animation: poc-flow 3.2s linear infinite;
        }
        .poc-pulse-red { animation-duration: 2.2s; }
        .poc-node-glow { animation: poc-node-glow 3.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .poc-pulse { animation: none; stroke-dasharray: 14 100; stroke-dashoffset: -40; }
          .poc-node-glow { animation: none; }
        }
      `}</style>

      {/* Mobile Curved-Flow Stack (< md) */}
      <div className="mx-auto w-full max-w-[1000px] px-4 md:hidden">
        {stageTiles.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3">
            {stageTiles.map((t) => {
              const Icon = ICONS[t.icon] ?? Layers;
              return (
                <div
                  key={`mob-${t.label}`}
                  className="flex h-[88px] w-[calc(50%-6px)] max-w-[152px] flex-col items-center justify-center gap-2 rounded-[16px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#0a0b0f] shadow-[0_8px_24px_rgba(15,23,42,0.07)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
                >
                  <Icon className="h-5 w-5 text-[#e22b35]" strokeWidth={1.6} />
                  <span className="font-mono text-[10px] font-bold tracking-[0.02em] text-[#131314] dark:text-white">
                    {t.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-col items-center py-6 text-center">
          <div className="h-9 w-px bg-gradient-to-b from-[#b8924f]/70 to-[#e22b35]" />
          <span className="mt-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#e22b35]">
            {eyebrow}
          </span>
          <h2
            className="mt-2 text-[clamp(1.85rem,7vw,2.6rem)] font-black uppercase leading-[0.98] tracking-[-0.03em] text-[#131314] dark:text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {titleLead}
            <span className="text-[#e22b35]">{titleAccent}</span>
          </h2>
          {subtitle && (
            <p className="mt-3 max-w-[460px] text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-white/65">
              {subtitle}
            </p>
          )}

          {ctaLabel && ctaHref && (
            <a
              href={ctaHref}
              {...(isExternal(ctaHref, ctaExternal)
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="mt-5 flex h-[46px] w-full max-w-[260px] items-center justify-between rounded-[8px] bg-[#131314] dark:bg-white pl-4 pr-[5px] text-[13.5px] font-medium text-white dark:text-[#0a0b0f] shadow-[0_8px_24px_rgba(15,23,42,0.16)] dark:shadow-[0_0_0_2px_rgba(255,255,255,0.22)] transition-transform hover:scale-[1.02]"
            >
              <span>{ctaLabel}</span>
              <span className="flex h-[36px] w-[36px] items-center justify-center rounded-[6px] bg-[#e22b35] text-white">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          )}

          <div className="relative flex h-12 w-12 items-center justify-center">
            <svg width="24" height="48" viewBox="0 0 24 48" fill="none" aria-hidden="true">
              <path d="M12 0V48" stroke="#e22b35" strokeOpacity="0.85" strokeWidth="1.5" />
              <path
                d="M12 0V48"
                pathLength="100"
                stroke={isLight ? "#e22b35" : "#ffd0d4"}
                strokeWidth="2.2"
                strokeLinecap="round"
                className="poc-pulse poc-pulse-red"
              />
            </svg>
          </div>

          <div className="relative flex flex-col items-center">
            <div
              className="pointer-events-none absolute -top-4 h-28 w-48 rounded-full opacity-80 blur-2xl"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(226,43,53,0.45), transparent 100%)",
              }}
            />
            <div className="relative flex h-[56px] w-[144px] items-center justify-center gap-2 rounded-[16px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#0a0b0f] shadow-[0_8px_24px_rgba(15,23,42,0.08)] dark:shadow-none">
              <Image
                src="/images/assets/mst_icon.png"
                alt="MST Chain"
                width={24}
                height={24}
                className="h-6 w-6 object-contain brightness-110 dark:brightness-125 contrast-110 drop-shadow-[0_0_8px_rgba(226,43,53,0.45)]"
              />
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.04em] text-[#131314] dark:text-white">
                MST Chain
              </span>
            </div>
            <div className="relative mt-3 text-center">
              <div
                className="text-[15px] font-bold tracking-[-0.01em] text-[#131314] dark:text-[#f2c9cb]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                MST Chain
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A5B36] dark:text-[#c98a62]">
                Layer-1 settlement
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Animated Curved-Waves Converging Flow (md+) */}
      <div className="hidden md:block mx-auto w-full max-w-[1000px] px-4">
        <div ref={outerRef} className="w-full">
          <div
            className="relative mx-auto"
            style={{
              width: STAGE_W * scale,
              height: STAGE_H * scale,
            }}
          >
            <div
              className="absolute left-0 top-0"
              style={{
                width: STAGE_W,
                height: STAGE_H,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
            >
              {/* Curved Bezier Lines + Traveling Glow Pulses */}
              <svg
                viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
                width={STAGE_W}
                height={STAGE_H}
                className="pointer-events-none absolute inset-0"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <filter
                    id={glowId}
                    filterUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width={STAGE_W}
                    height={STAGE_H}
                  >
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient
                    id={inflowId}
                    gradientUnits="userSpaceOnUse"
                    x1="0"
                    y1="100"
                    x2="0"
                    y2="400"
                  >
                    <stop offset="0" stopColor="#b8924f" stopOpacity="0.75" />
                    <stop offset="1" stopColor="#b8924f" stopOpacity="0.12" />
                  </linearGradient>
                </defs>

                {/* Inflow Waves: Tiles -> Center CTA */}
                {INFLOW_PATHS.map((d, i) => (
                  <g key={`in-${i}`}>
                    <path d={d} stroke={`url(#${inflowId})`} strokeWidth="1.2" />
                    <path
                      d={d}
                      pathLength="100"
                      stroke="#ff3a48"
                      strokeWidth="2"
                      strokeLinecap="round"
                      filter={`url(#${glowId})`}
                      className="poc-pulse"
                      style={{ animationDelay: `${i * 0.7}s` }}
                    />
                  </g>
                ))}

                {/* Chain Feed Waves: CTA -> MST Chain */}
                {CHAIN_PATHS.map((d, i) => (
                  <g key={`ch-${i}`}>
                    <path
                      d={d}
                      stroke="#e22b35"
                      strokeOpacity="0.85"
                      strokeWidth="1.4"
                      filter={`url(#${glowId})`}
                    />
                    <path
                      d={d}
                      pathLength="100"
                      stroke={isLight ? "#e22b35" : "#ffd0d4"}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      filter={`url(#${glowId})`}
                      className="poc-pulse poc-pulse-red"
                      style={{ animationDelay: `${i * 0.35}s` }}
                    />
                  </g>
                ))}
              </svg>

              {/* Top Arc Tiles */}
              {stageTiles.map((t) => {
                const Icon = ICONS[t.icon] ?? Layers;
                return (
                  <div
                    key={t.label}
                    className="absolute flex h-[98px] w-[98px] flex-col items-center justify-center gap-2.5 rounded-[18px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#0a0b0f] shadow-[0_8px_24px_rgba(15,23,42,0.07)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.6)]"
                    style={{ left: t.x - 49, top: t.y }}
                  >
                    <Icon className="h-5 w-5 text-[#e22b35]" strokeWidth={1.6} />
                    <span className="font-mono text-[10px] font-bold tracking-[0.02em] text-[#131314] dark:text-white">
                      {t.label}
                    </span>
                  </div>
                );
              })}

              {/* Center Copy + CTA */}
              <div
                className="absolute left-0 right-0 flex flex-col items-center text-center px-4"
                style={{ top: 158 }}
              >
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#e22b35]">
                  {eyebrow}
                </span>

                <h2
                  id={`${id}-title`}
                  className="mt-2 text-[44px] lg:text-[48px] font-black uppercase leading-[0.98] tracking-[-0.03em]"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  <span className="text-[#131314] dark:text-white">
                    {titleLead}
                  </span>
                  <span className="text-[#e22b35]">{titleAccent}</span>
                </h2>

                {subtitle && (
                  <p className="mt-3 max-w-[560px] text-[15.5px] leading-[1.55] text-[#4B5563] dark:text-white/65">
                    {subtitle}
                  </p>
                )}
              </div>

              {ctaLabel && ctaHref && (
                <a
                  href={ctaHref}
                  {...(isExternal(ctaHref, ctaExternal)
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="absolute flex h-[48px] items-center justify-between gap-4 rounded-[8px] bg-[#131314] dark:bg-white pl-5 pr-[5px] text-[14px] font-medium text-white dark:text-[#0a0b0f] shadow-[0_8px_24px_rgba(15,23,42,0.16)] dark:shadow-[0_0_0_2px_rgba(255,255,255,0.25)] transition-transform hover:scale-[1.03]"
                  style={{ top: 387, left: 407, width: 186 }}
                >
                  <span className="truncate">{ctaLabel}</span>
                  <span className="flex h-[38px] w-[40px] shrink-0 items-center justify-center rounded-[6px] bg-[#e22b35] text-white">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              )}

              {/* Bottom MST Chain Node + Radial Glow */}
              <div
                className="poc-node-glow pointer-events-none absolute"
                style={{
                  left: 500,
                  top: 552,
                  width: 340,
                  height: 260,
                  background:
                    "radial-gradient(closest-side, rgba(226,43,53,0.5), rgba(226,43,53,0.16) 55%, transparent 100%)",
                }}
              />
              <div
                className="absolute flex items-center justify-center gap-2 rounded-[16px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#0a0b0f] shadow-[0_8px_24px_rgba(15,23,42,0.08)] dark:shadow-none"
                style={{ left: 432, top: 523, width: 136, height: 58 }}
              >
                <Image
                  src="/images/assets/mst_icon.png"
                  alt="MST Chain"
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain brightness-110 dark:brightness-125 contrast-110 drop-shadow-[0_0_8px_rgba(226,43,53,0.45)]"
                />
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.04em] text-[#131314] dark:text-white">
                  MST Chain
                </span>
              </div>

              <div
                className="absolute left-0 right-0 text-center"
                style={{ top: 596 }}
              >
                <div
                  className="text-[15px] font-bold tracking-[-0.01em] text-[#131314] dark:text-[#f2c9cb]"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  MST Chain
                </div>
                <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A5B36] dark:text-[#c98a62]">
                  Layer-1 settlement
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Proof of Concept Cards (Distinct Architectural Visual Headers) */}
      <div className="editorial-container mt-12 sm:mt-16">
        <div
          className={`grid gap-5 ${
            cards.length === 1
              ? "grid-cols-1 w-full max-w-[620px] mx-auto"
              : cards.length === 2
                ? "grid-cols-1 md:grid-cols-2"
                : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {cards.map((card, idx) => {
            const external = isExternal(card.ctaHref, card.external);
            return (
              <article
                key={card.no}
                className="group relative flex flex-col overflow-hidden rounded-[18px] border border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#0B0D12] shadow-[0_6px_24px_rgba(15,23,42,0.04)] dark:shadow-none transition-all duration-300 hover:border-[#e22b35]/60 hover:-translate-y-0.5"
              >
                {/* Top Architectural Dark Header Banner */}
                <div
                  className="relative flex h-[104px] items-center justify-between overflow-hidden border-b border-[#131314]/10 dark:border-white/10 px-6"
                  style={{
                    background:
                      "linear-gradient(135deg, #120408 0%, #2a060e 58%, #4c0716 100%)",
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
                      backgroundSize: "14px 14px",
                    }}
                  />
                  <span className="relative z-10 rounded-full border border-white/20 bg-black/40 px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.16em] text-[#ff9aa2]">
                    POC {card.no}
                  </span>
                  <div className="relative z-10">
                    <CardHeaderVisual index={idx % 3} />
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3
                    className="text-[19px] sm:text-[20px] font-bold uppercase leading-[1.2] tracking-[-0.015em] text-[#131314] dark:text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#4B5563] dark:text-white/65">
                    {card.body}
                  </p>
                  {card.ctaLabel && card.ctaHref && (
                    <a
                      href={card.ctaHref}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#131314] dark:text-white transition-colors hover:text-[#e22b35]"
                    >
                      {card.ctaLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
