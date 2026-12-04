"use client";

import { useEffect, useState } from "react";
import { Check, Link2, Linkedin } from "lucide-react";
import type { TocItem } from "../_lib/types";

/** Thin red bar at the very top that tracks progress through the article body. */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const el = document.getElementById(targetId);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const done = Math.min(1, Math.max(0, -rect.top / Math.max(1, total)));
      setProgress(done);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [targetId]);

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent pointer-events-none">
      <div
        className="h-full origin-left bg-[#e22b35] transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

/** "On this page" list with scroll-spy highlighting of the current section. */
export function ArticleToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const headings = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!headings.length) return;

    const onScroll = () => {
      const line = window.innerHeight * 0.25;
      let current = headings[0]!.id;
      for (const h of headings) {
        if (h.getBoundingClientRect().top - line <= 0) current = h.id;
        else break;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  if (!items.length) return null;

  return (
    <nav aria-label="On this page">
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
        On this page
      </span>
      <ol className="mt-4 flex flex-col border-l border-black/10 dark:border-white/12">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`-ml-px block border-l-2 py-1.5 text-[13px] leading-[1.45] transition-colors ${
                  item.level === 3 ? "pl-7" : "pl-4"
                } ${
                  isActive
                    ? "border-[#e22b35] font-semibold text-[#131314] dark:text-white"
                    : "border-transparent text-[#6B7280] hover:text-[#131314] dark:text-[#9AA3A6] dark:hover:text-white"
                }`}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function ShareButtons({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState(path);

  useEffect(() => setUrl(`${window.location.origin}${path}`), [path]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };

  const btn =
    "grid h-10 w-10 place-items-center rounded-[10px] border transition-colors bg-white border-black/12 text-[#131314] hover:border-[#e22b35] hover:text-[#e22b35] dark:bg-[#0B0D12] dark:border-white/15 dark:text-white dark:hover:border-[#e22b35] dark:hover:text-[#e22b35] cursor-pointer";

  return (
    <div>
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7280] dark:text-[#9AA3A6]">
        Share
      </span>
      <div className="mt-3 flex gap-2">
        <a
          href={`https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
          className={btn}
        >
          <XLogo className="h-4 w-4" />
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          className={btn}
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <button type="button" onClick={copy} aria-label="Copy link" className={btn}>
          {copied ? <Check className="h-4 w-4 text-[#059669]" /> : <Link2 className="h-4 w-4" />}
        </button>
        <span role="status" className="sr-only">
          {copied ? "Link copied" : ""}
        </span>
      </div>
    </div>
  );
}
