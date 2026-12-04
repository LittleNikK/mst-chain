"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import { DISPLAY_FONT, EVENTS_BASE_PATH } from "../_lib/format";
import type { EventCardData as EventView } from "../_lib/types";
import { SegmentedTabs } from "./SegmentedTabs";

type Filter = "all" | "upcoming" | "past";

interface CategoryEventsViewProps {
  events: EventView[];
  heroLabel: string;
  heading: string;
  subheading: string;
  heroImage: string;
  listTitle: string;
  listSubtitle: string;
}

export function CategoryEventsView({
  events,
  heroLabel,
  heading,
  subheading,
  heroImage,
  listTitle,
  listSubtitle,
}: CategoryEventsViewProps) {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(
    () => ({
      all: events.length,
      upcoming: events.filter((e) => e.phase === "upcoming").length,
      past: events.filter((e) => e.phase === "past").length,
    }),
    [events]
  );
  const visible = filter === "all" ? events : events.filter((e) => e.phase === filter);

  // CMS headings use "\n" to break lines; the last line gets the brand accent.
  // Non-breaking space keeps a trailing "&" from wrapping onto its own line.
  const lines = heading
    .split(/\n+/)
    .map((l) => l.trim().replace(/ &$/, " &"))
    .filter(Boolean);
  const accentLine = lines.length > 1 ? lines.pop() : null;

  return (
    <>
      <section
        aria-label={`${heroLabel} Hero`}
        className="relative w-full min-h-[calc(100vh-5rem)] flex flex-col justify-between py-10 lg:py-16 border-b overflow-hidden border-white/10 bg-[#05070B]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={heroImage}
            alt=""
            className="h-full w-full object-cover object-center"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#000000]/88 via-[#000000]/32 to-transparent" />
        </div>

        <div className="relative z-10 editorial-container w-full">
          <Link
            href={EVENTS_BASE_PATH}
            className="inline-flex items-center gap-2 self-start text-[13px] font-semibold transition-colors hover:text-[#e22b35] text-white/80"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Events</span>
          </Link>
        </div>

        <div
          className="relative z-10 editorial-container w-full flex flex-col gap-5 mt-auto pt-16"
          style={{ animation: "fade-emerge 600ms ease-out both" }}
        >
          <h1
            className="max-w-[780px] text-[38px] sm:text-[54px] lg:text-[66px] font-black uppercase leading-[0.98] tracking-[-0.03em] text-[#ffffff]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {lines.join(" ")}
            {accentLine && <span className="block text-[#e22b35]">{accentLine}</span>}
          </h1>
          <p className="max-w-[580px] text-[16px] leading-[1.65] text-[#C6CCCD]">{subheading}</p>
        </div>
      </section>

      <section
        aria-label={`${heroLabel} List`}
        className="relative w-full py-16 lg:py-24 overflow-hidden bg-[#FFFFFF] dark:bg-[#000000]"
      >
        <div className="editorial-container flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-[26px] sm:text-[34px] font-bold tracking-[-0.02em] text-[#131314] dark:text-[#ffffff]">
                {listTitle}
              </h2>
              <p className="mt-1 text-[14px] text-[#6B7280] dark:text-[#9AA3A6]">{listSubtitle}</p>
            </div>
            <SegmentedTabs
              ariaLabel="Filter by phase"
              value={filter}
              onChange={setFilter}
              className="self-start sm:self-auto"
              options={[
                { value: "all", label: "All", count: counts.all },
                { value: "upcoming", label: "Upcoming", count: counts.upcoming },
                { value: "past", label: "Past", count: counts.past },
              ]}
            />
          </div>

          {visible.length === 0 ? (
            <div className="rounded-[20px] border border-dashed border-black/15 dark:border-white/15 px-6 py-16 text-center">
              <p className="text-[16px] font-bold text-[#131314] dark:text-white">
                {filter === "upcoming" ? "No upcoming events announced yet." : "No events here yet."}
              </p>
              <p className="mt-1.5 text-[13.5px] text-[#6B7280] dark:text-[#9AA3A6]">
                Check back soon — new editions are published here as soon as they&apos;re confirmed.
              </p>
            </div>
          ) : (
            <div
              key={filter}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              style={{ animation: "fade-emerge 320ms ease-out both" }}
            >
              {visible.map((event) => (
                <CategoryCard key={event.slug} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function CategoryCard({ event }: { event: EventView }) {
  const pill =
    "inline-flex items-center gap-1.5 rounded-full border backdrop-blur-sm px-3 py-1 text-[11px] font-medium border-white/20 bg-white/10 text-white/90";
  return (
    <Link
      href={event.href}
      className="group relative min-h-[290px] sm:min-h-[320px] rounded-[20px] border p-7 sm:p-9 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#e22b35]/65 bg-[#070A12] border-white/15 text-white shadow-[0_24px_70px_rgba(15,23,42,0.16)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {event.cardImage && (
          <img
            src={event.cardImage}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-right transition-transform duration-700 group-hover:scale-[1.04] opacity-85"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070A12]/96 via-[#070A12]/80 to-[#070A12]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070A12]/85 via-transparent to-[#070A12]/35" />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[-0.01em] text-white/90">
          <span className="w-2 h-2 rounded-full bg-[#e22b35]" />
          {event.label}
        </span>
        <span className="rounded-full border backdrop-blur-sm px-3 py-0.5 text-[11px] font-semibold border-white/20 bg-white/10 text-white/90">
          {event.phaseLabel}
        </span>
      </div>

      <div className="relative z-10 max-w-[380px] flex flex-col gap-3 mt-8">
        <h3 className="text-[22px] sm:text-[26px] font-bold leading-[1.15] tracking-[-0.02em] transition-colors group-hover:text-[#e22b35] text-white">
          {event.title}
        </h3>
        {event.excerpt && (
          <p className="text-[13.5px] leading-[1.55] line-clamp-2 text-[#C6CCCD]">{event.excerpt}</p>
        )}
        <div className="pt-2 flex flex-wrap items-center gap-2">
          <span className={pill}>
            <Calendar className="w-3.5 h-3.5" />
            {event.dateLabel}
          </span>
          {event.venue && (
            <span className={pill}>
              <MapPin className="w-3.5 h-3.5" />
              {event.venue}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
