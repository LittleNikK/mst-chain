"use client";

import { useEffect, useRef } from "react";
import "./SectionReveal.css";

const HEADING = "h1, h2";
const ITEMS =
  "h3, p, li, img, table, dl, form, a[href], button, [data-reveal-item], .rounded-\\[16px\\], .rounded-\\[18px\\], .rounded-\\[20px\\], .rounded-\\[24px\\]";
/** Elements that already animate themselves, or must never be hidden. */
const SKIP = ".reveal, [aria-hidden='true'], [data-no-reveal], .sticky, .fixed";

/**
 * Gives the sections of the enclosing <main> the same opening as the solution
 * pages: headings slide up out of a mask and content fades up in a short
 * stagger, once, as each block scrolls into view. Render it inside <main>.
 */
export function SectionReveal() {
  const probe = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = probe.current?.closest("main");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const sections = Array.from(
      root.querySelectorAll<HTMLElement>("section"),
    ).filter((s) => !s.parentElement?.closest("section"));

    const marked = new Set<HTMLElement>();
    const isNested = (el: HTMLElement, stop: HTMLElement) => {
      for (let p = el.parentElement; p && p !== stop; p = p.parentElement) {
        if (marked.has(p)) return true;
      }
      return false;
    };
    for (const section of sections) {
      for (const h of section.querySelectorAll<HTMLElement>(HEADING)) {
        if (!h.closest(SKIP) && h.getClientRects().length) {
          h.classList.add("sr-heading");
          marked.add(h);
        }
      }
      for (const el of section.querySelectorAll<HTMLElement>(ITEMS)) {
        // Outermost match only; skip blocks not rendered at this screen size.
        if (
          el.closest(SKIP) ||
          isNested(el, section) ||
          !el.getClientRects().length
        )
          continue;
        el.classList.add("sr-item");
        marked.add(el);
      }
    }
    if (!marked.size) return;

    root.classList.add("sr-ready");
    const timers: number[] = [];

    const io = new IntersectionObserver(
      (entries) => {
        // Stagger the blocks that enter together, in document order.
        let i = 0;
        for (const e of entries) {
          // Also reveal anything already scrolled past (anchor jumps, fast scrolls).
          if (!e.isIntersecting && e.boundingClientRect.bottom > 0) continue;
          io.unobserve(e.target);
          for (const el of targetsOf.get(e.target) ?? []) {
            if (el.classList.contains("sr-in")) continue;
            const isHeading = el.classList.contains("sr-heading");
            el.style.setProperty(
              "--sr-d",
              `${(isHeading ? 0 : 150) + Math.min(i++, 8) * 70}ms`,
            );
            el.classList.add("sr-in");
            // Once played, drop the classes so hover/translate utilities work as before.
            timers.push(
              window.setTimeout(() => {
                el.classList.remove("sr-heading", "sr-item", "sr-in");
                el.style.removeProperty("--sr-d");
              }, 1900),
            );
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    // A clipped heading has no visible area, so watch its parent for it instead.
    const targetsOf = new Map<Element, HTMLElement[]>();
    marked.forEach((el) => {
      const watch =
        el.classList.contains("sr-heading") && el.parentElement
          ? el.parentElement
          : el;
      const list = targetsOf.get(watch);
      if (list) list.push(el);
      else {
        targetsOf.set(watch, [el]);
        io.observe(watch);
      }
    });

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      marked.forEach((el) =>
        el.classList.remove("sr-heading", "sr-item", "sr-in"),
      );
      root.classList.remove("sr-ready");
    };
  }, []);

  return <span ref={probe} hidden />;
}
