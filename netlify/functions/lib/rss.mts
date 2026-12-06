// Small RSS 2.0 reader for headlines.mts. No dependency: the feeds we read
// (NPR, BBC) are plain RSS 2.0, and we only need a few fields per item.
// Lives in lib/ so it isn't routed as its own function.

export type Article = {
  title: string;
  description: string;
  content: string;
  url: string;
  image: string;
  publishedAt: string;
  source: { name: string; url: string; country: string };
};

const NAMED: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“",
  mdash: "—", ndash: "–", hellip: "…"
};

export function decode(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
    }
    return NAMED[e.toLowerCase()] ?? m;
  });
}

// Text of the first <tag>…</tag> in an item, CDATA unwrapped, entities decoded.
function field(item: string, tag: string): string {
  const m = item.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "i"));
  if (!m) return "";
  let v = m[1].trim();
  const cdata = v.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  v = cdata ? cdata[1] : decode(v);
  return v.trim();
}

export function plain(htmlText: string): string {
  return decode(htmlText.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

function attr(tag: string, name: string): string {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));
  return m ? decode(m[2] ?? m[3] ?? "") : "";
}

function imageOf(item: string, encoded: string): string {
  // BBC: <media:thumbnail url="…" width="240">. Also media:content, enclosure.
  for (const rx of [/<media:thumbnail\b[^>]*>/i, /<media:content\b[^>]*>/i, /<enclosure\b[^>]*>/i]) {
    const tag = item.match(rx)?.[0];
    const url = tag ? attr(tag, "url") : "";
    if (url && (!/enclosure/i.test(tag!) || /image/i.test(attr(tag!, "type")))) return url;
  }
  // NPR: the first <img> inside content:encoded.
  const img = encoded.match(/<img\b[^>]*>/i)?.[0];
  return img ? attr(img, "src") : "";
}

export function parseFeed(xml: string, source: { name: string; url: string; country: string }): Article[] {
  const out: Article[] = [];
  for (const m of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)) {
    const item = m[1];
    const title = plain(field(item, "title"));
    const url = field(item, "link") || (/^https?:/.test(field(item, "guid")) ? field(item, "guid") : "");
    if (!title || !/^https:\/\//.test(url)) continue;
    const encoded = field(item, "content:encoded");
    const description = plain(field(item, "description"));
    const when = new Date(field(item, "pubDate") || field(item, "dc:date"));
    let image = imageOf(item, encoded);
    if (!/^https:\/\//.test(image)) image = "";
    out.push({
      title,
      description,
      // The feed's own summary only (never the article text), and the detail
      // page always links back to the full story at the source.
      content: description || plain(encoded).slice(0, 280),
      url,
      image,
      publishedAt: isNaN(when.getTime()) ? "" : when.toISOString(),
      source
    });
  }
  return out;
}

// Newest first, one copy of each story (same link, or the same headline).
export function mergeArticles(lists: Article[][], max: number): Article[] {
  const seen = new Set<string>();
  return lists.flat()
    .filter(a => a.publishedAt)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .filter(a => {
      const keys = [a.url.split(/[?#]/)[0], a.title.toLowerCase()];
      if (keys.some(k => seen.has(k))) return false;
      keys.forEach(k => seen.add(k));
      return true;
    })
    .slice(0, max);
}
