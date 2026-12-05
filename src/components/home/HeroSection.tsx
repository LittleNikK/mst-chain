"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronRight, X } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/theme/ThemeProvider";

interface PartnerLogo {
  name: string;
  label: string;
  src: string;
  /** White version's file name in /white-logo, when it differs from src's. */
  darkFile?: string;
  /** Size override for files with lots of transparent padding (height + negative margin keep the row height). */
  size?: string;
}

interface Particle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  r: number;
  g: number;
  b: number;
  alpha: number;
}

interface BoxDot {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  fixed: boolean;
  phase: number;
}

const HERO_PARTNER_LOGOS: PartnerLogo[] = [
  { name: "Fireblocks", label: "Fireblocks", src: "/images/partnerships/fireblocks-logo.png" },
  { name: "QuillAudits", label: "QuillAudits", src: "/images/partnerships/QuillAudits%20Logo.png" },
  { name: "IDfy", label: "IDfy", src: "/images/partnerships/IDFY.png" },
  { name: "AMLWatcher", label: "AMLWatcher", src: "/images/partnerships/AMLWatcher.png" },
  { name: "Spores Network", label: "Spores Network", src: "/images/partnerships/Spores%20Network.png" },
  { name: "TaskOn", label: "TaskOn", src: "/images/partnerships/Taskon.png" },
  { name: "Unicred", label: "Unicred", src: "/images/partnerships/unicred-logo.png" },
  { name: "Yellow", label: "Yellow", src: "/images/partnerships/Yellow.png" },
  { name: "Yellow Capital", label: "Yellow Capital", src: "/images/partnerships/YellowCapital.png" },
  { name: "Fystack", label: "Fystack", src: "/images/partnerships/Fystack.png" },
  { name: "Decimal", label: "Decimal", src: "/images/partnerships/Decimal.png" },
  { name: "Meshpay", label: "Meshpay", src: "/images/partnerships/Meshpay.png" },
  { name: "Chaincode", label: "Chaincode", src: "/images/partnerships/chaincode.png" },
  { name: "Cryptofi", label: "Cryptofi", src: "/images/partnerships/Cryptofi-logo.png" },
  { name: "Dehta Labs", label: "Dehta Labs", src: "/images/partnerships/Dehta%20labs.png", size: "h-[48px] sm:h-[58px] -my-3 sm:-my-[15px]" },
  { name: "Avinex", label: "Avinex", src: "/images/partnerships/avinex.png" },
  { name: "BLYZ", label: "BLYZ", src: "/images/partnerships/BLYZ.png" },
  { name: "Bhopal DAO", label: "Bhopal DAO", src: "/images/partnerships/Bhopal%20Dao.png", size: "h-[72px] sm:h-[88px] -my-6 sm:-my-[30px] max-w-[150px]" },
  { name: "Hyper Sui", label: "Hyper Sui", src: "/images/partnerships/Hyper%20sui.png", size: "h-[48px] sm:h-[56px] -my-3 sm:-my-[14px]" },
  { name: "Kann Audits", label: "Kann Audits", src: "/images/partnerships/Kann%20Audits.png" },
  { name: "Kryptoon", label: "Kryptoon", src: "/images/partnerships/Kryptoon.png", size: "h-[52px] sm:h-[60px] -my-[14px] sm:-my-4" },
  { name: "Liquid Edge", label: "Liquid Edge", src: "/images/partnerships/Liquid%20Edge.png" },
  { name: "CWARE", label: "CWARE", src: "/images/partnerships/logo%20CWARE.png" },
  { name: "NR", label: "NR", src: "/images/partnerships/NR.png" },
  { name: "Orbit", label: "Orbit", src: "/images/partnerships/Orbit%20logo.png", size: "h-[60px] sm:h-[68px] -my-[18px] sm:-my-5 max-w-[150px]" },
  { name: "Shivacha Technologies", label: "Shivacha Technologies", src: "/images/partnerships/Shivacha%20Technologies.png" },
  { name: "W3S", label: "W3S", src: "/images/partnerships/W3S%20(1).png" },
  { name: "Wagmi Tribe", label: "Wagmi Tribe", src: "/images/partnerships/Wagmi%20tribe.png", darkFile: "Wagmi tribe v1.png", size: "h-11 sm:h-[52px] -my-2.5 sm:-my-3" },
  { name: "Wizz", label: "Wizz", src: "/images/partnerships/Wizz.png", darkFile: "Wizz v1.png" },
  { name: "Xender Lab", label: "Xender Lab", src: "/images/partnerships/Xender%20Lab.png" },
];

const BOX_CANVAS_PAD = 24;

function computeCoverFit(
  srcWidth: number,
  srcHeight: number,
  dstWidth: number,
  dstHeight: number
) {
  const imgRatio = srcWidth / srcHeight;
  const boxRatio = dstWidth / dstHeight;

  if (boxRatio > imgRatio) {
    const drawW = dstWidth;
    const drawH = dstWidth / imgRatio;
    return { drawW, drawH, offsetX: 0, offsetY: (dstHeight - drawH) / 2 };
  }

  const drawH = dstHeight;
  const drawW = dstHeight * imgRatio;
  return { drawW, drawH, offsetX: (dstWidth - drawW) / 2, offsetY: 0 };
}

function sampleBackdropParticles(
  imageData: Uint8ClampedArray,
  width: number,
  height: number
): Particle[] {
  const step = width >= 1024 ? 7 : 9;
  const particles: Particle[] = [];

  for (let row = 0, y = 0; y < height; row++, y += step) {
    const xOffset = row % 2 === 0 ? 0 : Math.floor(step / 2);

    for (let col = 0, x = xOffset; x < width; col++, x += step) {
      const idx = (y * width + x) * 4;
      const r = imageData[idx];
      const g = imageData[idx + 1];
      const b = imageData[idx + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      if (lum > 14) {
        const jx = x + (Math.random() - 0.5) * 2.2;
        const jy = y + (Math.random() - 0.5) * 2.2;
        particles.push({
          homeX: jx,
          homeY: jy,
          x: jx,
          y: jy,
          vx: 0,
          vy: 0,
          size: 1.05 + (lum / 255) * 1.45,
          r: Math.min(255, Math.round(r * 1.15)),
          g: Math.min(255, Math.round(g * 1.15)),
          b: Math.min(255, Math.round(b * 1.15)),
          alpha: 0.48 + (lum / 255) * 0.52,
        });
      } else if (row % 2 === 0 && col % 2 === 0) {
        const inHeadlineZone =
          Math.abs(x - width / 2) < 380 && Math.abs(y - height / 2) < 220;
        particles.push({
          homeX: x,
          homeY: y,
          x,
          y,
          vx: 0,
          vy: 0,
          size: 1.15,
          r: 148,
          g: 163,
          b: 184,
          alpha: 0.2 * (inHeadlineZone ? 0.45 : 1),
        });
      }
    }
  }

  return particles;
}

function createBoundingBoxDots(width: number, height: number, pad: number): BoxDot[] {
  const dots: BoxDot[] = [];
  const step = 7;

  for (let x = 0; x <= width; x += step) {
    dots.push({
      homeX: pad + x,
      homeY: pad,
      x: pad + x,
      y: pad,
      vx: 0,
      vy: 0,
      size: 2.2,
      fixed: false,
      phase: x * 0.04,
    });
    dots.push({
      homeX: pad + x,
      homeY: pad + height,
      x: pad + x,
      y: pad + height,
      vx: 0,
      vy: 0,
      size: 2.2,
      fixed: false,
      phase: x * 0.04 + 1.5,
    });
  }

  for (let y = step; y < height; y += step) {
    dots.push({
      homeX: pad,
      homeY: pad + y,
      x: pad,
      y: pad + y,
      vx: 0,
      vy: 0,
      size: 2.2,
      fixed: false,
      phase: y * 0.06 + 0.8,
    });
    dots.push({
      homeX: pad + width,
      homeY: pad + y,
      x: pad + width,
      y: pad + y,
      vx: 0,
      vy: 0,
      size: 2.2,
      fixed: false,
      phase: y * 0.06 + 2.3,
    });
  }

  const anchors: Array<[number, number]> = [
    [pad, pad],
    [pad + width / 2, pad],
    [pad + width, pad],
    [pad, pad + height],
    [pad + width / 2, pad + height],
    [pad + width, pad + height],
  ];

  for (const [ax, ay] of anchors) {
    dots.push({
      homeX: ax,
      homeY: ay,
      x: ax,
      y: ay,
      vx: 0,
      vy: 0,
      size: 7.5,
      fixed: true,
      phase: 0,
    });
  }

  return dots;
}

function TelemetryCell({
  label,
  value,
  unit,
  unitTone = "muted",
  className = "",
}: {
  label: string;
  value: string;
  unit?: string;
  unitTone?: "muted" | "accent";
  className?: string;
}) {
  return (
    <div className={`flex flex-col justify-center px-4 py-2.5 sm:px-5 lg:px-6 ${className}`}>
      <span className="text-[10px] font-medium tracking-[0.04em] text-[#6B7280] dark:text-white/45">
        {label}
      </span>
      <div className="mt-0.5 flex items-baseline gap-1.5 tabular-nums">
        <span className="text-[16px] sm:text-[20px] font-medium tracking-[-0.02em] text-[#131314] dark:text-white">
          {value}
        </span>
        {unit && (
          <span
            className={`text-[11px] font-mono ${
              unitTone === "accent"
                ? "text-[#e22b35]"
                : "text-[#6B7280] dark:text-white/45"
            }`}
          >
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}

function PartnerMarquee() {
  return (
    <>
      <div
        className="w-full overflow-hidden pt-2"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div className="hero-partner-marquee flex w-max items-center gap-8 sm:gap-12 py-1">
          {[...HERO_PARTNER_LOGOS, ...HERO_PARTNER_LOGOS].map((logo, idx) => {
            // Same file name in both folders: dark logos for light mode, white logos for dark mode.
            const file = logo.darkFile ?? decodeURIComponent(logo.src.slice(logo.src.lastIndexOf("/") + 1));
            const cls = `${logo.size ?? "h-6 sm:h-7 max-w-[130px]"} w-auto object-contain`;
            return (
              <div
                key={`${logo.name}-${idx}`}
                aria-hidden={idx >= HERO_PARTNER_LOGOS.length || undefined}
                className="flex items-center shrink-0 select-none opacity-80 hover:opacity-100 transition-opacity"
              >
                <img src={logo.src} alt={logo.name} className={`${cls} dark:hidden`} />
                <img src={`/white-logo/${encodeURIComponent(file)}`} alt={logo.name} className={`${cls} hidden dark:block`} />
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes heroPartnerMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .hero-partner-marquee {
          animation: heroPartnerMarquee 55s linear infinite;
          will-change: transform;
        }
        .hero-partner-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </>
  );
}

function LatestUpdateDrawer() {
  const [pinnedOpen, setPinnedOpen] = useState(false);

  return (
    <aside
      aria-label="Latest Ecosystem Update"
      className="pointer-events-auto group/update fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden lg:flex items-center"
    >
      <button
        type="button"
        onClick={() => setPinnedOpen((prev) => !prev)}
        aria-label="Toggle Latest from MST"
        className={`relative flex flex-col items-center justify-between py-4 px-2.5 h-[196px] rounded-l-[14px] bg-white/95 dark:bg-[#141518]/95 backdrop-blur-md border border-r-0 border-[#131314]/15 dark:border-white/15 border-l-[3px] border-l-[#e22b35] shadow-[0_12px_36px_rgba(15,23,42,0.12)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.65)] cursor-pointer transition-transform duration-300 ${
          pinnedOpen ? "translate-x-1" : "group-hover/update:translate-x-1"
        }`}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#e22b35] shadow-[0_0_10px_rgba(226,43,53,0.9)]" />
        <span
          className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#374151] dark:text-[#D4D4D8] whitespace-nowrap"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          LATEST FROM MST
        </span>
        <span className="w-6 h-6 rounded-full bg-[#F3F4F6] dark:bg-[#27272A] text-[10px] font-bold text-[#131314] dark:text-[#ffffff] flex items-center justify-center">
          01
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          pinnedOpen ? "w-[340px]" : "w-0 group-hover/update:w-[340px]"
        }`}
      >
        <div className="w-[340px] overflow-hidden rounded-l-[16px] bg-white/98 dark:bg-[#141518]/98 backdrop-blur-xl border border-r-0 border-[#131314]/15 dark:border-white/15 text-left shadow-[0_20px_50px_rgba(15,23,42,0.16)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-4">
          {/* Top Header */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-[#E22B35] shadow-[0_0_8px_rgba(226,43,53,0.6)]" />
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#131314] dark:text-white">
                LATEST FROM MST
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#6B7280] dark:text-[#9CA3AF]">
              <span className="font-mono text-[10.5px] font-semibold">01/01</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <button
                type="button"
                onClick={() => setPinnedOpen(false)}
                aria-label="Close latest update"
                className="hover:text-[#131314] dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Meta Row */}
          <div className="mt-3.5 flex items-center gap-2.5">
            <span className="rounded-full bg-[#E22B35] px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-white shadow-[0_4px_12px_rgba(226,43,53,0.4)]">
              NEW
            </span>
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#6B7280] dark:text-[#9CA3AF]">
              PRODUCT · PARTNERSHIP · TODAY
            </span>
          </div>

          {/* ArcadeX Visual */}
          <div className="mt-3 overflow-hidden rounded-[10px] border border-black/10 dark:border-white/10 bg-[#EAECEF]">
            <img
              src="/images/arcadex-banner.png"
              alt="ArcadeX Gaming Partner on MST"
              className="w-full h-[168px] object-cover object-top"
            />
          </div>

          {/* Title & Copy */}
          <h3 className="mt-3.5 text-[15.5px] font-black uppercase leading-[1.2] tracking-[-0.015em] text-[#131314] dark:text-[#ffffff]">
            LAUNCHED ARCADEX, OUR BRAND NEW GAMING PARTNER
          </h3>

          <p className="mt-2 text-[12px] leading-[1.5] text-[#4B5563] dark:text-[#9CA3AF]">
            ArcadeX joins MST as our gaming partner, bringing on-chain play and
            rewards to the ecosystem.
          </p>

          {/* Footer Row */}
          <div className="mt-3.5 pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#18191d] text-[11px] font-bold text-white border border-white/10">
                A
              </span>
              <span className="text-[12.5px] font-semibold text-[#131314] dark:text-white">
                ArcadeX
              </span>
            </div>

            <a
              href="https://mstblockchain.com/games/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#131314] dark:bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.08em] text-white dark:text-[#131314] hover:bg-[#E22B35] dark:hover:bg-[#E22B35] dark:hover:text-white transition-colors"
            >
              <span>READ MORE</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>

          {/* Active indicator bar */}
          <div className="mt-3 flex justify-center">
            <span className="h-1 w-4 rounded-full bg-[#E22B35]" />
          </div>
        </div>
      </div>
    </aside>
  );
}

export function HeroSection() {
  const { theme } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLSpanElement>(null);
  const boxCanvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  const [liveTps, setLiveTps] = useState(4128);
  const [liveBlock, setLiveBlock] = useState(18492410);

  useEffect(() => {
    const ticker = setInterval(() => {
      setLiveBlock((prev) => prev + 1);
      setLiveTps(4100 + Math.floor(Math.random() * 90));
    }, 2200);
    return () => clearInterval(ticker);
  }, []);

  useEffect(() => {
    let raf = 0;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (window.innerWidth < 1024) return;
        const vh = window.innerHeight || 900;
        const p = Math.min(1, Math.max(0, window.scrollY / vh));

        if (backdropRef.current) {
          backdropRef.current.style.transform = `scale(${1 + p * 0.08})`;
          backdropRef.current.style.opacity = `${1 - p * 0.75}`;
        }
        if (canvasRef.current) {
          canvasRef.current.style.transform = `scale(${1 + p * 0.05})`;
          canvasRef.current.style.opacity = `${1 - p * 0.8}`;
        }
        if (contentRef.current) {
          contentRef.current.style.transform = `translateY(${-p * 70}px)`;
          contentRef.current.style.opacity = `${1 - p * 1.15}`;
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999, active: false };
    const img = new Image();
    img.src = "/images/assets/hero_bg.jpg";

    const buildParticles = () => {
      const rect = section.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!img.complete || img.naturalWidth === 0) return;

      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const offCtx = off.getContext("2d");
      if (!offCtx) return;

      const { drawW, drawH, offsetX, offsetY } = computeCoverFit(
        img.naturalWidth,
        img.naturalHeight,
        width,
        height
      );

      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const imageData = offCtx.getImageData(0, 0, width, height).data;
      particles = sampleBackdropParticles(imageData, width, height);
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

      const radius = 175;
      const radiusSq = radius * radius;
      const spring = 0.065;
      const friction = 0.84;
      const t = time * 0.0014;

      const isLightMode = document.documentElement.dataset.theme === "light";
      const centerX = canvas.clientWidth * 0.5;
      const centerY = canvas.clientHeight * 0.44;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const targetX = p.homeX + Math.sin(t + p.homeY * 0.012) * 1.3;
        const targetY = p.homeY + Math.cos(t + p.homeX * 0.012) * 1.3;

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 28;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.vx = (p.vx + (targetX - p.x) * spring) * friction;
        p.vy = (p.vy + (targetY - p.y) * spring) * friction;
        p.x += p.vx;
        p.y += p.vy;

        if (isLightMode) {
          const lum = 0.299 * p.r + 0.587 * p.g + 0.114 * p.b;
          const distCenter = Math.hypot(p.x - centerX, p.y - centerY);
          const centerFade = distCenter < 240 ? 0.35 + (distCenter / 240) * 0.65 : 1;
          const shade = Math.max(105, Math.min(185, Math.round(165 - (lum / 255) * 58 + (1 - centerFade) * 35)));
          const alpha = Math.min(0.62, p.alpha * 0.65) * centerFade;
          ctx.fillStyle = `rgba(${shade},${shade + 4},${shade + 9},${alpha.toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${p.alpha})`;
        }
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }

      animId = requestAnimationFrame(render);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    img.onload = buildParticles;
    if (img.complete) buildParticles();

    window.addEventListener("resize", buildParticles);
    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseleave", handleMouseLeave);
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", buildParticles);
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    const boxCanvas = boxCanvasRef.current;
    if (!box || !boxCanvas) return;

    const ctx = boxCanvas.getContext("2d");
    if (!ctx) return;

    let dots: BoxDot[] = [];
    let animId = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const buildBoxDots = () => {
      const rect = box.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      const cw = w + BOX_CANVAS_PAD * 2;
      const ch = h + BOX_CANVAS_PAD * 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      boxCanvas.width = cw * dpr;
      boxCanvas.height = ch * dpr;
      boxCanvas.style.width = `${cw}px`;
      boxCanvas.style.height = `${ch}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = createBoundingBoxDots(w, h, BOX_CANVAS_PAD);
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, boxCanvas.clientWidth, boxCanvas.clientHeight);

      const time = now * 0.0022;
      const radius = 64;
      const radiusSq = radius * radius;
      const spring = 0.12;
      const friction = 0.8;

      ctx.fillStyle = "#e22b35";

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        if (!d.fixed) {
          const floatX = mouse.active ? Math.cos(time * 0.9 + d.phase) * 1.4 : 0;
          const floatY = mouse.active ? Math.sin(time + d.phase) * 1.8 : 0;
          const targetX = d.homeX + floatX;
          const targetY = d.homeY + floatY;

          if (mouse.active) {
            const dx = d.x - mouse.x;
            const dy = d.y - mouse.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < radiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / radius) * 18;
              d.vx += (dx / dist) * force;
              d.vy += (dy / dist) * force;
            }
          }

          d.vx = (d.vx + (targetX - d.x) * spring) * friction;
          d.vy = (d.vy + (targetY - d.y) * spring) * friction;
          d.x += d.vx;
          d.y += d.vy;
        } else {
          d.x = d.homeX;
          d.y = d.homeY;
        }

        const half = d.size / 2;
        ctx.fillRect(d.x - half, d.y - half, d.size, d.size);
      }

      animId = requestAnimationFrame(render);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = box.getBoundingClientRect();
      mouse.x = e.clientX - rect.left + BOX_CANVAS_PAD;
      mouse.y = e.clientY - rect.top + BOX_CANVAS_PAD;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    buildBoxDots();
    window.addEventListener("resize", buildBoxDots);
    box.addEventListener("mousemove", handleMouseMove);
    box.addEventListener("mouseleave", handleMouseLeave);
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", buildBoxDots);
      box.removeEventListener("mousemove", handleMouseMove);
      box.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative lg:sticky lg:top-0 z-0 w-full min-h-[680px] sm:min-h-[720px] lg:min-h-screen bg-[#B8BCC4] dark:bg-[#000000] overflow-hidden flex flex-col"
    >
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none will-change-transform"
      >
        <img
          src="/images/assets/hero_bg.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-10 dark:opacity-35 grayscale contrast-110 brightness-125 dark:grayscale-0 dark:contrast-100 dark:brightness-[0.75]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              theme === "light"
                ? "linear-gradient(180deg, rgba(155, 161, 171, 0.42) 0%, rgba(196, 201, 210, 0.30) 50%, rgba(235, 238, 242, 0.90) 100%)"
                : "linear-gradient(180deg, rgba(10, 14, 20, 0.42) 0%, rgba(7, 9, 13, 0.3) 50%, rgba(0, 0, 0, 0.85) 100%)",
          }}
        />
      </div>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-100"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            theme === "light"
              ? "radial-gradient(circle 220px at 50% 42%, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0) 100%), radial-gradient(ellipse 760px 440px at 50% 48%, rgba(226, 229, 234, 0.72) 0%, rgba(164, 170, 180, 0.34) 60%, transparent 100%), linear-gradient(180deg, rgba(226, 229, 234, 0) 60%, rgba(236, 238, 241, 0.92) 100%)"
              : "radial-gradient(ellipse 760px 440px at 50% 48%, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.25) 60%, transparent 100%), linear-gradient(180deg, rgba(0, 0, 0, 0) 60%, rgba(0, 0, 0, 0.85) 100%)",
        }}
      />

      <div
        ref={contentRef}
        className="relative z-10 flex-1 w-full pt-32 sm:pt-32 lg:pt-28 pb-5 flex flex-col items-center justify-between gap-6 pointer-events-none will-change-transform"
      >
        <div aria-hidden="true" className="hidden lg:block h-2" />

        <div className="editorial-container w-full flex flex-col items-center text-center">
          <div className="w-full max-w-[780px] flex flex-col items-center text-center">
            <h1
              className="text-[clamp(2.15rem,9.2vw,3.5rem)] sm:text-[clamp(3rem,6.8vw,96px)] font-black uppercase leading-[0.96] tracking-[-0.03em] text-[#131314] dark:text-[#ffffff] flex flex-col items-center"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            >
              <span>TECHNOLOGY</span>

              <span
                ref={boxRef}
                className="pointer-events-auto relative inline-flex items-center justify-center mt-3 px-4 py-2 sm:px-6 sm:py-2.5 select-none"
              >
                <canvas
                  ref={boxCanvasRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 -left-6"
                />

                <span className="relative z-10 text-[#131314] dark:text-[#ffffff] text-[clamp(1.05rem,4.5vw,1.65rem)] sm:text-[clamp(1.4rem,3.1vw,44px)] font-extrabold uppercase tracking-[0.02em] leading-[1.08] sm:leading-[1.05] sm:whitespace-nowrap">
                  THAT SCALES WITH YOU
                </span>
              </span>
            </h1>

            <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-[#131314]/10 dark:border-white/10 max-w-[580px] mx-auto">
              <p className="text-[14px] sm:text-[16px] font-normal leading-[1.6] sm:leading-[1.65] text-[#4B5563] dark:text-[#E5E7EB]">
                MST is the enterprise-ready blockchain for payments,
                tokenization, identity, and real-world systems. EVM-compatible,
                fast, and affordable at any volume.
              </p>
            </div>

            <div className="pointer-events-auto mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
              <BrandButton
                href="/contact"
                tone="dark"
                size="lg"
                className="w-full max-w-[280px] sm:w-auto sm:max-w-none"
              >
                Talk to Our Team
              </BrandButton>
              <BrandButton
                href="https://docs.mstblockchain.com/developer-docs"
                external
                tone="light"
                size="lg"
                className="w-full max-w-[280px] sm:w-auto sm:max-w-none"
              >
                Start Building
              </BrandButton>
            </div>
          </div>
        </div>

        <div className="pointer-events-auto w-full flex flex-col gap-3">
          <div
            aria-label="Live MST Chain network stats"
            className="group/stats relative w-full border-y border-[#131314]/20 dark:border-white/12 bg-gradient-to-b from-[#6B7280]/20 via-[#9CA3AF]/15 to-[#E5E7EB]/20 dark:from-white/[0.035] dark:via-transparent dark:to-transparent backdrop-blur-md dark:backdrop-blur-[2px] transition-colors duration-300 hover:border-[#131314]/35 dark:hover:border-white/25"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_auto] items-stretch divide-y lg:divide-y-0 lg:divide-x divide-[#131314]/10 dark:divide-white/10">
              <div className="flex items-center justify-between lg:justify-start gap-3 px-4 py-2.5 sm:px-6 sm:py-3 lg:px-10">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22c55e]" />
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#131314] dark:text-white">
                    LIVE NETWORK STATS
                  </span>
                </div>

                <span className="lg:hidden inline-flex items-center gap-1.5 rounded-full border border-[#131314]/20 dark:border-white/15 bg-[#131314]/10 dark:bg-white/[0.04] px-3 py-1 text-[10px] font-medium tracking-[0.02em] text-[#131314] dark:text-white/85">
                  <span>mstscan.com</span>
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 border-[#131314]/10 dark:border-white/10 sm:divide-x sm:divide-[#131314]/10 sm:dark:divide-white/10">
                <TelemetryCell
                  label="Throughput"
                  value={liveTps.toLocaleString("en-US")}
                  unit="TPS"
                  className="border-r border-b sm:border-r-0 sm:border-b-0 border-[#131314]/10 dark:border-white/10"
                />
                <TelemetryCell
                  label="Latest Block"
                  value={`#${liveBlock.toLocaleString("en-US")}`}
                  className="border-b sm:border-b-0 border-[#131314]/10 dark:border-white/10"
                />
                <TelemetryCell
                  label="Block Finality"
                  value="3.0s"
                  unit="PoSA"
                  unitTone="accent"
                  className="border-r sm:border-r-0 border-[#131314]/10 dark:border-white/10"
                />
                <TelemetryCell
                  label="Avg Tx Fee"
                  value="~0.001"
                  unit="MSTC"
                />
              </div>

              <div className="hidden lg:flex items-center justify-end px-6 py-2.5 lg:px-10">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#131314]/20 dark:border-white/15 bg-[#131314]/10 dark:bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.02em] text-[#131314] dark:text-white/85 transition-all duration-200 group-hover/stats:border-[#e22b35] group-hover/stats:bg-[#e22b35] group-hover/stats:text-white">
                  <span>mstscan.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/stats:translate-x-0.5 group-hover/stats:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </div>

          <PartnerMarquee />
        </div>

        <LatestUpdateDrawer />
      </div>
    </section>
  );
}
