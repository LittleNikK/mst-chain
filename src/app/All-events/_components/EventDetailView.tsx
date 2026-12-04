import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, MapPin } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { DISPLAY_FONT, EVENTS_BASE_PATH, toParagraphs } from "../_lib/format";
import type { EventView } from "../_lib/types";
import { EventGallery } from "./EventGallery";

function resolveCta(event: EventView) {
  if (event.ctaLink) {
    return { label: event.ctaLabel || "Learn More", href: event.ctaLink, external: /^https?:/i.test(event.ctaLink) };
  }
  if (event.bookingLink && event.phase === "upcoming") {
    return { label: "Book Your Spot", href: event.bookingLink, external: /^https?:/i.test(event.bookingLink) };
  }
  return event.category === "college"
    ? { label: "Explore More University Events", href: `${EVENTS_BASE_PATH}/universities`, external: false }
    : { label: "Explore More Corporate Events", href: `${EVENTS_BASE_PATH}/corporate`, external: false };
}

const sectionLabel = "text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]";

export function EventDetailView({ event, more }: { event: EventView; more: EventView[] }) {
  const cta = resolveCta(event);
  const paragraphs = toParagraphs(event.description);
  const tagDiffers = event.label !== event.categoryLabel;
  // The cover is already shown above the copy — don't repeat it in the gallery.
  const galleryImages = event.gallery.filter((src) => src !== event.cardImage);

  return (
    <>
      {/* ---------- Overview ---------- */}
      <section
        aria-label="Event Overview"
        className="relative w-full py-16 lg:py-24 border-b overflow-hidden bg-[#F8F9FB] border-black/10 dark:bg-[#000000] dark:border-white/10"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint-ticks opacity-50" />
        <div
          className="relative z-10 editorial-container flex flex-col gap-6 max-w-[920px]"
          style={{ animation: "fade-emerge 500ms ease-out both" }}
        >
          <Link
            href={EVENTS_BASE_PATH}
            className="inline-flex items-center gap-2 self-start text-[13px] font-semibold text-[#6B7280] dark:text-[#9AA3A6] hover:text-[#e22b35] dark:hover:text-[#e22b35] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Events</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-[12px]">
            <span className="rounded-full bg-[#e22b35] px-3 py-1 font-semibold uppercase tracking-[0.08em] text-white">
              {event.category === "college" ? "University Event" : "Corporate Event"}
            </span>
            {tagDiffers && (
              <span className="rounded-full border border-[#e22b35]/35 bg-[#e22b35]/10 px-3 py-1 font-semibold text-[#e22b35]">
                {event.label}
              </span>
            )}
            <span
              className={`font-semibold ${
                event.phase === "upcoming" ? "text-[#059669]" : "text-[#6B7280] dark:text-[#9AA3A6]"
              }`}
            >
              {event.phaseLabel}
            </span>
          </div>

          <h1
            className="text-[32px] sm:text-[44px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-[#131314] dark:text-[#ffffff]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {event.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-[14px] text-[#4B5563] dark:text-[#9AA3A6]">
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {event.dateLabel}
            </span>
            {event.venue && (
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {event.venue}
              </span>
            )}
          </div>

          <div className="pt-2">
            <BrandButton href={cta.href} external={cta.external} tone="light" size="compact">
              {cta.label}
            </BrandButton>
          </div>
        </div>
      </section>

      {/* ---------- Details ---------- */}
      <section
        aria-label="Event Details"
        className="relative w-full py-16 lg:py-24 border-b bg-[#FFFFFF] border-black/10 dark:bg-[#000000] dark:border-white/10"
      >
        <div className="editorial-container flex flex-col gap-12 max-w-[920px]">
          {event.cardImage && (
            <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden rounded-[20px] border border-black/10 dark:border-white/12 bg-[#F3F4F6] dark:bg-[#0B0D12]">
              <img
                src={event.cardImage}
                alt={event.title}
                className="absolute inset-0 h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
          )}

          {paragraphs.length > 0 && (
            <div>
              <span className={sectionLabel}>About the Event</span>
              <div className="mt-3 flex flex-col gap-4">
                {paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-[16px] sm:text-[17.5px] leading-[1.7] text-[#4B5563] dark:text-[#9AA3A6]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          )}

          {event.keyTopics.length > 0 && (
            <div>
              <span className={sectionLabel}>Key Topics &amp; Outcomes</span>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                {event.keyTopics.map((topic, i) => (
                  <div
                    key={`${topic.heading}-${i}`}
                    className="rounded-[16px] border p-7 flex flex-col gap-3 bg-[#F8F9FB] border-black/10 dark:bg-[#0B0D12] dark:border-white/12"
                  >
                    {topic.heading && (
                      <h2 className="text-[14px] font-bold uppercase tracking-[0.06em] text-[#131314] dark:text-[#ffffff]">
                        {topic.heading}
                      </h2>
                    )}
                    {topic.description && (
                      <p className="text-[14px] leading-[1.65] text-[#4B5563] dark:text-[#9AA3A6]">
                        {topic.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {galleryImages.length > 0 && (
            <div>
              <span className={sectionLabel}>Event Gallery</span>
              <div className="mt-4">
                <EventGallery images={galleryImages} title={event.title} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ---------- More events ---------- */}
      {more.length > 0 && (
        <section aria-label="More Events" className="w-full py-16 lg:py-20 bg-[#FFFFFF] dark:bg-[#000000]">
          <div className="editorial-container flex flex-col gap-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#131314] dark:text-[#ffffff]">
                More MST Events
              </h2>
              <Link
                href={EVENTS_BASE_PATH}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#e22b35] hover:underline"
              >
                <span>All Events</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {more.map((e) => (
                <Link
                  key={e.slug}
                  href={e.href}
                  className="group rounded-[16px] border p-6 flex flex-col justify-between gap-4 transition-colors bg-[#F8F9FB] border-black/10 hover:border-[#e22b35] dark:bg-[#0B0D12] dark:border-white/12 dark:hover:border-[#e22b35]"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#e22b35]">
                      {e.label} · {e.dateLabel}
                    </span>
                    <h3 className="mt-2 text-[17px] font-bold leading-[1.3] text-[#131314] dark:text-[#ffffff] group-hover:text-[#e22b35] transition-colors">
                      {e.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#6B7280] dark:text-[#9AA3A6] group-hover:text-[#131314] dark:group-hover:text-[#ffffff]">
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
