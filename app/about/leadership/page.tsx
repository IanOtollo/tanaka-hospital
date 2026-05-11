import Image from "next/image";

const leaders = [
  {
    name: "Dr. Ben Tanaka",
    title: "Founder & Chief Medical Officer",
    bio: "With over 35 years of clinical experience, Dr. Tanaka founded the institution in 1995 with a vision to revolutionize healthcare in Busia.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Dr. Sarah Okumu",
    title: "Medical Superintendent",
    bio: "Dr. Okumu oversees all clinical operations and ensures the hospital maintains its high standards of medical excellence.",
    image: "https://images.unsplash.com/photo-1559839734-2b71f1536753?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Jane Wanjiku",
    title: "Head of Nursing Services",
    bio: "Jane leads our nursing team with a focus on patient compassion and clinical efficiency, ensuring every patient feels at home.",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1974&auto=format&fit=crop"
  },
  {
    name: "Michael Otieno",
    title: "Hospital Administrator",
    bio: "Michael manages the operational and financial aspects of the hospital, ensuring sustainable growth and resource management.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function LeadershipPage() {
  return (
    <div className="pt-24">
      <section className="bg-white py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <div className="flex items-center justify-center gap-2 text-primary mb-6">
              <div className="w-10 h-[1px] bg-primary" />
              <span className="uppercase tracking-[0.2em] text-xs font-bold">GOVERNANCE</span>
              <div className="w-10 h-[1px] bg-primary" />
            </div>
            <h1 className="text-5xl font-playfair text-near-black mb-6">Board & Senior Leadership</h1>
            <p className="text-near-black/60 text-lg">
              Guided by a team of experienced medical professionals and administrators committed to Tanaka's 30-year legacy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {leaders.map((leader, i) => (
              <div key={i} className="group">
                <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-secondary">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h3 className="text-xl font-playfair font-bold text-near-black mb-1">{leader.name}</h3>
                <p className="text-accent text-xs uppercase tracking-widest font-bold mb-4">{leader.title}</p>
                <p className="text-near-black/60 text-sm leading-relaxed border-t border-gray-100 pt-4">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
