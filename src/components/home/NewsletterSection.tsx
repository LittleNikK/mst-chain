"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section
      aria-label="MST Chain Newsletter"
      className="relative z-[35] w-full bg-[#000000] pt-8 pb-8 sm:pt-12 sm:pb-10"
    >
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 sm:gap-8 pb-8 sm:pb-12 border-b border-white/10">
          {/* Left: MST Logo + Tagline */}
          <div className="w-full max-w-[380px]">
            <Link
              href="/"
              aria-label="MST Blockchain Home"
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#E22B35]"
            >
              <img
                src="/images/assets/mst_logo.png"
                alt="MST Chain"
                className="h-12 sm:h-16 w-auto object-contain brightness-125 contrast-110 drop-shadow-[0_0_10px_rgba(226,43,53,0.35)]"
              />
            </Link>
            <p className="mt-3 sm:mt-4 text-[13px] sm:text-[14px] leading-[1.6] text-[#9AA3A6]">
              Enterprise Layer-1 for payments, tokenization, identity, and
              real-world scale.
            </p>
          </div>

          {/* Right: Newsletter Card */}
          <div className="w-full md:max-w-[440px] rounded-[14px] border border-white/10 bg-[#070708] p-4 sm:px-6 sm:py-5">
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#E22B35]">
              NEWSLETTER /
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-3 flex items-center justify-between gap-2.5 sm:gap-3 border-b border-[#E22B35] pb-2.5"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder={
                  submitted
                    ? "Subscribed for ecosystem updates"
                    : "Enter email for ecosystem updates"
                }
                aria-label="Email address for ecosystem updates"
                className="w-full min-w-0 bg-transparent font-mono text-[12px] sm:text-[13px] text-[#F5F5F5] placeholder:text-[#9AA3A6]/65 outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-white/10 text-[#FFFFFF] transition-colors duration-200 hover:bg-[#E22B35] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E22B35]"
              >
                {submitted ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5" />
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
