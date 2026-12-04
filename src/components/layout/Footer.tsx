"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LIVE_USE_CASES, useCaseHref } from "@/app/usecases/_lib/catalog";

const FOOTER_USE_CASES = ["payments", "tokenization", "digital-asset-exchange", "insurance-automation", "carbon-credit", "charity-donation", "digital-identity"];

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<=>?@";

function ScrambleFooterLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  const [displayText, setDisplayText] = useState(label);
  const [isHovered, setIsHovered] = useState(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const startTime = performance.now();
    const duration = 360; // Smooth 360ms progressive left-to-right ASCII reveal
    let lastTick = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);

      // Throttle glyph churn slightly (~30fps) while keeping reveal buttery smooth
      if (now - lastTick >= 28 || progress === 1) {
        lastTick = now;
        const resolvedCount = Math.floor(progress * label.length);

        const next = label
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < resolvedCount) return char;
            return SCRAMBLE_CHARS[
              Math.floor(Math.random() * SCRAMBLE_CHARS.length)
            ];
          })
          .join("");

        setDisplayText(next);
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplayText(label);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setDisplayText(label);
  };

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`inline-block w-4 h-3 border-l border-b rounded-bl-[2px] -translate-y-[2px] transition-colors duration-300 ${
          isHovered ? "border-[#e22b35]" : "border-[#131314]/20 dark:border-white/20"
        }`}
      />
      <span
        className={`transition-colors duration-300 ${
          isHovered
            ? "text-[#131314] dark:text-[#ffffff]"
            : "text-[#4B5563] dark:text-[#8E94A0]"
        }`}
      >
        {displayText}
      </span>
    </>
  );

  const sharedClass =
    "group inline-flex items-center gap-2 sm:gap-3 font-mono text-[12.5px] sm:text-[15px] leading-snug transition-colors duration-300";

  if (href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={sharedClass}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={sharedClass}
    >
      {content}
    </Link>
  );
}

type FooterColumn = {
  heading: string;
  links: { label: string; href: string }[];
  /** Spans two grid tracks and flows its links into two columns. */
  wide?: boolean;
};

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Solutions",
    links: [
      { label: "Enterprises", href: "/enterprise" },
      { label: "Builders", href: "/builders" },
      { label: "Communities", href: "/communities" },
    ],
  },
  {
    heading: "Use Cases",
    links: LIVE_USE_CASES.filter((u) => FOOTER_USE_CASES.includes(u.slug)).map((u) => ({ label: u.shortLabel, href: useCaseHref(u.slug) })),
  },
  {
    heading: "Build",
    links: [
      { label: "Developer Hub", href: "/developer-hub" },
      { label: "Validators", href: "/validator" },
      { label: "Documentation", href: "https://docs.mstblockchain.com/" },
      { label: "Mainnet", href: "https://mstblockchain.com/portal/tokens-scan" },
      { label: "SARAL Protocol", href: "/protocol#saral" },
      { label: "WASMify", href: "/protocol#wasmify" },
      { label: "FortunX", href: "/protocol#fortunx" },
    ],
  },
  {
    heading: "Ecosystem",
    links: [
      { label: "BridgeKey", href: "https://bridgekey.io/" },
      { label: "MST Buddy", href: "https://buddy.mstblockchain.com/" },
      { label: "ChainPay", href: "https://chainpay.biz/" },
      { label: "ProofEasy", href: "https://proofeasy.io/" },
      { label: "MST DAO", href: "/mst-dao" },
      { label: "Ambassadors", href: "/ambassador" },
      { label: "Grants", href: "/grants" },
      { label: "Events", href: "/All-events" },
    ],
  },
  {
    heading: "About",
    links: [
      { label: "About MST", href: "/about-us" },
      { label: "Blog", href: "/blogs" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms of Use", href: "/legal/terms" },
  { label: "Important Notice", href: "/legal/notice" },
];

export function Footer() {
  return (
    <footer className="relative z-50 bg-[#EFEFEE] dark:bg-[#000000] pt-8 sm:pt-12 pb-0 overflow-hidden border-t border-transparent dark:border-white/10">
      <div className="editorial-container">
        {/* 4 Blueprint Columns with Monospace Slash Headings & └─ Tree Links */}
        <div
          className={`grid grid-flow-row-dense grid-cols-2 ${
            FOOTER_COLUMNS.some((c) => c.wide)
              ? "lg:grid-cols-4 xl:grid-cols-6"
              : "md:grid-cols-3 lg:grid-cols-5"
          } gap-x-3 sm:gap-x-8 gap-y-8 sm:gap-y-10 pt-4 sm:pt-8 pb-8 lg:pl-10 xl:pl-14`}
        >
          {FOOTER_COLUMNS.map((col) => (
            <div
              key={col.heading}
              className={`flex flex-col gap-5 ${col.wide ? "col-span-2" : ""}`}
            >
              <h3 className="font-mono text-[14px] font-semibold uppercase tracking-[0.1em] text-[#131314] dark:text-[#ffffff]">
                {col.heading}/
              </h3>
              <ul
                style={
                  col.wide
                    ? { gridTemplateRows: `repeat(${Math.ceil(col.links.length / 2)}, auto)` }
                    : undefined
                }
                className={
                  col.wide
                    ? "grid grid-flow-col grid-cols-2 gap-x-3 sm:gap-x-8 gap-y-3"
                    : "flex flex-col gap-3"
                }
              >
                {col.links.map((item) => (
                  <li key={item.label}>
                    <ScrambleFooterLink href={item.href} label={item.label} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Icon Squares (Sui-Style Row Above Pillars) */}
        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-6 pb-4">
          <div className="flex items-center gap-2.5 [&_a]:w-8 [&_a]:h-8 [&_a]:rounded-[4px] [&_a]:border [&_a]:border-[#131314]/12 [&_a]:dark:border-white/15 [&_a]:bg-[#E5E4E2] [&_a]:dark:bg-white/[0.06] [&_a]:text-[#4B5563] [&_a]:dark:text-[#9CA3AF] [&_a]:hover:bg-[#e22b35] [&_a]:hover:border-[#e22b35] [&_a]:hover:text-[#ffffff] [&_a]:flex [&_a]:items-center [&_a]:justify-center [&_a]:transition-colors">
            <a
              href="https://x.com/MSTChain"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="w-8 h-8 rounded-[4px] border border-white/15 bg-white/[0.06] text-[#9CA3AF] hover:bg-[#e22b35] hover:border-[#e22b35] hover:text-[#ffffff] flex items-center justify-center transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/mstblockchain/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-[4px] border border-white/15 bg-white/[0.06] text-[#9CA3AF] hover:bg-[#e22b35] hover:border-[#e22b35] hover:text-[#ffffff] flex items-center justify-center transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@MST_Blockchain"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-8 h-8 rounded-[4px] border border-white/15 bg-white/[0.06] text-[#9CA3AF] hover:bg-[#e22b35] hover:border-[#e22b35] hover:text-[#ffffff] flex items-center justify-center transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/mstblockchain/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-[4px] border border-white/15 bg-white/[0.06] text-[#9CA3AF] hover:bg-[#e22b35] hover:border-[#e22b35] hover:text-[#ffffff] flex items-center justify-center transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
              </svg>
            </a>
            <a
              href="https://t.me/mstblockchainchat"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="w-8 h-8 rounded-[4px] border border-white/15 bg-white/[0.06] text-[#9CA3AF] hover:bg-[#e22b35] hover:border-[#e22b35] hover:text-[#ffffff] flex items-center justify-center transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="editorial-container relative z-10">
        {/* Copyright & Legal Links Bar */}
        <div className="pt-4 pb-6 lg:pb-2 border-t border-[#131314]/12 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[12px] sm:text-[12.5px] text-[#4B5563] dark:text-[#717784]">
          <p className="tracking-[0.02em]">
            © 2026 MST Chain. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-2 sm:gap-6">
            {LEGAL_LINKS.map((item) => (
              <ScrambleFooterLink
                key={item.label}
                href={item.href}
                label={item.label}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stepped Crimson Architectural Light Pillars (Brand-Themed Footer Finale) */}
      <div
        aria-hidden="true"
        className="relative w-full h-[120px] sm:h-[160px] lg:h-[205px] mt-2 lg:-mt-2 overflow-hidden select-none pointer-events-none"
      >
        <div className="w-full h-full grid grid-cols-5 sm:grid-cols-7 items-end">
          {[
            { h: "34%", mobileHidden: true, opacity: 0.55 },
            { h: "56%", mobileHidden: false, opacity: 0.72 },
            { h: "76%", mobileHidden: false, opacity: 0.88 },
            { h: "100%", mobileHidden: false, opacity: 1 },
            { h: "76%", mobileHidden: false, opacity: 0.88 },
            { h: "56%", mobileHidden: false, opacity: 0.72 },
            { h: "34%", mobileHidden: true, opacity: 0.55 },
          ].map((pillar, idx) => (
            <div
              key={idx}
              className={`relative h-full items-end ${
                pillar.mobileHidden ? "hidden sm:flex" : "flex"
              }`}
            >
              {/* Dotted Vertical Pillar Frame Extending Upward */}
              <div
                className="w-full border-l border-dotted border-[#131314]/15 dark:border-white/25 last:border-r relative overflow-hidden"
                style={{ height: pillar.h }}
              >
                {/* Crimson Luminous Gradient Rising From Bottom */}
                <div
                  className="absolute inset-0"
                  style={{
                    opacity: pillar.opacity,
                    background:
                      "linear-gradient(180deg, rgba(226, 43, 53, 0) 0%, rgba(165, 18, 28, 0.35) 38%, rgba(226, 43, 53, 0.82) 76%, rgba(255, 195, 198, 0.96) 100%)",
                  }}
                />
                {/* Fine Atmospheric Film Grain */}
                <div className="absolute inset-0 opacity-[0.28] mix-blend-overlay bg-film-grain" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
