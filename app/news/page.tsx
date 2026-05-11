import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, Calendar, User, Clock } from "lucide-react";

const articles = [
  {
    title: "Understanding Diabetes: Prevention and Management",
    excerpt: "Learn about the lifestyle changes and medical interventions that can help you manage or prevent type 2 diabetes.",
    date: "May 10, 2026",
    author: "Dr. James Omondi",
    readTime: "6 min read",
    category: "Health Tips",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop",
    slug: "understanding-diabetes"
  },
  {
    title: "Tanaka Nursing Home Launches New Renal Dialysis Unit",
    excerpt: "We are proud to announce the opening of our state-of-the-art renal unit, bringing life-saving care closer to the Busia community.",
    date: "April 25, 2026",
    author: "Hospital Administration",
    readTime: "4 min read",
    category: "Hospital News",
    image: "https://images.unsplash.com/photo-1579154235884-331505f56284?q=80&w=2070&auto=format&fit=crop",
    slug: "new-renal-unit"
  },
  {
    title: "The Role of Nutrition in Post-Surgical Recovery",
    excerpt: "Our clinical nutritionists share insights on how the right diet can accelerate healing after a surgical procedure.",
    date: "April 12, 2026",
    author: "Jane Wanjiku",
    readTime: "5 min read",
    category: "Clinical Care",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop",
    slug: "nutrition-recovery"
  }
];

export default function NewsPage() {
  return (
    <div className="pt-24">
      <section className="bg-primary py-32 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-5xl md:text-7xl font-playfair mb-8">News & Health Insights</h1>
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            Stay informed with the latest updates from Tanaka Nursing Home and professional medical advice from our specialists.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
            <div className="flex gap-4 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
              {["All Articles", "Hospital News", "Health Tips", "Clinical Care", "Community"].map((cat) => (
                <button
                  key={cat}
                  className="whitespace-nowrap px-6 py-2 rounded-full border border-gray-200 text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full bg-secondary py-3 pl-10 pr-4 rounded-sm outline-none focus:ring-1 focus:ring-primary text-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {articles.map((article, i) => (
              <article key={i} className="group">
                <Link href={`/news/${article.slug}`}>
                  <div className="relative aspect-[16/10] overflow-hidden mb-6 bg-secondary">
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
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                  </div>
                  <Link href={`/news/${article.slug}`}>
                    <h3 className="text-2xl font-playfair font-bold text-near-black group-hover:text-primary transition-colors leading-tight">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="text-near-black/60 text-sm leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-xs font-bold text-near-black/70">{article.author}</span>
                    </div>
                    <Link href={`/news/${article.slug}`} className="text-primary font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                      Read More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
