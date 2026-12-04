import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { getPostBySlug, getPosts } from "../_lib/cms";
import { BLOG_BASE_PATH, DISPLAY_FONT } from "../_lib/format";
import { AuthorAvatar, PostCard } from "../_components/PostCard";
import { ArticleToc, ReadingProgress, ShareButtons } from "../_components/ArticleChrome";
import "../_components/article.css";

export const revalidate = 300;

type Params = Promise<{ slug: string }>;

/** Pre-render the most recent posts; older ones render on first request and are then cached. */
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.slice(0, 30).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Article not found" };
  const description = post.metaDescription || post.excerpt;
  return {
    title: { absolute: post.metaTitle || `${post.title} | MST Blockchain Blog` },
    description,
    keywords: post.metaKeywords.length ? post.metaKeywords : undefined,
    authors: [{ name: post.author.name }],
    openGraph: {
      type: "article",
      title: post.metaTitle || post.title,
      description,
      publishedTime: post.date || undefined,
      authors: [post.author.name],
      images: post.image ? [{ url: post.image }] : undefined,
    },
    twitter: { card: "summary_large_image", images: post.image ? [post.image] : undefined },
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const [post, all] = await Promise.all([getPostBySlug(slug), getPosts()]);
  if (!post) notFound();

  // Keep reading: shared topics first, then the latest posts.
  const others = all.filter((p) => p.slug !== post.slug);
  const related = [
    ...others.filter((p) => p.categories.some((c) => post.categories.includes(c))),
    ...others,
  ]
    .filter((p, i, arr) => arr.findIndex((x) => x.slug === p.slug) === i)
    .slice(0, 3);

  const hasBody = post.html.trim().length > 0;

  return (
    <main className="flex-1 overflow-x-clip pt-[68px] sm:pt-[72px] bg-[#FFFFFF] dark:bg-[#000000] text-[#131314] dark:text-[#F5F5F5]">
      {post.jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: post.jsonLd }} />
      )}
      <ReadingProgress targetId="article-body" />

      {/* ---------- Header ---------- */}
      <header className="relative w-full overflow-hidden border-b bg-[#F8F9FB] border-black/10 dark:bg-[#000000] dark:border-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint-ticks opacity-50" />
        <div
          className="relative z-10 editorial-container mx-auto max-w-[1180px] pt-12 lg:pt-16 pb-12 lg:pb-14 flex flex-col gap-6"
          style={{ animation: "fade-emerge 500ms ease-out both" }}
        >
          <Link
            href={BLOG_BASE_PATH}
            className="inline-flex items-center gap-2 self-start text-[13px] font-semibold text-[#6B7280] dark:text-[#9AA3A6] hover:text-[#e22b35] dark:hover:text-[#e22b35] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {post.categories.map((c, i) => (
              <Link
                key={c}
                href={`${BLOG_BASE_PATH}?topic=${encodeURIComponent(c)}#all-stories`}
                className={
                  i === 0
                    ? "rounded-full bg-[#e22b35] px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white hover:bg-[#c81e28] transition-colors"
                    : "rounded-full border border-[#e22b35]/35 bg-[#e22b35]/10 px-3 py-1 text-[11.5px] font-semibold text-[#e22b35] hover:bg-[#e22b35]/20 transition-colors"
                }
              >
                {c}
              </Link>
            ))}
          </div>

          <h1
            className="max-w-[980px] text-[30px] sm:text-[42px] lg:text-[52px] font-bold leading-[1.08] tracking-[-0.03em] text-[#131314] dark:text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="max-w-[820px] text-[16.5px] sm:text-[18.5px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
              {post.excerpt}
            </p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13.5px] text-[#4B5563] dark:text-[#9AA3A6]">
            <span className="inline-flex items-center gap-3">
              <AuthorAvatar author={post.author} size={36} />
              <span className="flex flex-col leading-tight">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9CA3AF] dark:text-[#6B7280]">
                  Written by
                </span>
                <span className="font-semibold text-[#131314] dark:text-white">{post.author.name}</span>
              </span>
            </span>
            {post.dateLabel && (
              <span className="inline-flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time dateTime={post.date}>{post.dateLabel}</time>
              </span>
            )}
            {hasBody && (
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readMinutes} min read
              </span>
            )}
          </div>
        </div>
      </header>

      {/* ---------- Cover + body ---------- */}
      <div className="editorial-container mx-auto max-w-[1180px] py-12 lg:py-16">
        {post.image && (
          <figure className="mb-12 lg:mb-16 overflow-hidden rounded-[22px] border border-black/10 dark:border-white/12 bg-[#F3F4F6] dark:bg-[#0B0D12]">
            <img
              src={post.image}
              alt={post.title}
              fetchPriority="high"
              className="block w-full h-auto"
            />
          </figure>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_260px] gap-12 xl:gap-20">
          <article id="article-body" className="min-w-0 max-w-[760px]">
            {hasBody ? (
              <div className="mst-article" dangerouslySetInnerHTML={{ __html: post.html }} />
            ) : (
              <div className="rounded-[18px] border border-dashed border-black/15 dark:border-white/15 p-8 text-center">
                <p className="text-[16px] font-bold text-[#131314] dark:text-white">
                  The full article is temporarily unavailable.
                </p>
                <p className="mt-1.5 text-[13.5px] text-[#6B7280] dark:text-[#9AA3A6]">
                  Please refresh in a moment — the content is being loaded from our CMS.
                </p>
              </div>
            )}

            {/* Author card */}
            <div className="mt-14 flex items-start gap-4 rounded-[18px] border p-6 bg-[#F8F9FB] border-black/10 dark:bg-[#0B0D12] dark:border-white/12">
              <AuthorAvatar author={post.author} size={48} />
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9CA3AF] dark:text-[#6B7280]">
                  About the author
                </span>
                <p className="mt-0.5 text-[16px] font-bold text-[#131314] dark:text-white">{post.author.name}</p>
                <p className="mt-1 text-[13.5px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                  {post.author.bio || "Writes for MST Blockchain on network engineering, ecosystem growth, and Web3 adoption."}
                </p>
              </div>
            </div>

            <div className="mt-6 lg:hidden">
              <ShareButtons title={post.title} path={post.href} />
            </div>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-28 flex flex-col gap-8">
              <ArticleToc items={post.toc} />
              <ShareButtons title={post.title} path={post.href} />
              <div className="rounded-[16px] border p-5 bg-[#F8F9FB] border-black/10 dark:bg-[#0B0D12] dark:border-white/12">
                <p className="text-[14px] font-bold leading-snug text-[#131314] dark:text-white">
                  Build on MST Chain
                </p>
                <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#6B7280] dark:text-[#9AA3A6]">
                  EVM-compatible Layer-1 with predictable fees and fast finality.
                </p>
                <BrandButton href="/developer-hub" tone="light" size="compact" className="mt-4 w-full">
                  Developer Hub
                </BrandButton>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ---------- Keep reading ---------- */}
      {related.length > 0 && (
        <section
          aria-label="Keep reading"
          className="w-full border-t py-16 lg:py-20 bg-[#F8F9FB] border-black/10 dark:bg-[#050608] dark:border-white/10"
        >
          <div className="editorial-container flex flex-col gap-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#e22b35]">
                  Keep reading
                </span>
                <h2 className="mt-2 text-[26px] sm:text-[32px] font-bold tracking-[-0.02em] text-[#131314] dark:text-white">
                  More from the MST Blog
                </h2>
              </div>
              <Link
                href={BLOG_BASE_PATH}
                className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#e22b35] hover:underline"
              >
                <span>All stories</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
