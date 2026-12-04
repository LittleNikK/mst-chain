/** Shapes returned by the CMS connector API (`/api/v1/connector/posts`). */

export interface CmsAuthor {
  _id?: string;
  name: string;
  bio: string;
  avatar: string;
}

export interface CmsPost {
  id: string;
  slug: string;
  heading: string;
  subHeading: string;
  cardImage: string;
  /** Comma-separated, e.g. "News & Community, Hackathons" */
  category: string;
  featured: boolean;
  author: CmsAuthor | null;
  /** HTML. Empty on the list endpoint — only `/posts/:slug` returns it. */
  body: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  schema?: string;
  schemaMarkup?: string;
  status: string;
  createdAt: string;
  publishedAt?: string;
}

export interface PostAuthor {
  name: string;
  bio: string;
  avatar: string;
  initials: string;
}

/** Normalised post used by every listing component. */
export interface PostCardData {
  id: string;
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  image: string;
  categories: string[];
  primaryCategory: string;
  featured: boolean;
  author: PostAuthor;
  date: string;
  dateLabel: string;
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

/** Full post for the article page. */
export interface PostDetail extends PostCardData {
  html: string;
  toc: TocItem[];
  readMinutes: number;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  /** Validated JSON-LD string, or "" */
  jsonLd: string;
}
