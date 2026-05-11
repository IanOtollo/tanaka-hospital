import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock, Tag, Share2 } from "lucide-react";
import { notFound } from "next/navigation";

const articlesData: Record<string, any> = {
  "understanding-diabetes": {
    title: "Understanding Diabetes: Prevention and Management",
    date: "May 10, 2026",
    author: "Dr. James Omondi",
    authorTitle: "Senior Consultant",
    readTime: "6 min read",
    category: "Health Tips",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop",
    content: `
      <p class="text-xl font-medium mb-8">Diabetes is a chronic condition that affects millions of people worldwide. However, with the right knowledge and lifestyle adjustments, it can be effectively managed and, in many cases, prevented.</p>
      
      <h2 class="text-3xl font-playfair font-bold text-near-black mt-12 mb-6">What is Diabetes?</h2>
      <p class="mb-6">Diabetes occurs when your blood glucose, also called blood sugar, is too high. Blood glucose is your main source of energy and comes from the food you eat. Insulin, a hormone made by the pancreas, helps glucose from food get into your cells to be used for energy.</p>
      
      <h2 class="text-3xl font-playfair font-bold text-near-black mt-12 mb-6">Prevention Strategies</h2>
      <p class="mb-6">For those at risk of Type 2 diabetes, prevention is key. Here are some evidence-based strategies:</p>
      <ul class="list-disc pl-6 mb-8 space-y-4">
        <li><strong>Maintain a healthy weight:</strong> Losing even 5-7% of your body weight can significantly reduce your risk.</li>
        <li><strong>Stay active:</strong> Aim for at least 30 minutes of moderate-intensity exercise most days of the week.</li>
        <li><strong>Eat balanced meals:</strong> Focus on whole grains, lean proteins, and plenty of vegetables while limiting sugary drinks and processed foods.</li>
        <li><strong>Regular screenings:</strong> If you are over 40 or have risk factors, get your blood sugar levels checked annually at Tanaka Nursing Home.</li>
      </ul>
      
      <h2 class="text-3xl font-playfair font-bold text-near-black mt-12 mb-6">Management and Care</h2>
      <p class="mb-6">If you have already been diagnosed with diabetes, management is about maintaining stable blood sugar levels to prevent complications like kidney disease, vision loss, or nerve damage. Our specialized clinic at Tanaka Nursing Home provides comprehensive support, including nutritional counseling, medication management, and regular monitoring.</p>
    `
  }
};

export async function generateStaticParams() {
  return [{ slug: "understanding-diabetes" }];
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articlesData[params.slug];

  if (!article) {
    notFound();
  }

  return (
    <div className="pt-24">
      <article className="bg-white">
        {/* Article Header */}
        <header className="py-20 border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 md:px-8">
            <Link href="/news" className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-12 hover:-translate-x-2 transition-transform">
              <ArrowLeft className="w-4 h-4" /> Back to News
            </Link>
            
            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-accent mb-6">
              <span className="bg-accent/10 px-3 py-1 rounded-sm">{article.category}</span>
              <span className="text-gray-400">•</span>
              <span className="flex items-center gap-1 text-gray-400"><Clock className="w-3 h-3" /> {article.readTime}</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-playfair font-bold text-near-black mb-10 leading-tight">
              {article.title}
            </h1>
            
            <div className="flex items-center justify-between py-6 border-y border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  {article.author.charAt(4)}
                </div>
                <div>
                  <p className="text-sm font-bold text-near-black">{article.author}</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">{article.authorTitle} • {article.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hidden sm:block">Share:</span>
                <button className="p-2 hover:text-primary transition-colors text-gray-400 border border-gray-100 rounded-sm">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="max-w-6xl mx-auto px-4 md:px-8 -mt-10">
          <div className="relative aspect-video shadow-2xl overflow-hidden rounded-sm">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Article Body */}
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-20">
          <div 
            className="prose prose-lg prose-serif text-near-black/70 max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
          
          <div className="mt-20 pt-12 border-t border-gray-100 flex flex-wrap gap-3">
            <Tag className="w-4 h-4 text-gray-400 mr-2" />
            {["Diabetes", "Prevention", "Management", "Health Tips"].map((tag) => (
              <span key={tag} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-secondary text-near-black/50 hover:bg-primary hover:text-white transition-all cursor-pointer">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>
      
      {/* Related Articles CTA */}
      <section className="bg-secondary/30 py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <h3 className="text-2xl font-playfair font-bold text-near-black">Stay Informed</h3>
          <Link href="/news" className="text-primary font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1">
            View all articles
          </Link>
        </div>
      </section>
    </div>
  );
}
