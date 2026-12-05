"use client";

import React, { useState } from "react";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

export interface FlowStep {
  title?: string;
  body: string;
}

export interface FlowMetric {
  label: string;
  value: string;
  accent?: boolean;
}

interface DualReadingFlowsProps {
  id?: string;
  eyebrow?: string;
  titleLead?: string;
  titleAccent?: string;
  subtitle?: string;
  leftTitle: string;
  leftBadge?: string;
  leftSteps: FlowStep[];
  rightTitle: string;
  rightBadge?: string;
  rightSteps: FlowStep[];
  metrics?: FlowMetric[];
  className?: string;
}

/** Synchronized dual-lane milestone spine for paired issuer and verifier flows. */
export function DualReadingFlows({
  id = "flows",
  eyebrow = "HOW IT WORKS",
  titleLead = "Two sides, ",
  titleAccent = "one trusted record.",
  subtitle,
  leftTitle,
  leftBadge,
  leftSteps,
  rightTitle,
  rightBadge,
  rightSteps,
  metrics,
  className = "",
}: DualReadingFlowsProps) {
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);
  const rowCount = Math.max(leftSteps.length, rightSteps.length);
  const resolvedLeftBadge = leftBadge ?? "Issue";
  const resolvedRightBadge = rightBadge ?? "Verify";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative w-full py-16 sm:py-20 lg:py-24 ${className}`}
    >
      <div className="editorial-container">
        <div className="max-w-2xl mb-10">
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

        {/* Desktop Dual-Lane Headers */}
        <div className="hidden lg:grid lg:grid-cols-11 lg:items-center gap-4 mb-6">
          <div className="lg:col-span-5 flex items-center justify-between gap-3 rounded-[14px] border border-[#131314]/12 dark:border-white/12 bg-white dark:bg-[#0B0D12] px-6 py-4">
            <h3
              className="text-[20px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              {leftTitle}
            </h3>
            <span className="shrink-0 rounded-full bg-[#131314] dark:bg-white px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white dark:text-[#131314]">
              {resolvedLeftBadge}
            </span>
          </div>

          <div className="lg:col-span-1 flex items-center justify-center">
            <span className="h-3 w-3 rotate-45 border border-[#e22b35] bg-[#e22b35]/20" />
          </div>

          <div className="lg:col-span-5 flex items-center justify-between gap-3 rounded-[14px] border border-[#e22b35]/30 bg-white dark:bg-[#0B0D12] px-6 py-4">
            <h3
              className="text-[20px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              {rightTitle}
            </h3>
            <span className="shrink-0 rounded-full bg-[#e22b35]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
              {resolvedRightBadge}
            </span>
          </div>
        </div>

        {/* Mobile Track Titles */}
        <div className="lg:hidden mb-6 flex items-center justify-between gap-3 rounded-[14px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0B0D12] px-5 py-4">
          <h3
            className="text-[16px] sm:text-[17px] font-bold text-[#131314] dark:text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {leftTitle}
          </h3>
          <span className="font-mono text-[11px] font-bold text-[#e22b35]">
            ↔
          </span>
          <h3
            className="text-[16px] sm:text-[17px] font-bold text-[#131314] dark:text-white text-right"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {rightTitle}
          </h3>
        </div>

        {/* Paired Architectural Stage Rows */}
        <div className="relative space-y-4">
          <span
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute left-1/2 top-6 bottom-6 w-px -translate-x-1/2 bg-gradient-to-b from-[#e22b35]/50 via-[#e22b35]/25 to-transparent"
          />

          {Array.from({ length: rowCount }, (_, i) => {
            const leftStep = leftSteps[i];
            const rightStep = rightSteps[i];
            const active = hoveredStage === i;
            const stepNo = String(i + 1).padStart(2, "0");

            return (
              <div
                key={i}
                onMouseEnter={() => setHoveredStage(i)}
                onMouseLeave={() => setHoveredStage(null)}
                className="relative grid grid-cols-1 gap-3 lg:grid-cols-11 lg:items-stretch lg:gap-4"
              >
                {/* Left Lane: Creator / Issuer Step */}
                {leftStep ? (
                  <div
                    className={`lg:col-span-5 relative overflow-hidden rounded-[16px] border p-5 sm:p-6 transition-all duration-250 flex items-center gap-4 ${
                      active
                        ? "border-[#e22b35] bg-white dark:bg-[#0f1219] shadow-[0_12px_32px_rgba(226,43,53,0.12)] dark:shadow-none"
                        : "border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0B0D12]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 bottom-0 w-[3px] transition-colors duration-250 ${
                        active ? "bg-[#e22b35]" : "bg-[#131314]/15 dark:bg-white/15"
                      }`}
                    />
                    <div className="pl-2 min-w-0 flex-1">
                      <div className="lg:hidden mb-1.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#6B7280] dark:text-white/50">
                        {leftTitle} · {stepNo}
                      </div>
                      {leftStep.title && (
                        <p className="text-[14.5px] font-semibold text-[#131314] dark:text-white">
                          {leftStep.title}
                        </p>
                      )}
                      <p
                        className={`text-[14.5px] leading-relaxed transition-colors duration-200 ${
                          leftStep.title ? "mt-1 " : ""
                        }${
                          active
                            ? "font-medium text-[#131314] dark:text-white"
                            : "text-[#4B5563] dark:text-white/70"
                        }`}
                      >
                        {leftStep.body}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="hidden lg:block lg:col-span-5" />
                )}

                {/* Center Spine Checkpoint Node */}
                <div className="hidden lg:flex lg:col-span-1 items-center justify-center relative">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-1/2 h-px transition-colors duration-250 ${
                      active ? "bg-[#e22b35]" : "bg-[#131314]/15 dark:bg-white/15"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 right-0 h-px transition-colors duration-250 ${
                      active ? "bg-[#e22b35]" : "bg-[#131314]/15 dark:bg-white/15"
                    }`}
                  />
                  <span
                    className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-[10px] border font-mono text-[11.5px] font-bold transition-all duration-250 ${
                      active
                        ? "border-[#e22b35] bg-[#e22b35] text-white scale-105 shadow-[0_0_20px_rgba(226,43,53,0.45)]"
                        : "border-[#131314]/15 dark:border-white/15 bg-[#EFEFEE] dark:bg-[#07080b] text-[#131314] dark:text-white"
                    }`}
                  >
                    {stepNo}
                  </span>
                </div>

                {/* Right Lane: User / Verifier Step */}
                {rightStep ? (
                  <div
                    className={`lg:col-span-5 relative overflow-hidden rounded-[16px] border p-5 sm:p-6 transition-all duration-250 flex items-center gap-4 ${
                      active
                        ? "border-[#e22b35] text-white shadow-[0_14px_36px_rgba(226,43,53,0.18)] dark:shadow-none"
                        : "border-[#131314]/10 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#07080b]"
                    }`}
                    style={
                      active
                        ? {
                            background:
                              "linear-gradient(148deg, #1b0509 0%, #3d0711 54%, #7d081e 100%)",
                          }
                        : undefined
                    }
                  >
                    <span
                      aria-hidden="true"
                      className={`hidden lg:block absolute right-0 top-0 bottom-0 w-[3px] transition-colors duration-250 ${
                        active ? "bg-white" : "bg-[#e22b35]/35"
                      }`}
                    />
                    <div className="pr-2 min-w-0 flex-1">
                      <div
                        className={`lg:hidden mb-1.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] ${
                          active ? "text-[#ff9aa2]" : "text-[#e22b35]"
                        }`}
                      >
                        {rightTitle} · {stepNo}
                      </div>
                      {rightStep.title && (
                        <p
                          className={`text-[14.5px] font-semibold ${
                            active ? "text-white" : "text-[#131314] dark:text-white"
                          }`}
                        >
                          {rightStep.title}
                        </p>
                      )}
                      <p
                        className={`text-[14.5px] leading-relaxed transition-colors duration-200 ${
                          rightStep.title ? "mt-1 " : ""
                        }${
                          active
                            ? "font-medium text-white"
                            : "text-[#4B5563] dark:text-white/70"
                        }`}
                      >
                        {rightStep.body}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="hidden lg:block lg:col-span-5" />
                )}
              </div>
            );
          })}
        </div>

        {metrics && metrics.length > 0 && (
          <dl className="mt-8 grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-[18px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0B0D12] divide-[#131314]/10 dark:divide-white/10">
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className={`flex flex-col-reverse gap-1.5 p-5 sm:p-6 ${
                  i % 2 === 1 ? "border-l" : ""
                } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${
                  i === 2 ? "lg:border-l" : ""
                } border-[#131314]/10 dark:border-white/10 ${
                  m.accent ? "bg-[#e22b35]/[0.06]" : ""
                }`}
              >
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6B7280] dark:text-white/50">
                  {m.label}
                </dt>
                <dd
                  className={`text-[24px] sm:text-[30px] font-black tracking-[-0.02em] ${
                    m.accent ? "text-[#e22b35]" : "text-[#131314] dark:text-white"
                  }`}
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
