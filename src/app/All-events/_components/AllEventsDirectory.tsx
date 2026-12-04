"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Globe,
  GraduationCap,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { DIRECTORY_GRADIENTS } from "../_lib/format";
import type { EventCardData as EventView } from "../_lib/types";
import { SegmentedTabs } from "./SegmentedTabs";

type Filter = "all" | "college" | "corporate";

const COLUMN_COUNT = 4;
/** Resting vertical stagger of the four columns (px), as in the reference. */
const COLUMN_OFFSETS = [40, 0, 70, 20];
/** Breathing room below the last card when a column is fully scrolled. */
const BOTTOM_PADDING = 48;
/** >1 slows the column travel relative to page scroll. */
const SCROLL_FACTOR = 1.15;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function iconFor(event: EventView): LucideIcon {
  if (event.category === "college") return GraduationCap;
  const text = `${event.label} ${event.heading}`.toLowerCase();
  if (/conference|hackathon|developer|builder/.test(text)) return Globe;
  if (/summit|ignite|launch/.test(text)) return Rocket;
  if (/exhibition|expo|enterprise|industry/.test(text)) return Building2;
  return Globe;
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

export function AllEventsDirectory({ events }: { events: EventView[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const isDesktop = useIsDesktop();

  const counts = useMemo(
    () => ({
      all: events.length,
      college: events.filter((e) => e.category === "college").length,
      corporate: events.filter((e) => e.category === "corporate").length,
    }),
    [events]
  );

  const visible = useMemo(
    () => (filter === "all" ? events : events.filter((e) => e.category === filter)),
    [events, filter]
  );

  const columns = useMemo(() => {
    const cols: EventView[][] = Array.from({ length: COLUMN_COUNT }, () => []);
    visible.forEach((e, i) => cols[i % COLUMN_COUNT].push(e));
    return cols;
  }, [visible]);

  /* ---------- sticky column parallax (desktop only) ---------- */
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);
  const travelRef = useRef<number[]>([]);
  const [sectionHeight, setSectionHeight] = useState<number | null>(null);

  const applyScroll = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    const total = section.offsetHeight - window.innerHeight;
    const progress =
      total > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / total)) : 0;
    colRefs.current.forEach((col, i) => {
      if (!col) return;
      const y = COLUMN_OFFSETS[i] - progress * (travelRef.current[i] ?? 0);
      col.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    });
  }, []);

  const measure = useCallback(() => {
    const bar = barRef.current;
    if (!isDesktop || !bar) {
      setSectionHeight(null);
      colRefs.current.forEach((col) => col && (col.style.transform = ""));
      return;
    }
    // Height of the sticky viewport below the header bar (pt-6 = 24px).
    const available = window.innerHeight - bar.offsetHeight - 24;
    travelRef.current = colRefs.current.map((col, i) =>
      col ? Math.max(0, col.scrollHeight + COLUMN_OFFSETS[i] + BOTTOM_PADDING - available) : 0
    );
    const maxTravel = Math.max(0, ...travelRef.current);
    setSectionHeight(window.innerHeight + maxTravel * SCROLL_FACTOR);
    applyScroll();
  }, [isDesktop, applyScroll]);

  useIsoLayoutEffect(() => {
    measure();
  }, [measure, visible]);

  useEffect(() => {
    if (!isDesktop) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(applyScroll);
    };
    const onResize = () => measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    // Images can change card heights after first paint.
    const ro = new ResizeObserver(() => measure());
    colRefs.current.forEach((col) => col && ro.observe(col));
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, [isDesktop, applyScroll, measure, visible]);

  const handleFilter = (next: Filter) => {
    setFilter(next);
    // Keep the directory header in view when the list height changes.
    const section = sectionRef.current;
    if (section && section.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: window.scrollY + section.getBoundingClientRect().top });
    }
  };

  const sticky = isDesktop && sectionHeight !== null;

  return (
    <section
      ref={sectionRef}
      id="all-events"
      aria-label="All Events List"
      className="relative w-full overflow-clip scroll-mt-0"
      style={sticky ? { height: sectionHeight } : undefined}
    >
      <div
        className={`w-full flex flex-col bg-[#EFEFEE] dark:bg-[#000000] ${
          sticky ? "sticky top-0 h-screen overflow-hidden justify-between" : "relative"
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-micro-dots opacity-[0.35] dark:hidden" />
          <div className="absolute inset-0 hidden dark:block bg-scanlines opacity-[0.24]" />
          <div className="absolute inset-0 bg-film-grain opacity-[0.04]" />
        </div>

        <div
          ref={barRef}
          className="relative z-20 w-full border-b backdrop-blur-md border-black/10 bg-[#EFEFEE]/85 dark:border-white/10 dark:bg-[#000000]/85">
          <div className="editorial-container py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                All Events Directory
              </span>
              <h2 className="text-[24px] sm:text-[32px] font-bold leading-[1.1] tracking-[-0.025em] text-[#131314] dark:text-[#ffffff]">
                All MST Events
              </h2>
            </div>
            <SegmentedTabs
              ariaLabel="Filter events by track"
              value={filter}
              onChange={handleFilter}
              countStyle="inline"
              className="self-start sm:self-auto"
              options={[
                { value: "all", label: "All", count: counts.all },
                { value: "college", label: "Universities", count: counts.college },
                { value: "corporate", label: "Corporate", count: counts.corporate },
              ]}
            />
          </div>
        </div>

        <div
          className={`relative z-10 px-4 sm:px-8 max-w-[1400px] mx-auto w-full pt-6 ${
            sticky ? "flex-1 overflow-hidden" : "pb-16"
          }`}
        >
          {visible.length === 0 ? (
            <p className="py-24 text-center text-[14px] text-[#6B7280] dark:text-[#9AA3A6]">
              No events in this track yet.
            </p>
          ) : isDesktop ? (
            <div key={filter} className="grid grid-cols-4 gap-4 items-start">
              {columns.map((col, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    colRefs.current[i] = el;
                  }}
                  style={{ transform: `translate3d(0, ${COLUMN_OFFSETS[i]}px, 0)` }}
                  className="flex flex-col gap-4 will-change-transform"
                >
                  {col.map((event) => (
                    <DirectoryCard
                      key={event.slug}
                      event={event}
                      gradient={
                        DIRECTORY_GRADIENTS[visible.indexOf(event) % DIRECTORY_GRADIENTS.length]
                      }
                    />
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div key={filter} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {visible.map((event, i) => (
                <DirectoryCard
                  key={event.slug}
                  event={event}
                  gradient={DIRECTORY_GRADIENTS[i % DIRECTORY_GRADIENTS.length]}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function DirectoryCard({ event, gradient }: { event: EventView; gradient: string }) {
  const Icon = iconFor(event);
  return (
    <Link
      href={event.href}
      className={`group relative h-[214px] sm:h-[310px] rounded-[20px] sm:rounded-[22px] border border-white/15 p-4 sm:p-5 flex flex-col justify-between overflow-hidden text-white shadow-[0_20px_50px_rgba(15,23,42,0.18)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-[1.02] hover:border-white/35 bg-gradient-to-br ${gradient}`}
    >
      {event.cardImage && (
        <>
          <img
            src={event.cardImage}
            alt=""
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity transition-opacity duration-500 group-hover:opacity-45"
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradient} opacity-75`}
          />
        </>
      )}

      <div className="relative flex-1 flex items-center justify-center">
        <div className="w-14 h-14 rounded-[16px] sm:w-20 sm:h-20 sm:rounded-[20px] bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
          <Icon className="w-7 h-7 sm:w-10 sm:h-10 text-white" />
        </div>
      </div>

      <div className="relative flex flex-col gap-2 sm:gap-2.5">
        <div>
          <span className="block text-[11px] font-medium text-white/75">
            {event.label} · {event.dateLabel}
          </span>
          <h3 className="mt-0.5 text-[18px] sm:text-[20px] font-bold leading-[1.2] tracking-[-0.02em] text-white line-clamp-2">
            {event.title}
          </h3>
        </div>
        <span className="w-full rounded-full bg-white text-[#111315] py-2 px-4 text-center text-[12px] font-bold tracking-[-0.01em] group-hover:bg-[#e22b35] group-hover:text-white transition-colors">
          See details
        </span>
      </div>
    </Link>
  );
}
