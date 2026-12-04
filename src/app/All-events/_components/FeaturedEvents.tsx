"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BrandButton } from "@/components/ui/Button";
import { FEATURED_GRADIENTS, watermarkFor } from "../_lib/format";
import type { EventCardData as EventView } from "../_lib/types";
import { SegmentedTabs } from "./SegmentedTabs";

type Filter = "all" | "upcoming" | "past";
const MAX_CARDS = 4;

/**
 * Highlight pool: CMS-featured events first, then upcoming (soonest first),
 * then corporate flagships, then everything else (most recent first).
 */
function rankHighlights(events: EventView[]): EventView[] {
  const score = (e: EventView) =>
    (e.featured ? 4 : 0) + (e.phase === "upcoming" ? 2 : 0) + (e.category === "corporate" ? 1 : 0);
  return [...events].sort((a, b) => {
    const diff = score(b) - score(a);
    if (diff !== 0) return diff;
    const at = a.date?.getTime() ?? 0;
    const bt = b.date?.getTime() ?? 0;
    return a.phase === "upcoming" && b.phase === "upcoming" ? at - bt : bt - at;
  });
}

export function FeaturedEvents({ events }: { events: EventView[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const ranked = useMemo(() => rankHighlights(events), [events]);
  const pools = useMemo(
    () => ({
      all: ranked.slice(0, MAX_CARDS),
      upcoming: ranked.filter((e) => e.phase === "upcoming").slice(0, MAX_CARDS),
      past: ranked.filter((e) => e.phase === "past").slice(0, MAX_CARDS),
    }),
    [ranked]
  );
  const visible = pools[filter];

  return (
    <section
      id="corporate-events"
      aria-label="Best and Upcoming Events"
      className="relative w-full py-16 lg:py-24 border-b overflow-hidden bg-[#FFFFFF] border-black/10 dark:bg-[#000000] dark:border-white/10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-micro-dots opacity-[0.20]" />
        <div className="absolute inset-0 bg-film-grain opacity-[0.04]" />
      </div>

      <div className="relative z-10 editorial-container flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
              Featured Highlights &amp; Upcoming
            </span>
            <h2 className="mt-2 text-[28px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.08] tracking-[-0.025em] text-[#131314] dark:text-[#ffffff]">
              Best &amp; Upcoming Events
            </h2>
            <p className="mt-2 text-[14.5px] text-[#4B5563] dark:text-[#9AA3A6] max-w-[600px]">
              Explore our flagship summit presentations, developer conferences, and upcoming
              ecosystem gatherings.
            </p>
          </div>
          <SegmentedTabs
            ariaLabel="Filter featured events"
            value={filter}
            onChange={setFilter}
            className="shrink-0 self-start md:self-auto"
            options={[
              { value: "all", label: "All", count: pools.all.length },
              { value: "upcoming", label: "Upcoming", count: pools.upcoming.length },
              { value: "past", label: "Past", count: pools.past.length },
            ]}
          />
        </div>

        {visible.length === 0 ? (
          <div className="rounded-[18px] border border-dashed border-black/15 dark:border-white/15 px-6 py-14 text-center">
            <p className="text-[16px] font-bold text-[#131314] dark:text-white">
              No upcoming events announced yet.
            </p>
            <p className="mt-1.5 text-[13.5px] text-[#6B7280] dark:text-[#9AA3A6]">
              New summits and CampusVerse editions are added here as soon as they&apos;re
              confirmed.
            </p>
          </div>
        ) : (
          <div
            key={filter}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            style={{ animation: "fade-emerge 320ms ease-out both" }}
          >
            {visible.map((event, i) => (
              <FeaturedCard
                key={event.slug}
                event={event}
                gradient={FEATURED_GRADIENTS[i % FEATURED_GRADIENTS.length]}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function FeaturedCard({ event, gradient }: { event: EventView; gradient: string }) {
  return (
    <div className="group rounded-[18px] border p-4 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1 bg-white border-black/10 hover:border-[#e22b35]/60 shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:shadow-none dark:bg-[#0B0D12] dark:border-white/15">
      <div className="flex flex-col gap-4">
        <Link
          href={event.href}
          aria-label={event.title}
          className={`relative h-[170px] rounded-[12px] border border-white/20 p-4 flex flex-col justify-between overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.35)] bg-gradient-to-br ${gradient}`}
        >
          {event.cardImage && (
            <>
              <img
                src={event.cardImage}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-luminosity transition-transform duration-700 group-hover:scale-[1.06]"
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-70`}
              />
            </>
          )}
          <div className="relative z-10 flex items-center justify-between text-[11.5px] font-semibold text-white/90">
            <span className="truncate pr-2">{event.label}</span>
            <span className="shrink-0">{event.phaseLabel}</span>
          </div>
          <div
            aria-hidden="true"
            className="relative z-10 pointer-events-none select-none -mb-3 -ml-1 text-[58px] font-black leading-[0.85] tracking-[-0.04em] text-black/22 drop-shadow-[0_1px_1px_rgba(255,255,255,0.22)]"
          >
            {watermarkFor(event)}
          </div>
        </Link>

        <div className="flex flex-col items-start gap-1.5 px-1">
          <span className="text-[12.5px] font-semibold text-[#e22b35]">{event.dateLabel}</span>
          <Link
            href={event.href}
            className="text-[16px] font-bold leading-[1.3] tracking-[-0.015em] text-[#131314] dark:text-[#ffffff] line-clamp-2 group-hover:text-[#e22b35] transition-colors"
          >
            {event.title}
          </Link>
          {event.venue && (
            <span className="text-[12.5px] text-[#6B7280] dark:text-[#9AA3A6]">
              {event.venue}
            </span>
          )}
        </div>
      </div>

      <div className="pt-1">
        <BrandButton href={event.href} tone="light" size="compact" className="w-full">
          View Details
        </BrandButton>
      </div>
    </div>
  );
}
