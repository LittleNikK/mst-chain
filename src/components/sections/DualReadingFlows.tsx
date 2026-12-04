"use client";

import React from "react";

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

function FlowColumn({
  title,
  badge,
  steps,
  side,
}: {
  title: string;
  badge?: string;
  steps: FlowStep[];
  side: "left" | "right";
}) {
  return (
    <div className="rounded-[18px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0B0D12] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#131314]/10 dark:border-white/10 pb-5">
        <h3
          className="text-[19px] sm:text-[21px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          {title}
        </h3>
        <span
          className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
            side === "left"
              ? "bg-[#131314] text-white dark:bg-white dark:text-[#131314]"
              : "bg-[#e22b35]/10 text-[#e22b35]"
          }`}
        >
          {badge ?? (side === "left" ? "Issue" : "Verify")}
        </span>
      </div>

      <ol className="relative mt-6">
        <span
          aria-hidden="true"
          className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-[#e22b35]/60 via-[#e22b35]/25 to-transparent"
        />
        {steps.map((step, i) => (
          <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
            <span
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                i === 0
                  ? "bg-[#e22b35] text-white"
                  : "border border-[#131314]/15 dark:border-white/15 bg-white dark:bg-[#0B0D12] text-[#131314] dark:text-white"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0 pt-1">
              {step.title && (
                <p className="text-[14.5px] font-semibold text-[#131314] dark:text-white">
                  {step.title}
                </p>
              )}
              <p
                className={`text-[14px] leading-relaxed text-[#4B5563] dark:text-white/60 ${
                  step.title ? "mt-1" : ""
                }`}
              >
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Side-by-side issuer and verifier flows with an optional metrics strip. */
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
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative w-full py-16 sm:py-20 lg:py-24 ${className}`}
    >
      <div className="editorial-container">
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

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          <FlowColumn title={leftTitle} badge={leftBadge} steps={leftSteps} side="left" />
          <FlowColumn title={rightTitle} badge={rightBadge} steps={rightSteps} side="right" />
        </div>

        {metrics && metrics.length > 0 && (
          <dl className="mt-5 grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-[18px] border border-[#131314]/10 dark:border-white/10 bg-white dark:bg-[#0B0D12] divide-[#131314]/10 dark:divide-white/10">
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
