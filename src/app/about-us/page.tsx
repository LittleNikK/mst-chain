"use client";

import React from "react";
import {
  Code2,
  Compass,
  Globe,
  Layers,
  ShieldCheck,
  Target,
} from "lucide-react";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const HERO_STATS = [
  { value: "89,000+", label: "Validators" },
  { value: "4000+", label: "TPS" },
  { value: "21+", label: "Global Nodes" },
  { value: "3s", label: "Avg Block Time" },
];

const MISSION_VISION = [
  {
    title: "Our Mission",
    icon: Target,
    body: "We are here to make blockchain practical. Not just for crypto enthusiasts or expert developers, but for any business or individual who wants a reliable digital network they can actually use. MST gives developers the tools to build fast, businesses the infrastructure they can count on, and everyday users a secure place to participate in the growing Web3 world.",
  },
  {
    title: "Our Vision",
    icon: Compass,
    body: "We see a future where digital systems are open, transparent, and built on trust. MST is working to bridge traditional tech with decentralized networks so that neither world has to compromise. Our goal is to create a global platform where developers and companies can build the next generation of digital services—ones that are fast, fair, and built to last.",
  },
];

const CORE_INFRASTRUCTURE = [
  {
    title: "Scalable Infrastructure",
    icon: Layers,
    featured: false,
    body: "MST is a Layer 1 blockchain that runs on its dedicated network. As the ecosystem grows, the chain keeps pace with smooth performance everywhere.",
  },
  {
    title: "Secure Transactions",
    icon: ShieldCheck,
    featured: false,
    body: "Every transaction on MST is validated by a distributed network of nodes working together—like record-keepers where no entry can ever be faked.",
  },
  {
    title: "Developer Friendly",
    icon: Code2,
    featured: false,
    body: "Clean APIs, proper documentation, and ready-to-use testing environments so developers go from idea to live product without weeks of setup.",
  },
  {
    title: "Decentralized World",
    icon: Globe,
    featured: true,
    body: "MST isn't controlled by any single company or server. Shared ownership across global node operators makes the network stronger over time.",
  },
];

export default function AboutUsPage() {
  return (
    <main className="w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-[#FFFFFF]">
      {/* ============================================================
          HERO SECTION
          ============================================================ */}
      <section className="w-full pt-24 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1440px] rounded-[14px] overflow-hidden border border-black/10 dark:border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.18)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.75)] bg-[#0B0B0D]">
          {/* Mountain Hero Visual */}
          <div className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex flex-col items-center justify-center text-center px-6 py-16">
            <img
              src="/images/hero-mountains.jpg"
              alt="MST Blockchain Mountain Landscape"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-black/30 to-black/55"
            />

            <div className="relative z-10 max-w-[780px] mx-auto">
              <h1
                className="text-[42px] sm:text-[60px] lg:text-[74px] font-bold tracking-[-0.03em] leading-[1.03] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="block">About MST</span>
                <span className="block">Blockchain</span>
              </h1>

              <p className="mt-5 mx-auto max-w-[540px] text-[14.5px] sm:text-[16px] leading-[1.55] text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                Redefining digital systems with speed, trust, and
                decentralization for the next generation of global economies.
              </p>
            </div>
          </div>

          {/* Bottom Metrics Bar */}
          <div className="w-full bg-[#0A0A0C] border-t border-white/10">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              {HERO_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex items-baseline justify-center gap-2 py-6 sm:py-7 px-4 ${
                    idx % 2 === 1 ? "border-l border-white/10 lg:border-l" : ""
                  }`}
                >
                  <span
                    className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold tracking-[-0.02em] leading-none text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-[11px] sm:text-[12px] font-normal text-white/75">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          PRINCIPLES, MISSION & VISION, CORE INFRASTRUCTURE
          ============================================================ */}
      <section className="w-full py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-10 bg-[#EFEFEE] dark:bg-[#07080b]">
        <div className="mx-auto max-w-[1440px]">
          {/* Principles Pill */}
          <span className="inline-block rounded-[6px] border border-black/15 dark:border-white/15 bg-white/80 dark:bg-[#14161c] px-3 py-1 text-[11px] font-medium text-[#4B5563] dark:text-[#9CA3AF]">
            Principles
          </span>

          {/* Editorial Headline */}
          <h2
            className="mt-6 max-w-[780px] text-[28px] sm:text-[40px] lg:text-[46px] font-medium leading-[1.15] tracking-[-0.025em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="text-[#131314] dark:text-white">
              MST is built on a simple idea:{" "}
            </span>
            <span className="text-[#6B7280] dark:text-[#8E929B]">
              blockchain should feel practical, not overwhelming.{" "}
            </span>
            <span className="text-[#131314] dark:text-white">
              We focus on real-world scale.
            </span>
          </h2>

          {/* Mission & Vision 2-Column Cards */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-5">
            {MISSION_VISION.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-[12px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#101217] p-6 sm:p-9 transition-colors hover:border-[#E22B35]/50"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#E22B35] text-white mb-9 sm:mb-12">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3
                    className="text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[14px] sm:text-[14.5px] leading-[1.65] text-[#4B5563] dark:text-[#8E929B]">
                    {card.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Core Infrastructure */}
          <div className="mt-14 sm:mt-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-8">
              <h3
                className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Core Infrastructure
              </h3>
              <p className="text-[13px] sm:text-[13.5px] text-[#6B7280] dark:text-[#8E929B]">
                Every part of MST is built to handle real-world workloads.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {CORE_INFRASTRUCTURE.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`rounded-[12px] border bg-white dark:bg-[#101217] p-6 sm:p-7 transition-colors ${
                      item.featured
                        ? "border-[#E22B35]/55"
                        : "border-black/10 dark:border-white/10 hover:border-[#E22B35]/45"
                    }`}
                  >
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#171920] text-[#E22B35] mb-9 sm:mb-12">
                      <Icon className="w-4 h-4" />
                    </div>

                    <h4
                      className="text-[18px] sm:text-[19px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {item.title}
                    </h4>
                    <p className="mt-2.5 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#8E929B]">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
