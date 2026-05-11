import { NextResponse } from "next/server";

export const revalidate = 43200; // 12 hours

const FEEDS = [
  // WHO Disease Outbreak News
  "https://www.who.int/feeds/entity/csr/don/en/rss.xml",
  // WHO News Releases
  "https://www.who.int/feeds/entity/mediacentre/news/releases/en/rss.xml",
];

interface FeedItem {
  title: string;
  description: string;
  link: string;
  pubDate: string;
  source: string;
  category: string;
}

function extractText(str: string): string {
  return str.replace(/<[^>]*>/g, "").trim();
}

function parseRSS(xml: string, sourceName: string): FeedItem[] {
  const items: FeedItem[] = [];
  const itemMatches = xml.matchAll(/<item>([\s\S]*?)<\/item>/g);

  for (const match of itemMatches) {
    const block = match[1];

    const title = extractText(block.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
    const description = extractText(block.match(/<description>([\s\S]*?)<\/description>/)?.[1] ?? "");
    const link = block.match(/<link>([\s\S]*?)<\/link>/)?.[1]?.trim() ?? "#";
    const pubDate = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1]?.trim() ?? "";
    const category = block.match(/<category>([\s\S]*?)<\/category>/)?.[1]?.trim() ?? "Global Health";

    if (title) {
      items.push({
        title,
        description: description.slice(0, 280) + (description.length > 280 ? "..." : ""),
        link,
        pubDate,
        source: sourceName,
        category: extractText(category) || "Global Health Alert",
      });
    }
  }

  return items;
}

export async function GET() {
  try {
    const results = await Promise.allSettled(
      FEEDS.map((url, i) =>
        fetch(url, {
          headers: { "User-Agent": "TanakaNursingHome/1.0" },
          next: { revalidate: 43200 },
        })
          .then((r) => r.text())
          .then((xml) => parseRSS(xml, i === 0 ? "WHO Disease Outbreak News" : "WHO News"))
      )
    );

    const articles: FeedItem[] = [];
    for (const result of results) {
      if (result.status === "fulfilled") {
        articles.push(...result.value);
      }
    }

    // Sort by date, newest first, take top 12
    const sorted = articles
      .sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime())
      .slice(0, 12);

    return NextResponse.json(
      { articles: sorted, fetchedAt: new Date().toISOString() },
      {
        headers: {
          "Cache-Control": "public, s-maxage=43200, stale-while-revalidate=3600",
        },
      }
    );
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch news", articles: [] }, { status: 500 });
  }
}
