"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

const AUTO_MS = 3800;

/**
 * Horizontally scrolling photo carousel (snap, arrows, drag/swipe, gentle
 * auto-advance) with a keyboard-friendly lightbox.
 */
export function EventGallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length]
  );

  /** Scroll the track by one slide; wraps to the start at the end. */
  const slide = useCallback((dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    const by = (first?.offsetWidth ?? el.clientWidth) + gap;
    const max = el.scrollWidth - el.clientWidth;
    if (dir === 1 && el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && el.scrollLeft <= 4) el.scrollTo({ left: max, behavior: "smooth" });
    else el.scrollBy({ left: dir * by, behavior: "smooth" });
  }, []);

  // Track position for the progress bar and arrow states.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 1);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [images.length]);

  // Gentle auto-advance; pauses on hover/focus/touch, in the lightbox, and for reduced motion.
  useEffect(() => {
    if (images.length < 2 || open !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!paused.current && document.visibilityState === "visible") slide(1);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [images.length, open, slide]);

  // Lightbox keys + scroll lock.
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  if (images.length === 0) return null;

  const arrow =
    "w-11 h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer border-black/15 bg-white text-[#131314] hover:bg-[#e22b35] hover:border-[#e22b35] hover:text-white dark:border-white/20 dark:bg-white/5 dark:text-white";

  return (
    <>
      <div
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onFocusCapture={() => (paused.current = true)}
        onBlurCapture={() => (paused.current = false)}
        onTouchStart={() => (paused.current = true)}
      >
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
              Event Gallery
            </span>
            <h2 className="text-[24px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white">
              Moments from the event
              <span className="ml-3 align-middle text-[13px] font-semibold text-[#6B7280] dark:text-[#9AA3A6]">
                {images.length} photos
              </span>
            </h2>
          </div>
          {images.length > 1 && (
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => slide(-1)} aria-label="Previous photos" className={arrow}>
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button type="button" onClick={() => slide(1)} aria-label="Next photos" className={arrow}>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        <div
          ref={track}
          data-no-reveal
          role="region"
          aria-roledescription="carousel"
          aria-label={`${title} photos`}
          className="mt-6 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open photo ${i + 1} of ${images.length}`}
              className="group relative shrink-0 snap-start w-[85%] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)] aspect-[4/3] overflow-hidden rounded-[16px] border border-black/10 dark:border-white/12 bg-[#F3F4F6] dark:bg-[#0B0D12] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e22b35]"
            >
              <img
                src={src}
                alt={`${title} — photo ${i + 1}`}
                loading={i < 3 ? "eager" : "lazy"}
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-0.5 font-mono text-[11px] text-white backdrop-blur-sm">
                {String(i + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>

        {images.length > 1 && (
          <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10" aria-hidden="true">
            <div
              className="h-full rounded-full bg-[#e22b35] transition-[width] duration-300"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
        )}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photos`}
          className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10"
          onClick={close}
          style={{ animation: "fade-emerge 200ms ease-out both" }}
        >
          <img
            src={images[open]}
            alt={`${title} — photo ${open + 1}`}
            className="max-h-full max-w-full rounded-[12px] object-contain shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 w-10 h-10 rounded-[10px] border border-white/20 bg-white/10 text-white flex items-center justify-center hover:border-[#e22b35] hover:text-[#e22b35] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/20 bg-white/10 text-white flex items-center justify-center hover:bg-[#e22b35] hover:border-[#e22b35] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/20 bg-white/10 text-white flex items-center justify-center hover:bg-[#e22b35] hover:border-[#e22b35] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[12px] font-semibold tracking-[0.08em] text-white/70">
                {open + 1} / {images.length}
              </span>
            </>
          )}
        </div>
      )}
    </>
  );
}
