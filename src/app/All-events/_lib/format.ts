import type { CmsEvent, EventCardData, EventCategory, EventPhase, EventView } from "./types";

export const EVENTS_BASE_PATH = "/All-events";

export const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const CMS_ASSET_BASE = (
  process.env.NEXT_PUBLIC_CMS_API_URL ||
  process.env.CMS_API_URL ||
  process.env.REACT_APP_CMS_API_URL ||
  "https://cms-api.masterstroke.academy"
).replace(/\/+$/, "");

export const CATEGORY_LABEL: Record<EventCategory, string> = {
  corporate: "Corporate Event",
  college: "Colleges & Universities",
};

/** Absolute URLs (http/https/data) are used as-is; relative CMS paths get the API origin. */
export function resolveImageUrl(url?: string | null): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (/^(https?:|data:)/i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("//")) return `https:${trimmed}`;
  return `${CMS_ASSET_BASE}/${trimmed.replace(/^\/+/, "")}`;
}

function parseDate(value?: string): Date | null {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** CMS dates are stored as UTC midnight — format in UTC so the day never shifts. */
export function formatEventDate(date: Date | null): string {
  if (!date) return "Date to be announced";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function normaliseCategory(c: string): EventCategory {
  return c === "college" ? "college" : "corporate";
}

function resolvePhase(raw: string, date: Date | null): EventPhase {
  if (raw === "upcoming" || raw === "past") return raw;
  if (!date) return "upcoming";
  return date.getTime() >= Date.now() ? "upcoming" : "past";
}

/**
 * "TOKEN2049 Singapore" + "Web3 Innovation…" → "TOKEN2049 Singapore: Web3 Innovation…"
 * "CampusVerse" + "CampusVerse at MIT ADT University" → "CampusVerse at MIT ADT University"
 */
export function composeTitle(heading: string, subHeading: string): string {
  const h = heading.trim();
  const s = subHeading.trim();
  if (!s) return h;
  if (!h) return s;
  if (s.toLowerCase().includes(h.toLowerCase())) return s;
  return `${h}: ${s}`;
}

function firstSentence(text: string, max = 180): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const stop = cut.lastIndexOf(". ");
  if (stop > 80) return cut.slice(0, stop + 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export function toEventView(e: CmsEvent): EventView {
  const category = normaliseCategory(e.category);
  const date = parseDate(e.eventDate);
  const phase = resolvePhase(e.phase, date);
  const heading = e.heading?.trim() || "MST Event";
  const subHeading = e.subHeading?.trim() || "";
  const description = (e.description || "").trim();
  const cardImage = resolveImageUrl(e.cardImage);

  const gallery = Array.from(
    new Set(
      (e.media || [])
        .filter((m) => m && m.url && (!m.type || m.type === "image"))
        .map((m) => resolveImageUrl(m.url))
        .filter(Boolean)
    )
  );

  return {
    id: e.id || e.slug,
    slug: e.slug,
    href: `${EVENTS_BASE_PATH}/${e.slug}`,
    category,
    categoryLabel: CATEGORY_LABEL[category],
    label: e.tag?.trim() || CATEGORY_LABEL[category],
    heading,
    subHeading,
    title: composeTitle(heading, subHeading),
    date,
    dateLabel: formatEventDate(date),
    phase,
    phaseLabel: phase === "upcoming" ? "Upcoming" : "Past",
    venue: e.venue?.trim() || "",
    description,
    excerpt: firstSentence(description),
    keyTopics: (e.keyTopics || []).filter((t) => t && (t.heading || t.description)),
    cardImage: cardImage || gallery[0] || "",
    gallery,
    featured: Boolean(e.featured),
    ctaLabel: e.ctaLabel?.trim() || "",
    ctaLink: e.ctaLink?.trim() || "",
    bookingLink: e.bookingLink?.trim() || "",
    metaTitle: e.metaTitle?.trim() || "",
    metaDescription: e.metaDescription?.trim() || "",
    metaKeywords: e.metaKeywords || [],
  };
}

/** Strip long-form fields before handing events to client components. */
export function toCardData(e: EventView): EventCardData {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { description, keyTopics, gallery, metaTitle, metaDescription, metaKeywords, ...card } = e;
  return card;
}

/** Same gradient palettes as the reference design, cycled per card. */
export const FEATURED_GRADIENTS = [
  "from-[#F03842] via-[#E22B35] to-[#9E1620]",
  "from-[#3B4761] via-[#273044] to-[#141824]",
  "from-[#5B4B73] via-[#3E3252] to-[#1D1729]",
  "from-[#E25435] via-[#C63822] to-[#7F1916]",
];

export const DIRECTORY_GRADIENTS = [
  "from-[#2B3354] via-[#1C2340] to-[#0E1326]",
  "from-[#F03A44] via-[#D8222C] to-[#8C1119]",
  "from-[#2C3E50] via-[#1B2838] to-[#0D1520]",
  "from-[#5B3B6B] via-[#3A2348] to-[#1D1126]",
  "from-[#B84A27] via-[#8F2F19] to-[#4A140D]",
];

/** Big watermark word on featured cards: a short first word, otherwise the year. */
export function watermarkFor(e: EventCardData): string {
  const first = e.heading.split(/\s+/)[0] ?? "";
  if (first && first.length <= 7) return first;
  return e.date ? String(e.date.getUTCFullYear()) : "MST";
}

/** Split CMS multi-line description into paragraphs. */
export function toParagraphs(text: string): string[] {
  return text
    .split(/\n{2,}|\r\n\r\n/)
    .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);
}
