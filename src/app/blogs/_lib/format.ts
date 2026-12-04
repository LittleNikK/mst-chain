import type { CmsPost, PostAuthor, PostCardData } from "./types";

export const BLOG_BASE_PATH = "/blogs";

export const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const UPLOADS_BASE = (
  process.env.CMS_UPLOADS_URL ||
  process.env.NEXT_PUBLIC_CMS_UPLOADS_URL ||
  "https://cms.masterstroke.academy/uploads"
).replace(/\/+$/, "");

/**
 * Blog image rules (from the CMS README):
 * 1. Any URL containing `/uploads/` → `<uploads base>/<filename>`
 * 2. Full URLs (http/https/data) — e.g. ImageKit — are kept as-is
 * 3. Bare filenames → `<uploads base>/<filename>`
 */
export function resolveBlogImageUrl(url?: string | null): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("data:")) return trimmed;
  const uploadsIdx = trimmed.indexOf("/uploads/");
  if (uploadsIdx !== -1) {
    return `${UPLOADS_BASE}/${trimmed.slice(uploadsIdx + "/uploads/".length)}`;
  }
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("//")) return `https:${trimmed}`;
  return `${UPLOADS_BASE}/${trimmed.replace(/^\/+/, "")}`;
}

export function splitCategories(raw?: string | null): string[] {
  const parts = (raw || "")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);
  return parts.length ? Array.from(new Set(parts)) : ["Blog"];
}

export function formatPostDate(value?: string | null): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function toAuthor(a: CmsPost["author"]): PostAuthor {
  const name = a?.name?.trim() || "MST Editorial Team";
  const initials =
    name
      .split(/\s+/)
      .filter((w) => /^[A-Za-z]/.test(w))
      .slice(0, 2)
      .map((w) => w[0]!.toUpperCase())
      .join("") || "M";
  return {
    name,
    bio: a?.bio?.trim() || "",
    avatar: resolveBlogImageUrl(a?.avatar),
    initials,
  };
}

export function postDate(p: Pick<CmsPost, "createdAt" | "publishedAt">): string {
  return p.createdAt || p.publishedAt || "";
}

export function toPostCard(p: CmsPost): PostCardData {
  const categories = splitCategories(p.category);
  const date = postDate(p);
  return {
    id: p.id || p.slug,
    slug: p.slug,
    href: `${BLOG_BASE_PATH}/${p.slug}`,
    title: p.heading?.trim() || p.metaTitle?.trim() || "Untitled post",
    excerpt: (p.subHeading || p.metaDescription || "").replace(/\s+/g, " ").trim(),
    image: resolveBlogImageUrl(p.cardImage),
    categories,
    primaryCategory: categories[0]!,
    featured: Boolean(p.featured),
    author: toAuthor(p.author),
    date,
    dateLabel: formatPostDate(date),
  };
}

/** Topic list with counts, most-used first. */
export function topicCounts(posts: PostCardData[]): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const p of posts) for (const c of p.categories) map.set(c, (map.get(c) ?? 0) + 1);
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
