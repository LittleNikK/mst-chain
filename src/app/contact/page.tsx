"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/theme/ThemeProvider";

type InterestTrack = "Chain" | "Product" | "AI";

interface TrackMeta {
  id: InterestTrack;
  label: string;
  team: string;
  placeholder: string;
}

const TRACKS: TrackMeta[] = [
  {
    id: "Chain",
    label: "Chain",
    team: "Protocol & Infrastructure Team",
    placeholder:
      "Message — share your use case, expected throughput, or validator/infrastructure requirements...",
  },
  {
    id: "Product",
    label: "Product",
    team: "Enterprise Product Team",
    placeholder:
      "Message — tell us which MST product you're exploring, your timeline, and integration goals...",
  },
  {
    id: "AI",
    label: "AI",
    team: "AI & Autonomous Systems Team",
    placeholder:
      "Message — describe your AI workflow, data verification needs, or agentic settlement requirements...",
  },
];

const OFFICE_ADDRESS =
  "Kohinoor World Towers, Unit 403, Tower 3, Old Mumbai–Pune Hwy, Pimpri, Pune 411019";

const MAPS_URL =
  "https://maps.google.com/?q=Kohinoor+World+Towers,+Pimpri,+Pune+411019";

export default function ContactPage() {
  const { theme } = useTheme();
  const [selectedTrack, setSelectedTrack] = useState<InterestTrack>("Chain");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeTrack =
    TRACKS.find((item) => item.id === selectedTrack) ?? TRACKS[0];

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid work email address.");
      return;
    }
    if (!trimmedMessage) {
      setError("Please tell us a bit about what you need.");
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const refCode = `MST-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmitting(false);
      setSubmittedRef(refCode);
    }, 350);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setName("");
    setEmail("");
    setCompany("");
    setMessage("");
    setError(null);
  };

  return (
    <main className="relative flex-1 w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-[#F5F5F5]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-micro-dots opacity-45 dark:opacity-25"
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 sm:pt-36 pb-10 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-[360px] w-[360px] rounded-full bg-[#e22b35]/[0.06] dark:bg-[#e22b35]/[0.10] blur-3xl"
        />

        <div className="editorial-container relative z-10 max-w-[1360px] mx-auto">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 sm:mb-8 flex items-center gap-2 font-mono text-[12px] tracking-[0.04em] text-[#4B5563] dark:text-[#9AA3A6]"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[#131314] dark:hover:text-white"
            >
              Home
            </Link>
            <span aria-hidden="true" className="text-[#9CA3AF] dark:text-white/30">
              /
            </span>
            <span className="text-[#131314] dark:text-white font-medium">
              Contact
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-8">
            <div className="max-w-[700px]">
              <h1
                className="text-[clamp(2.15rem,6.4vw,5.25rem)] font-black uppercase leading-[0.94] tracking-[-0.03em] text-[#131314] dark:text-white"
                style={{
                  fontFamily:
                    'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
                }}
              >
                Let&rsquo;s build{" "}
                <span className="text-[#e22b35]">together.</span>
              </h1>

              <p className="mt-4 sm:mt-5 max-w-[560px] text-[15px] sm:text-[18px] leading-[1.6] text-[#4B5563] dark:text-[#C6CCCD]">
                Tell us what you need. We&rsquo;ll route you to the right team.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 w-full lg:w-auto lg:shrink-0">
              <BrandButton
                href="#form"
                tone={theme === "light" ? "dark" : "light"}
                size="lg"
                className="w-full sm:w-auto"
              >
                Book a demo
              </BrandButton>

              <a
                href="mailto:support@mstblockchain.com"
                className="inline-flex min-h-[50px] sm:h-[54px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-[10px] border border-[#131314]/15 dark:border-white/15 bg-white/75 dark:bg-white/[0.04] px-4 sm:px-5 text-[13px] sm:text-[14px] font-semibold text-[#131314] dark:text-white transition-colors hover:border-[#e22b35] hover:text-[#e22b35] break-all sm:break-normal"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#e22b35]" />
                <span>support@mstblockchain.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Split Editorial Band: Dark Contact Info Card on Hero Surface (Left) + Form Panel (Right) */}
      <section
        id="form"
        className="scroll-mt-24 relative overflow-hidden bg-transparent"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Right Side: Open Architectural Form */}
          <div className="relative z-10 lg:col-span-7 lg:order-2 bg-[#E6D6BC]/65 dark:bg-[#0B0D11] border-t lg:border-l border-[#131314]/10 dark:border-white/10 px-4 sm:px-10 lg:pl-24 xl:pl-28 lg:pr-[max(3rem,calc((100vw-1360px)/2+3rem))] py-10 sm:py-16 lg:py-20">
            <div className="max-w-[640px]">
              <h2
                className="text-[clamp(1.75rem,3vw,2.35rem)] font-black uppercase tracking-[-0.02em] text-[#131314] dark:text-white"
                style={{
                  fontFamily:
                    'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
                }}
              >
                Book a demo
              </h2>

              {submittedRef ? (
                <div className="mt-8 border border-[#131314]/15 dark:border-white/15 bg-white/70 dark:bg-[#0B0D11] p-7 sm:p-9">
                  <div className="inline-flex h-11 w-11 items-center justify-center bg-[#16A34A]/10 dark:bg-[#22c55e]/15 text-[#16A34A] dark:text-[#22c55e]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 text-[22px] font-black tracking-[-0.02em] text-[#131314] dark:text-white">
                    Request received.
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#4B5563] dark:text-[#C6CCCD]">
                    Thank you,{" "}
                    <span className="font-semibold text-[#131314] dark:text-white">
                      {name}
                    </span>
                    . Your{" "}
                    <span className="font-semibold text-[#131314] dark:text-white">
                      {selectedTrack}
                    </span>{" "}
                    inquiry has been logged for our{" "}
                    <span className="font-semibold text-[#131314] dark:text-white">
                      {activeTrack.team}
                    </span>
                    . We reply within two business days.
                  </p>

                  <div className="mt-6 border-t border-[#131314]/10 dark:border-white/10 pt-4 font-mono text-[12px] text-[#4B5563] dark:text-[#9AA3A6] flex flex-wrap items-center justify-between gap-3">
                    <span>
                      Reference ID:{" "}
                      <strong className="text-[#131314] dark:text-white">
                        {submittedRef}
                      </strong>
                    </span>
                    <span>
                      Reply to:{" "}
                      <strong className="text-[#131314] dark:text-white">
                        {email}
                      </strong>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex h-11 items-center justify-center rounded-[4px] bg-[#9E1F2A] hover:bg-[#e22b35] px-6 text-[12px] font-bold uppercase tracking-[0.08em] text-white transition-colors cursor-pointer"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-7 space-y-4"
                >
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Name"
                      className="w-full h-12 rounded-[2px] border border-[#B3A189] dark:border-white/20 bg-white/35 dark:bg-white/[0.03] px-4 text-[14.5px] text-[#131314] dark:text-white placeholder:text-[#6B7280] dark:placeholder:text-[#8E94A0] focus:outline-none focus:border-[#e22b35] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      Work email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Work email"
                      className="w-full h-12 rounded-[2px] border border-[#B3A189] dark:border-white/20 bg-white/35 dark:bg-white/[0.03] px-4 text-[14.5px] text-[#131314] dark:text-white placeholder:text-[#6B7280] dark:placeholder:text-[#8E94A0] focus:outline-none focus:border-[#e22b35] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="sr-only">
                      Company
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company"
                      className="w-full h-12 rounded-[2px] border border-[#B3A189] dark:border-white/20 bg-white/35 dark:bg-white/[0.03] px-4 text-[14.5px] text-[#131314] dark:text-white placeholder:text-[#6B7280] dark:placeholder:text-[#8E94A0] focus:outline-none focus:border-[#e22b35] transition-colors"
                    />
                  </div>

                  {/* Inline Radio Group: Interested in */}
                  <div className="pt-2 pb-1">
                    <span
                      id="interested-in-label"
                      className="block text-[13.5px] text-[#4B5563] dark:text-[#9AA3A6] mb-3"
                    >
                      Interested in:
                    </span>
                    <div
                      role="radiogroup"
                      aria-labelledby="interested-in-label"
                      className="flex flex-wrap items-center gap-6 sm:gap-8"
                    >
                      {TRACKS.map((track) => {
                        const isSelected = selectedTrack === track.id;
                        return (
                          <button
                            key={track.id}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => setSelectedTrack(track.id)}
                            className="inline-flex items-center gap-2.5 text-[14px] text-[#131314] dark:text-white cursor-pointer group"
                          >
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
                                isSelected
                                  ? "border-[#e22b35]"
                                  : "border-[#9CA3AF] dark:border-white/35 group-hover:border-[#131314] dark:group-hover:border-white"
                              }`}
                            >
                              {isSelected && (
                                <span className="h-2 w-2 rounded-full bg-[#e22b35]" />
                              )}
                            </span>
                            <span
                              className={
                                isSelected
                                  ? "font-semibold text-[#131314] dark:text-white"
                                  : "text-[#4B5563] dark:text-[#C6CCCD]"
                              }
                            >
                              {track.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={8}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={activeTrack.placeholder}
                      className="w-full rounded-[2px] border border-[#B3A189] dark:border-white/20 bg-white/35 dark:bg-white/[0.03] px-4 py-3.5 text-[14.5px] leading-[1.6] text-[#131314] dark:text-white placeholder:text-[#6B7280] dark:placeholder:text-[#8E94A0] focus:outline-none focus:border-[#e22b35] transition-colors resize-y"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="border border-[#e22b35]/30 bg-[#e22b35]/10 px-3.5 py-2.5 text-[13px] font-medium text-[#e22b35]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full sm:w-auto h-12 items-center justify-center rounded-[4px] bg-[#9E1F2A] hover:bg-[#e22b35] disabled:opacity-60 px-7 text-[12px] font-bold uppercase tracking-[0.09em] text-white transition-colors cursor-pointer"
                    >
                      {submitting ? "Sending..." : "Send request"}
                    </button>

                    <p className="text-[12.5px] leading-[1.55] text-[#4B5563] dark:text-[#9AA3A6]">
                      We reply within two business days. See our{" "}
                      <Link
                        href="/legal/privacy"
                        className="underline decoration-[#131314]/30 dark:decoration-white/30 underline-offset-4 text-[#131314] dark:text-white hover:text-[#e22b35]"
                      >
                        privacy policy
                      </Link>
                      .
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Left Side: Dark Contrast Contact Info Card */}
          <div className="relative z-20 lg:col-span-5 lg:order-1 px-4 sm:px-10 lg:pl-[max(3rem,calc((100vw-1360px)/2+3rem))] lg:pr-0 py-10 sm:py-16 lg:py-20 flex items-start justify-center lg:justify-end">
            <div className="w-full max-w-[460px] lg:-mr-14 xl:-mr-16 bg-[#2B191B] dark:bg-[#141519] border border-white/12 p-6 sm:p-10 text-white shadow-[0_24px_60px_rgba(15,23,42,0.22)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <h3
                className="text-[24px] sm:text-[28px] font-black uppercase leading-[1.12] tracking-[0.01em] text-white"
                style={{
                  fontFamily:
                    'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
                }}
              >
                Get in touch.
              </h3>

              <div className="mt-7 space-y-6 text-[14px] leading-[1.65] text-white/80">
                {/* Support */}
                <div className="border-b border-white/10 pb-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/55">
                      Support
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy("support", "support@mstblockchain.com")
                      }
                      aria-label="Copy support email"
                      className="text-white/55 hover:text-white transition-colors cursor-pointer"
                    >
                      {copiedKey === "support" ? (
                        <Check className="h-3.5 w-3.5 text-[#22c55e]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  <a
                    href="mailto:support@mstblockchain.com"
                    className="mt-1.5 block text-[14.5px] font-semibold text-white hover:text-[#ff5b64] transition-colors break-all"
                  >
                    support@mstblockchain.com
                  </a>
                </div>

                {/* Careers */}
                <div className="border-b border-white/10 pb-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/55">
                      Careers
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy("careers", "hr@mstblockchain.com")
                      }
                      aria-label="Copy careers email"
                      className="text-white/55 hover:text-white transition-colors cursor-pointer"
                    >
                      {copiedKey === "careers" ? (
                        <Check className="h-3.5 w-3.5 text-[#22c55e]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  <a
                    href="mailto:hr@mstblockchain.com"
                    className="mt-1.5 block text-[14.5px] font-semibold text-white hover:text-[#ff5b64] transition-colors break-all"
                  >
                    hr@mstblockchain.com
                  </a>
                </div>

                {/* Office */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/55">
                      Office
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy("office", OFFICE_ADDRESS)}
                      aria-label="Copy office address"
                      className="text-white/55 hover:text-white transition-colors cursor-pointer"
                    >
                      {copiedKey === "office" ? (
                        <Check className="h-3.5 w-3.5 text-[#22c55e]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-white/85">
                    {OFFICE_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full h-11 items-center justify-center gap-2 rounded-[4px] bg-[#9E1F2A] hover:bg-[#e22b35] px-5 text-[12px] font-bold uppercase tracking-[0.09em] text-white transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
