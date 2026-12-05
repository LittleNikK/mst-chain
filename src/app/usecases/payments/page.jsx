"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import { BrandButton } from "@/components/ui/Button";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const HERO_TELEMETRY = [
  { label: "NETWORK FEE", value: "~0.001", unit: "MSTC", accentBg: false },
  { label: "BLOCK FINALITY", value: "~3.0 s", unit: "POSA", accentBg: false },
  { label: "ASSETS, ON-CHAIN", value: "4", unit: "CLASSES", accentBg: false },
  { label: "CHAINPAY RAIL", value: "0 USD", unit: "PLANNED", accentBg: true },
];

/* ------------------------------------------------------------------ */
/* Asset cards (flip on hover)                                         */
/* ------------------------------------------------------------------ */

const ASSET_CARDS = [
  {
    no: "01",
    tag: "FRACTIONAL DEEDS",
    title: "Real estate.",
    backTitle: "Property, split into tokens.",
    body: "Turn title deeds into compliant fractional tokens so owners can trade, collateralise and receive rental yield on-chain.",
    shape: "rosette",
  },
  {
    no: "02",
    tag: "CUSTODY PROOF",
    title: "Gold & commodities.",
    backTitle: "Physical bullion, backed 1:1 on MST.",
    body: "Issue commodity-backed tokens tied to vaulted reserves with verifiable custody attestations and instant peer-to-peer settlement.",
    shape: "hexagon",
  },
  {
    no: "03",
    tag: "IMMUTABLE REGISTRY",
    title: "Land records.",
    backTitle: "Tamper-proof registries for land titles.",
    body: "Eliminate duplicate-sale fraud with cryptographically signed deeds, municipal verification, and immutable transfer histories.",
    shape: "squares",
  },
  {
    no: "04",
    tag: "VERIFIED LIFECYCLE",
    title: "Carbon credits.",
    backTitle: "Transparent issuance and retirement.",
    body: "Track serialized environmental credits from issuance through public retirement to prevent double counting across ESG audits.",
    shape: "rings",
  },
];

const WIRE = "rgba(255,150,165,0.55)";

function polygonPoints(sides, radius, rotationDeg) {
  const rot = (rotationDeg * Math.PI) / 180;
  return Array.from({ length: sides }, (_, i) => {
    const a = rot + (i / sides) * Math.PI * 2 - Math.PI / 2;
    return `${(Math.cos(a) * radius).toFixed(2)},${(Math.sin(a) * radius).toFixed(2)}`;
  }).join(" ");
}

function WireShape({ kind, reverse }) {
  let content = null;

  if (kind === "rosette") {
    content = (
      <>
        {Array.from({ length: 24 }, (_, i) => (
          <ellipse
            key={i}
            rx="38"
            ry="14"
            transform={`rotate(${(i * 180) / 24})`}
          />
        ))}
        <circle r="14" fill="rgba(60,5,15,0.85)" />
      </>
    );
  } else if (kind === "hexagon") {
    content = Array.from({ length: 15 }, (_, i) => (
      <polygon
        key={i}
        points={polygonPoints(6, 38 * Math.pow(0.9, i), i * 7)}
      />
    ));
  } else if (kind === "squares") {
    content = Array.from({ length: 17 }, (_, i) => (
      <polygon
        key={i}
        points={polygonPoints(4, 40 * Math.pow(0.88, i), i * 9 + 45)}
      />
    ));
  } else {
    content = (
      <>
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={+(Math.cos(a) * 16).toFixed(3)}
              cy={+(Math.sin(a) * 16).toFixed(3)}
              r="20"
            />
          );
        })}
        <circle r="7" fill="rgba(60,5,15,0.9)" />
      </>
    );
  }

  return (
    <svg
      viewBox="-50 -50 100 100"
      width="88"
      height="88"
      aria-hidden="true"
      fill="none"
      stroke={WIRE}
      strokeWidth="0.35"
      className="rwa-wire"
      style={{ animationDirection: reverse ? "reverse" : "normal" }}
    >
      {content}
    </svg>
  );
}

function AssetCard({ card, index, active, setActive }) {
  const flipped = active === index;

  return (
    <div
      className="relative h-[300px] sm:h-[296px] xl:h-[312px]"
      style={{ perspective: "1400px" }}
      onMouseEnter={() => setActive(index)}
      onMouseLeave={() => setActive(null)}
      onFocus={() => setActive(index)}
      onBlur={() => setActive(null)}
      onClick={() => setActive(flipped ? null : index)}
    >
      <div
        className="relative h-full w-full"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          transition: "transform 0.85s cubic-bezier(0.22, 0.8, 0.25, 1)",
        }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[16px] border border-[#d6173a]/30 p-5"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            background:
              "linear-gradient(158deg, #2a050b 0%, #4a0714 35%, #7a0620 72%, #92061f 100%)",
          }}
        >
          <div className="flex flex-1 items-center justify-center sm:items-start sm:pt-5">
            <WireShape kind={card.shape} reverse={index % 2 === 1} />
          </div>
          <div>
            <span className="block font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-white/55">
              {card.no} · {card.tag}
            </span>
            <h3
              className="mt-2 text-[21px] font-bold leading-none tracking-[-0.02em] text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              {card.title}
            </h3>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-[16px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#0a0b0f] p-5 shadow-[0_12px_32px_rgba(15,23,42,0.08)] dark:shadow-none"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <span className="block font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#e0173b]">
            {card.no} · {card.tag}
          </span>
          <h3
            className="mt-3 text-[19px] font-bold leading-[1.15] tracking-[-0.02em] text-[#131314] dark:text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {card.backTitle}
          </h3>
          <p className="mt-3 max-w-[340px] text-[13px] leading-[1.6] text-[#4B5563] dark:text-white/55">
            {card.body}
          </p>

          <a
            href="/contact"
            tabIndex={flipped ? 0 : -1}
            className="mt-auto inline-flex w-fit items-center gap-3 rounded-[8px] bg-[#131314] dark:bg-white py-1 pl-3 pr-1 text-[11.5px] font-medium text-white dark:text-[#0a0b0f] shadow-[0_0_0_1px_rgba(19,19,20,0.18)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.4)] transition-transform hover:scale-[1.03]"
          >
            Learn more
            <span className="flex h-[22px] w-[22px] items-center justify-center rounded-[6px] bg-[#d6173a] text-white">
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2.5 7.5 7.5 2.5M3.5 2.5h4v4" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

function AssetsOnChainSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [active, setActive] = useState(null);

  return (
    <section
      id="assets"
      className="relative w-full overflow-hidden border-b border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 text-[#131314] dark:text-white sm:py-20"
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      <style>{`
        @keyframes rwa-spin { to { transform: rotate(360deg); } }
        .rwa-wire { animation: rwa-spin 48s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .rwa-wire { animation: none; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              className="text-[clamp(2rem,3.5vw,3.1rem)] font-black uppercase leading-[1] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="text-[#131314] dark:text-white">Assets, </span>
              <span className="text-[#d6173a]">on-chain.</span>
            </h2>
            <p className="mt-4 max-w-[520px] text-[14px] leading-[1.6] text-[#4B5563] dark:text-white/60">
              Tokenise physical and financial instruments with verifiable
              custody, fractional ownership, and audit-ready state.
            </p>
          </div>

          <a
            href="/contact"
            className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#e0173b] transition-opacity hover:opacity-75"
          >
            RWA template in the Vibe Kit ↗
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ASSET_CARDS.map((card, i) => (
            <AssetCard
              key={card.no}
              card={card}
              index={i}
              active={active}
              setActive={setActive}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function HalftoneCrimsonWave({ isLight }) {
  const canvasRef = useRef(null);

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
/* Payments that settle fast (ChainPay flow diagram)                   */
/* ------------------------------------------------------------------ */

const CP_STAGE_W = 1000;
const CP_STAGE_H = 700;

const CP_TILES = [
  { label: "Checkout", x: 180, y: 36, icon: "globe" },
  { label: "API", x: 340, y: 12, icon: "code" },
  { label: "ChainPay", x: 500, y: 0, icon: "card" },
  { label: "SDK", x: 660, y: 12, icon: "phone" },
  { label: "Treasury", x: 820, y: 36, icon: "bank" },
];

// Faint lines running from each tile down towards the CTA
const CP_INFLOW_PATHS = [
  "M 146 134 C 150 240, 360 300, 478 392",
  "M 320 110 C 335 220, 420 300, 490 392",
  "M 680 110 C 665 220, 580 300, 510 392",
  "M 863 134 C 850 240, 640 300, 522 392",
];

// Red lines running from the CTA into the MST Chain node
const CP_CHAIN_PATHS = [
  "M 452 440 C 456 482, 486 490, 494 523",
  "M 478 440 C 480 486, 496 496, 498 523",
  "M 522 440 C 520 486, 504 496, 502 523",
  "M 548 440 C 544 482, 514 490, 506 523",
];

function CpIcon({ name }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#e22b35",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  if (name === "globe")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" />
      </svg>
    );
  if (name === "code")
    return (
      <svg {...common}>
        <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" />
      </svg>
    );
  if (name === "card")
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M3 10h18" />
      </svg>
    );
  if (name === "phone")
    return (
      <svg {...common}>
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M11 18.5h2" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" />
    </svg>
  );
}

function ChainPaySection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const outerRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const update = () =>
      setScale(Math.min(1, el.clientWidth / CP_STAGE_W) || 1);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      id="chainpay"
      className="relative w-full overflow-hidden border-t border-[#131314]/10 dark:border-white/[0.07] bg-[#EFEFEE] dark:bg-[#000000] py-16 text-[#131314] dark:text-white sm:py-24"
      style={{
        backgroundImage: isLight
          ? "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      <style>{`
        @keyframes cp-flow {
          from { stroke-dashoffset: 14; }
          to   { stroke-dashoffset: -100; }
        }
        @keyframes cp-node-glow {
          0%, 100% { opacity: 0.65; transform: translate(-50%, -50%) scale(0.94); }
          50%      { opacity: 1;    transform: translate(-50%, -50%) scale(1.06); }
        }
        .cp-pulse {
          stroke-dasharray: 14 100;
          stroke-dashoffset: 14;
          animation: cp-flow 3.2s linear infinite;
        }
        .cp-pulse-red { animation-duration: 2.2s; }
        .cp-node-glow { animation: cp-node-glow 3.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .cp-pulse { animation: none; stroke-dasharray: 14 100; stroke-dashoffset: -40; }
          .cp-node-glow { animation: none; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1000px] px-4 md:hidden">
        <div className="flex flex-wrap justify-center gap-3">
          {CP_TILES.map((t) => (
            <div
              key={`mob-${t.label}`}
              className="flex h-[88px] w-[calc(50%-6px)] max-w-[152px] flex-col items-center justify-center gap-2 rounded-[16px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#0a0b0f] shadow-[0_8px_24px_rgba(15,23,42,0.07)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
            >
              <CpIcon name={t.icon} />
              <span className="font-mono text-[10px] font-bold tracking-[0.02em] text-[#131314] dark:text-white">
                {t.label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center py-5">
          <div className="h-10 w-px bg-gradient-to-b from-[#b8924f]/70 to-[#e22b35]" />
          <a
            href="/contact"
            className="flex h-[46px] w-full max-w-[280px] items-center justify-between rounded-[12px] border border-[#131314]/15 dark:border-white/15 bg-white dark:bg-[#121318] px-3.5 shadow-[0_12px_32px_rgba(15,23,42,0.10)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.75)] transition-colors hover:border-[#e22b35]/60"
          >
            <span className="font-mono text-[9.5px] font-extrabold uppercase tracking-[0.05em] text-[#131314] dark:text-white">
              Payments that settle fast.
            </span>
            <span className="flex h-[32px] w-[32px] items-center justify-center rounded-[8px] bg-[#e22b35] text-white">
              <svg
                width="13"
                height="13"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 9 9 3M4 3h5v5" />
              </svg>
            </span>
          </a>

          <div className="relative flex h-12 w-12 items-center justify-center">
            <svg width="24" height="48" viewBox="0 0 24 48" fill="none" aria-hidden="true">
              <path d="M12 0V48" stroke="#e22b35" strokeOpacity="0.85" strokeWidth="1.5" />
              <path
                d="M12 0V48"
                pathLength="100"
                stroke={isLight ? "#e22b35" : "#ffd0d4"}
                strokeWidth="2.2"
                strokeLinecap="round"
                className="cp-pulse cp-pulse-red"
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
              <img
                src="/images/assets/mst_icon.png"
                alt="MST Chain"
                className="h-6 w-6 object-contain brightness-110 dark:brightness-125 contrast-110 drop-shadow-[0_0_8px_rgba(226,43,53,0.45)]"
              />
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.04em] text-[#131314] dark:text-white">
                MST Chain
              </span>
            </div>
            <div className="relative mt-4 text-center">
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

      <div className="hidden md:block mx-auto w-full max-w-[1000px] px-4">
        <div ref={outerRef} className="w-full">
          <div
            className="relative mx-auto"
            style={{
              width: CP_STAGE_W * scale,
              height: CP_STAGE_H * scale,
            }}
          >
          <div
            className="absolute left-0 top-0"
            style={{
              width: CP_STAGE_W,
              height: CP_STAGE_H,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          >
            {/* Lines + travelling glow */}
            <svg
              viewBox={`0 0 ${CP_STAGE_W} ${CP_STAGE_H}`}
              width={CP_STAGE_W}
              height={CP_STAGE_H}
              className="pointer-events-none absolute inset-0"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <filter
                  id="cp-glow"
                  filterUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width={CP_STAGE_W}
                  height={CP_STAGE_H}
                >
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient
                  id="cp-inflow"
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

              {/* Inflow: tiles -> CTA */}
              {CP_INFLOW_PATHS.map((d, i) => (
                <g key={`in-${i}`}>
                  <path d={d} stroke="url(#cp-inflow)" strokeWidth="1.2" />
                  <path
                    d={d}
                    pathLength="100"
                    stroke="#ff3a48"
                    strokeWidth="2"
                    strokeLinecap="round"
                    filter="url(#cp-glow)"
                    className="cp-pulse"
                    style={{ animationDelay: `${i * 0.7}s` }}
                  />
                </g>
              ))}

              {/* Chain feed: CTA -> MST Chain (pulses travel one way, top to bottom) */}
              {CP_CHAIN_PATHS.map((d, i) => (
                <g key={`ch-${i}`}>
                  <path
                    d={d}
                    stroke="#e22b35"
                    strokeOpacity="0.85"
                    strokeWidth="1.4"
                    filter="url(#cp-glow)"
                  />
                  <path
                    d={d}
                    pathLength="100"
                    stroke={isLight ? "#e22b35" : "#ffd0d4"}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    filter="url(#cp-glow)"
                    className="cp-pulse cp-pulse-red"
                    style={{ animationDelay: `${i * 0.35}s` }}
                  />
                </g>
              ))}
            </svg>

            {/* Tiles */}
            {CP_TILES.map((t) => (
              <div
                key={t.label}
                className="absolute flex h-[98px] w-[98px] flex-col items-center justify-center gap-2.5 rounded-[18px] border border-[#131314]/12 dark:border-white/10 bg-white dark:bg-[#0a0b0f] shadow-[0_8px_24px_rgba(15,23,42,0.07)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.6)]"
                style={{ left: t.x - 49, top: t.y }}
              >
                <CpIcon name={t.icon} />
                <span className="font-mono text-[10px] font-bold tracking-[0.02em] text-[#131314] dark:text-white">
                  {t.label}
                </span>
              </div>
            ))}

            {/* Copy */}
            <h2
              className="absolute left-0 right-0 text-center text-[54px] font-black uppercase leading-none tracking-[-0.035em]"
              style={{ top: 192, fontFamily: DISPLAY_FONT }}
            >
              <span className="text-[#131314] dark:text-white">Payments that </span>
              <span className="text-[#e22b35]">settle fast.</span>
            </h2>

            <p
              className="absolute text-center text-[17px] leading-[1.6] text-[#4B5563] dark:text-white/60"
              style={{ top: 268, left: 240, width: 520 }}
            >
              ChainPay is a crypto payment gateway with ultra-low fees for
              merchants and enterprises.
            </p>

            <p
              className="absolute left-0 right-0 text-center font-mono text-[11px] text-[#4B5563] dark:text-white/70"
              style={{ top: 342 }}
            >
              <span className="font-bold text-[#131314] dark:text-white">~0.001 MSTC</span> average
              network fee
              <span className="mx-4 text-[#e22b35]">·</span>
              <span className="font-bold text-[#131314] dark:text-white">~3 s</span> block time
            </p>

            <a
              href="/chainpay"
              className="absolute flex h-[48px] items-center justify-between gap-5 rounded-[8px] bg-[#131314] dark:bg-white pl-5 pr-[5px] text-[14px] font-medium text-white dark:text-[#0a0b0f] shadow-[0_8px_24px_rgba(15,23,42,0.16)] dark:shadow-[0_0_0_2px_rgba(255,255,255,0.25)] transition-transform hover:scale-[1.03]"
              style={{ top: 387, left: 407, width: 186 }}
            >
              Explore ChainPay
              <span className="flex h-[38px] w-[40px] items-center justify-center rounded-[6px] bg-[#e22b35] text-white">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 10 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2.5 7.5 7.5 2.5M3.5 2.5h4v4" />
                </svg>
              </span>
            </a>

            {/* MST Chain node + glow */}
            <div
              className="cp-node-glow pointer-events-none absolute"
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
              <img
                src="/images/assets/mst_icon.png"
                alt="MST Chain"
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
    </section>
  );
}

function StableValueSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      aria-label="Stable Value"
      className="relative w-full overflow-hidden bg-[#EFEFEE] dark:bg-[#000000] py-14 sm:py-20 lg:py-28 text-[#131314] dark:text-white"
    >
      <div className="editorial-container mx-auto max-w-[1360px]">
        {/* Centered Header */}
        <div className="text-center max-w-[680px] mx-auto">
          <h2
            className="text-[clamp(2rem,4vw,3.15rem)] font-black uppercase leading-[0.98] tracking-[-0.025em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="text-[#131314] dark:text-white">STABLE </span>
            <span className="text-[#e22b35]">VALUE.</span>
          </h2>
          <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4B5563] dark:text-white/60">
            Programmable dollar-denominated settlement and treasury rails built on
            MST Layer-1.
          </p>
        </div>

        {/* Row 1: 0 USD (4 cols) + Cross-Border Settlement (8 cols) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 1: 0 USD */}
          <div className="lg:col-span-4 rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-6 sm:p-7 flex flex-col justify-between min-h-[260px] shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none">
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3
                  className="text-[18px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  0 USD
                </h3>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
                  PLANNED
                </span>
              </div>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#4B5563] dark:text-white/55">
                Programmable stablecoin on MST for treasury and RWA payouts.
              </p>
            </div>

            {/* Crosshair + Glowing 0 USD Chip */}
            <div className="relative mt-6 h-[126px] flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#131314]/15 dark:via-white/15 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-2 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#131314]/15 dark:via-white/15 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute h-20 w-20 rounded-full bg-[#e22b35]/25 dark:bg-[#e22b35]/30 blur-xl"
              />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-[12px] border border-[#ff6b73]/40 bg-gradient-to-br from-[#e22b35] to-[#7c0a15] shadow-[0_0_24px_rgba(226,43,53,0.45)]">
                <span className="font-mono text-[10px] font-bold tracking-[0.04em] text-white">
                  0 USD
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Cross-Border Settlement */}
          <div className="lg:col-span-8 rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-6 sm:p-7 flex flex-col justify-between min-h-[260px] overflow-hidden shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none">
            <div className="max-w-[460px]">
              <h3
                className="text-[18px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Cross-Border Settlement
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#4B5563] dark:text-white/55">
                Stable value for cross-border and merchant settlement with ~3s
                block finality and predictable ~3.0 MSTC fees.
              </p>
            </div>

            {/* Jagged Rising Line Chart */}
            <div className="relative mt-4 h-[132px] w-full">
              <svg
                viewBox="0 0 720 132"
                fill="none"
                preserveAspectRatio="none"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="stable-area-grad"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#e22b35" stopOpacity={isLight ? "0.22" : "0.34"} />
                    <stop offset="100%" stopColor="#e22b35" stopOpacity="0" />
                  </linearGradient>
                  <filter
                    id="node-glow"
                    x="-60%"
                    y="-60%"
                    width="220%"
                    height="220%"
                  >
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <path
                  d="M 10 112 L 105 90 L 185 104 L 260 104 L 340 88 L 415 95 L 510 68 L 585 84 L 665 56 L 718 32 L 718 132 L 10 132 Z"
                  fill="url(#stable-area-grad)"
                />

                <path
                  d="M 10 112 L 105 90 L 185 104 L 260 104 L 340 88 L 415 95 L 510 68 L 585 84 L 665 56 L 718 32"
                  stroke="#e22b35"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {[
                  [105, 90],
                  [260, 104],
                  [415, 95],
                  [510, 68],
                  [665, 56],
                ].map(([cx, cy]) => (
                  <g key={`${cx}-${cy}`} filter="url(#node-glow)">
                    <circle cx={cx} cy={cy} r="5.5" fill="#e22b35" fillOpacity="0.45" />
                    <circle cx={cx} cy={cy} r="3" fill={isLight ? "#e22b35" : "#ffffff"} />
                  </g>
                ))}
              </svg>

              {/* Floating FINALITY ~3.0 s callout */}
              <div
                className="absolute rounded-[8px] border border-[#131314]/12 dark:border-white/15 bg-white/95 dark:bg-[#0e1015]/95 px-3 py-1.5 text-center shadow-[0_8px_24px_rgba(15,23,42,0.10)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
                style={{ left: "68%", top: "6px", transform: "translateX(-50%)" }}
              >
                <span className="block font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#6B7280] dark:text-white/50">
                  FINALITY
                </span>
                <span className="font-mono text-[11px] font-bold text-[#e22b35]">
                  ~3.0 s
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: 3 Equal Cards */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Card 3: Ready-to-Use SDKs */}
          <div className="rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-6 sm:p-7 flex flex-col justify-between min-h-[248px] shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none">
            <div>
              <h3
                className="text-[18px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Ready-to-Use SDKs
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#4B5563] dark:text-white/55">
                EVM-compatible tooling and Vibe Kit templates for rapid
                integration.
              </p>
            </div>

            {/* Isometric Stacked Layers */}
            <div className="mt-6 flex h-[112px] items-center justify-center">
              <svg
                width="116"
                height="96"
                viewBox="0 0 116 96"
                fill="none"
                aria-hidden="true"
              >
                {[62, 48, 34].map((yOffset, i) => (
                  <polygon
                    key={yOffset}
                    points={`58,${yOffset - 16} 94,${yOffset} 58,${yOffset + 16} 22,${yOffset}`}
                    fill={isLight ? "#E5E7EB" : "#14161d"}
                    fillOpacity={0.55 + i * 0.12}
                    stroke={isLight ? "rgba(15,23,42,0.14)" : "rgba(255,255,255,0.12)"}
                    strokeWidth="1"
                  />
                ))}
                <polygon
                  points="58,4 94,20 58,36 22,20"
                  fill="#e22b35"
                  stroke="#ff6b73"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </div>

          {/* Card 4: Global Validator Mesh */}
          <div className="rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-6 sm:p-7 flex flex-col justify-between min-h-[248px] overflow-hidden shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none">
            <div>
              <h3
                className="text-[18px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Global Validator Mesh
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#4B5563] dark:text-white/55">
                Decentralized PoSA consensus for transparent, tamper-proof
                settlement.
              </p>
            </div>

            {/* Constellation Mesh over Dot Matrix */}
            <div
              className="relative mt-6 flex h-[112px] items-center justify-center rounded-[10px]"
              style={{
                backgroundImage: isLight
                  ? "radial-gradient(rgba(15,23,42,0.14) 1px, transparent 1px)"
                  : "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            >
              <svg
                width="210"
                height="92"
                viewBox="0 0 210 92"
                fill="none"
                className="w-full max-w-[210px] h-auto"
                aria-hidden="true"
              >
                <g stroke="#e22b35" strokeOpacity="0.65" strokeWidth="1.2">
                  <line x1="42" y1="68" x2="78" y2="26" />
                  <line x1="78" y1="26" x2="122" y2="48" />
                  <line x1="42" y1="68" x2="105" y2="74" />
                  <line x1="78" y1="26" x2="105" y2="74" />
                  <line x1="122" y1="48" x2="105" y2="74" />
                  <line x1="122" y1="48" x2="156" y2="26" />
                  <line x1="42" y1="68" x2="122" y2="48" />
                </g>
                {[
                  [42, 68],
                  [78, 26],
                  [105, 74],
                  [122, 48],
                  [156, 26],
                ].map(([cx, cy]) => (
                  <g key={`${cx}-${cy}`}>
                    <circle cx={cx} cy={cy} r="5" fill="#e22b35" fillOpacity="0.35" />
                    <circle cx={cx} cy={cy} r="2.6" fill={isLight ? "#e22b35" : "#ffffff"} />
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Card 5: Audit-Ready Reserves */}
          <div className="rounded-[14px] border border-[#131314]/12 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b] p-6 sm:p-7 flex flex-col justify-between min-h-[248px] shadow-[0_4px_20px_rgba(15,23,42,0.04)] dark:shadow-none">
            <div>
              <h3
                className="text-[18px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Audit-Ready Reserves
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#4B5563] dark:text-white/55">
                Built for verifiable backing, predictable fees, and enterprise
                compliance.
              </p>
            </div>

            {/* 3 Vertical Crimson Bars + Floating Diamond */}
            <div className="mt-6 flex h-[112px] items-end justify-center gap-3 pb-2">
              <div className="h-[52px] w-9 rounded-t-[6px] bg-gradient-to-b from-[#e22b35] to-[#7f0b17] dark:to-[#2e050a]" />
              <div className="relative flex flex-col items-center">
                <div className="mb-2.5 h-3.5 w-3.5 rotate-45 rounded-[2px] bg-[#e22b35] shadow-[0_0_14px_rgba(226,43,53,0.9)]" />
                <div className="h-[38px] w-9 rounded-t-[6px] bg-gradient-to-b from-[#c81e2a] to-[#6a0913] dark:to-[#280509]" />
              </div>
              <div className="h-[68px] w-9 rounded-t-[6px] bg-gradient-to-b from-[#e22b35] to-[#7f0b17] dark:to-[#2e050a]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PaymentsPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white">
      <SectionReveal />
      <section className="relative flex flex-col justify-between min-h-[640px] sm:min-h-screen bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-white overflow-hidden pt-24 sm:pt-32">
        <HalftoneCrimsonWave isLight={isLight} />

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-6 py-12 sm:py-20">
          <div className="max-w-[760px] mx-auto">
            <h1
              className="text-[clamp(2.2rem,9vw,4.6rem)] font-black uppercase leading-[0.95] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="block text-[#131314] dark:text-white">REAL ASSETS.</span>
              <span className="block text-[#e22b35]">REAL PAYMENTS.</span>
            </h1>

            <p className="mt-5 max-w-[520px] mx-auto text-[14.5px] sm:text-[16px] leading-[1.6] text-[#4B5563] dark:text-white/75">
              Tokenise real-world assets, accept payments and settle value on a
              fast, low-fee Layer-1.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-3.5 w-full sm:w-auto">
              <BrandButton
                href="/contact"
                tone={isLight ? "dark" : "light"}
                size="lg"
                className="w-full max-w-[260px] sm:w-auto sm:max-w-none"
              >
                Book a demo
              </BrandButton>
              <BrandButton
                href="/#architecture"
                tone={isLight ? "light" : "dark"}
                size="lg"
                className="w-full max-w-[260px] sm:w-auto sm:max-w-none"
              >
                Enterprise
              </BrandButton>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Telemetry Strip */}
        <div className="relative z-10 w-full border-y border-[#131314]/12 dark:border-white/15 bg-white/85 dark:bg-[#060608]/95 backdrop-blur-sm">
          <div className="w-full grid grid-cols-2 lg:grid-cols-4">
            {HERO_TELEMETRY.map((item, idx) => (
              <div
                key={item.label}
                className={`px-4 py-4 sm:px-8 sm:py-6 border-[#131314]/10 dark:border-white/10 ${
                  idx < 2 ? "border-b lg:border-b-0" : ""
                } ${idx % 2 === 0 ? "border-r" : "lg:border-r"} lg:last:border-r-0 ${
                  item.accentBg
                    ? isLight
                      ? "bg-gradient-to-br from-[#e22b35]/[0.08] via-[#e22b35]/[0.04] to-transparent"
                      : "bg-gradient-to-br from-[#2a090d]/85 via-[#170609]/90 to-[#080406]"
                    : ""
                }`}
              >
                <span className="block font-mono text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#6B7280] dark:text-white/50">
                  {item.label}
                </span>
                <div className="mt-1.5 sm:mt-2 flex items-baseline gap-1.5 sm:gap-2">
                  <span
                    className="text-[20px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {item.value}
                  </span>
                  <span className="font-mono text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.08em] text-[#e22b35]">
                    {item.unit}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Assets, on-chain flip-card section (from the video) */}
      <AssetsOnChainSection />

      {/* NEW: Payments that settle fast (ChainPay flow) */}
      <ChainPaySection />

      {/* Stable Value Bento Grid */}
      <StableValueSection />

      {/* Newsletter Band */}
      <NewsletterSection />
    </main>
  );
}