/**
 * Server-side CMS client for the events connector API.
 *
 * All requests run on the server (React Server Components), so the site token
 * never ships to the browser and the CMS CORS policy is not a concern.
 * Responses are cached and revalidated every `REVALIDATE_SECONDS`.
 *
 * Configure via `.env.local` (see `.env.example`):
 *   CMS_API_URL=https://cms-api.masterstroke.academy
 *   CMS_SITE_TOKEN=site_token_...
 * The `REACT_APP_*` names from the CMS README are also accepted.
 */
import { FALLBACK_EVENTS } from "./fallback-events";
import { toEventView } from "./format";
import type {
  CmsEvent,
  CmsEventsPageConfig,
  EventCategory,
  EventView,
} from "./types";

const DEFAULT_API_URL = "https://cms-api.masterstroke.academy";
const DEFAULT_SITE_TOKEN = "site_token_25adef769dc7480e9e19373ca7494d87";

const REVALIDATE_SECONDS = 300;
const REQUEST_TIMEOUT_MS = 8000;

export const CMS_API_URL = (
  process.env.CMS_API_URL ||
  process.env.NEXT_PUBLIC_CMS_API_URL ||
  process.env.REACT_APP_CMS_API_URL ||
  DEFAULT_API_URL
).replace(/\/+$/, "");

const CMS_SITE_TOKEN =
  process.env.CMS_SITE_TOKEN ||
  process.env.NEXT_PUBLIC_CMS_SITE_TOKEN ||
  process.env.REACT_APP_CMS_SITE_TOKEN ||
  DEFAULT_SITE_TOKEN;

class CmsNotFoundError extends Error {}

async function cmsGet<T>(path: string): Promise<T> {
  const res = await fetch(`${CMS_API_URL}${path}`, {
    method: "GET",
    headers: {
      "x-site-token": CMS_SITE_TOKEN,
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    next: { revalidate: REVALIDATE_SECONDS, tags: ["cms-events"] },
  });

  if (res.status === 404) throw new CmsNotFoundError(path);
  if (!res.ok) throw new Error(`CMS request failed (${res.status}) ${path}`);
  return (await res.json()) as T;
}

/** Some CMS deployments wrap lists as `{ data: [...] }` — accept both. */
function unwrapList(payload: unknown): CmsEvent[] {
  if (Array.isArray(payload)) return payload as CmsEvent[];
  if (payload && typeof payload === "object") {
    const p = payload as Record<string, unknown>;
    for (const key of ["data", "events", "items"]) {
      if (Array.isArray(p[key])) return p[key] as CmsEvent[];
    }
  }
  return [];
}

function unwrapItem(payload: unknown): CmsEvent | null {
  if (!payload || typeof payload !== "object") return null;
  const p = payload as Record<string, unknown>;
  if (typeof p.slug === "string") return p as unknown as CmsEvent;
  for (const key of ["data", "event", "item"]) {
    const inner = p[key] as Record<string, unknown> | undefined;
    if (inner && typeof inner.slug === "string") return inner as unknown as CmsEvent;
  }
  return null;
}

function isPublished(e: CmsEvent) {
  return !e.status || e.status === "published";
}

function byDateDesc(a: EventView, b: EventView) {
  return (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0);
}

/**
 * GET /api/v1/connector/events[?category=college|corporate]
 * Falls back to the bundled snapshot if the CMS is unreachable.
 */
export async function getEvents(category?: EventCategory): Promise<EventView[]> {
  let raw: CmsEvent[];
  try {
    const query = category ? `?category=${encodeURIComponent(category)}` : "";
    raw = unwrapList(await cmsGet<unknown>(`/api/v1/connector/events${query}`));
  } catch (err) {
    console.warn("[events] CMS unavailable, using fallback snapshot:", err);
    raw = FALLBACK_EVENTS.filter((e) => !category || e.category === category);
  }

  const seen = new Set<string>();
  return raw
    .filter((e) => e && e.slug && isPublished(e))
    .filter((e) => (seen.has(e.slug) ? false : (seen.add(e.slug), true)))
    .map(toEventView)
    .sort(byDateDesc);
}

/**
 * GET /api/v1/connector/events/:slug
 * Returns null when the event does not exist (→ 404 page).
 */
export async function getEventBySlug(slug: string): Promise<EventView | null> {
  try {
    const item = unwrapItem(
      await cmsGet<unknown>(`/api/v1/connector/events/${encodeURIComponent(slug)}`)
    );
    return item && isPublished(item) ? toEventView(item) : null;
  } catch (err) {
    if (err instanceof CmsNotFoundError) return null;
    console.warn(`[events] CMS unavailable for "${slug}", using fallback:`, err);
    const local = FALLBACK_EVENTS.find((e) => e.slug === slug);
    return local ? toEventView(local) : null;
  }
}

const DEFAULT_PAGE_CONFIG: Record<EventCategory, CmsEventsPageConfig> = {
  corporate: {
    category: "corporate",
    heading: "Corporate Events\n& Global Summits.",
    subheading:
      "Explore our summit presentations, developer conferences, validator bootcamps, and industrial collaborations across India and global Web3 hubs.",
  },
  college: {
    category: "college",
    heading: "Colleges &\nUniversities.",
    subheading:
      "Bringing blockchain concepts off the slides and onto the blackboard — CampusVerse sessions built around curiosity, discussion, and hands-on learning.",
  },
};

/**
 * GET /api/v1/connector/events-page-config?category=college|corporate
 * Only the copy (heading / subheading) is used — colours stay on-brand.
 */
export async function getEventsPageConfig(
  category: EventCategory
): Promise<CmsEventsPageConfig> {
  const fallback = DEFAULT_PAGE_CONFIG[category];
  try {
    const cfg = await cmsGet<Partial<CmsEventsPageConfig>>(
      `/api/v1/connector/events-page-config?category=${category}`
    );
    return {
      category,
      heading: cfg.heading?.trim() || fallback.heading,
      subheading: cfg.subheading?.trim() || fallback.subheading,
      accentColor: cfg.accentColor,
    };
  } catch {
    return fallback;
  }
}
