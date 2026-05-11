"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, Calendar, User, Clock } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import LiveHealthFeed from "@/components/news/LiveHealthFeed";

const articles = [
  {
    title: "Understanding Diabetes: Prevention and Management",
    excerpt: "Learn about the lifestyle changes and medical interventions that can help you manage or prevent type 2 diabetes in our community.",
    date: "May 10, 2026",
    author: "Dr. James Omondi",
    readTime: "6 min read",
    category: "Health Tips",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1920&auto=format&fit=crop",
    slug: "understanding-diabetes"
  },
  {
    title: "Tanaka Nursing Home Launches New Renal Dialysis Unit",
    excerpt: "We are proud to announce the opening of our state-of-the-art renal unit, bringing life-saving care closer to the Busia community.",
    date: "April 25, 2026",
    author: "Hospital Administration",
    readTime: "4 min read",
    category: "Hospital News",
    image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?q=80&w=1920&auto=format&fit=crop",
    slug: "new-renal-unit"
  },
  {
    title: "The Role of Nutrition in Post-Surgical Recovery",
    excerpt: "Our clinical nutritionists share insights on how the right diet can accelerate healing and reduce complications after a surgical procedure.",
    date: "April 12, 2026",
    author: "Jane Wanjiku, RN",
    readTime: "5 min read",
    category: "Clinical Care",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1920&auto=format&fit=crop",
    slug: "nutrition-recovery"
  },
  {
    title: "Malaria Prevention: What Every Family in Busia Should Know",
    excerpt: "With the rainy season approaching, Dr. Okumu shares critical prevention tips including bed nets, indoor spraying, and early symptom recognition.",
    date: "April 5, 2026",
    author: "Dr. Sarah Okumu",
    readTime: "7 min read",
    category: "Health Tips",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?q=80&w=1920&auto=format&fit=crop",
    slug: "malaria-prevention-busia"
  },
  {
    title: "Our Maternity Wing: Safe Deliveries, Healthy Mothers",
    excerpt: "Tanaka's maternity unit has recorded a significant improvement in safe delivery outcomes. Here's what makes our obstetrics program stand out.",
    date: "March 28, 2026",
    author: "Hospital Administration",
    readTime: "4 min read",
    category: "Hospital News",
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=1920&auto=format&fit=crop",
    slug: "maternity-wing-update"
  },
  {
    title: "Cholera Awareness: Symptoms, Treatment and Prevention",
    excerpt: "Dr. Omondi provides a clinical overview of cholera — a disease that remains a public health concern in Kenya — and how to protect your family.",
    date: "March 15, 2026",
    author: "Dr. James Omondi",
    readTime: "5 min read",
    category: "Community",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1920&auto=format&fit=crop",
    slug: "cholera-awareness"
  },
  {
    title: "Understanding Childhood Vaccination Schedules",
    excerpt: "Dr. Wambui breaks down the Kenya immunization schedule and why staying on track is critical for your child's long-term health.",
    date: "March 3, 2026",
    author: "Dr. Hellen Wambui",
    readTime: "6 min read",
    category: "Clinical Care",
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=1920&auto=format&fit=crop",
    slug: "childhood-vaccination"
  },
  {
    title: "HIV/AIDS: Breaking Stigma in Busia County",
    excerpt: "Our community outreach team reports on the ground realities of HIV testing adoption and why confidential screening at Tanaka can save lives.",
    date: "February 18, 2026",
    author: "Community Health Team",
    readTime: "8 min read",
    category: "Community",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1920&auto=format&fit=crop",
    slug: "hiv-stigma-busia"
  },
  {
    title: "Hypertension: Africa's Silent Killer",
    excerpt: "High blood pressure affects millions across Sub-Saharan Africa yet most cases go undiagnosed. Learn to recognize the signs and when to seek help.",
    date: "February 5, 2026",
    author: "Dr. James Omondi",
    readTime: "6 min read",
    category: "Health Tips",
    image: "https://images.unsplash.com/photo-1587351021759-3772687fe598?q=80&w=1920&auto=format&fit=crop",
    slug: "hypertension-africa"
  },
];

const categories = ["All Articles", "Hospital News", "Health Tips", "Clinical Care", "Community"];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchesCategory = activeCategory === "All Articles" || a.category === activeCategory;
      const matchesSearch =
        searchQuery === "" ||
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.author.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="pt-24">
      <PageHeader
        label="Health Insights"
        title="News & Health Insights"
        subtitle="Stay informed with the latest updates from Tanaka Nursing Home and medical advice from our specialists."
        image="https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=1920&auto=format&fit=crop"
      />

      {/* Filter Bar */}
      <section className="py-5 bg-white border-b border-gray-100 sticky top-[92px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap px-5 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-widest transition-all ${
                    activeCategory === cat
                      ? "bg-primary text-white border-primary"
                      : "border-gray-200 text-near-black/60 hover:border-primary hover:text-primary"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-secondary py-2.5 pl-9 pr-4 rounded-sm outline-none focus:ring-1 focus:ring-primary text-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-near-black/40">
              <p className="text-lg font-playfair mb-2">No articles found</p>
              <p className="text-sm">Try a different category or search term.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filtered.map((article, i) => (
                <article key={i} className="group">
                  <Link href={`/news/${article.slug}`}>
                    <div className="relative aspect-[16/10] overflow-hidden mb-5 bg-secondary rounded-sm">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4 bg-accent text-near-black px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                        {article.category}
                      </div>
                    </div>
                  </Link>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                    </div>
                    <Link href={`/news/${article.slug}`}>
                      <h3 className="text-xl font-playfair font-bold text-near-black group-hover:text-primary transition-colors leading-snug">
                        {article.title}
                      </h3>
                    </Link>
                    <p className="text-near-black/60 text-sm leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                    <div className="pt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="w-3.5 h-3.5 text-primary" />
                        </div>
                        <span className="text-xs font-bold text-near-black/70">{article.author}</span>
                      </div>
                      <Link href={`/news/${article.slug}`} className="text-primary font-bold text-[10px] uppercase tracking-widest flex items-center gap-1.5 hover:gap-2.5 transition-all">
                        Read More <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <LiveHealthFeed />
    </div>
  );
}
