"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, AlertTriangle, Globe, RefreshCw, Calendar } from "lucide-react";
import { motion } from "framer-motion";

interface Article {
  title: string;
  description: string;
  link: string;
  pubDate: string;
  source: string;
  category: string;
}

function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "";
  const diff = Date.now() - date.getTime();
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(hours / 24);
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  return "Just now";
}

const CATEGORY_COLORS: Record<string, string> = {
  "Disease Outbreak": "bg-red-100 text-red-700",
  "Global Health Alert": "bg-orange-100 text-orange-700",
  "WHO News": "bg-blue-100 text-blue-700",
  "Epidemic": "bg-red-100 text-red-700",
  default: "bg-primary/10 text-primary",
};

export default function LiveHealthFeed() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchedAt, setFetchedAt] = useState<string>("");
  const [error, setError] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/health-news");
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setArticles(data.articles ?? []);
      setFetchedAt(data.fetchedAt ?? "");
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <section className="py-24 bg-secondary/40 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-2 text-red-600 mb-4">
              <span className="animate-pulse w-2 h-2 bg-red-600 rounded-full inline-block" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">Live Global Health Alerts</span>
            </div>
            <h2 className="text-4xl font-playfair font-bold text-near-black">
              WHO Disease Outbreak News
            </h2>
            <p className="text-near-black/50 text-sm mt-2 max-w-xl">
              Real-time disease alerts and health intelligence from the World Health Organization — updated every 12 hours.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            {fetchedAt && (
              <span className="text-[10px] text-near-black/40 uppercase tracking-widest flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                Updated {new Date(fetchedAt).toLocaleTimeString()}
              </span>
            )}
            <button
              onClick={fetchNews}
              className="flex items-center gap-2 text-primary border border-primary/20 px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all rounded-sm"
            >
              <RefreshCw className="w-3 h-3" /> Refresh
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-sm p-6 animate-pulse space-y-4 border border-gray-100">
                <div className="h-4 bg-gray-200 rounded w-1/3" />
                <div className="h-5 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-5/6" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-100 p-10 rounded-sm text-center">
            <AlertTriangle className="w-8 h-8 text-red-400 mx-auto mb-4" />
            <p className="text-red-600 font-bold mb-2">Could not load live health alerts</p>
            <p className="text-red-400 text-sm mb-6">This may be a network issue. Please try again.</p>
            <button
              onClick={fetchNews}
              className="bg-red-600 text-white px-6 py-2 text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-red-700 transition-all"
            >
              Retry
            </button>
          </div>
        )}

        {/* Articles Grid */}
        {!loading && !error && articles.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, i) => {
              const colorClass =
                CATEGORY_COLORS[article.category] || CATEGORY_COLORS.default;
              return (
                <motion.a
                  key={i}
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white border border-gray-100 p-6 rounded-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 group flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded ${colorClass}`}>
                      {article.category}
                    </span>
                    <span className="text-[10px] text-near-black/40 font-bold">
                      {timeAgo(article.pubDate)}
                    </span>
                  </div>

                  <h3 className="font-playfair font-bold text-near-black text-lg leading-snug mb-3 group-hover:text-primary transition-colors line-clamp-3 flex-1">
                    {article.title}
                  </h3>

                  {article.description && (
                    <p className="text-near-black/55 text-sm leading-relaxed line-clamp-3 mb-4">
                      {article.description}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
                    <div className="flex items-center gap-1 text-[10px] text-near-black/40 font-bold uppercase tracking-widest">
                      <Globe className="w-3 h-3" />
                      {article.source}
                    </div>
                    <span className="flex items-center gap-1 text-primary text-[10px] font-black uppercase tracking-widest group-hover:gap-2 transition-all">
                      Read <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && articles.length === 0 && (
          <div className="text-center py-20 text-near-black/40">
            <Globe className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p className="font-bold">No health alerts at this time.</p>
          </div>
        )}

        {/* Source credit */}
        <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-between">
          <p className="text-[10px] text-near-black/30 uppercase tracking-widest">
            Source: World Health Organization (WHO) — who.int
          </p>
          <a
            href="https://www.who.int/emergencies/disease-outbreak-news"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] text-primary font-bold uppercase tracking-widest flex items-center gap-1 hover:underline"
          >
            View All WHO Alerts <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
