"use client";

import React from "react";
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
import { BrandButton } from "@/components/ui/Button";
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
  /** Building blocks shown as a strip above the cards. */
  tiles?: ProofTile[];
  cards: ProofCard[];
  id?: string;
  className?: string;
}

/** "Proofs of concept" band shared by the use-case pages. */
export function ProofOfConceptFlow({
  eyebrow = "PROOFS OF CONCEPT",
  titleLead = "Pilots already ",
  titleAccent = "proving it.",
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
  const isExternal = (href?: string, flag?: boolean) =>
    !!flag || !!href?.startsWith("http");

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative w-full py-16 sm:py-20 lg:py-24 ${className}`}
    >
      <div className="editorial-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e22b35]">
              {eyebrow}
            </span>
            <h2
              id={`${id}-title`}
              className="mt-3 text-[clamp(1.9rem,4.4vw,3.1rem)] font-black leading-[1.02] tracking-[-0.025em] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              {titleLead}
              <span className="text-[#e22b35]">{titleAccent}</span>
            </h2>
            {subtitle && (
              <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-[#4B5563] dark:text-white/65">
                {subtitle}
              </p>
            )}
          </div>
          {ctaLabel && ctaHref && (
            <div className="shrink-0">
              <BrandButton
                href={ctaHref}
                external={isExternal(ctaHref, ctaExternal)}
                tone={isLight ? "dark" : "light"}
              >
                {ctaLabel}
              </BrandButton>
            </div>
          )}
        </div>

        {tiles.length > 0 && (
          <ol
            aria-label="Building blocks"
            className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
          >
            {tiles.map((tile, i) => {
              const Icon = ICONS[tile.icon] ?? Layers;
              const lastOdd = i === tiles.length - 1 && tiles.length % 2 === 1;
              return (
                <li
                  key={tile.label}
                  className={`flex items-center gap-3 rounded-[12px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0B0D12] px-4 py-3.5 ${
                    lastOdd ? "col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] bg-[#e22b35]/10 text-[#e22b35]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.14em] text-[#9CA3AF] dark:text-white/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="block truncate text-[13.5px] font-semibold text-[#131314] dark:text-white">
                      {tile.label}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        )}

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {cards.map((card) => {
            const external = isExternal(card.ctaHref, card.external);
            return (
              <article
                key={card.no}
                className="group relative flex flex-col overflow-hidden rounded-[16px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0B0D12] p-6 sm:p-7 transition-colors hover:border-[#e22b35]/50"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#e22b35] transition-transform duration-500 group-hover:scale-x-100"
                />
                <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#e22b35]">
                  POC {card.no}
                </span>
                <h3
                  className="mt-5 text-[19px] sm:text-[20px] font-bold leading-[1.2] tracking-[-0.015em] text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {card.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#4B5563] dark:text-white/60">
                  {card.body}
                </p>
                {card.ctaLabel && card.ctaHref && (
                  <a
                    href={card.ctaHref}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#131314] dark:text-white transition-colors hover:text-[#e22b35]"
                  >
                    {card.ctaLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
