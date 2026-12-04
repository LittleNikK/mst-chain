"use client";

import React, { useEffect, useRef, useState } from "react";
import { BrandButton } from "@/components/ui/Button";

const GRID_COLS = 36;
const GRID_ROWS = 18;

interface BoxCell {
  id: number;
  isMosaic: boolean;
  bgClass: string;
}

function buildMosaicBoxes(): BoxCell[] {
  const cells: BoxCell[] = [];
  let id = 0;

  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const seed = Math.sin(col * 127.1 + row * 311.7) * 43758.5453;
      const rand = seed - Math.floor(seed);

      const xProgress = Math.max(
        0,
        (col / Math.max(1, GRID_COLS - 1) - 0.04) / 0.96
      );
      const density = Math.pow(xProgress, 1.2) * 0.92;
      const isMosaic = rand <= density;

      const toneSeed = Math.sin(col * 269.5 + row * 183.3) * 19432.1234;
      const tone = toneSeed - Math.floor(toneSeed);

      let bgClass = "";
      if (isMosaic) {
        if (tone < 0.2) {
          bgClass = "bg-white/55";
        } else if (tone < 0.46) {
          bgClass = "bg-white/42";
        } else if (tone < 0.68) {
          bgClass = "bg-white/30";
        } else if (tone < 0.86) {
          bgClass = "bg-white/22";
        } else {
          bgClass = "bg-white/14";
        }
      }

      cells.push({ id: id++, isMosaic, bgClass });
    }
  }

  return cells;
}

const MOSAIC_BOXES = buildMosaicBoxes();
const ACTIVE_BOX_COUNT = MOSAIC_BOXES.filter((b) => b.isMosaic).length;

type Cta = { label: string; href: string };

interface ReadyToBuildSectionProps {
  headingTop?: string;
  headingBottom?: string;
  description?: string;
  primaryCta?: Cta | null;
  secondaryCta?: Cta | null;
  ariaLabel?: string;
  className?: string;
}

export function ReadyToBuildSection({
  headingTop = "Ready to build",
  headingBottom = "what’s next?",
  description = "Tell us what you want to run on MST, and our team will show you how. EVM-compatible, fast finality, and predictable fees.",
  primaryCta = { label: "Start Building", href: "/developers" },
  secondaryCta = { label: "Talk to Our Team", href: "/enterprise#contact" },
  ariaLabel = "Ready to build on MST Chain",
  className = "",
}: ReadyToBuildSectionProps = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [inView, setInView] = useState(false);

  const physicsRef = useRef({
    mouseX: 0,
    mouseY: 0,
    isHovering: false,
    tx: new Float32Array(ACTIVE_BOX_COUNT),
    ty: new Float32Array(ACTIVE_BOX_COUNT),
    glow: new Float32Array(ACTIVE_BOX_COUNT),
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    const repelRadius = 170;
    const maxPush = 48;

    const tick = () => {
      const card = cardRef.current;
      const p = physicsRef.current;

      if (card) {
        const cardRect = card.getBoundingClientRect();

        for (let i = 0; i < ACTIVE_BOX_COUNT; i++) {
          const el = boxRefs.current[i];
          if (!el) continue;

          let targetX = 0;
          let targetY = 0;
          let targetGlow = 0;

          if (p.isHovering) {
            const rect = el.getBoundingClientRect();
            const restCx = rect.left - cardRect.left + rect.width * 0.5 - p.tx[i];
            const restCy = rect.top - cardRect.top + rect.height * 0.5 - p.ty[i];

            const dx = restCx - p.mouseX;
            const dy = restCy - p.mouseY;
            const dist = Math.hypot(dx, dy);

            if (dist < repelRadius) {
              const strength = Math.pow(1 - dist / repelRadius, 1.35);
              const dirX = dist > 0.5 ? dx / dist : 1;
              const dirY = dist > 0.5 ? dy / dist : 0;
              targetX = dirX * strength * maxPush;
              targetY = dirY * strength * maxPush;
              targetGlow = strength;
            }
          }

          p.tx[i] += (targetX - p.tx[i]) * 0.34;
          p.ty[i] += (targetY - p.ty[i]) * 0.34;
          p.glow[i] += (targetGlow - p.glow[i]) * 0.34;

          if (
            Math.abs(p.tx[i]) < 0.05 &&
            Math.abs(p.ty[i]) < 0.05 &&
            p.glow[i] < 0.02 &&
            !p.isHovering
          ) {
            p.tx[i] = 0;
            p.ty[i] = 0;
            p.glow[i] = 0;
          }

          el.style.transform = `translate3d(${p.tx[i].toFixed(2)}px, ${p.ty[i].toFixed(2)}px, 0)`;

          if (p.glow[i] > 0.02) {
            const g = p.glow[i];
            el.style.filter = `brightness(${(1 + g * 1.6).toFixed(2)})`;
            el.style.backgroundColor = `rgba(255, 255, 255, ${(0.45 + g * 0.55).toFixed(2)})`;
          } else {
            el.style.filter = "";
            el.style.backgroundColor = "";
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    physicsRef.current.mouseX = e.clientX - rect.left;
    physicsRef.current.mouseY = e.clientY - rect.top;
    physicsRef.current.isHovering = true;
  };

  const handleMouseLeave = () => {
    physicsRef.current.isHovering = false;
  };

  let activeIdx = 0;

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel}
      className={`relative z-[35] w-full bg-[#EFEFEE] dark:bg-[#000000] pt-6 pb-10 sm:pt-8 sm:pb-14 lg:pt-8 lg:pb-16 overflow-x-clip ${className}`}
    >
      {/* Subtle Ambient Crimson Halo Behind Card in Light Mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none dark:hidden absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 70% at 50% 50%, rgba(226, 43, 53, 0.09) 0%, rgba(15, 23, 42, 0.03) 45%, transparent 78%)",
        }}
      />

      {/* Architectural Micro-Dots Backdrop With Radial Gradient Mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-micro-dots opacity-85 dark:opacity-35"
        style={{
          maskImage:
            "radial-gradient(ellipse 82% 88% at 50% 50%, black 42%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 82% 88% at 50% 50%, black 42%, transparent 100%)",
        }}
      />

      <div className="editorial-container relative z-10">
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`relative overflow-hidden rounded-[20px] border border-white/10 px-5 py-9 sm:px-12 sm:py-14 lg:px-16 lg:py-16 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
          style={{
            background:
              "linear-gradient(105deg, #A3141C 0%, #C81E28 42%, #E22B35 100%)",
          }}
        >
          {/* Subtle Top-Left Depth Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 85% at 12% 30%, rgba(105, 8, 14, 0.34) 0%, transparent 70%)",
            }}
          />

          {/* Right-Side Repelling Small Mosaic Boxes */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-y-0 right-0 w-[68%] sm:w-[58%] lg:w-[54%] grid opacity-50 sm:opacity-80 lg:opacity-100"
            style={{
              gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
            }}
          >
            {MOSAIC_BOXES.map((cell) => {
              if (!cell.isMosaic) {
                return <div key={cell.id} />;
              }
              const refIndex = activeIdx++;
              return (
                <div
                  key={cell.id}
                  ref={(el) => {
                    boxRefs.current[refIndex] = el;
                  }}
                  className={`w-full h-full will-change-transform ${cell.bgClass}`}
                />
              );
            })}
          </div>

          {/* Left Content */}
          <div className="relative z-10 w-full max-w-[540px]">
            <h2
              className="text-[28px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.02em] text-[#FFFFFF]"
              style={{
                fontFamily:
                  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
              }}
            >
              <span className="block font-black">{headingTop}</span>
              <span className="block font-normal text-[#FFFFFF]/95">
                {headingBottom}
              </span>
            </h2>

            <p className="mt-3 sm:mt-4 max-w-[460px] text-[13.5px] sm:text-[15px] leading-[1.55] text-[#FFFFFF]/85">
              {description}
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              {primaryCta && (
                <BrandButton
                  href={primaryCta.href}
                  external={primaryCta.href.startsWith("http")}
                  tone="light"
                  size="default"
                  className="w-full max-w-[260px] sm:w-auto sm:max-w-none"
                >
                  {primaryCta.label}
                </BrandButton>
              )}
              {secondaryCta && (
                <BrandButton
                  href={secondaryCta.href}
                  external={secondaryCta.href.startsWith("http")}
                  tone="dark"
                  size="default"
                  className="w-full max-w-[260px] sm:w-auto sm:max-w-none"
                >
                  {secondaryCta.label}
                </BrandButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
