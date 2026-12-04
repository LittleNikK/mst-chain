/**
 * Cleans CMS article HTML before it is rendered with dangerouslySetInnerHTML.
 *
 * The CMS editor bakes inline styles (Arial, #222 text…) into every tag, which
 * would ignore the site typography and break dark mode. This pass:
 *  - drops scripts, styles, forms, event handlers and javascript: URLs
 *  - keeps only an allow-list of tags/attributes (unknown tags are unwrapped)
 *  - strips inline style/class/id so `.mst-article` CSS controls the look
 *  - resolves CMS image paths and lazy-loads images
 *  - rewrites links to posts on this site (`/blog-details/:slug`) to `/blogs/:slug`
 *  - adds ids to h2/h3 and returns them as a table of contents
 * Runs on the server only.
 */
import { BLOG_BASE_PATH, resolveBlogImageUrl } from "./format";
import type { TocItem } from "./types";

const ALLOWED_TAGS = new Set([
  "p", "br", "hr", "h2", "h3", "h4", "h5", "h6",
  "strong", "b", "em", "i", "u", "s", "del", "ins", "mark", "sub", "sup", "small",
  "a", "ul", "ol", "li", "blockquote", "code", "pre", "kbd",
  "img", "figure", "figcaption", "picture", "source",
  "table", "thead", "tbody", "tfoot", "tr", "th", "td", "caption", "colgroup", "col",
  "div", "span", "section", "details", "summary", "iframe",
]);

const ALLOWED_ATTRS: Record<string, string[]> = {
  a: ["href", "title", "target", "rel"],
  img: ["src", "alt", "title", "width", "height"],
  source: ["srcset", "type", "media"],
  iframe: ["src", "title", "allow", "allowfullscreen"],
  td: ["colspan", "rowspan"],
  th: ["colspan", "rowspan", "scope"],
  col: ["span"],
  ol: ["start", "type"],
};

const DROP_WITH_CONTENT = /<(script|style|noscript|object|form|textarea|select|button|svg|math|template)\b[\s\S]*?<\/\1\s*>/gi;
const DROP_SINGLE = /<\/?(embed|input|link|meta|base|param|frame|frameset)\b[^>]*>/gi;
const EMBED_HOSTS = /^https:\/\/(www\.)?(youtube\.com|youtube-nocookie\.com|player\.vimeo\.com)\//i;
const SITE_POST_LINK = /^(?:https?:\/\/(?:www\.)?mstblockchain\.com)?\/blog-details\/([^/?#\s]+)\/?(?:[?#].*)?$/i;

function escapeAttr(v: string) {
  return v.replace(/&(?!(?:#\d+|#x[\da-f]+|\w+);)/gi, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", ndash: "–", mdash: "—", hellip: "…",
};

export function decodeEntities(s: string): string {
  return s.replace(/&(#\d+|#x[\da-f]+|\w+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const code = e[1]?.toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return NAMED_ENTITIES[e.toLowerCase()] ?? m;
  });
}

function textOf(html: string) {
  return decodeEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .replace(/[’'"]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "section"
  );
}

function parseAttrs(raw: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const re = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw))) {
    attrs[m[1]!.toLowerCase()] = decodeEntities(m[2] ?? m[3] ?? m[4] ?? "");
  }
  return attrs;
}

function safeUrl(url: string, allowDataImage = false): string | null {
  const u = url.trim();
  if (!u) return null;
  // eslint-disable-next-line no-control-regex
  const compact = u.replace(/[\s\u0000-\u001f]/g, "").toLowerCase();
  if (allowDataImage && compact.startsWith("data:image/")) return u;
  if (/^(javascript|vbscript|data):/.test(compact)) return null;
  return u;
}

interface SanitizeOptions {
  /** Slugs that exist on this site — only these get rewritten to /blogs/:slug. */
  knownSlugs: Set<string>;
}

export function sanitizeArticleHtml(
  input: string,
  { knownSlugs }: SanitizeOptions
): { html: string; toc: TocItem[]; wordCount: number } {
  let html = (input || "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(DROP_WITH_CONTENT, "")
    .replace(DROP_SINGLE, "")
    // Keep video embeds from known hosts only; drop any other iframe entirely.
    .replace(/<iframe\b([^>]*)>[\s\S]*?<\/iframe\s*>/gi, (m, attrs: string) =>
      EMBED_HOSTS.test(parseAttrs(attrs).src ?? "") ? m : ""
    );

  html = html.replace(/<(\/?)([a-zA-Z][\w-]*)([^>]*)>/g, (_m, close: string, rawTag: string, rawAttrs: string) => {
    let tag = rawTag.toLowerCase();
    if (tag === "h1") tag = "h2"; // the page title is the only h1
    if (!ALLOWED_TAGS.has(tag)) return ""; // unwrap unknown tags, keep their text
    if (close) return `</${tag}>`;

    const attrs = parseAttrs(rawAttrs);
    const out: string[] = [];
    for (const name of ALLOWED_ATTRS[tag] ?? []) {
      if (attrs[name] !== undefined) out.push(`${name}="${escapeAttr(attrs[name])}"`);
    }

    if (tag === "a") {
      const href = safeUrl(attrs.href ?? "");
      const rest = out.filter((a) => !/^(href|target|rel)=/.test(a));
      if (!href) return `<a ${rest.join(" ")}>`.replace(" >", ">");
      const site = href.match(SITE_POST_LINK);
      if (site && knownSlugs.has(decodeURIComponent(site[1]!))) {
        return `<a href="${BLOG_BASE_PATH}/${escapeAttr(site[1]!)}"${rest.length ? " " + rest.join(" ") : ""}>`;
      }
      const external = /^https?:\/\//i.test(href);
      const nofollow = /nofollow/i.test(attrs.rel ?? "") ? " nofollow" : "";
      return `<a href="${escapeAttr(href)}"${rest.length ? " " + rest.join(" ") : ""}${
        external ? ` target="_blank" rel="noopener noreferrer${nofollow}"` : ""
      }>`;
    }

    if (tag === "img") {
      const src = safeUrl(resolveBlogImageUrl(attrs.src ?? ""), true);
      if (!src) return "";
      const rest = out.filter((a) => !a.startsWith("src="));
      return `<img src="${escapeAttr(src)}" ${rest.join(" ")} loading="lazy" decoding="async">`.replace(/\s+>/, ">");
    }

    if (tag === "iframe") {
      const src = attrs.src ?? "";
      if (!EMBED_HOSTS.test(src)) return "";
      return `<iframe src="${escapeAttr(src)}" title="${escapeAttr(attrs.title || "Embedded video")}" loading="lazy" allowfullscreen>`;
    }

    return out.length ? `<${tag} ${out.join(" ")}>` : `<${tag}>`;
  });

  // Drop empty paragraphs and wrap embeds in a responsive frame.
  html = html
    .replace(/<p>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, "")
    .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, (m) => `<div class="mst-embed">${m}</div>`);

  // Heading anchors + table of contents.
  const toc: TocItem[] = [];
  const used = new Map<string, number>();
  html = html.replace(/<(h2|h3)>([\s\S]*?)<\/\1>/g, (_m, tag: "h2" | "h3", inner: string) => {
    const text = textOf(inner);
    if (!text) return "";
    const base = slugify(text);
    const n = used.get(base) ?? 0;
    used.set(base, n + 1);
    const id = n ? `${base}-${n + 1}` : base;
    toc.push({ id, text, level: tag === "h2" ? 2 : 3 });
    return `<${tag} id="${id}">${inner}</${tag}>`;
  });

  const wordCount = textOf(html).split(" ").filter(Boolean).length;
  return { html, toc, wordCount };
}

/** Split concatenated top-level JSON values (`{…}\n{…}`), respecting strings. */
function splitJsonValues(raw: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let start = -1;
  let inString = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (inString) {
      if (ch === "\\") i++;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === "{" || ch === "[") {
      if (depth === 0) start = i;
      depth++;
    } else if ((ch === "}" || ch === "]") && depth > 0) {
      depth--;
      if (depth === 0 && start !== -1) {
        out.push(raw.slice(start, i + 1));
        start = -1;
      }
    }
  }
  return out;
}

/**
 * The CMS stores JSON-LD as one or more objects back to back (e.g. a
 * BlogPosting followed by an FAQPage). Parse each, drop invalid ones, and
 * re-serialise as a single safe value for a <script type="application/ld+json">.
 */
export function safeJsonLd(raw?: string | null): string {
  if (!raw || !raw.trim()) return "";
  const cleaned = raw.replace(/<\/?script[^>]*>/gi, "");
  const values: unknown[] = [];
  for (const chunk of splitJsonValues(cleaned)) {
    try {
      const v = JSON.parse(chunk);
      if (Array.isArray(v)) values.push(...v);
      else values.push(v);
    } catch {
      /* skip malformed chunk */
    }
  }
  if (!values.length) return "";
  return JSON.stringify(values.length === 1 ? values[0] : values).replace(/</g, "\\u003c");
}
