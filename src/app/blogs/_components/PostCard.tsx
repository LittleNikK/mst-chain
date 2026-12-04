import Link from "next/link";
import type { PostAuthor, PostCardData } from "../_lib/types";

export function AuthorAvatar({ author, size = 28 }: { author: PostAuthor; size?: number }) {
  if (author.avatar) {
    return (
      <img
        src={author.avatar}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover border border-black/10 dark:border-white/15"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="shrink-0 grid place-items-center rounded-full bg-[#131314] text-white dark:bg-white dark:text-[#131314] font-bold tracking-[0.02em]"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.38) }}
    >
      {author.initials}
    </span>
  );
}

/** Blog thumbnail with a branded placeholder when the CMS has no image. */
export function PostImage({
  post,
  className = "",
  eager = false,
}: {
  post: PostCardData;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#2B3354] via-[#1C2340] to-[#0E1326] ${className}`}
    >
      {post.image ? (
        <img
          src={post.image}
          alt={post.title}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute left-5 bottom-3 text-[64px] font-black leading-none tracking-[-0.04em] text-white/10"
        >
          MST
        </span>
      )}
    </div>
  );
}

export function PostCard({ post }: { post: PostCardData }) {
  return (
    <Link
      href={post.href}
      className="group flex h-full flex-col overflow-hidden rounded-[18px] border transition-all duration-300 hover:-translate-y-1 bg-white border-black/10 hover:border-[#e22b35]/60 shadow-[0_10px_30px_rgba(15,23,42,0.05)] dark:shadow-none dark:bg-[#0B0D12] dark:border-white/12 dark:hover:border-[#e22b35]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e22b35]"
    >
      <PostImage post={post} className="aspect-[1.91/1] w-full border-b border-black/5 dark:border-white/10" />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em]">
          <span className="truncate text-[#e22b35]">{post.primaryCategory}</span>
          {post.dateLabel && (
            <>
              <span aria-hidden="true" className="text-[#9CA3AF] dark:text-[#4B5563]">
                /
              </span>
              <span className="shrink-0 text-[#6B7280] dark:text-[#9AA3A6]">{post.dateLabel}</span>
            </>
          )}
        </div>

        <h3 className="text-[17px] font-bold leading-[1.3] tracking-[-0.015em] text-[#131314] dark:text-white line-clamp-3 group-hover:text-[#e22b35] transition-colors">
          {post.title}
        </h3>

        {post.excerpt && (
          <p className="text-[13.5px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6] line-clamp-2">
            {post.excerpt}
          </p>
        )}

        <div className="mt-auto flex items-center gap-2.5 pt-3 border-t border-black/5 dark:border-white/8">
          <AuthorAvatar author={post.author} size={24} />
          <span className="truncate text-[12.5px] font-medium text-[#374151] dark:text-[#C6CCCD]">
            {post.author.name}
          </span>
        </div>
      </div>
    </Link>
  );
}
