import { Calendar, MapPin } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { DISPLAY_FONT } from "../_lib/format";
import { HeroCornerGrids } from "./Decor";

export function EventsHero({ shippedCount }: { shippedCount: number }) {
  return (
    <section
      aria-label="Events Hero"
      className="relative w-full min-h-[calc(100vh-5rem)] bg-gradient-to-br from-[#E22B35] via-[#C81E28] to-[#94141C] text-white flex flex-col justify-between overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-film-grain opacity-[0.06]"
      />
      <HeroCornerGrids />

      <div className="relative z-10 editorial-container flex-1 flex flex-col justify-between py-12 lg:py-16">
        <div className="h-2" />

        <div
          className="mx-auto max-w-[860px] text-center py-8"
          style={{ animation: "fade-emerge 600ms ease-out both" }}
        >
          <span className="inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white mb-6">
            ALL EVENTS
          </span>
          <h1
            className="text-[42px] sm:text-[64px] lg:text-[80px] font-black uppercase leading-[0.98] tracking-[-0.03em] text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            JOIN US AT MST
            <span className="block mt-1">ECOSYSTEM EVENTS</span>
          </h1>
          <p className="mt-6 mx-auto max-w-[580px] text-[15.5px] sm:text-[17.5px] leading-[1.6] text-white/88">
            Track what&apos;s next and revisit what shipped across corporate summits,
            developer conferences, and university editions.
          </p>
        </div>

        <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-wrap items-center gap-8 sm:gap-12">
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/75">
                <MapPin className="w-3.5 h-3.5" />
                EVENT TRACKS
              </span>
              <span className="text-[15px] font-bold text-white">
                Corporate &amp; CampusVerse
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/75">
                <Calendar className="w-3.5 h-3.5" />
                ALL EVENTS
              </span>
              <span className="text-[15px] font-bold text-white">
                {shippedCount} Shipped Editions
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <BrandButton href="#all-events" tone="light" size="compact">
              EXPLORE ALL EVENTS
            </BrandButton>
            <a
              href="http://localhost:3001/All-events/corporate"
              className="inline-flex items-center justify-center h-[40px] rounded-[10px] border border-white/40 bg-white/10 px-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-white hover:bg-white/20 transition-colors"
            >
              CORPORATE ARCHIVE
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
