"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import type { PostCardData } from "../_lib/types";
import { PostCard } from "./PostCard";

type Sort = "newest" | "oldest";
const PAGE_SIZE = 12;
const ALL = "__all__";

interface BlogExplorerProps {
  posts: PostCardData[];
  topics: { name: string; count: number }[];
}

function normalise(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
}

export function BlogExplorer({ posts, topics }: BlogExplorerProps) {
  const [topic, setTopic] = useState<string>(ALL);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("newest");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sectionRef = useRef<HTMLElement>(null);
  const hydrated = useRef(false);

  // Read ?topic= & ?q= once on mount (keeps the page statically rendered).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("topic");
    const q = params.get("q");
    if (t && topics.some((x) => x.name === t)) setTopic(t);
    if (q) setQuery(q);
    hydrated.current = true;
  }, [topics]);

  // Mirror filters into the URL so filtered views can be shared.
  useEffect(() => {
    if (!hydrated.current) return;
    const params = new URLSearchParams(window.location.search);
    if (topic === ALL) params.delete("topic");
    else params.set("topic", topic);
    if (query.trim()) params.set("q", query.trim());
    else params.delete("q");
    const qs = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
  }, [topic, query]);

  useEffect(() => setVisibleCount(PAGE_SIZE), [topic, query, sort]);

  const filtered = useMemo(() => {
    const terms = normalise(query).split(/\s+/).filter(Boolean);
    const list = posts.filter((p) => {
      if (topic !== ALL && !p.categories.includes(topic)) return false;
      if (!terms.length) return true;
      const hay = normalise(`${p.title} ${p.excerpt} ${p.categories.join(" ")} ${p.author.name}`);
      return terms.every((t) => hay.includes(t));
    });
    return sort === "newest" ? list : [...list].reverse();
  }, [posts, topic, query, sort]);

  const shown = filtered.slice(0, visibleCount);
  const hasFilters = topic !== ALL || query.trim() !== "";

  const clearFilters = () => {
    setTopic(ALL);
    setQuery("");
  };

  const chip = (active: boolean) =>
    `shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e22b35] ${
      active
        ? "bg-[#e22b35] border-[#e22b35] text-white"
        : "bg-white border-black/10 text-[#4B5563] hover:text-[#131314] hover:border-black/25 dark:bg-[#0B0D12] dark:border-white/12 dark:text-[#9AA3A6] dark:hover:text-white dark:hover:border-white/30"
    }`;

  return (
    <section
      ref={sectionRef}
      id="all-stories"
      aria-label="All Stories"
      className="relative w-full scroll-mt-20 py-16 lg:py-24 bg-[#FFFFFF] dark:bg-[#000000]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-micro-dots opacity-[0.18]" />
      </div>

      <div className="relative z-10 editorial-container flex flex-col gap-8">
        {/* Header + controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
              The Archive
            </span>
            <h2 className="mt-2 text-[30px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.08] tracking-[-0.025em] text-[#131314] dark:text-white">
              All Stories
            </h2>
            <p className="mt-2 text-[14.5px] text-[#4B5563] dark:text-[#9AA3A6]" aria-live="polite">
              {hasFilters
                ? `${filtered.length} ${filtered.length === 1 ? "story" : "stories"} found`
                : `${posts.length} stories across ${topics.length} topics`}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <label className="relative flex-1 lg:w-[340px]">
              <span className="sr-only">Search stories</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9CA3AF] dark:text-[#6B7280]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, topic or author"
                className="h-11 w-full rounded-[12px] border pl-10 pr-10 text-[13.5px] outline-none transition-colors bg-white border-black/12 text-[#131314] placeholder:text-[#9CA3AF] focus:border-[#e22b35] dark:bg-[#0B0D12] dark:border-white/12 dark:text-white dark:placeholder:text-[#6B7280] [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 grid h-7 w-7 place-items-center rounded-[8px] text-[#6B7280] hover:text-[#e22b35] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>

            <div
              role="radiogroup"
              aria-label="Sort stories"
              className="inline-flex items-center self-start rounded-full border p-1 bg-white border-black/12 dark:bg-[#0B0D12] dark:border-white/12"
            >
              {(["newest", "oldest"] as Sort[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={sort === s}
                  onClick={() => setSort(s)}
                  className={`rounded-full px-4 py-1.5 text-[12px] font-semibold capitalize transition-colors cursor-pointer ${
                    sort === s
                      ? "bg-[#131314] text-white dark:bg-white dark:text-[#131314]"
                      : "text-[#6B7280] hover:text-[#131314] dark:text-[#9AA3A6] dark:hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Topic chips */}
        <div className="relative -mx-6 lg:-mx-12">
          <div
            role="toolbar"
            aria-label="Filter by topic"
            className="flex gap-2 overflow-x-auto px-6 lg:px-12 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <button type="button" aria-pressed={topic === ALL} onClick={() => setTopic(ALL)} className={chip(topic === ALL)}>
              All topics <span className="opacity-70">{posts.length}</span>
            </button>
            {topics.map((t) => (
              <button
                key={t.name}
                type="button"
                aria-pressed={topic === t.name}
                onClick={() => setTopic(topic === t.name ? ALL : t.name)}
                className={chip(topic === t.name)}
              >
                {t.name} <span className="opacity-70">{t.count}</span>
              </button>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 bottom-2 w-16 bg-gradient-to-l from-white dark:from-black to-transparent"
          />
        </div>

        {/* Grid */}
        {shown.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-black/15 dark:border-white/15 px-6 py-20 text-center">
            <p className="text-[17px] font-bold text-[#131314] dark:text-white">No stories match that search.</p>
            <p className="mt-1.5 text-[13.5px] text-[#6B7280] dark:text-[#9AA3A6]">
              Try a different keyword or browse another topic.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex h-10 items-center rounded-[10px] border border-black/15 dark:border-white/20 px-5 text-[12.5px] font-semibold text-[#131314] dark:text-white hover:border-[#e22b35] hover:text-[#e22b35] transition-colors cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {shown.map((post, i) => (
              <div
                key={post.slug}
                style={{
                  animation: `fade-emerge 380ms ease-out ${Math.min(i % PAGE_SIZE, 8) * 40}ms both`,
                }}
              >
                <PostCard post={post} />
              </div>
            ))}
          </div>
        )}

        {/* Load more */}
        {shown.length > 0 && (
          <div className="flex flex-col items-center gap-3 pt-4">
            <span className="text-[12.5px] font-medium text-[#6B7280] dark:text-[#9AA3A6]">
              Showing {shown.length} of {filtered.length}
            </span>
            <div className="h-[3px] w-40 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
              <div
                className="h-full bg-[#e22b35] transition-all duration-500"
                style={{ width: `${(shown.length / filtered.length) * 100}%` }}
              />
            </div>
            {shown.length < filtered.length && (
              <BrandButton
                tone="light"
                size="default"
                className="mt-2"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              >
                Load more stories
              </BrandButton>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
