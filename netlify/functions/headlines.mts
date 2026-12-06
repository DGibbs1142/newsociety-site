// Real-time general headlines from public RSS feeds (NPR and BBC), in the
// same JSON shape as /api/gnews, so the browser code can use either one.
// GNews's free plan delays every article by 12 hours; these feeds are live.
//
// Callers try this first and fall back to /api/gnews when it fails or comes
// back empty, so a feed that changes format or goes down never blanks a card.
// We show the headline, a short summary and the source's name, and every
// card links back to the full story at NPR or the BBC.
import type { Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";
import { parseFeed, mergeArticles, type Article } from "./lib/rss.mts";

const FEEDS = [
  { url: "https://feeds.npr.org/1001/rss.xml", source: { name: "NPR", url: "https://www.npr.org", country: "us" } },
  { url: "https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml", source: { name: "BBC News", url: "https://www.bbc.com/news", country: "gb" } },
  { url: "https://feeds.bbci.co.uk/news/world/rss.xml", source: { name: "BBC News", url: "https://www.bbc.com/news", country: "gb" } }
];

async function readFeed(feed: typeof FEEDS[number]): Promise<Article[]> {
  try {
    const r = await fetch(feed.url, {
      signal: AbortSignal.timeout(6000),
      headers: { "User-Agent": "NewSociety headlines (+https://newsociety.netlify.app)", "Accept": "application/rss+xml, application/xml, text/xml" }
    });
    if (!r.ok) return [];
    return parseFeed(await r.text(), feed.source).map(a => ({
      ...a,
      // BBC thumbnails come at 240px wide; the same image exists at 480.
      image: a.image.replace(/(ichef\.bbci\.co\.uk\/ace\/standard)\/240\//, "$1/480/")
    }));
  } catch {
    return [];
  }
}

export default async (req: Request) => {
  const max = Math.min(Math.max(parseInt(new URL(req.url).searchParams.get("max") || "10", 10) || 10, 1), 20);
  const store = getStore("headlines-last-good");
  const articles = mergeArticles(await Promise.all(FEEDS.map(readFeed)), max);

  if (articles.length) {
    try { await store.setJSON(`max/${max}`, { at: Date.now(), articles }); } catch {}
    return new Response(JSON.stringify({ totalArticles: articles.length, articles }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        // Browsers keep it 5 minutes; Netlify's edge shares one copy for 10,
        // so the feeds are read at most a few times an hour.
        "Cache-Control": "public, max-age=300",
        "Netlify-CDN-Cache-Control": "public, durable, s-maxage=600, stale-while-revalidate=300, stale-if-error=86400"
      }
    });
  }

  // Every feed failed: serve the last good list if it is under 6 hours old,
  // otherwise an error so the page falls back to GNews.
  let saved: { at: number; articles: Article[] } | null = null;
  try { saved = await store.get(`max/${max}`, { type: "json" }); } catch {}
  if (saved?.articles?.length && Date.now() - saved.at < 6 * 3600 * 1000) {
    return new Response(JSON.stringify({ totalArticles: saved.articles.length, articles: saved.articles }), {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=120", "X-NewSociety-Stale": new Date(saved.at).toISOString() }
    });
  }
  return new Response(JSON.stringify({ error: "Feeds unavailable", articles: [] }), {
    status: 503,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
};

export const config: Config = {
  path: "/api/headlines"
};
