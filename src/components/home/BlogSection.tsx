"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Newspaper,
  Cpu,
  Smartphone,
  ShieldCheck,
} from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";

export interface HomeBlogPost {
  id: string | number;
  title: string;
  category: string;
  description: string;
  image: string;
  /** Article URL — defaults to the blog index. */
  href?: string;
}

/** Placeholder cards, shown only if the CMS returns no posts. */
const BLOGS: HomeBlogPost[] = [
  {
    id: 1,
    title: "Scaling PoSA Past 4,000+ TPS",
    category: "News",
    description:
      "Parlia consensus optimizations deliver three-second block finality and predictable fees for production enterprise rails.",
    image: "/images/section-architecture.jpg",
  },
  {
    id: 2,
    title: "Inside WASMify: EVM + WebAssembly",
    category: "Engineering Blog",
    description:
      "How teams anchor off-chain business computation onto MST Chain using Hardhat, Remix, MetaMask, and Truffle.",
    image: "/images/section-developers.jpg",
  },
  {
    id: 3,
    title: "SARAL SDK: Zero-Seed Onboarding",
    category: "Product Blog",
    description:
      "Why mobile-number and social login onboarding removes wallet friction and unlocks mainstream consumer adoption.",
    image: "/images/section-enterprise.jpg",
  },
  {
    id: 4,
    title: "MST Validator Fellowship",
    category: "Community",
    description:
      "Participate in community-driven chain infrastructure and learn about validator operations.",
    image: "/images/section-validators.jpg",
  },
  {
    id: 5,
    title: "MST Scan: Real-Time Contract Auditing",
    category: "News",
    description:
      "Blockscout-powered explorer brings instant source-code verification and live validator telemetry across Mainnet.",
    image: "/images/resource-hub-burst.jpg",
  },
  {
    id: 6,
    title: "Fractional Validators on PoSA",
    category: "Engineering Blog",
    description:
      "Lowering infrastructure barriers so community participants share validation rewards without dedicated servers.",
    image: "/images/hero-alpenglow.jpg",
  },
  {
    id: 7,
    title: "Sub-2s On-Chain QR Credentials",
    category: "Product Blog",
    description:
      "How ProofEasy enables universities and issuers to verify tamper-proof certificates in under two seconds.",
    image: "/images/hero-dawn-summit.jpg",
  },
  {
    id: 8,
    title: "MST Builder Grants & Hackathons",
    category: "Community",
    description:
      "Funding, technical mentorship, and mainnet deployment support for teams shipping RWA and DeFi rails.",
    image: "/images/hero-mountains.jpg",
  },
];

function categoryIcon(category: string) {
  const c = category.toLowerCase();
  if (/news|community|event|partner|hackathon|buildathon/.test(c)) return Newspaper;
  if (/develop|engineer|smart contract|docs|reference|technical/.test(c)) return Cpu;
  if (/product|update|upgrade|report|roadmap/.test(c)) return Smartphone;
  return ShieldCheck;
}

export function BlogSection({ posts }: { posts?: HomeBlogPost[] }) {
  const blogs = posts && posts.length > 0 ? posts : BLOGS;
  const blogCount = blogs.length;
  const { theme } = useTheme();
  const isLight = theme === "light";
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollRunway, setScrollRunway] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const getMetrics = () => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!section || !viewport || !track) {
        return { maxTranslate: 0, runway: 0 };
      }

      const maxTranslate = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const runway = maxTranslate > 0 ? Math.max(Math.round(maxTranslate * 1.6), 360) : 0;
      return { maxTranslate, runway };
    };

    const syncTransform = () => {
      rafId = 0;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const { maxTranslate } = getMetrics();
      const totalScrollable = Math.max(0, section.offsetHeight - window.innerHeight);

      if (maxTranslate <= 0 || totalScrollable <= 0) {
        track.style.transform = "translate3d(0px, 0px, 0px)";
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrolled = Math.min(totalScrollable, Math.max(0, -rect.top));
      const progress = scrolled / totalScrollable;
      const translateX = progress * maxTranslate;

      track.style.transform = `translate3d(-${translateX.toFixed(2)}px, 0px, 0px)`;

      const nextIndex = Math.min(
        blogCount - 1,
        Math.max(0, Math.round(progress * (blogCount - 1)))
      );
      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    const updateLayout = () => {
      const { runway } = getMetrics();
      setScrollRunway((prev) => (prev === runway ? prev : runway));
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncTransform);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncTransform);
      }
    };

    updateLayout();

    const resizeObserver = new ResizeObserver(updateLayout);
    if (viewportRef.current) resizeObserver.observe(viewportRef.current);
    if (trackRef.current) resizeObserver.observe(trackRef.current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateLayout);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateLayout);
    };
  }, [blogCount]);

  const scrollToIndex = (index: number) => {
    const clampedIndex = Math.min(blogCount - 1, Math.max(0, index));
    activeIndexRef.current = clampedIndex;
    setActiveIndex(clampedIndex);

    const section = sectionRef.current;
    if (!section) return;

    const totalScrollable = Math.max(0, section.offsetHeight - window.innerHeight);
    if (totalScrollable <= 0) return;

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const targetProgress =
      blogCount > 1 ? clampedIndex / (blogCount - 1) : 0;

    window.scrollTo({
      top: sectionTop + targetProgress * totalScrollable,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Blog & Community"
      className="relative w-full overflow-x-clip bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-white lg:-mt-[max(0px,calc((100vh-600px)/2))]"
      style={{
        minHeight: scrollRunway > 0 ? `calc(100vh + ${scrollRunway}px)` : undefined,
      }}
    >
      <div className="sticky top-0 flex min-h-screen flex-col justify-center overflow-hidden px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
        {/* Horizontal Background Ruled Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background: isLight
              ? "repeating-linear-gradient(to bottom, transparent 0px, transparent 78px, rgba(15,23,42,0.06) 79px, transparent 80px)"
              : "repeating-linear-gradient(to bottom, transparent 0px, transparent 78px, rgba(255,255,255,0.045) 79px, transparent 80px)",
          }}
        />

        {/* Dotted Radial Concentric Circle Pattern (Top Right) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 360"
          className="pointer-events-none absolute -top-24 right-[4%] z-0 h-[340px] w-[340px] opacity-40"
        >
          {[42, 66, 90, 114, 138, 162].map((r) => (
            <circle
              key={r}
              cx="180"
              cy="180"
              r={r}
              fill="none"
              stroke={isLight ? "rgba(15,23,42,0.16)" : "rgba(255,255,255,0.28)"}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeDasharray="1.5 9"
            />
          ))}
        </svg>

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px]">
          {/* Top Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-5">
            <h2 className="m-0 text-[clamp(26px,3.6vw,52px)] font-black uppercase leading-none tracking-[-0.02em] text-[#131314] dark:text-white">
              BLOG &amp; <span className="text-[#e22b35]">COMMUNITY</span>
            </h2>

            <Link
              href="/blogs"
              className="inline-flex cursor-pointer items-center gap-4 rounded-[12px] border border-[#E5E7EB] dark:border-transparent bg-white pl-5 pr-1.5 py-1.5 text-[14px] font-medium text-[#131314] dark:text-[#111] shadow-[0_2px_10px_rgba(15,23,42,0.06)] dark:shadow-none transition-opacity hover:opacity-90"
            >
              <span>View All</span>
              <span className="grid h-[38px] w-[38px] place-items-center rounded-[9px] bg-[#e52b3c] text-white">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>

          {/* Horizontal Controls Row */}
          <div className="mt-6 mb-4 flex items-center justify-end gap-2.5">
            <button
              type="button"
              aria-label="Previous blog card"
              onClick={() => scrollToIndex(activeIndex - 1)}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-[10px] border border-[#E5E7EB] dark:border-[#2d3039] bg-white dark:bg-[#13151b] text-[#4B5563] dark:text-[#9ea2ac] transition-colors hover:border-[#131314]/30 dark:hover:border-[#555b69] hover:text-[#131314] dark:hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Next blog card"
              onClick={() => scrollToIndex(activeIndex + 1)}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-[10px] border border-[#E5E7EB] dark:border-[#2d3039] bg-white dark:bg-[#13151b] text-[#131314] dark:text-white transition-colors hover:border-[#131314]/30 dark:hover:border-[#555b69]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Main Split Layout: Left Subtitle + Right Single-Row Horizontal Track */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
            {/* Left Description Column */}
            <div className="shrink-0 lg:w-[240px] xl:w-[260px]">
              <p className="m-0 text-[13.5px] leading-[1.7] text-[#4B5563] dark:text-[#a3a5ad]">
                News, Technical Deep-Dives,
                <br />
                Grants, And Community Updates
                <br />
                From MST Chain.
              </p>
            </div>

            {/* Right Single-Line Horizontal Cards Driven by Vertical Page Scroll */}
            <div className="min-w-0 flex-1">
              <div ref={viewportRef} className="w-full overflow-hidden">
                <div
                  ref={trackRef}
                  className="flex flex-nowrap gap-4 will-change-transform"
                >
                  {blogs.map((blog, index) => {
                    const isFocused = activeIndex === index;
                    const CategoryIcon = categoryIcon(blog.category);

                    return (
                      <article
                        key={blog.id}
                        className="blog-card w-[250px] shrink-0 sm:w-[265px]"
                      >
                        <Link
                          href={blog.href ?? "/blogs"}
                          className={`group relative flex h-full min-h-[355px] flex-col overflow-hidden rounded-[18px] border bg-white dark:bg-[linear-gradient(155deg,#171a23_0%,#101218_100%)] p-4 transition-colors duration-300 hover:border-[#e52b3c]/45 shadow-[0_10px_30px_rgba(15,23,42,0.05)] dark:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e22b35] ${
                            isFocused
                              ? "border-[#D1D5DB] dark:border-[#464b59]"
                              : "border-[#EFEFEF] dark:border-[#2c303a]"
                          }`}
                        >
                          {/* Crimson bottom glow on hover */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                            style={{
                              background:
                                "linear-gradient(180deg, rgba(16, 18, 24, 0) 32%, rgba(118, 22, 32, 0.38) 64%, rgba(168, 28, 38, 0.84) 100%)",
                            }}
                          />

                          {/* Image visible on ALL cards */}
                          <div className="relative z-10 h-[134px] w-full shrink-0 overflow-hidden rounded-[12px] bg-[#131314]">
                            {blog.image && (
                              <img
                                src={blog.image}
                                alt=""
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            )}

                            {/* Top-Left Category Icon Badge */}
                            <div className="absolute top-2.5 left-2.5 z-10 w-8 h-8 rounded-[8px] bg-[#131314]/85 backdrop-blur-md border border-white/10 text-white flex items-center justify-center">
                              <CategoryIcon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                            </div>
                          </div>

                          {/* Title */}
                          <h3 className="relative z-10 m-0 mt-4 text-[15.5px] font-semibold leading-[1.32] text-[#131314] dark:text-white line-clamp-3 transition-colors duration-300 group-hover:text-white">
                            {blog.title}
                          </h3>

                          {/* Divider + Category & Description */}
                          <div className="relative z-10 mt-auto pt-5 pb-1">
                            <div className="mb-3 h-[1px] w-5 bg-[#131314] dark:bg-[#5e6470] transition-colors duration-300 group-hover:bg-white/45" />

                            <p className="m-0 text-[12.5px] leading-[1.58] text-[#4B5563] dark:text-[#9ea2ac] line-clamp-3 transition-colors duration-300 group-hover:text-white/90">
                              <span className="font-medium text-[#131314] dark:text-[#d8dae0] transition-colors duration-300 group-hover:text-white">
                                {blog.category}
                              </span>
                              {" · "}
                              {blog.description}
                            </p>
                          </div>
                        </Link>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Right Pagination Bars */}
              <div className="mt-5 flex items-center justify-end gap-2.5">
                {blogs.map((blog, index) => (
                  <button
                    key={blog.id}
                    type="button"
                    aria-label={`Scroll to ${blog.title}`}
                    onClick={() => scrollToIndex(index)}
                    className={`h-[3px] cursor-pointer border-0 transition-all duration-300 ${
                      activeIndex === index
                        ? "w-11 bg-[#e52b3c]"
                        : "w-5 bg-[#D1D5DB] dark:bg-[#383b45] hover:bg-[#9CA3AF] dark:hover:bg-[#555b69]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
