"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/theme/ThemeProvider";

type IndustryRow = {
  num: string;
  label: string;
  headline: string;
  description: string;
  href: string;
  image: string;
};

const INDUSTRY_ROWS: IndustryRow[] = [
  {
    num: "01",
    label: "Institutions",
    headline: "Tokenized assets with clear, auditable ownership",
    description:
      "Issue compliant real-world assets, fractional property shares, and institutional instruments on a PoSA network with deterministic finality.",
    href: "/enterprise",
    image: "/images/section-enterprise.jpg",
  },
  {
    num: "02",
    label: "Enterprise",
    headline: "Production rails that integrate with existing systems",
    description:
      "Connect supply chains, automate insurance claims, and anchor existing application logic on-chain via WASMify without rebuilding core software.",
    href: "/enterprise",
    image: "/images/section-architecture.jpg",
  },
  {
    num: "03",
    label: "Fintech & AI",
    headline: "Payments and agentic settlement in three seconds",
    description:
      "Power non-custodial atomic swaps with FortunaX, merchant settlement with ChainPay, and ~0.001 MSTC micro-transactions at 4,000+ TPS.",
    href: "/developers",
    image: "/images/section-developers.jpg",
  },
  {
    num: "04",
    label: "Government & Public Sector",
    headline: "Certificates and public records anyone can verify",
    description:
      "Issue tamper-proof academic degrees, licenses, and civic registries that citizens and institutions can verify via QR code in under two seconds.",
    href: "/enterprise",
    image: "/images/section-validators.jpg",
  },
];

export function Industries() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Smooth reveal when section enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Clean scroll-linked card scale (50% -> 100% smoothly across full-screen sticky stage)
  useEffect(() => {
    let rafId = 0;
    let current = 1;
    let target = 1;

    const readProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const totalScrollable = Math.max(0, el.offsetHeight - vh);

      if (window.innerWidth >= 1024 && totalScrollable > 0) {
        // 0 when section top enters middle of viewport -> 1 halfway through sticky travel
        const startTop = vh * 0.55;
        const endTop = -totalScrollable * 0.55;
        const raw = (startTop - rect.top) / (startTop - endTop);
        target = Math.max(0, Math.min(1, raw));
      } else {
        const raw = (vh - rect.top) / (vh * 0.65);
        target = Math.max(0, Math.min(1, raw));
      }
    };

    const tick = () => {
      current += (target - current) * 0.12;
      setScrollProgress(current);
      if (Math.abs(target - current) > 0.0015) {
        rafId = requestAnimationFrame(tick);
      } else {
        setScrollProgress(target);
        rafId = 0;
      }
    };

    const onScroll = () => {
      readProgress();
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    readProgress();
    current = target;
    setScrollProgress(current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Auto-rotate cards smoothly every 4.5s (pauses on hover)
  useEffect(() => {
    if (!inView || isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % INDUSTRY_ROWS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [inView, isHovered]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + INDUSTRY_ROWS.length) % INDUSTRY_ROWS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % INDUSTRY_ROWS.length);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Technology Across Industries"
      className="relative z-30 w-full bg-[#FFFFFF] dark:bg-[#000000] lg:h-[175vh]"
    >
      {/* Feathered Top Curtain Edge for Imperceptible Section Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 -top-44 h-44 z-10"
        style={{
          background: isLight
            ? "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 100%)"
            : "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
        }}
      />

      {/* Sticky Full-Screen Desktop Stage */}
      <div className="lg:sticky lg:top-0 lg:h-screen relative w-full lg:min-h-screen flex flex-col justify-center py-12 sm:py-16 lg:py-8 overflow-hidden">
        {/* Inner Top Edge Seamless Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 z-[1]"
          style={{
            background: isLight
              ? "linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%)"
              : "linear-gradient(180deg, #000000 0%, rgba(0, 0, 0, 0) 100%)",
          }}
        />
        {/* Subtle Split Slate + Crimson Ambient Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 30% at 50% 14%, rgba(148, 163, 184, 0.10) 0%, transparent 72%), radial-gradient(ellipse 68% 48% at 50% 62%, rgba(226, 43, 53, 0.12) 0%, transparent 70%)",
          }}
        />

        {/* Reduced-Visibility Blueprint Cross-Ticks (Slate + Red Ticks) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.36] bg-blueprint-ticks"
          style={{
            maskImage:
              "linear-gradient(180deg, transparent 0%, black 14%, black 86%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, transparent 0%, black 14%, black 86%, transparent 100%)",
          }}
        />

        {/* Film-Grain Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay bg-film-grain"
        />

        <div className="relative z-10 editorial-container flex flex-col gap-6">
          {/* Fast Left-to-Right Faded Reveal Header */}
          <div className="flex flex-col items-center text-center">
            <h2
              aria-label="Technology put to work, across industries."
              className="text-[26px] sm:text-[44px] lg:text-[48px] font-black leading-[1.08] sm:leading-[1.06] tracking-[-0.025em] max-w-3xl transition-[clip-path,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                clipPath: inView ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateX(0)" : "translateX(-16px)",
              }}
            >
              <span className="text-[#131314] dark:text-[#ffffff]">Technology put to work, </span>
              <span className="text-[#e22b35]">across industries.</span>
            </h2>

            <p
              className={`mt-4 text-[14px] sm:text-[15px] leading-[1.65] text-[#4B5563] dark:text-[#9AA3A6] max-w-3xl transition-all duration-500 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] ${inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4 pointer-events-none"
                }`}
            >
              Blockchain has spent years promising what it could do. MST is
              built for what comes after the promise: payments that settle in
              three seconds, certificates anyone can verify, and real-world
              assets with clear ownership. Systems like these need a network
              that stays fast, affordable, and simple as they grow. That is why
              builders and businesses are putting blockchain to work on MST
              Chain.
            </p>
          </div>

          {/* Frosted-Glass 3D Folding Notebook Spread (Smooth Scroll Scale 50% -> 100%) */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="max-w-5xl mx-auto w-full will-change-transform origin-center"
            style={{
              transform: `scale(${0.5 + scrollProgress * 0.5})`,
              opacity: 0.55 + scrollProgress * 0.45,
            }}
          >
            <div
              className="relative w-full rounded-[22px] bg-white/85 dark:bg-[#12141A]/55 backdrop-blur-2xl border border-[#131314]/12 dark:border-white/20 overflow-hidden shadow-[0_24px_70px_rgba(15,23,42,0.12)] dark:shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
              style={{ perspective: "1800px" }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[340px] sm:min-h-[380px] lg:min-h-[410px]">
                {/* Left Glass Notebook Page: Editorial Content + < > Page Controls */}
                <div className="relative p-5 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 sm:gap-8 border-b lg:border-b-0 lg:border-r border-[#131314]/10 dark:border-white/15 bg-[#F8FAFC]/80 dark:bg-white/[0.03] backdrop-blur-xl">
                  {/* Spine Shadow */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-10"
                    style={{
                      background: isLight
                        ? "linear-gradient(270deg, rgba(15,23,42,0.06) 0%, transparent 100%)"
                        : "linear-gradient(270deg, rgba(0,0,0,0.45) 0%, transparent 100%)",
                    }}
                  />

                  <div
                    key={INDUSTRY_ROWS[activeIndex].num}
                    className="flex flex-col gap-4"
                    style={{ animation: "fade-emerge 380ms ease-out both" }}
                  >
                    <span className="inline-flex items-center gap-2 w-fit rounded-full border border-[#131314]/12 dark:border-white/12 bg-white dark:bg-white/[0.04] px-3 py-1 text-[12px] font-medium tracking-[0.01em] text-[#131314] dark:text-white/85">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e22b35]" />
                      {INDUSTRY_ROWS[activeIndex].label}
                    </span>

                    <h3 className="text-[21px] sm:text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#131314] dark:text-[#ffffff]">
                      {INDUSTRY_ROWS[activeIndex].headline}
                    </h3>

                    <p className="text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[#C6CCCD] pt-1 sm:pt-2">
                      {INDUSTRY_ROWS[activeIndex].description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pt-4 sm:pt-5 border-t border-[#131314]/10 dark:border-white/10">
                    <BrandButton
                      href={INDUSTRY_ROWS[activeIndex].href}
                      tone="light"
                      size="compact"
                    >
                      Explore {INDUSTRY_ROWS[activeIndex].label}
                    </BrandButton>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous industry page"
                        className="w-9 h-9 rounded-[9px] border border-[#131314]/15 dark:border-white/15 bg-white dark:bg-white/[0.06] hover:border-[#e22b35] hover:bg-[#e22b35] hover:text-[#ffffff] text-[#131314] dark:text-[#ffffff] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next industry page"
                        className="w-9 h-9 rounded-[9px] border border-[#131314]/15 dark:border-white/15 bg-white dark:bg-white/[0.06] hover:border-[#e22b35] hover:bg-[#e22b35] hover:text-[#ffffff] text-[#131314] dark:text-[#ffffff] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Glass Notebook Page: 3D Folding Pages Around Center Spine */}
                <div
                  className="relative min-h-[220px] sm:min-h-[300px] lg:min-h-[450px] bg-[#0B0C10]/60 overflow-hidden"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {INDUSTRY_ROWS.map((row, idx) => {
                    const isFolded = idx < activeIndex;
                    const isCurrent = idx === activeIndex;
                    const zIndex = INDUSTRY_ROWS.length - idx;

                    return (
                      <div
                        key={row.num}
                        aria-hidden={!isCurrent}
                        className="absolute inset-0 origin-left will-change-transform transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                          zIndex,
                          transform: isFolded
                            ? "rotateY(-118deg)"
                            : "rotateY(0deg)",
                          opacity: isFolded ? 0 : 1,
                          backfaceVisibility: "hidden",
                        }}
                      >
                        <img
                          src={row.image}
                          alt={row.label}
                          className="w-full h-full object-cover object-center"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#090A0D]/90 via-[#090A0D]/25 to-transparent"
                        />
                        {/* Spine Crease Shadow */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-10"
                          style={{
                            background:
                              "linear-gradient(90deg, rgba(0,0,0,0.55) 0%, transparent 100%)",
                          }}
                        />
                        <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center justify-between">
                          <span className="rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium tracking-[0.02em] text-[#ffffff]">
                            {row.label}
                          </span>
                          <div
                            className="flex items-center gap-1.5"
                            aria-label={`Page ${idx + 1} of ${INDUSTRY_ROWS.length}`}
                          >
                            {INDUSTRY_ROWS.map((dotRow, dotIdx) => (
                              <span
                                key={dotRow.num}
                                className={`h-1 rounded-full transition-all duration-300 ${dotIdx === activeIndex
                                    ? "w-6 bg-white"
                                    : "w-2 bg-white/30"
                                  }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Bottom Seamless Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-x-0 bottom-0 h-24 z-10"
          style={{
            background: isLight
              ? "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 100%)"
              : "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
          }}
        />
      </div>
    </section>
  );
}
