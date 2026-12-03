"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface PolicySection {
  id: string;
  num: string;
  title: string;
  statement: string;
  scope: string;
  detailLabel: string;
  detailValue: string;
}

const SECTIONS: PolicySection[] = [
  {
    id: "s0",
    num: "01",
    title: "What we collect",
    statement: "Contact details you submit and basic usage data.",
    scope: "Direct input & minimal technical telemetry",
    detailLabel: "Data categories",
    detailValue: "Submitted contact fields; basic site usage metrics",
  },
  {
    id: "s1",
    num: "02",
    title: "How we use it",
    statement: "To reply, send updates you opted into and improve the site.",
    scope: "Communication, opt-in updates & reliability",
    detailLabel: "Processing basis",
    detailValue: "Direct inquiries, explicit opt-ins, site maintenance",
  },
  {
    id: "s2",
    num: "03",
    title: "Sharing",
    statement: "We do not sell personal data.",
    scope: "Zero commercial data brokerage",
    detailLabel: "Third-party policy",
    detailValue: "No sale of personal information",
  },
  {
    id: "s3",
    num: "04",
    title: "Your rights",
    statement: "Access, correction and deletion on request.",
    scope: "User control over submitted records",
    detailLabel: "Available actions",
    detailValue: "Request copy, amendment, or erasure",
  },
  {
    id: "s4",
    num: "05",
    title: "Contact",
    statement: "support@mstblockchain.com",
    scope: "Direct privacy & data-request channel",
    detailLabel: "Controller",
    detailValue: "Masterstroke Technosoft Pvt. Ltd.",
  },
];

export default function PrivacyPolicyPage() {
  const [activeId, setActiveId] = useState("s0");

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="flex-1 bg-[#050507] text-[#F5F5F5] pt-28 pb-28">
      {/* Top Editorial Document Header */}
      <header className="border-b border-white/15">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 pb-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            {/* Left Metadata Block */}
            <div className="lg:col-span-4 flex flex-col gap-3 text-[11px] font-mono uppercase tracking-[0.12em] text-[#8E959E]">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span>Document</span>
                <span className="text-white">MST-PRIVACY</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span>Review status</span>
                <span className="text-[#e22b35]">[confirm — legal review]</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span>Last updated</span>
                <span className="text-white">[DD-MM-YYYY]</span>
              </div>
            </div>

            {/* Right Title & Draft Notice */}
            <div className="lg:col-span-8 lg:pl-12">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#8E959E]">
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span>/</span>
                <span>Legal</span>
                <span>/</span>
                <span className="text-[#e22b35]">Privacy policy</span>
              </div>

              <h1 className="mt-5 text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
                Privacy policy
              </h1>

              <div className="mt-7 border-l-2 border-[#e22b35] pl-4 text-[13px] leading-[1.6] text-[#C6CCCD]">
                <span className="font-mono text-[#FBBF24]">
                  [confirm — legal review]
                </span>{" "}
                Draft structure only. Final text must come from MST&rsquo;s legal
                team. Last updated:{" "}
                <span className="font-mono text-white">[DD-MM-YYYY]</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Two-Column Legal Ledger */}
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Sticky Index Rail */}
          <aside
            aria-label="Privacy policy sections"
            className="lg:col-span-4 py-10 lg:py-14 lg:pr-10"
          >
            <div className="lg:sticky lg:top-28">
              <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#6B7280] mb-4">
                Contents
              </p>

              <nav className="border-t border-white/10">
                {SECTIONS.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={() => setActiveId(section.id)}
                      className={`group flex items-center justify-between border-b border-white/10 py-3.5 text-[13.5px] transition-colors ${
                        isActive
                          ? "text-white font-semibold"
                          : "text-[#8E959E] hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span
                          className={`font-mono text-[11px] transition-colors ${
                            isActive
                              ? "text-[#e22b35]"
                              : "text-[#525860] group-hover:text-[#8E959E]"
                          }`}
                        >
                          {section.num}
                        </span>
                        <span>{section.title}</span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`h-[1px] transition-all duration-200 ${
                          isActive
                            ? "w-5 bg-[#e22b35]"
                            : "w-0 bg-white/40 group-hover:w-3"
                        }`}
                      />
                    </a>
                  );
                })}
              </nav>

              <div className="mt-10 pt-6 border-t border-white/10 text-[12px] leading-[1.65] text-[#6B7280]">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E959E] mb-2">
                  Inquiries
                </p>
                <a
                  href="mailto:support@mstblockchain.com"
                  className="text-[#C6CCCD] underline underline-offset-4 decoration-white/25 hover:text-white hover:decoration-[#e22b35] transition-colors"
                >
                  support@mstblockchain.com
                </a>
              </div>
            </div>
          </aside>

          {/* Right Clause Specification Column */}
          <div className="lg:col-span-8 lg:border-l lg:border-white/10 lg:pl-12 py-10 lg:py-14">
            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {SECTIONS.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-title`}
                  className="scroll-mt-28 py-12 first:pt-10 last:pb-10"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
                    {/* Clause Number */}
                    <div className="sm:col-span-2">
                      <span className="font-mono text-[12px] tracking-[0.14em] text-[#e22b35]">
                        § {section.num}
                      </span>
                    </div>

                    {/* Clause Body */}
                    <div className="sm:col-span-10">
                      <h2
                        id={`${section.id}-title`}
                        className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-white"
                      >
                        {section.title}
                      </h2>

                      {section.id === "s4" ? (
                        <p className="mt-4 text-[17px] sm:text-[19px] leading-[1.6] text-[#E5E7EB]">
                          <a
                            href="mailto:support@mstblockchain.com"
                            className="underline underline-offset-4 decoration-[#e22b35] hover:text-[#e22b35] transition-colors"
                          >
                            {section.statement}
                          </a>
                        </p>
                      ) : (
                        <p className="mt-4 text-[17px] sm:text-[19px] leading-[1.6] text-[#E5E7EB]">
                          {section.statement}
                        </p>
                      )}

                      {/* Structured Reference Row */}
                      <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-white/10 pt-4 text-[12px] sm:grid-cols-2">
                        <div>
                          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
                            Scope
                          </dt>
                          <dd className="mt-1 text-[#9AA3A6]">
                            {section.scope}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
                            {section.detailLabel}
                          </dt>
                          <dd className="mt-1 text-[#9AA3A6]">
                            {section.detailValue}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
