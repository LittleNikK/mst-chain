/**
 * Server-side CMS client for blog posts.
 *
 * Runs only in Server Components, so the site token never reaches the browser
 * and CMS CORS rules don't apply. Responses are cached for REVALIDATE_SECONDS
 * (the same 5-minute window the old site used client-side).
 *
 * Env (see .env.example): CMS_API_URL, CMS_SITE_TOKEN, optional CMS_UPLOADS_URL.
 * The README's REACT_APP_* names are accepted too.
 */
import { FALLBACK_POSTS } from "./fallback-posts";
import { postDate, toPostCard } from "./format";
import { safeJsonLd, sanitizeArticleHtml } from "./sanitize";
import type { CmsPost, PostCardData, PostDetail } from "./types";

const CMS_API_URL = (
  process.env.CMS_API_URL ||
  process.env.NEXT_PUBLIC_CMS_API_URL ||
  process.env.REACT_APP_CMS_API_URL ||
  "https://cms-api.masterstroke.academy"
).replace(/\/+$/, "");

const CMS_SITE_TOKEN =
  process.env.CMS_SITE_TOKEN ||
  process.env.NEXT_PUBLIC_CMS_SITE_TOKEN ||
  process.env.REACT_APP_CMS_SITE_TOKEN ||
  "site_token_25adef769dc7480e9e19373ca7494d87";

const REVALIDATE_SECONDS = 300;
const REQUEST_TIMEOUT_MS = 8000;
const WORDS_PER_MINUTE = 225;

class CmsNotFoundError extends Error {}

async function cmsGet<T>(path: string): Promise<T> {
  const res = await fetch(`${CMS_API_URL}${path}`, {
    headers: { "x-site-token": CMS_SITE_TOKEN, Accept: "application/json" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    next: { revalidate: REVALIDATE_SECONDS, tags: ["cms-posts"] },
  });
  if (res.status === 404) throw new CmsNotFoundError(path);
  if (!res.ok) throw new Error(`CMS request failed (${res.status}) ${path}`);
  return (await res.json()) as T;
}

function unwrapList(payload: unknown): CmsPost[] {
  if (Array.isArray(payload)) return payload as CmsPost[];
  if (payload && typeof payload === "object") {
    const p = payload as Record<string, unknown>;
    for (const key of ["data", "posts", "items"]) if (Array.isArray(p[key])) return p[key] as CmsPost[];
  }
  return [];
}

function unwrapItem(payload: unknown): CmsPost | null {
  if (!payload || typeof payload !== "object") return null;
  const p = payload as Record<string, unknown>;
  if (typeof p.slug === "string") return p as unknown as CmsPost;
  for (const key of ["data", "post", "item"]) {
    const inner = p[key] as Record<string, unknown> | undefined;
    if (inner && typeof inner.slug === "string") return inner as unknown as CmsPost;
  }
  return null;
}

const isPublished = (p: CmsPost) => !p.status || p.status === "published";
const newestFirst = (a: CmsPost, b: CmsPost) =>
  new Date(postDate(b) || 0).getTime() - new Date(postDate(a) || 0).getTime();

/** Raw, de-duplicated, newest-first list (falls back to the bundled snapshot). */
async function getRawPosts(): Promise<CmsPost[]> {
  let raw: CmsPost[];
  try {
    raw = unwrapList(await cmsGet<unknown>("/api/v1/connector/posts"));
  } catch (err) {
    console.warn("[blogs] CMS unavailable, using fallback snapshot:", err);
    raw = FALLBACK_POSTS;
  }
  const seen = new Set<string>();
  return raw
    .filter((p) => p && p.slug && isPublished(p))
    .filter((p) => (seen.has(p.slug) ? false : (seen.add(p.slug), true)))
    .sort(newestFirst);
}

/** GET /api/v1/connector/posts → card data, newest first. */
export async function getPosts(): Promise<PostCardData[]> {
  return (await getRawPosts()).map(toPostCard);
}

/** GET /api/v1/connector/posts/:slug → full article, or null (→ 404). */
export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  let post: CmsPost | null;
  try {
    post = unwrapItem(await cmsGet<unknown>(`/api/v1/connector/posts/${encodeURIComponent(slug)}`));
  } catch (err) {
    if (err instanceof CmsNotFoundError) return null;
    console.warn(`[blogs] CMS unavailable for "${slug}", using fallback:`, err);
    post = FALLBACK_POSTS.find((p) => p.slug === slug) ?? null;
  }
  if (!post || !isPublished(post)) return null;

  const knownSlugs = new Set((await getRawPosts()).map((p) => p.slug));
  const { html, toc, wordCount } = sanitizeArticleHtml(post.body || "", { knownSlugs });

  return {
    ...toPostCard(post),
    html,
    toc,
    readMinutes: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
    metaTitle: post.metaTitle?.trim() || "",
    metaDescription: post.metaDescription?.trim() || "",
    metaKeywords: post.metaKeywords || [],
    jsonLd: safeJsonLd(post.schemaMarkup || post.schema),
  };
}
