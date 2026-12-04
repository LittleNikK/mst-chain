"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

/** Photo grid from the CMS `media` array with a keyboard-friendly lightbox. */
export function EventGallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length]
  );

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

  return (
    <>
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 ${
          images.length % 3 === 0 ? "md:grid-cols-3" : ""
        }`}
      >
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open photo ${i + 1} of ${images.length}`}
            className="group relative aspect-[4/3] overflow-hidden rounded-[14px] border border-black/10 dark:border-white/12 bg-[#F3F4F6] dark:bg-[#0B0D12] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e22b35]"
          >
            <img
              src={src}
              alt={`${title} — photo ${i + 1}`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </button>
        ))}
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
