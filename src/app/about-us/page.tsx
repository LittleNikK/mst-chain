"use client";

import React, { useEffect, useRef, useState } from "react";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Code2,
    Compass,
    Globe,
    Layers,
    Mail,
    ShieldCheck,
    Target,
    X,
} from "lucide-react";

const DISPLAY_FONT =
    'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const HERO_STATS = [
    { value: "89,000+", label: "Validators" },
    { value: "4000+", label: "TPS" },
    { value: "21+", label: "Global Nodes" },
    { value: "3s", label: "Avg Block Time" },
];

const MISSION_VISION = [
    {
        title: "Our Mission",
        icon: Target,
        body: "We are here to make blockchain practical. Not just for crypto enthusiasts or expert developers, but for any business or individual who wants a reliable digital network they can actually use. MST gives developers the tools to build fast, businesses the infrastructure they can count on, and everyday users a secure place to participate in the growing Web3 world.",
    },
    {
        title: "Our Vision",
        icon: Compass,
        body: "We see a future where digital systems are open, transparent, and built on trust. MST is working to bridge traditional tech with decentralized networks so that neither world has to compromise. Our goal is to create a global platform where developers and companies can build the next generation of digital services—ones that are fast, fair, and built to last.",
    },
];

const CORE_INFRASTRUCTURE = [
    {
        title: "Scalable Infrastructure",
        icon: Layers,
        featured: false,
        body: "MST is a Layer 1 blockchain that runs on its dedicated network. As the ecosystem grows, the chain keeps pace with smooth performance everywhere.",
    },
    {
        title: "Secure Transactions",
        icon: ShieldCheck,
        featured: false,
        body: "Every transaction on MST is validated by a distributed network of nodes working together—like record-keepers where no entry can ever be faked.",
    },
    {
        title: "Developer Friendly",
        icon: Code2,
        featured: false,
        body: "Clean APIs, proper documentation, and ready-to-use testing environments so developers go from idea to live product without weeks of setup.",
    },
    {
        title: "Decentralized World",
        icon: Globe,
        featured: true,
        body: "MST isn't controlled by any single company or server. Shared ownership across global node operators makes the network stronger over time.",
    },
];

/* ------------------------------------------------------------------ */
/* Meet the MST Builders (team carousel)                               */
/* ------------------------------------------------------------------ */

interface TeamMember {
    id: string;
    name: string;
    role: string;
    bio: string;
    photo: string;
    href: string;
}

const TEAM: TeamMember[] = [
    {
        id: "mahendra-dhomase",
        name: "Mahendra Dhomase",
        role: "Chief Financial Officer (CFO)",
        bio: "He oversees financial strategy and operations at MST Blockchain, ensuring sustainable growth, capital efficiency, and long-term value creation. He manages financial planning, investor relations, and regulatory compliance, aligning financial decisions with MST's long-term vision and ecosystem goals.",
        photo: "/images/ma-team/Mahendra.webp",
        href: "/team",
    },
    {
        id: "kamlesh-nagware",
        name: "Kamlesh Nagware",
        role: "Director",
        bio: "He plays a vital role in strengthening the security, reliability, and core infrastructure of MST Blockchain. He focuses on developing secure smart contract patterns and robust system primitives that enable teams to build with confidence and efficiency on the MST ecosystem.",
        photo: "/images/ma-team/Kamlesh%20sir.webp",
        href: "/team",
    },
    {
        id: "kalika-mishra",
        name: "Kalika Mishra",
        role: "Chief Technology Officer (CTO)",
        bio: "He leads the technical vision at MST Blockchain, driving the development of a scalable, secure, and high-performance blockchain infrastructure. He works across protocol engineering, system architecture, and integrations to ensure MST remains robust, future-ready, and developer-friendly.",
        photo: "/images/ma-team/Kalika%20Sir.webp",
        href: "/team",
    },
    {
        id: "ashish-kumar-jain",
        name: "Ashish Kumar Jain",
        role: "Chief Marketing Officer (CMO)",
        bio: "He leads the marketing vision at MST Blockchain, driving brand strategy, growth initiatives, and global outreach. He focuses on positioning MST as a trusted and innovative Web3 ecosystem, bridging technology with real-world adoption. Passionate about community and storytelling, he builds lasting partnerships.",
        photo: "/images/ma-team/Ashish%20Sir.webp",
        href: "/team",
    },
    {
        id: "suresh-nair",
        name: "Suresh Nair",
        role: "Chief Operating Officer (COO)",
        bio: "He oversees operations at MST Blockchain, ensuring seamless alignment between product strategy, execution, and user experience. He plays a key role in shaping how builders and community members interact with the ecosystem, making MST intuitive, accessible, and reliable at scale.",
        photo: "/images/ma-team/suresh-nair.webp",
        href: "/team",
    },
    {
        id: "prasanna-lohar",
        name: "Prasanna Lohar",
        role: "Technical Advisor",
        bio: "He supports MST Blockchain by bringing deep technical insights and strategic direction to the platform's development and ecosystem growth. He focuses on strengthening the technical foundation, guiding architecture decisions, and ensuring the scalability, security, and long-term resilience of the network.",
        photo: "/images/ma-team/Prasanna%20Lohar.webp",
        href: "/team",
    },
    {
        id: "ishita-sharma",
        name: "Adv. Ishita Sharma",
        role: "Legal Advisor",
        bio: "Ishita Sharma advises MST Blockchain on legal frameworks, compliance strategies, and regulatory alignment within the evolving Web3 ecosystem. Her expertise ensures that innovation is backed by robust legal foundations, enabling secure, compliant, and scalable growth across regions.",
        photo: "/images/ma-team/ishita.webp",
        href: "/team",
    },
    {
        id: "ali-asgar-abbas",
        name: "Ali Asgar Abbas",
        role: "Technical Advisor",
        bio: "He brings strategic and technical guidance to MST Blockchain, building on his prior role leading VeriDoc Global's Malaysia operations and development team. With a background spanning blockchain product development, enterprise adoption, and Web3 go-to-market strategy, he helps shape the platform's growth.",
        photo: "/images/ma-team/alli%20(1).png",
        href: "/team",
    },
];

function MemberPhoto({
    member,
    className,
    grayscale = false,
    hideOnFail = false,
}: {
    member: TeamMember;
    className?: string;
    grayscale?: boolean;
    hideOnFail?: boolean;
}) {
    const [failed, setFailed] = useState(false);

    if (failed) {
        if (hideOnFail) return null;
        const initials = member.name
            .replace(/^Adv\.\s*/, "")
            .split(" ")
            .map((w) => w[0])
            .slice(0, 2)
            .join("");
        return (
            <div
                role="img"
                aria-label={member.name}
                className={`flex items-center justify-center bg-gradient-to-br from-[#3b3e44] to-[#14161a] text-[28px] font-bold text-white/70 ${className ?? ""}`}
            >
                {initials}
            </div>
        );
    }

    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={member.photo}
            alt={member.name}
            onError={() => setFailed(true)}
            className={`${className ?? ""} object-cover object-top ${grayscale ? "grayscale" : ""
                }`}
        />
    );
}

function XMark({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={className}
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
    );
}

function LinkedinMark({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={className}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
        </svg>
    );
}

const AVATAR_STEP = 170; // design px between neighbouring avatars
const AVATAR_FIRST = 423; // design px from centre to the nearest avatar
const TEAM_SCROLL_VH = 70; // viewport-heights of scrolling spent on each member

// Everything in the stage is sized in "design units" (--u) so the whole
// composition scales with the viewport instead of being clipped.
const U = (n: number) => `calc(var(--u) * ${n})`;
const F = (n: number, min: number) => `max(${min}px, calc(var(--u) * ${n}))`;

function TeamCarouselSection() {
    const total = TEAM.length;
    const sectionRef = useRef<HTMLElement | null>(null);
    const [current, setCurrent] = useState(0);
    const [lightboxMember, setLightboxMember] = useState<TeamMember | null>(null);
    const member = TEAM[current];

    useEffect(() => {
        if (!lightboxMember) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setLightboxMember(null);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [lightboxMember]);

    // Scroll progress through the tall section decides who is active
    useEffect(() => {
        let raf = 0;

        const update = () => {
            raf = 0;
            const el = sectionRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const scrollable = rect.height - window.innerHeight;
            if (scrollable <= 0) return;
            const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
            const next = Math.min(total - 1, Math.floor(progress * total));
            setCurrent((prev) => (prev === next ? prev : next));
        };

        const onScroll = () => {
            if (!raf) raf = window.requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            if (raf) window.cancelAnimationFrame(raf);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [total]);

    // Buttons / dots / avatars scroll the page to that member's slot
    const goTo = (i: number) => {
        const el = sectionRef.current;
        if (!el) return;
        const index = Math.max(0, Math.min(total - 1, i));
        const rect = el.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        const top =
            window.scrollY + rect.top + ((index + 0.5) / total) * scrollable;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    };

    return (
        <section
            ref={sectionRef}
            id="team"
            aria-label="Meet the MST Builders"
            className="relative w-full bg-[#f6f4f0] text-[#0f1013] dark:bg-[#030506] dark:text-white"
            style={{ height: `calc(100vh + ${total * TEAM_SCROLL_VH}vh)` }}
        >
            <style>{`
        .tc-stage { --u: min(1px, calc(100vh / 860), calc(100vw / 660)); }
        @media (min-width: 1024px) {
          .tc-stage { --u: min(1px, calc(100vh / 860), calc(100vw / 1180)); }
        }
        @keyframes tc-fade {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .tc-fade { animation: tc-fade 0.5s cubic-bezier(0.22, 0.8, 0.25, 1) both; }
        @media (prefers-reduced-motion: reduce) { .tc-fade { animation: none; } }
      `}</style>

            {/* Pinned viewport */}
            <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
                <div className="tc-stage relative w-full" style={{ height: U(860) }}>
                    {/* Header row */}
                    <div
                        className="absolute inset-x-0 z-30 flex items-start justify-between gap-4 px-5 sm:px-8 lg:px-11"
                        style={{ top: U(84) }}
                    >
                        <div>
                            <h2
                                className="font-normal leading-none tracking-[-0.03em] text-[#121317] dark:text-white"
                                style={{ fontFamily: DISPLAY_FONT, fontSize: F(40, 22) }}
                            >
                                Meet the MST Builders
                            </h2>
                            <span
                                className="mt-3 block bg-[#d4112f] dark:bg-[#e61034]"
                                style={{ height: 3, width: `max(34px, ${U(50)})` }}
                            />
                        </div>

                        <a
                            href="#"
                            className="inline-flex shrink-0 items-center rounded-[10px] bg-[#14161c] pl-4 pr-[5px] font-medium text-white shadow-[0_0_0_3px_rgba(20,22,28,0.1)] transition-transform hover:scale-[1.03] dark:bg-white dark:text-[#0a0b0f] dark:shadow-[0_0_0_3px_rgba(255,255,255,0.22)]"
                            style={{
                                height: `max(38px, ${U(48)})`,
                                gap: U(22),
                                fontSize: F(15, 12),
                            }}
                        >
                            See our Team
                            <span
                                className="flex items-center justify-center rounded-[7px] bg-[#d4112f] text-white"
                                style={{
                                    height: `max(30px, ${U(38)})`,
                                    width: `max(30px, ${U(38)})`,
                                }}
                            >
                                <ArrowUpRight className="h-4 w-4" />
                            </span>
                        </a>
                    </div>

                    {/* Rail behind the avatars */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 hidden h-px bg-[#dfddd9] dark:bg-[#1c1e20] lg:block"
                        style={{ top: U(601) }}
                    />

                    {/* Giant faded name */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 flex justify-center"
                        style={{ top: U(418), transform: "translateY(-50%)" }}
                    >
                        <span
                            key={member.id}
                            className="tc-fade whitespace-nowrap font-black uppercase leading-none tracking-[-0.045em] text-[#eceae8] dark:text-[#0d1011]"
                            style={{ fontFamily: DISPLAY_FONT, fontSize: U(215) }}
                        >
                            {member.name}
                        </span>
                    </div>

                    {/* Dimmed portrait behind the card */}
                    <div
                        className="pointer-events-none absolute left-1/2 overflow-hidden bg-[#edede8] dark:bg-[#0a0a0c]"
                        style={{
                            top: U(110),
                            width: U(575),
                            height: U(470),
                            transform: "translateX(-50%)",
                        }}
                    >
                        <div key={`portrait-${member.id}`} className="tc-fade h-full w-full">
                            <MemberPhoto
                                member={member}
                                hideOnFail
                                grayscale
                                className="h-full w-full opacity-[0.16] dark:opacity-[0.28]"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f6f4f0]/60 dark:to-[#030506]/70" />
                    </div>

                    {/* Neighbouring avatars (desktop) */}
                    <div
                        className="pointer-events-none absolute inset-x-0 z-[5] hidden lg:block"
                        style={{ top: U(601) }}
                    >
                        {TEAM.map((m, i) => {
                            const d = i - current;
                            const abs = Math.abs(d);
                            const visible = abs >= 1 && abs <= 2;
                            const offset =
                                Math.sign(d) *
                                (AVATAR_FIRST + (Math.min(abs, 3) - 1) * AVATAR_STEP);
                            return (
                                <button
                                    key={m.id}
                                    type="button"
                                    aria-label={`Show ${m.name}`}
                                    tabIndex={visible ? 0 : -1}
                                    onClick={() => goTo(i)}
                                    className={`absolute left-1/2 top-0 overflow-hidden rounded-full border-2 border-[#bbbbbb] bg-[#14161a] shadow-[0_8px_22px_rgba(0,0,0,0.22)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,0.8,0.25,1)] dark:border-[#aeb0b4] dark:shadow-[0_8px_24px_rgba(0,0,0,0.6)] ${abs === 2 ? "max-xl:!pointer-events-none max-xl:!opacity-0" : ""
                                        }`}
                                    style={{
                                        width: U(116),
                                        height: U(116),
                                        transform: `translate(calc(-50% + var(--u) * ${offset}), -50%)`,
                                        opacity: visible ? 1 : 0,
                                        pointerEvents: visible ? "auto" : "none",
                                    }}
                                >
                                    <MemberPhoto member={m} grayscale className="h-full w-full" />
                                </button>
                            );
                        })}
                    </div>

                    {/* Profile card */}
                    <div
                        className="absolute left-1/2 z-10 rounded-[34px] border border-black/[0.04] bg-white shadow-[0_30px_70px_rgba(20,20,30,0.14)] dark:border-white/[0.12] dark:bg-[#0b1014] dark:shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
                        style={{
                            top: U(429),
                            width: U(623),
                            height: U(383),
                            transform: "translateX(-50%)",
                            borderRadius: U(34),
                        }}
                    >
                        <div key={member.id} className="tc-fade absolute inset-0">
                            {/* Thumbnail (click to view full size) */}
                            <button
                                type="button"
                                onClick={() => setLightboxMember(member)}
                                aria-label={`View ${member.name} full photo`}
                                className="group/thumb absolute overflow-hidden border-2 border-white bg-[#14161a] shadow-[0_8px_20px_rgba(0,0,0,0.18)] dark:border-white/25 dark:shadow-none cursor-pointer transition-transform duration-200 hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E22B35]"
                                style={{
                                    left: U(36),
                                    top: U(-24),
                                    width: U(119),
                                    height: U(119),
                                    borderRadius: U(18),
                                }}
                            >
                                <MemberPhoto member={member} className="h-full w-full" />
                            </button>

                            {/* Name / role / socials */}
                            <div className="absolute" style={{ left: U(180), top: U(40), right: U(24) }}>
                                <h3
                                    className="truncate font-bold leading-[1.15] tracking-[-0.02em] text-[#0f1013] dark:text-white"
                                    style={{ fontFamily: DISPLAY_FONT, fontSize: F(27, 18) }}
                                >
                                    {member.name}
                                </h3>
                                <p
                                    className="truncate text-[#555962] dark:text-[#a1a5ad]"
                                    style={{ marginTop: U(4), fontSize: F(17, 12.5), lineHeight: 1.3 }}
                                >
                                    {member.role}
                                </p>
                                <div
                                    className="flex items-center text-[#555962] dark:text-[#a1a5ad]"
                                    style={{ marginTop: U(14), gap: 14 }}
                                >
                                    <a
                                        href="#"
                                        aria-label={`${member.name} on X`}
                                        className="transition-colors hover:text-[#d4112f] dark:hover:text-white"
                                    >
                                        <XMark className="h-[15px] w-[15px]" />
                                    </a>
                                    <a
                                        href="#"
                                        aria-label={`${member.name} on LinkedIn`}
                                        className="transition-colors hover:text-[#d4112f] dark:hover:text-white"
                                    >
                                        <LinkedinMark className="h-[17px] w-[17px]" />
                                    </a>
                                    <a
                                        href="#"
                                        aria-label={`Email ${member.name}`}
                                        className="transition-colors hover:text-[#d4112f] dark:hover:text-white"
                                    >
                                        <Mail className="h-[17px] w-[17px]" strokeWidth={1.7} />
                                    </a>
                                </div>
                            </div>

                            {/* Divider */}
                            <div
                                className="absolute h-px bg-[#e7e7e4] dark:bg-[#1c2128]"
                                style={{ left: U(36), right: U(36), top: U(153) }}
                            />

                            {/* Bio */}
                            <p
                                className="absolute line-clamp-4 overflow-hidden text-[#5a5f68] dark:text-white/70"
                                style={{
                                    left: U(36),
                                    right: U(36),
                                    top: U(172),
                                    fontSize: F(17, 12.5),
                                    lineHeight: `max(17px, ${U(27)})`,
                                }}
                            >
                                {member.bio}
                            </p>
                        </div>

                        {/* Controls */}
                        <div
                            className="absolute flex items-center justify-between"
                            style={{ left: U(36), right: U(36), top: U(306) }}
                        >
                            <div className="flex items-center" style={{ gap: U(10) }}>
                                <button
                                    type="button"
                                    onClick={() => goTo(current - 1)}
                                    disabled={current === 0}
                                    aria-label="Previous member"
                                    className="flex items-center justify-center rounded-full border border-[#dcdcd9] bg-white text-[#14161c] transition-colors enabled:hover:border-[#d4112f] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/30 dark:bg-black/30 dark:text-white"
                                    style={{ width: `max(30px, ${U(40)})`, height: `max(30px, ${U(40)})` }}
                                >
                                    <ArrowLeft className="h-4 w-4" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => goTo(current + 1)}
                                    disabled={current === total - 1}
                                    aria-label="Next member"
                                    className="flex items-center justify-center rounded-full border border-[#dcdcd9] bg-white text-[#14161c] transition-colors enabled:hover:border-[#d4112f] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/30 dark:bg-black/30 dark:text-white"
                                    style={{ width: `max(30px, ${U(40)})`, height: `max(30px, ${U(40)})` }}
                                >
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                            </div>

                            <a
                                href={member.href}
                                className="inline-flex items-center rounded-full bg-[#d4112f] font-semibold text-[#16120f] transition-transform hover:scale-[1.04] dark:text-white"
                                style={{
                                    height: `max(32px, ${U(43)})`,
                                    paddingInline: U(24),
                                    gap: 8,
                                    fontSize: F(15, 12),
                                }}
                            >
                                View Profile
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    {/* Progress dots */}
                    <div
                        className="absolute inset-x-0 z-10 flex items-center justify-center gap-2"
                        style={{ top: U(842), transform: "translateY(-50%)" }}
                        role="tablist"
                        aria-label="Team members"
                    >
                        {TEAM.map((m, i) => (
                            <button
                                key={m.id}
                                type="button"
                                role="tab"
                                aria-selected={i === current}
                                aria-label={m.name}
                                onClick={() => goTo(i)}
                                className={`h-[7px] cursor-pointer rounded-full transition-all duration-500 ${i === current
                                        ? "w-[28px] bg-[#d4112f]"
                                        : "w-[7px] bg-[#d6d4d2] hover:bg-[#b9b7b4] dark:bg-[#2d2f30] dark:hover:bg-white/40"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Full-size Photo Lightbox */}
            {lightboxMember && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={lightboxMember.name}
                    onClick={() => setLightboxMember(null)}
                    className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
                >
                    <button
                        type="button"
                        onClick={() => setLightboxMember(null)}
                        aria-label="Close full photo"
                        className="absolute right-4 top-4 sm:right-6 sm:top-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-[#E22B35] hover:border-[#E22B35] transition-colors cursor-pointer"
                    >
                        <X className="h-5 w-5" />
                    </button>

                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative flex flex-col items-center max-w-[92vw]"
                    >
                        <img
                            src={lightboxMember.photo}
                            alt={lightboxMember.name}
                            className="max-h-[80vh] max-w-[90vw] w-auto h-auto rounded-[14px] border border-white/15 object-contain shadow-[0_24px_80px_rgba(0,0,0,0.85)] bg-[#0b0d12]"
                        />
                        <div className="mt-4 text-center">
                            <p
                                className="text-[18px] sm:text-[20px] font-bold text-white"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                {lightboxMember.name}
                            </p>
                            <p className="mt-0.5 text-[13px] text-white/70">
                                {lightboxMember.role}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}


export default function AboutUsPage() {
    return (
        <main className="w-full bg-[#EFEFEE] dark:bg-[#000000] text-[#131314] dark:text-[#FFFFFF]">
            {/* ============================================================
          HERO SECTION
          ============================================================ */}
            <section className="w-full pt-24 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-10">
                <div className="mx-auto max-w-[1440px] rounded-[14px] overflow-hidden border border-black/10 dark:border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.18)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.75)] bg-[#0B0B0D]">
                    {/* Mountain Hero Visual */}
                    <div className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex flex-col items-center justify-center text-center px-6 py-16">
                        <img
                            src="/images/hero-mountains.jpg"
                            alt="MST Blockchain Mountain Landscape"
                            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-black/30 to-black/55"
                        />

                        <div className="relative z-10 max-w-[780px] mx-auto">
                            <h1
                                className="text-[42px] sm:text-[60px] lg:text-[74px] font-bold tracking-[-0.03em] leading-[1.03] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                <span className="block">About MST</span>
                                <span className="block">Blockchain</span>
                            </h1>

                            <p className="mt-5 mx-auto max-w-[540px] text-[14.5px] sm:text-[16px] leading-[1.55] text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                                Redefining digital systems with speed, trust, and
                                decentralization for the next generation of global economies.
                            </p>
                        </div>
                    </div>

                    {/* Bottom Metrics Bar */}
                    <div className="w-full bg-[#0A0A0C] border-t border-white/10">
                        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
                            {HERO_STATS.map((stat, idx) => (
                                <div
                                    key={stat.label}
                                    className={`flex items-baseline justify-center gap-2 py-6 sm:py-7 px-4 ${idx % 2 === 1 ? "border-l border-white/10 lg:border-l" : ""
                                        }`}
                                >
                                    <span
                                        className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold tracking-[-0.02em] leading-none text-white"
                                        style={{ fontFamily: DISPLAY_FONT }}
                                    >
                                        {stat.value}
                                    </span>
                                    <span className="text-[11px] sm:text-[12px] font-normal text-white/75">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================================================
          PRINCIPLES, MISSION & VISION, CORE INFRASTRUCTURE
          ============================================================ */}
            <section className="w-full py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-10 bg-[#EFEFEE] dark:bg-[#07080b]">
                <div className="mx-auto max-w-[1440px]">
                    {/* Principles Pill */}
                    <span className="inline-block rounded-[6px] border border-black/15 dark:border-white/15 bg-white/80 dark:bg-[#14161c] px-3 py-1 text-[11px] font-medium text-[#4B5563] dark:text-[#9CA3AF]">
                        Principles
                    </span>

                    {/* Editorial Headline */}
                    <h2
                        className="mt-6 max-w-[780px] text-[28px] sm:text-[40px] lg:text-[46px] font-medium leading-[1.15] tracking-[-0.025em]"
                        style={{ fontFamily: DISPLAY_FONT }}
                    >
                        <span className="text-[#131314] dark:text-white">
                            MST is built on a simple idea:{" "}
                        </span>
                        <span className="text-[#6B7280] dark:text-[#8E929B]">
                            blockchain should feel practical, not overwhelming.{" "}
                        </span>
                        <span className="text-[#131314] dark:text-white">
                            We focus on real-world scale.
                        </span>
                    </h2>

                    {/* Mission & Vision 2-Column Cards */}
                    <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {MISSION_VISION.map((card) => {
                            const Icon = card.icon;
                            return (
                                <div
                                    key={card.title}
                                    className="rounded-[12px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#101217] p-6 sm:p-9 transition-colors hover:border-[#E22B35]/50"
                                >
                                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#E22B35] text-white mb-9 sm:mb-12">
                                        <Icon className="w-5 h-5" />
                                    </div>

                                    <h3
                                        className="text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                                        style={{ fontFamily: DISPLAY_FONT }}
                                    >
                                        {card.title}
                                    </h3>
                                    <p className="mt-3 text-[14px] sm:text-[14.5px] leading-[1.65] text-[#4B5563] dark:text-[#8E929B]">
                                        {card.body}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    {/* Core Infrastructure */}
                    <div className="mt-14 sm:mt-20">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-8">
                            <h3
                                className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white"
                                style={{ fontFamily: DISPLAY_FONT }}
                            >
                                Core Infrastructure
                            </h3>
                            <p className="text-[13px] sm:text-[13.5px] text-[#6B7280] dark:text-[#8E929B]">
                                Every part of MST is built to handle real-world workloads.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                            {CORE_INFRASTRUCTURE.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.title}
                                        className={`rounded-[12px] border bg-white dark:bg-[#101217] p-6 sm:p-7 transition-colors ${item.featured
                                                ? "border-[#E22B35]/55"
                                                : "border-black/10 dark:border-white/10 hover:border-[#E22B35]/45"
                                            }`}
                                    >
                                        <div className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#171920] text-[#E22B35] mb-9 sm:mb-12">
                                            <Icon className="w-4 h-4" />
                                        </div>

                                        <h4
                                            className="text-[18px] sm:text-[19px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                                            style={{ fontFamily: DISPLAY_FONT }}
                                        >
                                            {item.title}
                                        </h4>
                                        <p className="mt-2.5 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#8E929B]">
                                            {item.body}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* NEW: Meet the MST Builders (scroll-pinned team carousel) */}
            <TeamCarouselSection />

            <NewsletterSection />
        </main>
    );
}