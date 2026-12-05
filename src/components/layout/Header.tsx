"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/theme/ThemeProvider";
import {
  USE_CASE_GROUPS,
  USECASES_BASE_PATH,
  useCaseHref,
  useCasesInGroup,
} from "@/app/usecases/_lib/catalog";

type MegaLink = {
  label: string;
  description: string;
  href: string;
  external?: boolean;
};

type MegaColumn = {
  heading: string;
  items: MegaLink[];
  /** Long lists (use cases) render tighter so the panel stays short. */
  compact?: boolean;
  /** Spans two column slots and scrolls inside the panel's fixed height. */
  scroll?: boolean;
};

type NavSection = {
  label: string;
  featured: {
    tag: string;
    title: string;
    image: string;
    href: string;
  };
  columns: MegaColumn[];
};

const NAV_SECTIONS: NavSection[] = [
  {
    label: "Solution",
    featured: {
      tag: "Solutions",
      title: "Enterprise-grade Layer-1 rails built for real-world scale.",
      image: "/images/navbar/Solution_section_img.png",
      href: "/enterprise",
    },
    columns: [
      {
        heading: "For",
        items: [
          {
            label: "Enterprises",
            description: "Production Layer-1 rails with predictable fees",
            href: "/enterprise",
          },
          {
            label: "Builders",
            description: "EVM + WASMify smart contract infrastructure",
            href: "/builders",
          },
          {
            label: "Communities",
            description: "Fractional validator ownership & governance",
            href: "/communities",
          },
        ],
      },
      {
        heading: "Use Cases",
        compact: true,
        scroll: true,
        items: USE_CASE_GROUPS.flatMap((group) => useCasesInGroup(group.id)).map((u) => ({
          label: u.label,
          description: u.summary,
          href: useCaseHref(u.slug),
        })),
      },
    ],
  },
  {
    label: "Build",
    featured: {
      tag: "Build",
      title: "Deploy with EVM tooling, WASMify, and SARAL.",
      image: "/images/navbar/Build_section_img.jpg",
      href: "/developer-hub",
    },
    columns: [
      {
        heading: "Developer Core",
        items: [
          {
            label: "Developer Hub",
            description: "RPC endpoints, tooling, and quickstarts",
            href: "/developer-hub",
          },
          {
            label: "Validators",
            description: "Fractional nodes & PoSA participation",
            href: "/validator",
          },
          {
            label: "Documentation",
            description: "Architecture specs & deployment guides",
            href: "https://docs.mstblockchain.com/",
            external: true,
          },
        ],
      },
      {
        heading: "Networks",
        items: [
          {
            label: "Mainnet",
            description: "Live PoSA production network",
            href: "https://mstblockchain.com/portal/tokens-scan",
            external: true,
          },
        ],
      },
      {
        heading: "Protocol Stack",
        items: [
          {
            label: "SARAL Protocol",
            description: "Streamlined enterprise deployment workflow",
            href: "/protocol#saral",
          },
          {
            label: "WASMify",
            description: "WebAssembly runtime alongside EVM",
            href: "/protocol#wasmify",
          },
          {
            label: "FortunX",
            description: "Non-custodial atomic swap settlement",
            href: "/protocol#fortunx",
          },
        ],
      },
    ],
  },
  {
    label: "Ecosystem",
    featured: {
      tag: "Ecosystem",
      title: "Explore live dApps, validators, and builder grants.",
      image: "/images/navbar/Ecosystem_section_img.png",
      href: "/mst-dao",
    },
    columns: [
      {
        heading: "Products & dApps",
        items: [
          {
            label: "BridgeKey",
            description: "Cross-chain asset & identity bridge",
            href: "https://bridgekey.io/",
          },
          {
            label: "MST Buddy",
            description: "Developer & wallet companion",
            href: "https://buddy.mstblockchain.com/",
          },
          {
            label: "ChainPay",
            description: "Merchant & enterprise settlement",
            href: "https://chainpay.biz/",
          },
          {
            label: "ProofEasy",
            description: "Instant verifiable credentials",
            href: "https://proofeasy.io/",
          },
        ],
      },
      {
        heading: "Community",
        items: [
          {
            label: "MST DAO",
            description: "On-chain stake-backed governance",
            href: "/mst-dao",
          },
          {
            label: "Ambassadors",
            description: "Regional builders & ecosystem leads",
            href: "/",
          },
          {
            label: "Grants",
            description: "Funding for teams shipping on MST",
            href: "/grants",
          },
          {
            label: "Events",
            description: "Summits, hackathons & fellowships",
            href: "/All-events",
          },
        ],
      },
    ],
  },
  {
    label: "About",
    featured: {
      tag: "About MST",
      title: "Engineered by Masterstroke Technosoft in Pune.",
      image: "/images/navbar/About_section_img.png",
      href: "/about-us",
    },
    columns: [
      {
        heading: "Organization",
        items: [
          {
            label: "About MST",
            description: "Engineered by Masterstroke Technosoft",
            href: "/about-us",
          },
          {
            label: "Contact",
            description: "Connect with our enterprise team",
            href: "/contact",
          },
        ],
      },
      {
        heading: "Media",
        items: [
          {
            label: "Blog",
            description: "Engineering notes & ecosystem releases",
            href: "/blogs",
          },
        ],
      },
    ],
  },
];

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [lastMenu, setLastMenu] = useState<string>("Solution");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("Solution");
  const headerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollYRef = useRef(0);

  const sectionHasActiveRoute = (section: NavSection) => {
    if (pathname === "/") return false;
    if (section.label === "About") {
      return (
        pathname === "/about" ||
        pathname.startsWith("/about-us") ||
        pathname.startsWith("/blogs") ||
        pathname.startsWith("/contact")
      );
    }
    if (section.label === "Ecosystem") {
      return (
        pathname === "/news" ||
        pathname.startsWith("/grants") ||
        pathname.startsWith("/mst-dao") ||
        pathname.startsWith("/All-events")
      );
    }
    if (section.label === "Build") {
      return (
        pathname.startsWith("/developers") ||
        pathname.startsWith("/developer-hub") ||
        pathname.startsWith("/validator")
      );
    }
    if (section.label === "Solution") {
      return (
        pathname.startsWith("/enterprise") ||
        pathname.startsWith("/builders") ||
        pathname.startsWith("/communities") ||
        pathname.startsWith(USECASES_BASE_PATH)
      );
    }
    return false;
  };

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handleOpenMenu = (label: string) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setLastMenu(label);
    setOpenMenu(label);
  };

  const handleScheduleClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const prevY = lastScrollYRef.current;

      if (currentY <= 24) {
        setScrolled(false);
        setHidden(false);
      } else {
        setScrolled(true);
        if (currentY > prevY + 2) {
          setHidden(true);
          setOpenMenu(null);
        } else if (currentY < prevY - 2) {
          setHidden(false);
        }
      }

      lastScrollYRef.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeSection =
    NAV_SECTIONS.find((s) => s.label === (openMenu ?? lastMenu)) ?? NAV_SECTIONS[0];
  const isMenuOpen = openMenu !== null;

  // Column slots in the panel; a scrolling column takes two.
  const slots = activeSection.columns.reduce((n, c) => n + (c.scroll ? 2 : 1), 0);

  return (
    <>
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-50 pointer-events-none transition-all duration-300 ease-out ${
        hidden && !mobileOpen
          ? "-translate-y-full opacity-0"
          : "translate-y-0 opacity-100"
      }`}
      onMouseLeave={handleScheduleClose}
    >
      {/* Top Bar: Dark solid bar at top -> Floating Pill Frosted Glass Container on scroll */}
      <div
        className={`transition-all duration-300 ease-out mx-auto ${
          hidden && !mobileOpen ? "pointer-events-none" : "pointer-events-auto"
        } ${
          scrolled
            ? "w-[calc(100%-24px)] sm:w-[calc(100%-48px)] lg:w-full max-w-5xl mt-3 sm:mt-4 px-4 sm:px-7 rounded-full bg-[#F4F6F9]/90 dark:bg-[#0C0E12]/90 backdrop-blur-xl border border-[#131314]/12 dark:border-white/20 shadow-[0_8px_32px_rgba(15,23,42,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.55)]"
            : "w-full px-4 sm:px-6 lg:px-12 mt-0 rounded-none bg-[#EEF0F4]/85 dark:bg-[#050608]/95 backdrop-blur-md border-b border-[#131314]/10 dark:border-white/10"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 lg:gap-12 transition-all duration-300 ${
            scrolled ? "h-14 sm:h-16" : "h-[68px] sm:h-[72px]"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 lg:mr-4 focus-visible:outline-2 focus-visible:outline-[#e22b35]"
            aria-label="MST Blockchain Home"
          >
            <img
              src="/images/assets/mst_logo_dark.png"
              alt="MST Chain"
              className={`block dark:hidden w-auto object-contain transition-all duration-300 ${
                scrolled ? "h-8 sm:h-9" : "h-9 sm:h-10"
              }`}
            />
            <img
              src="/images/assets/mst_logo.png"
              alt="MST Chain"
              className={`hidden dark:block w-auto object-contain drop-shadow-[0_0_10px_rgba(226,43,53,0.35)] transition-all duration-300 ${
                scrolled ? "h-8 sm:h-9" : "h-9 sm:h-10"
              }`}
            />
          </Link>

          {/* Center: Quiet, Crisp Editorial Nav Links (Uppercase, no chevrons/icons) */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Main">
            {NAV_SECTIONS.map((section) => {
              const isActive = openMenu === section.label;
              const hasActive = openMenu !== null;
              const isRouteActive = sectionHasActiveRoute(section);

              return (
                <button
                  key={section.label}
                  type="button"
                  onMouseEnter={() => handleOpenMenu(section.label)}
                  onClick={() =>
                    isActive ? setOpenMenu(null) : handleOpenMenu(section.label)
                  }
                  className={`py-2 text-[12px] leading-[18px] tracking-[0.08em] uppercase font-semibold transition-all duration-150 cursor-pointer ${
                    isActive
                      ? "text-[#131314] dark:text-[#ffffff] font-bold scale-105"
                      : hasActive
                        ? "text-[#6B7280] dark:text-[#9AA3A6] hover:text-[#131314] dark:hover:text-[#ffffff]"
                        : isRouteActive
                          ? "text-[#131314] dark:text-[#ffffff] font-bold"
                          : "text-[#4B5563] dark:text-[#c6cccd] hover:text-[#131314] dark:hover:text-[#ffffff] hover:font-bold hover:scale-105"
                  }`}
                  aria-expanded={isActive}
                >
                  {section.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Theme Toggle + Brand CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "light" ? "Switch to dark mode" : "Switch to light mode"
              }
              title={
                theme === "light" ? "Switch to dark mode" : "Switch to light mode"
              }
              className="w-10 h-10 rounded-[10px] border border-[#131314]/18 dark:border-white/20 bg-[#131314]/8 dark:bg-[#18191C] text-[#131314] dark:text-[#ffffff] hover:border-[#e22b35] hover:text-[#e22b35] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e22b35]"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>

            <BrandButton
              href="https://docs.mstblockchain.com/developer-docs"
              external
              tone={theme === "light" ? "dark" : "light"}
              size="compact"
            >
              Start Building
            </BrandButton>
          </div>

          {/* Mobile Controls: Theme Toggle + Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "light" ? "Switch to dark mode" : "Switch to light mode"
              }
              className="p-2 text-[#131314] dark:text-[#ffffff] border border-[#E5E7EB] dark:border-[#374151] bg-white dark:bg-[#131314] rounded-[4px] cursor-pointer"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-[#131314] dark:text-[#ffffff] border border-[#E5E7EB] dark:border-[#374151] bg-white dark:bg-[#131314] rounded-[4px]"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Frosted Glass Mega-Menu Panel — Smooth Open/Close & Seamless Tab Switching */}
      <div
        className={`hidden lg:block mx-auto max-w-5xl pt-2 px-4 transition-all duration-250 ease-out origin-top ${
          isMenuOpen
            ? "pointer-events-auto opacity-100 translate-y-0 scale-100"
            : "pointer-events-none opacity-0 -translate-y-2 scale-[0.98]"
        }`}
        onMouseEnter={() => handleOpenMenu(activeSection.label)}
        onMouseLeave={handleScheduleClose}
        aria-hidden={!isMenuOpen}
      >
        <div className="bg-[#F4F6F9]/95 dark:bg-[#1E252B]/65 backdrop-blur-xl border border-[#131314]/12 dark:border-white/25 rounded-[16px] shadow-[0_16px_48px_rgba(15,23,42,0.14)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.45)] overflow-hidden">
          <div
            key={activeSection.label}
            className="grid grid-cols-12"
            style={{ animation: "fade-emerge 220ms ease-out both" }}
          >
            {/* Left-Hand Real Photo Column */}
            <Link
              href={activeSection.featured.href}
              onClick={() => setOpenMenu(null)}
              className={`group relative min-h-[300px] ${slots === 3 ? "col-span-3" : "col-span-4"} border-r border-[#131314]/10 dark:border-white/15 overflow-hidden flex flex-col justify-end p-6`}
            >
              <img
                src={activeSection.featured.image}
                alt={activeSection.featured.tag}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#131314]/90 via-[#131314]/50 to-[#131314]/20"
              />
              <div className="relative z-10 flex flex-col gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#e22b35]">
                  {activeSection.featured.tag}
                </span>
                <p className="text-[16px] font-bold leading-snug text-[#ffffff]">
                  {activeSection.featured.title}
                </p>
                <span className="mt-1 text-[12px] font-medium text-[#c6cccd] group-hover:text-[#ffffff] inline-flex items-center gap-1 transition-colors">
                  Explore <ArrowUpRight className="w-3.5 h-3.5 text-[#e22b35]" />
                </span>
              </div>
            </Link>

            {/* Right-Hand Hairline-Divided Navigation Columns */}
            <div
              className={`${slots === 3 ? "col-span-9" : "col-span-8"} grid divide-x divide-[#131314]/10 dark:divide-white/15 ${
                slots === 3
                  ? "grid-cols-3"
                  : "grid-cols-2"
              }`}
            >
              {activeSection.columns.map((col) => (
                <div
                  key={col.heading}
                  className={col.scroll ? "relative col-span-2" : `flex flex-col ${slots === 3 ? "p-6 gap-4" : "p-7 gap-5"}`}
                >
                  {/* A scrolling column is taken out of flow so the other columns set the panel height. */}
                  <div className={col.scroll ? "absolute inset-0 flex flex-col gap-4 py-6 pl-6 pr-3" : "contents"}>
                  <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#6B7280] dark:text-[#c6cccd]">
                    {col.heading}
                  </span>

                  <div
                    data-uc-scroll={col.scroll ? "" : undefined}
                    className={col.scroll ? "mega-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain pr-3 pb-6 [mask-image:linear-gradient(to_bottom,black_80%,transparent)]" : "contents"}
                  >
                  <ul className={col.scroll ? "grid grid-cols-2 gap-x-6 gap-y-3" : `flex flex-col ${col.compact ? "gap-2.5" : "gap-3.5"}`}>
                    {col.items.map((item) => {
                      const isExternal =
                        item.external || item.href.startsWith("http");
                      const isCurrent = !isExternal && pathname === item.href;
                      const body = (
                        <>
                          <div
                            className={`font-medium transition-all duration-150 group-hover:text-[#e22b35] dark:group-hover:text-[#ffffff] ${
                              col.compact
                                ? "text-[14px] leading-[1.3] group-hover:font-semibold"
                                : "text-[15px] group-hover:text-[17px] group-hover:font-bold"
                            } ${
                              isCurrent
                                ? "text-[#e22b35] dark:text-[#ffffff] font-semibold"
                                : "text-[#131314] dark:text-[#e5e7eb]"
                            }`}
                          >
                            {item.label}
                          </div>
                          <p
                            className={`text-[#6B7280] dark:text-[#c6cccd]/80 leading-snug ${
                              col.compact
                                ? "text-[11.5px] mt-px truncate"
                                : "text-[12px] mt-0.5"
                            }`}
                          >
                            {item.description}
                          </p>
                        </>
                      );
                      return (
                        <li key={item.label}>
                          {isExternal ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setOpenMenu(null)}
                              className="group block"
                            >
                              {body}
                            </a>
                          ) : (
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              aria-current={isCurrent ? "page" : undefined}
                              className="group block"
                            >
                              {body}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>

    {/* Mobile & Tablet Full-Screen Drawer (rendered outside <header> transform context) */}
    {mobileOpen && (
      <div className="pointer-events-auto lg:hidden fixed inset-x-0 top-[68px] sm:top-[72px] bottom-0 bg-white/98 dark:bg-[#08090C]/98 backdrop-blur-xl border-t border-[#E5E7EB] dark:border-white/10 z-50 px-6 py-6 overflow-y-auto flex flex-col justify-between gap-8">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {NAV_SECTIONS.map((section) => {
              const expanded = mobileExpanded === section.label;
              return (
                <div
                  key={section.label}
                  className="border-b border-[#E5E7EB] dark:border-[#374151] pb-3"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(expanded ? null : section.label)
                    }
                    className={`w-full flex items-center justify-between py-2 transition-all ${
                      expanded
                        ? "text-[20px] font-bold text-[#131314] dark:text-[#ffffff]"
                        : "text-[16px] font-bold text-[#6B7280] dark:text-[#9AA3A6]"
                    }`}
                  >
                    <span>{section.label}</span>
                  </button>

                  {expanded && (
                    <div className="pt-2 pl-2 flex flex-col gap-4">
                      {section.columns.map((col) => (
                        <div key={col.heading} className="flex flex-col gap-1.5">
                          <span className="text-[11px] font-medium uppercase tracking-wider text-[#e22b35]">
                            {col.heading}
                          </span>
                          <div
                            className={
                              col.compact
                                ? "grid grid-cols-1 min-[400px]:grid-cols-2 gap-x-4"
                                : "flex flex-col"
                            }
                          >
                            {col.items.map((item) =>
                              item.external || item.href.startsWith("http") ? (
                                <a
                                  key={item.label}
                                  href={item.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => setMobileOpen(false)}
                                  className="py-1 text-[14px] text-[#4B5563] dark:text-[#c6cccd] hover:text-[#131314] dark:hover:text-[#ffffff]"
                                >
                                  {item.label}
                                </a>
                              ) : (
                                <Link
                                  key={item.label}
                                  href={item.href}
                                  onClick={() => setMobileOpen(false)}
                                  aria-current={pathname === item.href ? "page" : undefined}
                                  className={`py-1 text-[14px] hover:text-[#131314] dark:hover:text-[#ffffff] ${
                                    pathname === item.href
                                      ? "font-semibold text-[#e22b35] dark:text-[#ffffff]"
                                      : "text-[#4B5563] dark:text-[#c6cccd]"
                                  }`}
                                >
                                  {item.label}
                                </Link>
                              )
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <BrandButton
            href="https://docs.mstblockchain.com/developer-docs"
            external
            tone={theme === "light" ? "dark" : "light"}
            size="default"
            onClick={() => setMobileOpen(false)}
            className="w-full"
          >
            Start Building
          </BrandButton>
        </div>
      )}
    </>
  );
}
