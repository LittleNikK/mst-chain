/** Shapes returned by the CMS connector API (`/api/v1/connector/...`). */

export type EventCategory = "college" | "corporate";
export type EventPhase = "upcoming" | "past";

export interface CmsEventMedia {
  type: "image" | "video" | string;
  url: string;
}

export interface CmsKeyTopic {
  heading: string;
  description: string;
}

export interface CmsEvent {
  id: string;
  category: EventCategory | string;
  heading: string;
  subHeading: string;
  slug: string;
  eventDate: string;
  eventTimeSet: boolean;
  phase: EventPhase | string;
  cardImage: string;
  media: CmsEventMedia[];
  description: string;
  keyTopics: CmsKeyTopic[];
  venue: string;
  bookingLink: string;
  tag: string;
  tags: string[];
  ctaLabel: string;
  ctaLink: string;
  featured: boolean;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  status: string;
  publishedAt: string;
  updatedAt: string;
}

export interface CmsEventsPageConfig {
  category: EventCategory;
  heading: string;
  subheading: string;
  accentColor?: string;
}

/**
 * Normalised event used by every UI component. Built from a CmsEvent by
 * `toEventView()` so components never deal with missing fields, relative
 * image paths, or phase/date edge cases.
 */
export interface EventView {
  id: string;
  slug: string;
  href: string;
  category: EventCategory;
  categoryLabel: string;
  /** Short label shown on cards — the CMS `tag`, or the category label. */
  label: string;
  heading: string;
  subHeading: string;
  /** Full display title, e.g. "TOKEN2049 Singapore: Web3 Innovation…" */
  title: string;
  date: Date | null;
  dateLabel: string;
  phase: EventPhase;
  phaseLabel: string;
  venue: string;
  description: string;
  excerpt: string;
  keyTopics: CmsKeyTopic[];
  cardImage: string;
  gallery: string[];
  featured: boolean;
  ctaLabel: string;
  ctaLink: string;
  bookingLink: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
}

/** Lightweight card shape passed to client components (keeps the RSC payload small). */
export type EventCardData = Omit<
  EventView,
  "description" | "keyTopics" | "gallery" | "metaTitle" | "metaDescription" | "metaKeywords"
>;
