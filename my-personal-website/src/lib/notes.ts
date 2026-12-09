import fs from "node:fs";
import path from "node:path";
import { Marked, type Tokens } from "marked";

/* Notes are Markdown files in content/notes/. The file name is the URL slug.
   Front matter (one "key: value" per line):
     title, date (YYYY-MM-DD), summary, kind (lesson | toolkit | story),
     tags (optional, comma separated), draft (optional, "true" = dev only),
     cover + cover_alt (optional: an image in public/, e.g. /notes/<slug>/cover.webp).
   A bare URL alone on its own line becomes a link preview card.
   A Chinese translation lives next to it as <slug>.zh.md, with its own front matter. */

export const KINDS = {
  lesson: "Lesson",
  toolkit: "Skills & tools",
  story: "Story",
} as const;
export type Kind = keyof typeof KINDS;

export type Heading = { id: string; text: string };
export type Lang = "en" | "zh";
export type Note = {
  slug: string;
  lang: Lang;
  /** The Chinese version of an English note, when <slug>.zh.md exists and is visible. */
  zh?: Note;
  title: string;
  date: string;
  summary: string;
  kind: Kind;
  tags: string[];
  draft: boolean;
  cover?: { src: string; alt: string };
  minutes: number;
  headings: Heading[];
  body: string;
};

const DIR = path.join(process.cwd(), "content/notes");
const EM_DASH = String.fromCharCode(0x2014);
const PROMISE_ZH = /我(将|会|打算|计划)(会)?(写|分享|发布|更新)|敬请期待|即将(推出|发布)|下一篇/;
const PROMISE =
  /\b(I|we)( will|'ll| am going to| plan to| intend to)\b[^.\n]*|\b(coming soon|stay tuned|in (a|my|the) (future|next|upcoming) (post|note|article))\b|\b(not|isn't) (public|ready|done|finished) yet\b/i;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slugify = (s: string) =>
  s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-").replace(/^-|-$/g, "");
const isExternal = (href: string) => /^https?:\/\//.test(href);

/* ---------- link previews (fetched once per URL at build time) ---------- */

type Preview = { url: string; host: string; title: string; description: string; image?: string; site?: string };
const previewCache = new Map<string, Promise<Preview>>();

function meta(html: string, key: string) {
  const re = new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]*>`, "i");
  const tag = html.match(re)?.[0];
  return tag?.match(/content=["']([^"']*)["']/i)?.[1]
    ?.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

async function fetchPreview(url: string): Promise<Preview> {
  const u = new URL(url);
  const host = u.hostname.replace(/^www\./, "");
  const fallback: Preview = { url, host, title: (host + u.pathname).replace(/\/$/, ""), description: "" };
  try {
    // YouTube serves a consent page to servers, so use its official oEmbed endpoint.
    if (host === "youtube.com" || host === "youtu.be" || host === "m.youtube.com") {
      const res = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`, {
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) return fallback;
      const o = (await res.json()) as { title?: string; author_name?: string; thumbnail_url?: string };
      return {
        url,
        host: "youtube.com",
        title: o.title || fallback.title,
        description: o.author_name ? `Video by ${o.author_name}` : "",
        image: o.thumbnail_url?.startsWith("https://") ? o.thumbnail_url : undefined,
        site: "YouTube",
      };
    }
    const res = await fetch(url, {
      signal: AbortSignal.timeout(6000),
      headers: { "user-agent": "Mozilla/5.0 (compatible; link-preview)" },
    });
    if (!res.ok || !res.headers.get("content-type")?.includes("text/html")) return fallback;
    const html = (await res.text()).slice(0, 200_000);
    const image = meta(html, "og:image");
    // GitHub's og:title is "GitHub - owner/repo: description"; the description is shown below anyway.
    const gh = host === "github.com" ? u.pathname.split("/").filter(Boolean).slice(0, 2).join("/") : "";
    return {
      url,
      host,
      title: gh || (meta(html, "og:title") ?? html.match(/<title[^>]*>([^<]*)/i)?.[1]?.trim() ?? fallback.title),
      description: meta(html, "og:description") ?? meta(html, "description") ?? "",
      image: image && /^https:\/\//.test(image) ? image : undefined,
      site: meta(html, "og:site_name"),
    };
  } catch {
    // Offline build or slow site: show a plain card, never fail the build.
    return fallback;
  }
}

// Other sites' titles may hold em-dashes; the site's copy rule bans them, so show a middle dot.
const noEmDash = (t: string) => t.replace(/\s*\u2014\s*/g, " · ");

const getPreview = (url: string) => {
  if (!previewCache.has(url))
    previewCache.set(url, fetchPreview(url).then((p) => ({ ...p, title: noEmDash(p.title), description: noEmDash(p.description) })));
  return previewCache.get(url)!;
};

function previewCard(p: Preview) {
  const img = p.image
    ? `<span class="lp-media"><img class="lp-img" src="${esc(p.image)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>`
    : "";
  return `<a class="lp" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${img}<span class="lp-text"><span class="lp-title">${esc(p.title)}</span>${
    p.description ? `<span class="lp-desc">${esc(p.description)}</span>` : ""
  }<span class="lp-host">${esc(p.site && p.site !== p.host ? `${p.site} · ${p.host}` : p.host)}</span></span></a>`;
}

/* A paragraph that holds only a bare URL (text equals href). */
const bareLink = (t: Tokens.Paragraph) => {
  const [only] = t.tokens;
  return t.tokens.length === 1 && only.type === "link" && isExternal(only.href) && only.text === only.href ? only.href : null;
};

/* ---------- parsing ---------- */

function read(file: string) {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing --- front matter ---`);
  const meta: Record<string, string> = Object.fromEntries(
    m[1].split("\n").filter((l) => l.includes(":")).map((l) => {
      const i = l.indexOf(":");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }),
  );
  return { meta, m };
}

/* Published English notes as plain-text sections (one per "## " heading), for the Ask AI knowledge base. */
export function getNoteSections() {
  return fs.readdirSync(DIR).filter((f) => f.endsWith(".md") && !f.endsWith(".zh.md")).flatMap((file) => {
    const { meta, m } = read(file);
    if (meta.draft === "true") return [];
    const slug = file.replace(/\.md$/, "");
    const plain = m[2]
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "") // images
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // links keep their text
      .replace(/\*\*|`/g, "");
    return plain.split(/^## /m).map((part, i) => {
      const [head, ...rest] = part.split("\n");
      const text = (i === 0 ? part : rest.join("\n")).replace(/\n{2,}/g, "\n").trim();
      return {
        slug,
        anchor: i === 0 ? "" : head.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        title: i === 0 ? meta.title : `${meta.title}: ${head.trim()}`,
        text: i === 0 ? `${meta.summary}\n${text}` : text,
      };
    }).filter((s) => s.text);
  });
}

async function parse(file: string): Promise<Note> {
  const { meta, m } = read(file);
  for (const k of ["title", "date", "summary", "kind"]) if (!meta[k]) throw new Error(`${file}: front matter needs "${k}"`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(`${file}: date must be YYYY-MM-DD`);
  if (!(meta.kind in KINDS)) throw new Error(`${file}: kind must be one of ${Object.keys(KINDS).join(", ")}`);
  // Same rule the linter enforces on site copy; Markdown is not linted, so check here.
  if (meta.cover && (!meta.cover.startsWith("/") || !fs.existsSync(path.join(process.cwd(), "public", meta.cover))))
    throw new Error(`${file}: cover "${meta.cover}" is not a file in public/`);
  if (meta.cover && !meta.cover_alt) throw new Error(`${file}: cover needs cover_alt (describe the image)`);
  // A promise to readers ("I will write...") is a commitment the owner must approve, so it fails the
  // build unless the front matter says allow_promises: true.
  const promise = m[2].match(PROMISE) ?? m[2].match(PROMISE_ZH);
  if (promise && meta.allow_promises !== "true")
    throw new Error(`${file}: "${promise[0]}" promises future work. Remove it, or add "allow_promises: true" if the owner approved it`);
  if (m[0].includes(EM_DASH)) throw new Error(`${file}: no em-dash in notes, use a comma, colon or full stop`);

  const headings: Heading[] = [];
  const previews = new Map<string, Preview>();
  const md = new Marked({
    gfm: true,
    async: true,
    async walkTokens(t) {
      if (t.type === "paragraph") {
        const url = bareLink(t as Tokens.Paragraph);
        if (url) previews.set(url, await getPreview(url));
      }
    },
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        if (depth === 1) throw new Error(`${file}: use ## for sections; the title is the only h1`);
        let id = slugify(text) || "section";
        while (headings.some((h) => h.id === id)) id += "-2";
        // Plain text for the "On this page" list; React escapes it again.
        const plain = text.replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
        if (depth === 2) headings.push({ id, text: plain });
        return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1"></a>${text}</h${depth}>\n`;
      },
      paragraph(t) {
        // An image alone on its line renders as a <figure>, which may not sit inside <p>.
        if (t.tokens.length === 1 && t.tokens[0].type === "image") return this.parser.parseInline(t.tokens) + "\n";
        const url = bareLink(t);
        const p = url && previews.get(url);
        return p ? previewCard(p) + "\n" : false;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const t = title ? ` title="${esc(title)}"` : "";
        return isExternal(href)
          ? `<a href="${esc(href)}"${t} class="ext" target="_blank" rel="noopener noreferrer">${text}</a>`
          : `<a href="${esc(href)}"${t}>${text}</a>`;
      },
      image({ href, title, text }) {
        const cap = title ? `<figcaption>${esc(title)}</figcaption>` : "";
        return `<figure><img src="${esc(href)}" alt="${esc(text)}" loading="lazy" decoding="async">${cap}</figure>`;
      },
    },
  });

  const body = await md.parse(m[2]);
  const text = m[2].replace(/```[\s\S]*?```/g, " ");
  // Chinese has no spaces between words: count characters (about 400 a minute) and add any Latin words.
  const cjk = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const words = text.replace(/[\u4e00-\u9fff]/g, " ").split(/\s+/).filter(Boolean).length + Math.round(cjk * 0.55);
  return {
    slug: file.replace(/(\.zh)?\.md$/, ""),
    lang: file.endsWith(".zh.md") ? "zh" : "en",
    title: meta.title,
    date: meta.date,
    summary: meta.summary,
    kind: meta.kind as Kind,
    tags: (meta.tags ?? "").split(",").map((s: string) => s.trim()).filter(Boolean),
    draft: meta.draft === "true",
    cover: meta.cover ? { src: meta.cover, alt: meta.cover_alt } : undefined,
    minutes: Math.max(1, Math.round(words / 220)),
    headings,
    body,
  };
}

export async function getNotes(): Promise<Note[]> {
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".md"));
  const visible = (await Promise.all(files.map(parse))).filter((n) => !n.draft || process.env.NODE_ENV === "development");
  const zh = new Map(visible.filter((n) => n.lang === "zh").map((n) => [n.slug, n]));
  for (const slug of zh.keys())
    if (!files.includes(`${slug}.md`)) throw new Error(`${slug}.zh.md: no English ${slug}.md to translate`);
  return visible
    .filter((n) => n.lang === "en")
    .map((n) => ({ ...n, zh: zh.get(n.slug) }))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export const formatDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
