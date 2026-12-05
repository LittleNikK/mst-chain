"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import { Cpu, KeyRound, Sparkles } from "lucide-react";
import RevealText from "./RevealText";

interface ProtocolSpec {
  id: "saral" | "wasmify" | "fortunx";
  num: string;
  name: string;
  subtitle: string;
  description: string;
  icon: typeof KeyRound;
}

const PROTOCOLS: ProtocolSpec[] = [
  {
    id: "saral",
    num: "01",
    name: "SARAL Protocol",
    subtitle: "Simplifying Web3 Access with Non-Custodial Key Infrastructure",
    description:
      "SARAL Protocol is a simplified SDK and Web Protocol designed for fast and rich user onboarding on-chain. It enables users to access blockchain applications using mobile numbers and Single Sign-On (SSO) providers such as Google, Facebook, and Twitter, reducing onboarding friction for Web3 applications.",
    icon: KeyRound,
  },
  {
    id: "wasmify",
    num: "02",
    name: "WASMify",
    subtitle:
      "Securely Connecting Blockchains to the Real World with ZK-Powered Trust",
    description:
      "WASMify is a protocol designed to bridge Web2 and Web3 logical processing while securing execution through blockchain transparency and finality. It enables applications to combine traditional system logic with decentralized verification for reliable and transparent operations.",
    icon: Cpu,
  },
  {
    id: "fortunx",
    num: "03",
    name: "FortunX",
    subtitle: "Commit. Reveal. Trust.",
    description:
      "FortunX is a decentralized randomness protocol that leverages cryptographic commit-reveal mechanisms to generate secure, tamper-resistant outcomes. By ensuring that values are committed before they are revealed, FortunX prevents participants and operators from influencing results, enabling transparent, verifiable, and trustworthy randomness for blockchain games, lotteries, raffles, and other applications powered by chance.",
    icon: Sparkles,
  },
];

function ProtocolVisualizer({
  id,
  active,
}: {
  id: ProtocolSpec["id"];
  active: boolean;
}) {
  if (id === "saral") {
    return (
      <svg
        viewBox="0 0 220 220"
        className="w-full h-full max-w-[190px] max-h-[190px] select-none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="saral-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E22B35" stopOpacity={active ? "0.35" : "0.18"} />
            <stop offset="100%" stopColor="#E22B35" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="110" cy="110" r="95" fill="url(#saral-glow)" />

        {/* Outer dashed orbit */}
        <g className="proto-spin-slow" style={{ transformOrigin: "110px 110px" }}>
          <circle
            cx="110"
            cy="110"
            r="78"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />
          {/* Orbiting SSO / Mobile nodes */}
          <circle cx="110" cy="32" r="6" fill="#E22B35" className="proto-pulse" />
          <circle cx="177" cy="149" r="5" fill="currentColor" fillOpacity="0.55" />
          <circle cx="43" cy="149" r="5" fill="currentColor" fillOpacity="0.55" />
        </g>

        {/* Counter-rotating inner ring */}
        <g className="proto-spin-reverse" style={{ transformOrigin: "110px 110px" }}>
          <circle
            cx="110"
            cy="110"
            r="50"
            fill="none"
            stroke="#E22B35"
            strokeOpacity={active ? "0.65" : "0.3"}
            strokeWidth="1.5"
            strokeDasharray="18 10 4 10"
          />
        </g>

        {/* Connection beams */}
        <line
          x1="110"
          y1="110"
          x2="110"
          y2="32"
          stroke="#E22B35"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          className="proto-dash-flow"
        />
        <line
          x1="110"
          y1="110"
          x2="177"
          y2="149"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="proto-dash-flow"
        />
        <line
          x1="110"
          y1="110"
          x2="43"
          y2="149"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="proto-dash-flow"
        />

        {/* Central key core */}
        <circle
          cx="110"
          cy="110"
          r="24"
          fill="#E22B35"
          fillOpacity={active ? "0.2" : "0.1"}
          stroke="#E22B35"
          strokeWidth="1.5"
        />
        <circle cx="110" cy="110" r="8" fill="#E22B35" className="proto-pulse" />
      </svg>
    );
  }

  if (id === "wasmify") {
    return (
      <svg
        viewBox="0 0 220 220"
        className="w-full h-full max-w-[190px] max-h-[190px] select-none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="wasm-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E22B35" stopOpacity={active ? "0.32" : "0.16"} />
            <stop offset="100%" stopColor="#E22B35" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="110" cy="110" r="95" fill="url(#wasm-glow)" />

        {/* Web2 & Web3 Bridge Arcs */}
        <path
          d="M 40 110 C 65 55, 155 55, 180 110"
          fill="none"
          stroke="#E22B35"
          strokeOpacity={active ? "0.7" : "0.35"}
          strokeWidth="1.6"
          strokeDasharray="6 6"
          className="proto-dash-flow"
        />
        <path
          d="M 180 110 C 155 165, 65 165, 40 110"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1.4"
          strokeDasharray="6 6"
          className="proto-dash-flow"
        />

        {/* Left & Right Endpoint Nodes */}
        <rect
          x="26"
          y="96"
          width="28"
          height="28"
          rx="8"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1.4"
        />
        <circle cx="40" cy="110" r="4.5" fill="currentColor" fillOpacity="0.7" />

        <rect
          x="166"
          y="96"
          width="28"
          height="28"
          rx="8"
          fill="#E22B35"
          fillOpacity="0.14"
          stroke="#E22B35"
          strokeWidth="1.4"
        />
        <circle cx="180" cy="110" r="4.5" fill="#E22B35" className="proto-pulse" />

        {/* Rotating ZK Verification Core */}
        <g className="proto-spin-slow" style={{ transformOrigin: "110px 110px" }}>
          <polygon
            points="110,74 141,92 141,128 110,146 79,128 79,92"
            fill="#E22B35"
            fillOpacity={active ? "0.14" : "0.07"}
            stroke="#E22B35"
            strokeWidth="1.5"
          />
        </g>
        <g className="proto-spin-reverse" style={{ transformOrigin: "110px 110px" }}>
          <circle
            cx="110"
            cy="110"
            r="20"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeDasharray="5 5"
          />
        </g>
        <circle cx="110" cy="110" r="6" fill="#E22B35" className="proto-pulse" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 220"
      className="w-full h-full max-w-[190px] max-h-[190px] select-none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="fortunx-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E22B35" stopOpacity={active ? "0.38" : "0.18"} />
          <stop offset="100%" stopColor="#E22B35" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="95" fill="url(#fortunx-glow)" />

      {/* Outer Commit-Reveal Segmented Wheel */}
      <g className="proto-spin-slow" style={{ transformOrigin: "110px 110px" }}>
        <circle
          cx="110"
          cy="110"
          r="80"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="1.5"
          strokeDasharray="24 12 8 12"
        />
        <circle cx="110" cy="30" r="4" fill="#E22B35" />
        <circle cx="110" cy="190" r="4" fill="currentColor" fillOpacity="0.5" />
      </g>

      {/* Mid Entropy Ring */}
      <g className="proto-spin-reverse" style={{ transformOrigin: "110px 110px" }}>
        <circle
          cx="110"
          cy="110"
          r="56"
          fill="none"
          stroke="#E22B35"
          strokeOpacity={active ? "0.75" : "0.35"}
          strokeWidth="2"
          strokeDasharray="32 18"
        />
      </g>

      {/* Inner Crosshair & Reveal Spark */}
      <circle
        cx="110"
        cy="110"
        r="32"
        fill="#E22B35"
        fillOpacity={active ? "0.18" : "0.08"}
        stroke="#E22B35"
        strokeOpacity="0.5"
        strokeWidth="1.2"
      />
      <path
        d="M110 92 L114 106 L128 110 L114 114 L110 128 L106 114 L92 110 L106 106 Z"
        fill="#E22B35"
        className="proto-pulse"
      />
    </svg>
  );
}

export function ProtocolContent() {
  const [selectedId, setSelectedId] = useState<ProtocolSpec["id"]>("saral");
  const [visibleCards, setVisibleCards] = useState<Record<string, boolean>>({});
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "saral" || hash === "wasmify" || hash === "fortunx") {
        setSelectedId(hash);
        if (hash === "saral") {
          requestAnimationFrame(() => {
            window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          });
        }
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-proto-id");
            if (id) {
              setVisibleCards((prev) => ({ ...prev, [id]: true }));
            }
          }
        });
      },
      { threshold: 0.16 }
    );

    Object.values(cardRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);
  };

  return (
    <main className="flex-1 bg-[#FFFFFF] dark:bg-[#000000] text-[#131314] dark:text-[#F5F5F5] overflow-x-clip">
      <SectionReveal />
      <style>{`
        @keyframes protoSpinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes protoSpinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes protoDashFlow {
          to { stroke-dashoffset: -32; }
        }
        @keyframes protoPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.92); }
        }
        @keyframes protoBeamDrop {
          0% { transform: translateY(-100%); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(420%); opacity: 0; }
        }
        @keyframes protoAuraBreath {
          0%, 100% { opacity: 0.65; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.06); }
        }
        .proto-spin-slow {
          animation: protoSpinSlow 24s linear infinite;
        }
        .proto-spin-reverse {
          animation: protoSpinReverse 16s linear infinite;
        }
        .proto-dash-flow {
          animation: protoDashFlow 2.2s linear infinite;
        }
        .proto-pulse {
          animation: protoPulse 2.8s ease-in-out infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
        .proto-beam-drop {
          animation: protoBeamDrop 4.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .proto-aura {
          animation: protoAuraBreath 6s ease-in-out infinite;
        }
      `}</style>

      {/* 1. Centered Hero */}
      <section className="relative pt-24 pb-8 sm:pt-28 sm:pb-10 lg:pt-32 lg:pb-12 overflow-hidden">
        {/* Subtle animated dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.22]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(226, 43, 53, 0.28) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 70% 70% at 50% 30%, black 20%, transparent 80%)",
          }}
        />

        <div
          aria-hidden="true"
          className="proto-aura pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(226, 43, 53, 0.16) 0%, transparent 72%)",
          }}
        />

        <div className="editorial-container relative z-10 text-center flex flex-col items-center px-4 sm:px-6">
          <RevealText
            as="h1"
            delay={0.08}
            stagger={0.1}
            lines={[
              <>
                PROTOCOL <span className="text-[#E22B35]">STACK.</span>
              </>,
            ]}
            lineClassNames={["text-[#131314] dark:text-[#FFFFFF]"]}
            className="text-[36px] sm:text-[54px] lg:text-[68px] font-black leading-[0.96] tracking-[-0.03em]"
            style={{
              fontFamily:
                'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
            }}
          />

          <p className="mt-3 sm:mt-4 w-full max-w-[540px] text-[14px] sm:text-[16px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
            Core technologies powering secure Web3 ecosystem.
          </p>

          <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {PROTOCOLS.map((proto) => {
              const isSelected = selectedId === proto.id;
              return (
                <a
                  key={proto.id}
                  href={`#${proto.id}`}
                  onClick={(e) => {
                    setSelectedId(proto.id);
                    if (proto.id === "saral") {
                      e.preventDefault();
                      window.history.replaceState(null, "", "#saral");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-full border px-3 py-1.5 sm:px-4 sm:py-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] transition-all duration-300 ${
                    isSelected
                      ? "border-[#E22B35] bg-[#E22B35] text-white shadow-[0_0_24px_rgba(226,43,53,0.4)] scale-[1.03]"
                      : "border-black/10 dark:border-white/15 bg-[#F8F9FB] dark:bg-[#0A0A0C] text-[#374151] dark:text-[#C6CCCD] hover:border-[#E22B35]/50 hover:text-[#E22B35]"
                  }`}
                >
                  <span>{proto.num}</span>
                  <span>{proto.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Animated Architectural Protocol Stack */}
      <section className="py-8 sm:py-10 lg:py-14 border-t border-black/10 dark:border-white/10">
        <div className="editorial-container relative">
          {/* Vertical Animated Spine (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-[23px] top-8 bottom-8 w-[2px] bg-black/10 dark:bg-white/10 overflow-hidden rounded-full"
          >
            <div className="proto-beam-drop w-full h-24 bg-gradient-to-b from-transparent via-[#E22B35] to-transparent" />
          </div>

          <div className="space-y-6 sm:space-y-8 lg:pl-14">
            {PROTOCOLS.map((proto, index) => {
              const IconComp = proto.icon;
              const isSelected = selectedId === proto.id;
              const isVisible = visibleCards[proto.id] ?? false;

              return (
                <article
                  key={proto.id}
                  id={proto.id}
                  data-proto-id={proto.id}
                  ref={(el) => {
                    cardRefs.current[proto.id] = el;
                  }}
                  onMouseEnter={() => setSelectedId(proto.id)}
                  onMouseMove={handleMouseMove}
                  style={{
                    transitionDelay: `${index * 90}ms`,
                  }}
                  className={`scroll-mt-24 sm:scroll-mt-28 group relative rounded-[18px] sm:rounded-[24px] border p-5 sm:p-8 lg:p-10 transition-all duration-700 ease-out ${
                    isVisible
                      ? "opacity-100 translate-y-0 scale-100"
                      : "opacity-0 translate-y-7 scale-[0.98]"
                  } ${
                    isSelected
                      ? "border-[#E22B35]/55 bg-[#F8F9FB] dark:bg-[#0B0B0F] shadow-[0_12px_40px_-15px_rgba(226,43,53,0.22)]"
                      : "border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#09090B] hover:border-[#E22B35]/40"
                  }`}
                >
                  {/* Spine Connector Node (Desktop) */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:flex absolute -left-[44px] top-12 h-6 w-6 items-center justify-center rounded-full border transition-all duration-300 ${
                      isSelected
                        ? "border-[#E22B35] bg-[#E22B35]/20 scale-110 shadow-[0_0_16px_rgba(226,43,53,0.65)]"
                        : "border-black/15 dark:border-white/20 bg-[#FFFFFF] dark:bg-[#050507]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                        isSelected
                          ? "bg-[#E22B35]"
                          : "bg-black/30 dark:bg-white/30"
                      }`}
                    />
                  </div>

                  {/* Mouse-tracking Spotlight Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[18px] sm:rounded-[24px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), rgba(226, 43, 53, 0.12), transparent 60%)",
                    }}
                  />

                  {/* Subtle Animated Top Accent Line */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 left-6 right-6 sm:left-8 sm:right-8 h-[1px] transition-opacity duration-500 ${
                      isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-70"
                    }`}
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, #E22B35, transparent)",
                    }}
                  />

                  {/* Large Watermark Number */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none hidden sm:block absolute right-6 top-4 font-mono text-[64px] lg:text-[84px] font-black leading-none tracking-tighter select-none transition-all duration-500 ${
                      isSelected
                        ? "text-[#E22B35]/[0.08] translate-y-0"
                        : "text-black/[0.03] dark:text-white/[0.03] group-hover:text-[#E22B35]/[0.06]"
                    }`}
                  >
                    {proto.num}
                  </span>

                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-center">
                    {/* Left: Animated SVG Protocol Visualizer */}
                    <div className="md:col-span-4 lg:col-span-3 flex items-center justify-center rounded-[14px] sm:rounded-[18px] border border-black/[0.06] dark:border-white/[0.07] bg-[#FFFFFF]/70 dark:bg-[#050507]/80 p-3 sm:p-4 h-[145px] sm:h-[165px] lg:h-[185px] transition-transform duration-500 group-hover:scale-[1.02]">
                      <ProtocolVisualizer id={proto.id} active={isSelected} />
                    </div>

                    {/* Middle: Number, Icon, Name & Subtitle */}
                    <div className="md:col-span-8 lg:col-span-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-[12px] border transition-all duration-300 ${
                            isSelected
                              ? "border-[#E22B35]/50 bg-[#E22B35]/15 text-[#E22B35] shadow-[0_0_18px_rgba(226,43,53,0.2)]"
                              : "border-black/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#050507] text-[#4B5563] dark:text-[#9AA3A6] group-hover:border-[#E22B35]/40 group-hover:bg-[#E22B35]/15 group-hover:text-[#E22B35]"
                          }`}
                        >
                          <IconComp className="h-4 w-4 sm:h-5 sm:w-5" />
                        </span>
                        <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#E22B35]">
                          {proto.num}
                        </span>
                      </div>

                      <h2 className="mt-4 sm:mt-5 text-[22px] sm:text-[28px] lg:text-[32px] font-black tracking-[-0.02em] text-[#131314] dark:text-[#FFFFFF]">
                        {proto.name}
                      </h2>
                      <p className="mt-1.5 sm:mt-2 text-[13.5px] sm:text-[15px] font-medium leading-[1.5] text-[#E22B35]">
                        {proto.subtitle}
                      </p>
                    </div>

                    {/* Right: Exact Description */}
                    <div className="md:col-span-12 lg:col-span-5 border-t border-black/10 dark:border-white/10 pt-4 md:pt-5 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-8 flex items-center">
                      <p className="text-[14px] sm:text-[15.5px] leading-[1.7] sm:leading-[1.75] text-[#374151] dark:text-[#C6CCCD]">
                        {proto.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
