"use client";

import React, { useState } from "react";
import Link from "next/link";

interface TermClause {
  id: string;
  article: string;
  num: string;
  title: string;
  body: string;
  note: string;
}

const CLAUSES: TermClause[] = [
  {
    id: "s0",
    article: "ARTICLE I",
    num: "01",
    title: "Acceptance",
    body: "Using this site means you accept these terms.",
    note: "Applies immediately upon accessing or browsing any page on this domain.",
  },
  {
    id: "s1",
    article: "ARTICLE II",
    num: "02",
    title: "Use of the site",
    body: "Do not misuse the site or interfere with its operation.",
    note: "Automated disruption, unauthorized probing, or service interference is prohibited.",
  },
  {
    id: "s2",
    article: "ARTICLE III",
    num: "03",
    title: "Intellectual property",
    body: "Content and marks belong to MST unless stated.",
    note: "Trademarks, visual assets, and copy remain the property of Masterstroke Technosoft Pvt. Ltd.",
  },
  {
    id: "s3",
    article: "ARTICLE IV",
    num: "04",
    title: "Disclaimers",
    body: "The site is provided as is.",
    note: "No express or implied warranties regarding uninterrupted availability or completeness.",
  },
  {
    id: "s4",
    article: "ARTICLE V",
    num: "05",
    title: "Governing law",
    body: "Laws of India; courts of Pune [confirm].",
    note: "Subject to the jurisdiction of competent courts in Pune, Maharashtra, India.",
  },
];

export default function TermsConditionPage() {
  const [selectedId, setSelectedId] = useState<string>("s0");

  return (
    <main className="flex-1 bg-[#08090B] text-[#F2F2F3] pt-28 pb-24">
      <div className="mx-auto max-w-[920px] px-6 sm:px-10">
        {/* Top Masthead Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-white/15 py-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#8A919A]">
          <span>Masterstroke Technosoft Pvt. Ltd., Pune, India.</span>
          <span>Last updated: [DD-MM-YYYY]</span>
        </div>

        {/* Broadsheet Title Block */}
        <header className="pt-10 pb-8">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#8A919A]">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#e22b35]">Legal</span>
          </div>

          <h1 className="mt-4 text-[clamp(2.6rem,6vw,4.75rem)] font-bold leading-[1.0] tracking-[-0.035em] text-white">
            Terms of use
          </h1>

          {/* Draft Structure Notice */}
          <div className="mt-8 border border-white/15 bg-[#0D0E12] px-5 py-4 text-[13px] leading-[1.6] text-[#C6CCCD]">
            <span className="mr-2 font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#FBBF24]">
              [confirm — legal review]
            </span>
            Draft structure only. Final text must come from MST&rsquo;s legal
            team. Last updated:{" "}
            <span className="font-mono text-white">[DD-MM-YYYY]</span>
          </div>
        </header>

        {/* Horizontal 5-Clause Index Bar */}
        <nav
          aria-label="Terms of use sections"
          className="grid grid-cols-2 sm:grid-cols-5 border-y border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15"
        >
          {CLAUSES.map((clause) => {
            const active = selectedId === clause.id;
            return (
              <a
                key={clause.id}
                href={`#${clause.id}`}
                onClick={() => setSelectedId(clause.id)}
                className={`relative px-3.5 py-3.5 transition-colors ${
                  active
                    ? "bg-white/[0.04] text-white"
                    : "text-[#8A919A] hover:bg-white/[0.02] hover:text-white"
                }`}
              >
                <span className="block font-mono text-[10px] tracking-[0.14em] text-[#6B7280]">
                  {clause.num}
                </span>
                <span className="mt-1 block text-[12.5px] font-medium leading-snug">
                  {clause.title}
                </span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#e22b35]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Continuous Print-Style Legal Schedule */}
        <div className="divide-y divide-white/15">
          {CLAUSES.map((clause) => (
            <section
              key={clause.id}
              id={clause.id}
              aria-labelledby={`${clause.id}-heading`}
              className="scroll-mt-28 py-12"
            >
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-[#6B7280]">
                <span className="text-[#e22b35]">{clause.article}</span>
                <span>#{clause.id}</span>
              </div>

              <h2
                id={`${clause.id}-heading`}
                className="mt-3 text-[14px] font-mono uppercase tracking-[0.1em] text-[#9AA3A6]"
              >
                {clause.title}
              </h2>

              <p className="mt-4 text-[22px] sm:text-[28px] font-medium leading-[1.3] tracking-[-0.02em] text-white">
                {clause.body}
              </p>

              <p className="mt-5 border-l border-[#e22b35] pl-4 text-[13px] leading-[1.6] text-[#8A919A]">
                {clause.note}
              </p>
            </section>
          ))}
        </div>

        {/* Document Sign-Off Bar */}
        <footer className="mt-4 flex flex-col gap-6 border-t-2 border-white/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-[12.5px] leading-[1.6] text-[#8A919A]">
            <p className="font-medium text-white">
              Masterstroke Technosoft Pvt. Ltd., Pune, India.
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-[#6B7280]">
              [confirm — legal review] · Last updated: [DD-MM-YYYY]
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[12.5px]">
            <button
              type="button"
              onClick={() => window.print()}
              className="cursor-pointer border border-white/20 px-4 py-2 font-mono text-[11.5px] uppercase tracking-[0.1em] text-[#E5E7EB] transition-colors hover:border-white/50 hover:text-white"
            >
              Print terms
            </button>

            <Link
              href="/privacy-policy"
              className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-[#e22b35] underline underline-offset-4 hover:text-white transition-colors"
            >
              Privacy policy →
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
