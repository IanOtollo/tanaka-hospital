import Image from "next/image";

const timeline = [
  {
    year: "1995",
    title: "The Foundation",
    desc: "Tanaka Nursing Home opens its doors as a small medical clinic, addressing the urgent need for private healthcare in Busia Town."
  },
  {
    year: "2002",
    title: "Initial Expansion",
    desc: "Expanded to include inpatient services with a 20-bed capacity and introduced the first 24-hour outpatient services."
  },
  {
    year: "2010",
    title: "Diagnostic Advancement",
    desc: "Invested in advanced laboratory and radiology equipment, becoming a key diagnostic hub for the border region."
  },
  {
    year: "2018",
    title: "Level 4 Accreditation",
    desc: "Officially accredited as a Level 4 hospital, recognizing our comprehensive range of services and clinical standards."
  },
  {
    year: "2023",
    title: "Modernization & Renal Unit",
    desc: "Launched a state-of-the-art Renal Dialysis unit and completed full facility modernization to increase capacity to 100+ beds."
  },
  {
    year: "Today",
    title: "30 Years of Excellence",
    desc: "Continuing our legacy as a premier healthcare institution, serving thousands of patients annually across the East African border."
  }
];

export default function HistoryPage() {
  return (
    <div className="pt-24">
      <section className="bg-white py-32">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-2 text-primary mb-6">
            <div className="w-10 h-[1px] bg-primary" />
            <span className="uppercase tracking-[0.2em] text-xs font-bold">OUR JOURNEY</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-playfair text-near-black mb-12">Three Decades of Healing</h1>
          
          <div className="prose prose-lg prose-serif text-near-black/70 max-w-none space-y-8 mb-20">
            <p className="text-xl leading-relaxed text-near-black font-medium">
              In 1995, Busia was a growing town with limited private healthcare options. The founders of Tanaka Nursing Home saw an opportunity not just to build a business, but to serve a community.
            </p>
            <p>
              What started as a small clinic with a handful of staff has grown into a landmark institution. Our history is intertwined with the growth of Busia itself. We have seen generations of families walk through our doors—from mothers delivering their first-borns to grandfathers receiving life-saving treatments.
            </p>
            <div className="relative aspect-video my-16">
              <Image
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2070&auto=format&fit=crop"
                alt="Historical Photo"
                fill
                className="object-cover"
              />
              <p className="absolute bottom-4 left-4 text-white text-xs bg-black/50 px-3 py-1">Early facility expansion (Circa 2005)</p>
            </div>
            <p>
              Our commitment to reinvesting in technology and talent has allowed us to stay at the forefront of medical care. Whether it was the introduction of our first X-ray machine or the launch of our modern Renal Dialysis unit, every milestone has been driven by the question: "How can we better serve our patients?"
            </p>
          </div>

          {/* Timeline */}
          <div className="relative border-l border-gray-200 ml-4 md:ml-0 md:pl-0 pl-10 space-y-20">
            {timeline.map((item, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[45px] md:-left-[5px] top-0 w-10 h-10 bg-primary flex items-center justify-center text-white text-xs font-bold rounded-full border-4 border-white shadow-sm">
                  {i + 1}
                </div>
                <div className="md:ml-12">
                  <span className="text-accent font-bold text-lg mb-2 block">{item.year}</span>
                  <h3 className="text-2xl font-playfair font-bold text-near-black mb-4">{item.title}</h3>
                  <p className="text-near-black/60 leading-relaxed max-w-2xl">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
