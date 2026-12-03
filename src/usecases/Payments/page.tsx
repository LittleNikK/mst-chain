"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Coins,
  Home,
  Landmark,
  Zap,
} from "lucide-react";

const ASSET_CARDS = [
  {
    title: "Real estate",
    description: "Fractional ownership of property, recorded on-chain.",
    icon: Home,
  },
  {
    title: "Gold & commodities",
    description: "Tokens backed by physical assets.",
    icon: Coins,
  },
  {
    title: "Land records",
    description: "Tamper-proof registries for land titles.",
    icon: Landmark,
  },
  {
    title: "Carbon credits",
    description: "Track issuance and retirement transparently.",
    icon: Activity,
  },
];

const PAYMENT_METRICS = [
  {
    value: "~0.001 MSTC",
    label: "average network fee",
    icon: Zap,
  },
  {
    value: "~3 s",
    label: "block time",
    icon: Activity,
  },
];

export default function PaymentsPage() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setLoaded(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <div className="w-full bg-[#050507] text-[#F5F5F5] overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section
        aria-label="Real assets and real payments hero"
        className="relative w-full min-h-screen flex items-center overflow-hidden bg-[#060608] pt-32 pb-24"
      >
        {/* Architectural Skyscraper Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none"
        >
          <Image
            src="/images/section-enterprise.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center grayscale opacity-35 brightness-[0.75]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,5,7,0.68) 0%, rgba(5,5,7,0.28) 45%, rgba(5,5,7,0.94) 100%), radial-gradient(ellipse 72% 62% at 88% 100%, rgba(226, 43, 53, 0.42) 0%, rgba(120, 14, 24, 0.22) 45%, transparent 75%)",
            }}
          />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 420ms ease, transform 420ms ease",
            }}
          >
            <Link
              href="/"
              className="text-[#8B929A] hover:text-white transition-colors"
            >
              HOME
            </Link>
            <span className="text-[#525860]">/</span>
            <span className="text-[#e22b35]">RWA &amp; PAYMENTS</span>
          </nav>

          {/* Eyebrow */}
          <div
            className="mt-8 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e22b35]"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 460ms ease 60ms, transform 460ms ease 60ms",
            }}
          >
            <span className="h-[1px] w-4 bg-[#e22b35]" />
            <span>SOLUTIONS</span>
          </div>

          {/* Headline */}
          <h1 className="mt-5 text-[clamp(2.75rem,5.8vw,5.25rem)] font-black leading-[1.02] tracking-[-0.03em]">
            <span
              className="block text-white"
              style={{
                opacity: loaded ? 1 : 0,
                clipPath: loaded ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                transform: loaded ? "translateY(0)" : "translateY(14px)",
                transition:
                  "clip-path 560ms cubic-bezier(0.22,1,0.36,1) 90ms, opacity 480ms ease 90ms, transform 560ms cubic-bezier(0.22,1,0.36,1) 90ms",
              }}
            >
              Real assets.
            </span>
            <span
              className="block text-[#e22b35]"
              style={{
                opacity: loaded ? 1 : 0,
                clipPath: loaded ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                transform: loaded ? "translateY(0)" : "translateY(14px)",
                transition:
                  "clip-path 560ms cubic-bezier(0.22,1,0.36,1) 180ms, opacity 480ms ease 180ms, transform 560ms cubic-bezier(0.22,1,0.36,1) 180ms",
              }}
            >
              Real payments.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="mt-6 max-w-[540px] text-[15px] sm:text-[16.5px] leading-[1.65] text-[#C6CCCD]"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(12px)",
              transition:
                "opacity 520ms ease 250ms, transform 520ms cubic-bezier(0.22,1,0.36,1) 250ms",
            }}
          >
            Tokenise real-world assets, accept payments and settle value on a
            fast, low-fee Layer-1.
          </p>

          {/* Hero CTAs */}
          <div
            className="mt-8 flex flex-wrap items-center gap-3.5"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(12px)",
              transition:
                "opacity 520ms ease 320ms, transform 520ms cubic-bezier(0.22,1,0.36,1) 320ms",
            }}
          >
            <Link
              href="#tokenise-cta"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#e22b35] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#c9232c]"
            >
              <span>Book a demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="#assets"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-[13px] font-medium text-[#E5E7EB] transition-colors hover:border-white/35 hover:text-white"
            >
              <span>Enterprise</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. ASSETS, ON-CHAIN SECTION */}
      <section
        id="assets"
        aria-label="Assets on-chain"
        className="w-full bg-[#050507] py-24 lg:py-32"
      >
        <div className="w-full mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e22b35]">
            <span className="h-[1px] w-4 bg-[#e22b35]" />
            <span>TOKENISED REAL-WORLD ASSETS</span>
          </div>

          <h2 className="mt-5 text-[clamp(2.25rem,4vw,3.5rem)] font-black leading-[1.06] tracking-[-0.025em]">
            <span className="block text-white">Assets,</span>
            <span className="block text-[#e22b35]">on-chain.</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ASSET_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[16px] border border-white/10 bg-[#0A0B0F] p-7 transition-colors duration-300 hover:border-[#e22b35]/55"
                >
                  {/* Crimson radial hover glow matching reference */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(ellipse 90% 80% at 60% 25%, rgba(226, 43, 53, 0.2) 0%, rgba(120, 16, 24, 0.08) 55%, transparent 100%)",
                    }}
                  />

                  <div className="relative z-10 grid h-10 w-10 place-items-center rounded-[10px] border border-white/12 bg-white/[0.03] text-[#D1D5DB] transition-colors duration-300 group-hover:border-[#e22b35]/55 group-hover:bg-[#e22b35]/10 group-hover:text-[#e22b35]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>

                  <div className="relative z-10 mt-10">
                    <h3 className="text-[18px] font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.55] text-[#8E959E] transition-colors group-hover:text-[#B8BFC5]">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8">
            <Link
              href="/#architecture"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-[12.5px] font-medium text-[#E5E7EB] transition-colors hover:border-white/35 hover:text-white"
            >
              <span>RWA template in the Vibe Kit</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. PAYMENTS THAT SETTLE FAST SECTION */}
      <section
        aria-label="Payments that settle fast"
        className="relative w-full bg-[#050507] py-24 lg:py-32"
      >
        {/* Top half hairline crimson rule matching screenshot */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 h-[1px] w-1/2 bg-gradient-to-r from-[#e22b35]/70 to-transparent"
        />

        <div className="w-full mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e22b35]">
            <span className="h-[1px] w-4 bg-[#e22b35]" />
            <span>PAYMENTS</span>
          </div>

          <div className="mt-5 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy + CTA */}
            <div className="lg:col-span-5">
              <h2 className="text-[clamp(2.25rem,4vw,3.5rem)] font-black leading-[1.06] tracking-[-0.025em]">
                <span className="block text-white">Payments that</span>
                <span className="block text-[#e22b35]">settle fast.</span>
              </h2>

              <p className="mt-8 max-w-[390px] text-[14px] leading-[1.65] text-[#8E959E]">
                ChainPay is a crypto payment gateway with ultra-low fees for
                merchants and enterprises.
              </p>

              <div className="mt-8">
                <Link
                  href="#stable-value"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#e22b35] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#c9232c]"
                >
                  <span>Explore ChainPay</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right 2 Stat Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {PAYMENT_METRICS.map((metric) => {
                const Icon = metric.icon;
                return (
                  <article
                    key={metric.label}
                    className="group relative flex min-h-[205px] flex-col justify-between overflow-hidden rounded-[16px] border border-white/10 bg-[#0A0B0F] p-7 transition-colors duration-300 hover:border-[#e22b35]/55"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(ellipse 90% 80% at 60% 25%, rgba(226, 43, 53, 0.2) 0%, rgba(120, 16, 24, 0.08) 55%, transparent 100%)",
                      }}
                    />

                    <div className="relative z-10 grid h-10 w-10 place-items-center rounded-[10px] border border-white/12 bg-white/[0.03] text-[#D1D5DB] transition-colors duration-300 group-hover:border-[#e22b35]/55 group-hover:bg-[#e22b35]/10 group-hover:text-[#e22b35]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div className="relative z-10 mt-10">
                      <div className="text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-white tabular-nums">
                        {metric.value}
                      </div>
                      <p className="mt-1.5 text-[13px] text-[#8E959E]">
                        {metric.label}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. STABLE VALUE SECTION */}
      <section
        id="stable-value"
        aria-label="Stable value"
        className="relative w-full bg-[#050507] py-24 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 h-[1px] w-2/3 bg-gradient-to-r from-[#e22b35]/70 to-transparent"
        />

        <div className="w-full mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e22b35]">
            <span className="h-[1px] w-4 bg-[#e22b35]" />
            <span>STABLECOIN</span>
          </div>

          <h2 className="mt-5 text-[clamp(2.25rem,4vw,3.5rem)] font-black leading-[1.06] tracking-[-0.025em]">
            <span className="block text-white">Stable</span>
            <span className="block text-[#e22b35]">value.</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* OUSD Card */}
            <article className="group relative flex min-h-[215px] flex-col justify-between overflow-hidden rounded-[16px] border border-white/10 bg-[#0A0B0F] p-7 sm:p-8 transition-colors duration-300 hover:border-[#e22b35]/55">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(ellipse 85% 80% at 50% 25%, rgba(226, 43, 53, 0.16) 0%, transparent 75%)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-[10px] border border-white/12 bg-white/[0.03] text-[#D1D5DB] transition-colors group-hover:border-[#e22b35]/55 group-hover:bg-[#e22b35]/10 group-hover:text-[#e22b35]">
                  <Coins className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B7280]">
                  PLANNED
                </span>
              </div>

              <div className="relative z-10 mt-12">
                <h3 className="text-[20px] font-semibold text-white">OUSD</h3>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-[13px] leading-[1.55] text-[#8E959E]">
                  <span>Stablecoin on MST</span>
                  <span className="inline-flex items-center rounded-[5px] border border-dashed border-amber-500/50 bg-amber-500/10 px-2 py-0.5 text-[11px] font-mono text-amber-300">
                    Under development &amp; compliance review
                  </span>
                </p>
              </div>
            </article>

            {/* Settlement Card */}
            <article className="group relative flex min-h-[215px] flex-col justify-between overflow-hidden rounded-[16px] border border-white/10 bg-[#0A0B0F] p-7 sm:p-8 transition-colors duration-300 hover:border-[#e22b35]/55">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(ellipse 85% 80% at 50% 25%, rgba(226, 43, 53, 0.16) 0%, transparent 75%)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-[10px] border border-white/12 bg-white/[0.03] text-[#D1D5DB] transition-colors group-hover:border-[#e22b35]/55 group-hover:bg-[#e22b35]/10 group-hover:text-[#e22b35]">
                  <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              <div className="relative z-10 mt-12">
                <h3 className="text-[20px] font-semibold text-white">
                  Settlement
                </h3>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-[13px] leading-[1.55] text-[#8E959E]">
                  <span>
                    Stable value for cross-border and merchant settlement
                  </span>
                  <span className="inline-flex items-center rounded-[5px] border border-dashed border-amber-500/50 bg-amber-500/10 px-2 py-0.5 text-[11px] font-mono text-amber-300">
                    Enterprise rails
                  </span>
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. RED BANNER CTA: TOKENISE WITH MST */}
      <section
        id="tokenise-cta"
        aria-label="Tokenise with MST"
        className="relative w-full bg-[#050507] py-16 lg:py-24"
      >
        {/* Subtle Micro-dot background grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20 bg-micro-dots"
        />

        <div className="relative z-10 w-full mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div
            className="relative overflow-hidden rounded-[24px] border border-white/10 px-8 py-14 sm:px-14 sm:py-16 lg:px-16 lg:py-20"
            style={{
              background:
                "linear-gradient(125deg, #e02833 0%, #b71923 50%, #631018 100%)",
            }}
          >
            {/* Network Topology Diagram on Right matching screenshot */}
            <svg
              aria-hidden="true"
              viewBox="0 0 520 260"
              className="pointer-events-none absolute right-6 top-1/2 hidden h-[240px] w-[480px] -translate-y-1/2 md:block"
            >
              <path
                d="M70 190 L160 190 L205 130 L345 130 L395 75 L485 75"
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.2"
              />
              <path
                d="M115 110 L175 110 M285 10 L285 68 L345 130"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.1"
              />
              <path
                d="M345 130 L405 190 L485 190"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.1"
                strokeDasharray="4 4"
              />
              <circle cx="160" cy="190" r="8" fill="#ffffff" />
              <circle
                cx="345"
                cy="130"
                r="17"
                fill="#141519"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1"
              />
              <circle
                cx="395"
                cy="75"
                r="6"
                fill="#22090d"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1"
              />
            </svg>

            <div className="relative z-10 max-w-[580px]">
              <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.025em] text-white">
                <span className="block font-bold">Tokenise with MST.</span>
                <span className="block font-light text-white/95">
                  From pilot to production.
                </span>
              </h2>

              <p className="mt-5 max-w-[460px] text-[14px] leading-[1.6] text-white/85">
                Our solutions team helps you design compliant asset and payment
                flows.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="#assets"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-[#111] transition-opacity hover:opacity-90"
                >
                  <span>Book a demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-black/35 px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-black/50"
                >
                  <span>Explore Products</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
