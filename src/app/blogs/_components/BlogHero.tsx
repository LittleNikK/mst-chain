import Link from "next/link";
import { PixelArrow } from "@/components/ui/Button";
import { DISPLAY_FONT } from "../_lib/format";
import type { PostCardData } from "../_lib/types";
import { AuthorAvatar, PostImage } from "./PostCard";

interface BlogHeroProps {
  lead: PostCardData | null;
  picks: PostCardData[];
  stats: { label: string; value: number }[];
}

export function BlogHero({ lead, picks, stats }: BlogHeroProps) {
  return (
    <section
      aria-label="Blog Hero"
      className="relative w-full overflow-hidden border-b bg-[#EFEFEE] border-black/10 dark:bg-[#000000] dark:border-white/10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-blueprint-ticks opacity-[0.6]" />
        <div className="absolute inset-0 bg-film-grain opacity-[0.04]" />
      </div>

      <div className="relative z-10 editorial-container py-14 lg:py-20 flex flex-col gap-12 lg:gap-14">
        {/* Masthead */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:items-end"
          style={{ animation: "fade-emerge 600ms ease-out both" }}
        >
          <div className="lg:col-span-8">
            <span className="inline-block rounded-full border border-[#e22b35]/35 bg-[#e22b35]/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e22b35]">
              MST Blog
            </span>
            <h1
              className="mt-6 text-[40px] sm:text-[60px] lg:text-[76px] font-black uppercase leading-[0.96] tracking-[-0.03em] text-balance text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Insights from the
              <span className="block text-[#e22b35]">MST Network.</span>
            </h1>
            <p className="mt-6 max-w-[620px] text-[15.5px] sm:text-[17px] leading-[1.65] text-[#4B5563] dark:text-[#9AA3A6]">
              Network upgrades, engineering deep-dives, ecosystem news, and plain-language
              guides to blockchain — written by the team building MST Chain.
            </p>
          </div>

          <dl className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 border-t lg:border-t-0 lg:border-l border-black/10 dark:border-white/12">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col gap-1 py-4 lg:py-5 lg:pl-8 lg:border-b last:border-b-0 border-black/10 dark:border-white/12"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B7280] dark:text-[#9AA3A6]">
                  {s.label}
                </dt>
                <dd className="text-[28px] sm:text-[34px] font-black leading-none tracking-[-0.03em] text-[#131314] dark:text-white">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Lead story + editor's picks */}
        {lead && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Link
              href={lead.href}
              className="group lg:col-span-8 flex flex-col overflow-hidden rounded-[24px] border bg-white border-black/10 hover:border-[#e22b35]/60 shadow-[0_24px_70px_rgba(15,23,42,0.10)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.45)] dark:bg-[#0B0D12] dark:border-white/12 transition-colors"
            >
              <PostImage post={lead} eager className="aspect-[1.91/1] w-full" />
              <div className="flex flex-col gap-4 p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.08em]">
                  <span className="rounded-full bg-[#e22b35] px-3 py-1 text-white">
                    {lead.featured ? "Featured" : "Latest"}
                  </span>
                  <span className="text-[#e22b35]">{lead.primaryCategory}</span>
                  <span className="text-[#6B7280] dark:text-[#9AA3A6]">{lead.dateLabel}</span>
                </div>
                <h2 className="text-[24px] sm:text-[32px] lg:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#131314] dark:text-white group-hover:text-[#e22b35] transition-colors">
                  {lead.title}
                </h2>
                {lead.excerpt && (
                  <p className="max-w-[720px] text-[15px] leading-[1.65] text-[#4B5563] dark:text-[#9AA3A6] line-clamp-3">
                    {lead.excerpt}
                  </p>
                )}
                <div className="mt-2 flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3 min-w-0">
                    <AuthorAvatar author={lead.author} size={32} />
                    <span className="truncate text-[13.5px] font-semibold text-[#131314] dark:text-[#E5E7EB]">
                      {lead.author.name}
                    </span>
                  </span>
                  <span className="shrink-0 inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#131314] dark:text-white">
                    Read story
                    <span className="grid h-8 w-8 place-items-center rounded-[8px] bg-[#e22b35] text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <PixelArrow />
                    </span>
                  </span>
                </div>
              </div>
            </Link>

            <aside
              aria-label="Editor's picks"
              className="lg:col-span-4 flex flex-col rounded-[24px] border p-6 sm:p-7 bg-white border-black/10 dark:bg-[#0B0D12] dark:border-white/12"
            >
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                Editor&apos;s Picks
              </span>
              <ul className="mt-2 flex flex-col divide-y divide-black/8 dark:divide-white/10">
                {picks.map((p, i) => (
                  <li key={p.slug}>
                    <Link href={p.href} className="group flex gap-4 py-4">
                      <span className="w-6 shrink-0 pt-0.5 text-[13px] font-black text-[#9CA3AF] dark:text-[#4B5563] group-hover:text-[#e22b35] transition-colors">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex min-w-0 flex-col gap-1.5">
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#6B7280] dark:text-[#9AA3A6]">
                          {p.primaryCategory} · {p.dateLabel}
                        </span>
                        <span className="text-[15px] font-bold leading-[1.35] text-[#131314] dark:text-white line-clamp-3 group-hover:text-[#e22b35] transition-colors">
                          {p.title}
                        </span>
                      </span>
                      <PostImage
                        post={p}
                        className="ml-auto hidden sm:block lg:hidden xl:block h-[64px] w-[96px] shrink-0 rounded-[10px] border border-black/5 dark:border-white/10"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <a
                href="#all-stories"
                className="mt-auto pt-4 inline-flex items-center gap-2 self-start text-[12.5px] font-semibold text-[#131314] dark:text-white hover:text-[#e22b35] dark:hover:text-[#e22b35] transition-colors"
              >
                Browse all stories <PixelArrow className="w-3 h-3 rotate-90" />
              </a>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
