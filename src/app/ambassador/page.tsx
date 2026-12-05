"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Building2,
  Code2,
  Coins,
  FileCheck2,
  Globe,
  GraduationCap,
  Handshake,
  KeyRound,
  Landmark,
  Megaphone,
  Mic,
  Rocket,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const IMPACT_METRICS = [
  { value: "1,000+", label: "Students Reached" },
  { value: "1,000+", label: "Community Members" },
  { value: "20+", label: "Workshops & Meetups" },
  { value: "15+", label: "Colleges Activated" },
  { value: "500+", label: "Developers Onboarded" },
  { value: "10+", label: "Ecosystem Projects" },
  { value: "10+", label: "Hackathons & Events" },
  { value: "50K+", label: "Digital Ecosystem Reach" },
];

type PathId = "campus" | "city" | "industry";

interface PathDetail {
  id: PathId;
  tabLabel: string;
  badge: string;
  roleTitle: string;
  rewardNote: string;
  summary: string;
  responsibilities: {
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    bullets: string[];
  }[];
  kpis: {
    group: string;
    icon: React.ComponentType<{ className?: string }>;
    rows: { metric: string; target: string }[];
  }[];
}

const AMBASSADOR_PATHS: PathDetail[] = [
  {
    id: "campus",
    tabLabel: "Campus",
    badge: "CAMPUS",
    roleTitle: "Campus Lead",
    rewardNote: "Performance-based execution rewards",
    summary:
      "Campus Ambassadors are the official MST leads inside universities. They are responsible for growing student communities, leading clubs, conducting events, onboarding developers, and creating strong campus-level adoption.",
    responsibilities: [
      {
        title: "Lead the MST Blockchain Club",
        icon: Landmark,
        bullets: [
          "Build and manage the official MST club structure",
          "Create leadership teams for tech, design & operations",
          "Build a long-term Web3 culture inside campus",
        ],
      },
      {
        title: "Conduct Events & Activities",
        icon: Zap,
        bullets: [
          "Organize workshops, seminars & knowledge sessions",
          "Run hackathons and hands-on builder activities",
          "Execute both technical & community events consistently",
        ],
      },
      {
        title: "Grow the Developer Ecosystem",
        icon: Code2,
        bullets: [
          "Help students ideate and build projects on MST",
          "Identify and onboard strong student builders",
          "Drive a deployment-first innovation culture on campus",
        ],
      },
      {
        title: "Create Content & Promotion",
        icon: Megaphone,
        bullets: [
          "Produce reels, photos & event documentation",
          "Actively promote MST ecosystem across social platforms",
          "Build brand visibility and recall within the campus",
        ],
      },
      {
        title: "Expand MST Presence",
        icon: Handshake,
        bullets: [
          "Connect student communities with MST ecosystem",
          "Generate ecosystem growth opportunities",
          "Support faculty partnerships and college initiatives",
        ],
      },
      {
        title: "Reporting & Accountability",
        icon: BarChart3,
        bullets: [
          "Track and document all activities, events, and outcomes",
          "Submit structured monthly ecosystem reports to MST",
          "Maintain transparency across all club operations",
        ],
      },
    ],
    kpis: [
      {
        group: "Event Execution",
        icon: Zap,
        rows: [
          { metric: "Campus Events / Activities", target: "2–4 / month" },
          { metric: "Workshop or Technical Session", target: "1 / month" },
          { metric: "Mini Hackathon / Builder Activity", target: "1 / month" },
        ],
      },
      {
        group: "Community Growth",
        icon: Users,
        rows: [
          { metric: "Student Reach", target: "100+ / month" },
          { metric: "Active Community Members", target: "20+ active" },
          { metric: "Developer Teams Identified", target: "3+ teams" },
        ],
      },
      {
        group: "Content & Visibility",
        icon: Megaphone,
        rows: [
          { metric: "Social Media Content Pieces", target: "8–10 / month" },
          { metric: "Event Coverage Posts", target: "4+ / month" },
          { metric: "Monthly Ecosystem Report", target: "1 / month" },
        ],
      },
    ],
  },
  {
    id: "city",
    tabLabel: "City / Regional",
    badge: "CITY / REGIONAL",
    roleTitle: "Regional Lead",
    rewardNote: "Performance-based execution rewards",
    summary:
      "City & Regional Leads coordinate developer meetups, cross-college initiatives, and local Web3 builder hubs across metropolitan chapters to scale MST Blockchain adoption regionally.",
    responsibilities: [
      {
        title: "Build Regional Developer Hubs",
        icon: Building2,
        bullets: [
          "Coordinate multi-campus & city-wide MST builder chapters",
          "Mentor campus leads and local community organizers",
          "Maintain active regional developer channels",
        ],
      },
      {
        title: "Host City Meetups & Demo Days",
        icon: Zap,
        bullets: [
          "Run monthly technical meetups and founder roundtables",
          "Coordinate regional hackathon qualifiers & demo nights",
          "Drive consistent attendance from local engineers",
        ],
      },
      {
        title: "Onboard Local Builder Teams",
        icon: Code2,
        bullets: [
          "Connect startups and indie devs to MST grants",
          "Support teams deploying dApps to Testnet & Mainnet",
          "Track shipped regional ecosystem projects",
        ],
      },
      {
        title: "Regional Media & Coverage",
        icon: Megaphone,
        bullets: [
          "Document city meetups, panels, and builder showcases",
          "Amplify regional wins across MST social channels",
          "Grow regional developer mindshare",
        ],
      },
      {
        title: "Local Ecosystem Partnerships",
        icon: Handshake,
        bullets: [
          "Partner with local co-working spaces & incubators",
          "Collaborate with regional Web3 developer collectives",
          "Unlock institutional & startup introductions",
        ],
      },
      {
        title: "Monthly Chapter Reporting",
        icon: BarChart3,
        bullets: [
          "Consolidate regional attendance and builder metrics",
          "Submit structured monthly chapter scorecards",
          "Coordinate quarterly roadmaps with MST core team",
        ],
      },
    ],
    kpis: [
      {
        group: "Event Execution",
        icon: Zap,
        rows: [
          { metric: "City Meetups / Roundtables", target: "1–2 / month" },
          { metric: "Regional Builder Workshop", target: "1 / month" },
          { metric: "Cross-Campus Syncs", target: "2 / month" },
        ],
      },
      {
        group: "Community Growth",
        icon: Users,
        rows: [
          { metric: "Regional Developer Reach", target: "150+ / month" },
          { metric: "Active Regional Builders", target: "30+ active" },
          { metric: "Grant / Project Pipelines", target: "4+ teams" },
        ],
      },
      {
        group: "Content & Visibility",
        icon: Megaphone,
        rows: [
          { metric: "Regional Spotlight Posts", target: "6–8 / month" },
          { metric: "Meetup Recap Threads", target: "2+ / month" },
          { metric: "Monthly Chapter Report", target: "1 / month" },
        ],
      },
    ],
  },
  {
    id: "industry",
    tabLabel: "Industry & Web3",
    badge: "INDUSTRY & WEB3",
    roleTitle: "Ecosystem Operator",
    rewardNote: "Performance-based execution rewards",
    summary:
      "Industry & Web3 Leads bridge enterprise teams, protocols, creators, and experienced Web3 operators with MST Blockchain infrastructure, grants, and real-world use cases.",
    responsibilities: [
      {
        title: "Bridge Web3 & Industry Teams",
        icon: Globe,
        bullets: [
          "Introduce protocols, founders, and enterprise builders to MST",
          "Identify RWA, payments, and identity integration fits",
          "Facilitate warm technical discovery calls",
        ],
      },
      {
        title: "Technical Showcases & Panels",
        icon: Mic,
        bullets: [
          "Represent MST on industry spaces, panels, and podcasts",
          "Co-host ecosystem AMAs and architecture deep dives",
          "Educate founders on PoSA, WASMify, and SARAL",
        ],
      },
      {
        title: "Drive Production Deployments",
        icon: Code2,
        bullets: [
          "Guide partner dev teams toward MST grants & SDKs",
          "Coordinate feedback between builders and core engineers",
          "Accelerate Mainnet launch readiness",
        ],
      },
      {
        title: "Thought Leadership Content",
        icon: Megaphone,
        bullets: [
          "Publish technical threads, case studies, and breakdowns",
          "Highlight ecosystem launches and grant milestones",
          "Build credibility across global Web3 communities",
        ],
      },
      {
        title: "Strategic Co-Marketing",
        icon: Handshake,
        bullets: [
          "Arrange joint campaigns with Web3 tooling & infra partners",
          "Support conference side-events and founder mixers",
          "Expand MST's institutional and partner footprint",
        ],
      },
      {
        title: "Pipeline & Impact Tracking",
        icon: BarChart3,
        bullets: [
          "Maintain transparent partner and deployment pipelines",
          "Deliver monthly ecosystem impact summaries",
          "Align quarterly targets with MST leadership",
        ],
      },
    ],
    kpis: [
      {
        group: "Ecosystem Execution",
        icon: Zap,
        rows: [
          { metric: "Partner / Founder Intros", target: "4+ / month" },
          { metric: "AMAs, Panels or Spaces", target: "2 / month" },
          { metric: "Builder Onboarding Calls", target: "3+ / month" },
        ],
      },
      {
        group: "Ecosystem Growth",
        icon: Users,
        rows: [
          { metric: "Qualified Teams Pipeline", target: "5+ teams" },
          { metric: "Grant / Mainnet Referrals", target: "2+ / month" },
          { metric: "Partner Collaborations", target: "1–2 / month" },
        ],
      },
      {
        group: "Content & Visibility",
        icon: Megaphone,
        rows: [
          { metric: "Deep-Dive Threads / Articles", target: "4–6 / month" },
          { metric: "Ecosystem Spotlight Posts", target: "4+ / month" },
          { metric: "Monthly Impact Report", target: "1 / month" },
        ],
      },
    ],
  },
];

const EVALUATION_FRAMEWORK = [
  {
    index: "01",
    title: "Conduct Monthly Events & Workshops",
    description: "Min. 2 technical sessions + 1 workshop per month",
  },
  {
    index: "02",
    title: "Run Hackathons & Builder Activities",
    description: "Quarterly hackathon + monthly mini-build sessions",
  },
  {
    index: "03",
    title: "Onboard Developers onto MST",
    description: "Identify & onboard 3+ builder teams per month",
  },
  {
    index: "04",
    title: "Grow Active Club Membership",
    description: "Maintain 20+ active members, 100+ student reach/month",
  },
  {
    index: "05",
    title: "Produce Social Media Content",
    description: "8–10 posts/month: reels, event coverage & MST promotion",
  },
  {
    index: "06",
    title: "Submit Monthly Ecosystem Reports",
    description: "Structured report covering events, metrics & outcomes",
  },
  {
    index: "07",
    title: "Drive MST Project Deployments",
    description: "Help student teams ideate & deploy projects on MST",
  },
  {
    index: "08",
    title: "Represent MST at Campus & External Events",
    description: "Booths, fests, inter-college collabs & institutional outreach",
  },
];

const MANIFESTO_TAGS = [
  "Real Execution",
  "On-Chain Credentials",
  "Verified Impact",
  "Ecosystem Operators",
  "Builder Network",
  "Web3 Native",
];

const CAREER_PERKS = [
  {
    title: "Performance-Based Pay",
    description:
      "Monthly compensation for high-performing ambassadors based on real execution and ecosystem impact.",
    icon: Coins,
  },
  {
    title: "On-Chain Certificate",
    description:
      "Blockchain-verified proof of contribution and leadership — immutable, verifiable, and stored on MST infrastructure.",
    icon: FileCheck2,
  },
  {
    title: "Work With MST Core Team",
    description:
      "Collaborate directly with founders, ecosystem operators and core contributors. Real mentorship, not theory.",
    icon: Rocket,
  },
  {
    title: "Real Web3 Exposure",
    description:
      "Participate in conferences, hackathons, and ecosystem initiatives. Build your presence in the global Web3 world.",
    icon: Globe,
  },
  {
    title: "Developer Ecosystem Access",
    description:
      "Direct access to builders, hackathons, MST communities, and the full developer infrastructure.",
    icon: Code2,
  },
];

const EXCLUSIVE_PERKS = [
  {
    title: "Career & Internship Access",
    description:
      "Top performers may receive contributor roles, internship opportunities, or direct career pathways within MST and partner organizations.",
    icon: Briefcase,
  },
  {
    title: "Recognition & Ecosystem Visibility",
    description:
      "Top ambassadors are featured across MST ecosystem channels, events, and public spotlights for maximum visibility.",
    icon: Award,
  },
  {
    title: "All-Team Member Access",
    description:
      "Exclusive access to MST internal channels, early-stage product discussions, and behind-the-scenes ecosystem operations.",
    icon: KeyRound,
  },
  {
    title: "Conference & Event Sponsorship",
    description:
      "Quarterly opportunity for sponsored representation at major Web3 conferences, summits, and industry events globally.",
    icon: Mic,
  },
  {
    title: "Founder Network Access",
    description:
      "Direct introductions to Web3 founders, investors, and ecosystem operators within MST's extended network.",
    icon: Zap,
  },
  {
    title: "Strategic Ecosystem Roles",
    description:
      "Annual top performers unlock leadership positions, core contributor access, and strategic roles within the MST ecosystem.",
    icon: Sparkles,
  },
];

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

function AmbassadorCtaSection() {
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
            const restCx =
              rect.left - cardRect.left + rect.width * 0.5 - p.tx[i];
            const restCy =
              rect.top - cardRect.top + rect.height * 0.5 - p.ty[i];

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
      aria-label="Become an MST Ambassador"
      className="relative z-[35] w-full bg-[#EFEFEE] dark:bg-[#000000] pt-10 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none dark:hidden absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 70% at 50% 50%, rgba(226, 43, 53, 0.09) 0%, rgba(15, 23, 42, 0.03) 45%, transparent 78%)",
        }}
      />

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
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 85% at 12% 30%, rgba(105, 8, 14, 0.34) 0%, transparent 70%)",
            }}
          />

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

          <div className="relative z-10 w-full max-w-[600px]">
            <h2
              className="text-[28px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.02em] text-[#FFFFFF]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="block font-black">
                Don&apos;t Just Represent Web3.
              </span>
              <span className="block font-normal text-[#FFFFFF]/95">
                Build the Future of It.
              </span>
            </h2>

            <p className="mt-3 sm:mt-4 max-w-[500px] text-[13.5px] sm:text-[15px] leading-[1.55] text-[#FFFFFF]/85">
              Join MST Blockchain and help scale the next generation of
              decentralized infrastructure, developer ecosystems, and real-world
              blockchain adoption.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <BrandButton
                href="https://mstblockchain.com/portal"
                external
                tone="light"
                size="default"
                className="w-full max-w-[280px] sm:w-auto sm:max-w-none"
              >
                Become an Ambassador
              </BrandButton>
              <BrandButton
                href="https://mstblockchain.com/ambassador/#"
                external
                tone="dark"
                size="default"
                className="w-full max-w-[280px] sm:w-auto sm:max-w-none"
              >
                Join Community
              </BrandButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AmbassadorPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [activePath, setActivePath] = useState<PathId>("campus");
  const [kpiTab, setKpiTab] = useState<PathId>("campus");

  const currentPath =
    AMBASSADOR_PATHS.find((p) => p.id === activePath) ?? AMBASSADOR_PATHS[0];
  const currentKpiPath =
    AMBASSADOR_PATHS.find((p) => p.id === kpiTab) ?? AMBASSADOR_PATHS[0];

  const getTabIcon = (id: PathId) => {
    if (id === "campus") return GraduationCap;
    if (id === "city") return Building2;
    return Globe;
  };

  return (
    <main className="w-full bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-[#FFFFFF]">
      <SectionReveal />
      {/* ============================================================
          SECTION 1: HERO
          ============================================================ */}
      <section className="relative w-full overflow-hidden border-b border-black/10 dark:border-white/10 bg-[#E6E7E9] dark:bg-[#000000]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-micro-dots opacity-75 dark:opacity-35"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 80% at 50% 40%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 50% 40%, black 40%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14 pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E22B35] mb-3 sm:mb-4">
                MST AMBASSADOR PROGRAM
              </p>

              <h1
                className="text-[36px] sm:text-[54px] lg:text-[68px] font-black tracking-[-0.03em] leading-[1.03] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Build. Lead. <span className="text-[#E22B35]">Expand.</span>
              </h1>

              <p className="mt-5 text-[15.5px] sm:text-[18px] leading-[1.6] text-[#4B5563] dark:text-[#C6CCCD] max-w-[620px]">
                MST Blockchain Ambassador Program — empowering students,
                developers, creators, and ecosystem leaders to drive real
                blockchain adoption across campuses, cities, and industries.
              </p>

              <p className="mt-3 font-mono text-[12px] sm:text-[13px] uppercase tracking-[0.14em] text-[#131314] dark:text-white/90">
                Not just ambassadors. Real ecosystem builders.
              </p>

              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
                <BrandButton
                  href="https://mstblockchain.com/portal"
                  external
                  tone={isLight ? "dark" : "light"}
                  size="default"
                  className="w-full sm:w-auto"
                >
                  Apply Now
                </BrandButton>
                <a
                  href="#paths"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-3 font-mono text-[12px] uppercase tracking-[0.16em] text-[#131314] dark:text-[#C6CCCD] hover:text-[#E22B35] dark:hover:text-[#FF3842] transition-colors"
                >
                  Explore Ambassador Paths
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-[8px] border border-[#D1D5DB] dark:border-[#242731] overflow-hidden bg-[#07080c] shadow-[0_20px_55px_rgba(19,19,20,0.08)] dark:shadow-[0_24px_65px_rgba(0,0,0,0.7)]">
                <img
                  src="/images/section-developers.jpg"
                  alt="MST Blockchain Ambassador Builders"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 font-mono text-[11px] text-white/90">
                  <span>CAMPUS · CITY · INDUSTRY</span>
                  <span className="text-[#FF3842]">ECOSYSTEM BUILDERS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: ECOSYSTEM IMPACT
          ============================================================ */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-2">
                ECOSYSTEM IMPACT
              </p>
              <h2
                className="text-[30px] sm:text-[42px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Real Execution. Real Scale.
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-[#8f96a3]">
              VERIFIED COMMUNITY FOOTPRINT
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#D1D5DB] dark:border-[#1c1f26] rounded-[8px] overflow-hidden bg-white dark:bg-[#07080c]">
            {IMPACT_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`p-5 sm:p-7 border-black/10 dark:border-white/10 ${
                  idx % 2 === 1 ? "border-l" : ""
                } ${idx >= 2 ? "border-t" : ""} ${
                  idx % 4 !== 0 ? "lg:border-l" : "lg:border-l-0"
                } ${idx >= 4 ? "lg:border-t" : "lg:border-t-0"}`}
              >
                <span
                  className="block text-[28px] sm:text-[36px] lg:text-[40px] font-black tracking-[-0.03em] leading-none text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {metric.value}
                </span>
                <span className="mt-2 block font-mono text-[11px] sm:text-[12px] text-[#4B5563] dark:text-[#9AA3A6]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: CHOOSE YOUR PATH
          ============================================================ */}
      <section
        id="paths"
        className="w-full border-b border-black/10 dark:border-white/10 py-16 sm:py-20 lg:py-28"
        style={{
          background: isLight
            ? "linear-gradient(135deg, #EAECEF 0%, #F5F6F8 52%, #E4E6EA 100%)"
            : "linear-gradient(135deg, #000000 0%, #090b10 52%, #030305 100%)",
        }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-2">
                CHOOSE YOUR PATH
              </p>
              <h2
                className="text-[30px] sm:text-[42px] lg:text-[46px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Three Ways to Lead the Ecosystem
              </h2>
              <p className="mt-3 text-[15px] sm:text-[16px] text-[#4B5563] dark:text-[#9AA3A6] max-w-[560px]">
                Every role has a completely different ownership structure,
                execution responsibility, and impact level.
              </p>
            </div>

            {/* Role Selector Tabs */}
            <div className="flex flex-wrap items-center gap-2 rounded-[8px] border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#07080c] p-1.5 w-full lg:w-auto">
              {AMBASSADOR_PATHS.map((path) => {
                const Icon = getTabIcon(path.id);
                const selected = path.id === activePath;
                return (
                  <button
                    key={path.id}
                    type="button"
                    onClick={() => setActivePath(path.id)}
                    className={`flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 rounded-[6px] px-3.5 sm:px-4 py-2.5 text-[12.5px] sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#E22B35] text-white"
                        : "text-[#4B5563] dark:text-[#9AA3A6] hover:text-[#131314] dark:hover:text-white"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="whitespace-nowrap">{path.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Role Overview Banner */}
          <div className="rounded-[8px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] p-6 sm:p-8 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-[740px]">
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-[#E22B35]">
                  {currentPath.badge}
                </span>
                <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#374151] dark:text-[#C6CCCD]">
                  {currentPath.summary}
                </p>
              </div>

              <div className="shrink-0 rounded-[6px] border border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#0d1016] px-5 py-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-[#8f96a3]">
                  AMBASSADOR ROLE
                </span>
                <span
                  className="mt-1 block text-[20px] font-bold text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {currentPath.roleTitle}
                </span>
                <span className="mt-1 block font-mono text-[11px] text-[#E22B35]">
                  {currentPath.rewardNote}
                </span>
              </div>
            </div>
          </div>

          {/* 6 Responsibility Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {currentPath.responsibilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] p-6 sm:p-7 transition-colors hover:border-[#E22B35]/60"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#E22B35]/10 text-[#E22B35] mb-5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3
                    className="text-[19px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {item.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[13.5px] sm:text-[14px] leading-[1.55] text-[#4B5563] dark:text-[#9AA3A6]"
                      >
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 mt-1 text-[#E22B35]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: PERFORMANCE STANDARDS (KPIs)
          ============================================================ */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-2">
                PERFORMANCE STANDARDS
              </p>
              <h2
                className="text-[30px] sm:text-[42px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Key Performance Indicators
              </h2>
              <p className="mt-3 text-[15px] text-[#4B5563] dark:text-[#9AA3A6] max-w-[540px]">
                Monthly deliverables are the foundation of every ambassador&apos;s
                evaluation. Real execution. Real numbers. Real impact.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-[8px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#07080c] p-1.5 w-full lg:w-auto">
              {AMBASSADOR_PATHS.map((path) => {
                const Icon = getTabIcon(path.id);
                const selected = path.id === kpiTab;
                return (
                  <button
                    key={path.id}
                    type="button"
                    onClick={() => setKpiTab(path.id)}
                    className={`flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 rounded-[6px] px-3.5 sm:px-4 py-2 text-[12.5px] sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#E22B35] text-white"
                        : "text-[#4B5563] dark:text-[#9AA3A6] hover:text-[#131314] dark:hover:text-white"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="whitespace-nowrap">{path.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {currentKpiPath.kpis.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.group}
                  className="rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] p-6 sm:p-7"
                >
                  <div className="flex items-center gap-3 pb-4 border-b border-black/10 dark:border-white/10">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#E22B35]/10 text-[#E22B35]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3
                      className="text-[18px] font-bold text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {group.group}
                    </h3>
                  </div>

                  <div className="mt-4 divide-y divide-black/5 dark:divide-white/[0.06]">
                    {group.rows.map((row) => (
                      <div
                        key={row.metric}
                        className="py-3.5 flex items-center justify-between gap-4"
                      >
                        <span className="text-[13.5px] sm:text-[14px] text-[#4B5563] dark:text-[#C6CCCD]">
                          {row.metric}
                        </span>
                        <span className="shrink-0 font-mono text-[12px] font-semibold text-[#E22B35]">
                          {row.target}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compensation Basis Banner */}
          <div className="mt-6 rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E22B35]">
              COMPENSATION BASED ON
            </span>
            <p className="font-mono text-[12px] sm:text-[12.5px] text-[#131314] dark:text-[#C6CCCD]">
              Execution Quality · Event Consistency · Community Growth ·
              Developer Ecosystem Impact · Leadership &amp; Reporting
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: EVALUATION SYSTEM (8-ITEM FRAMEWORK)
          ============================================================ */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#E6E7E9] dark:bg-[#000000] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="mb-10 sm:mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-2">
              EVALUATION SYSTEM
            </p>
            <h2
              className="text-[30px] sm:text-[42px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Performance Framework
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-[#4B5563] dark:text-[#9AA3A6] max-w-[540px]">
              We measure real impact — across execution, ecosystem growth,
              leadership, and consistency.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {EVALUATION_FRAMEWORK.map((item) => (
              <div
                key={item.index}
                className="rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] p-6 transition-colors hover:border-[#E22B35]/60"
              >
                <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#E22B35]">
                  {item.index}
                </span>
                <h3
                  className="mt-3 text-[17px] sm:text-[18px] font-bold leading-[1.25] text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#4B5563] dark:text-[#9AA3A6]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: MANIFESTO BAND
          ============================================================ */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#0A0B0F] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="max-w-[900px]">
            <h2
              className="text-[28px] sm:text-[40px] lg:text-[46px] font-black tracking-[-0.03em] leading-[1.08] text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              This is not a normal program.
            </h2>
            <p className="mt-4 text-[15.5px] sm:text-[18px] leading-[1.6] text-white/75">
              This is a real operational ecosystem designed to create builders,
              community leaders, ecosystem operators, developer networks, and
              regional Web3 infrastructure. Built on MST Blockchain.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5 sm:gap-3">
            {MANIFESTO_TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/90"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 7: WHAT YOU GET (BENEFITS & PERKS)
          ============================================================ */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-2">
              WHAT YOU GET
            </p>
            <h2
              className="text-[30px] sm:text-[42px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Benefits &amp; Perks
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-[#4B5563] dark:text-[#9AA3A6] max-w-[580px]">
              Two tiers of rewards — foundational career builders and exclusive
              ecosystem privileges for high-performers.
            </p>
          </div>

          {/* Tier 1: Career Building */}
          <div className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-6 border-b border-black/10 dark:border-white/10">
              <h3
                className="text-[20px] sm:text-[22px] font-bold text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Career Building
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#8f96a3]">
                Foundation perks for every active ambassador
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CAREER_PERKS.map((perk) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    className="rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] p-6 sm:p-7"
                  >
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#E22B35]/10 text-[#E22B35] mb-5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4
                      className="text-[18px] font-bold text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {perk.title}
                    </h4>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                      {perk.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tier 2: Exclusive Perks */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-6 border-b border-black/10 dark:border-white/10">
              <h3
                className="text-[20px] sm:text-[22px] font-bold text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Exclusive Perks
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E22B35]">
                High-impact privileges for top-performing ambassadors
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {EXCLUSIVE_PERKS.map((perk) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    className="rounded-[6px] border border-[#E22B35]/30 dark:border-[#E22B35]/35 bg-white dark:bg-[#07080c] p-6 sm:p-7"
                  >
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#E22B35] text-white mb-5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4
                      className="text-[18px] font-bold text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {perk.title}
                    </h4>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                      {perk.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 8: CLOSING CTA + NEWSLETTER
          ============================================================ */}
      <AmbassadorCtaSection />
      <NewsletterSection />
    </main>
  );
}
