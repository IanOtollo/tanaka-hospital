import { Target, Eye, Heart, Shield, Users, Star } from "lucide-react";

export default function MissionVisionPage() {
  return (
    <div className="pt-24">
      <section className="bg-secondary/30 py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h1 className="text-5xl font-playfair text-near-black mb-6">Mission, Vision & Values</h1>
            <p className="text-near-black/60 text-lg">
              The fundamental principles that guide our clinical practice and institutional growth every single day.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-32">
            {/* Mission */}
            <div className="bg-primary p-12 text-white rounded-sm relative overflow-hidden">
              <Target className="absolute -right-10 -bottom-10 w-64 h-64 text-white/5" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-accent/20 flex items-center justify-center rounded-sm">
                    <Target className="w-6 h-6 text-accent" />
                  </div>
                  <h2 className="text-3xl font-playfair font-bold">Our Mission</h2>
                </div>
                <p className="text-2xl font-playfair leading-relaxed">
                  "To provide accessible, affordable, curative and rehabilitative health care services."
                </p>
              </div>
            </div>

            <div className="bg-secondary p-12 rounded-sm relative overflow-hidden border border-gray-100">
              <Eye className="absolute -right-10 -bottom-10 w-64 h-64 text-primary/5" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-sm">
                    <Eye className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-3xl font-playfair font-bold text-near-black">Our Vision</h2>
                </div>
                <p className="text-2xl font-playfair leading-relaxed text-near-black/70">
                  "To be the leading private healthcare facility in provision of quality health care services in Kenya."
                </p>
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-playfair text-near-black mb-16 text-center">Our Core Values</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Heart, title: "Compassion", desc: "Treating every patient with empathy, dignity, and personal care." },
                { icon: Shield, title: "Integrity", desc: "Maintaining the highest ethical standards in all clinical and business practices." },
                { icon: Star, title: "Excellence", desc: "Striving for clinical perfection and superior patient outcomes." },
                { icon: Users, title: "Teamwork", desc: "Collaborating across departments to provide holistic care." }
              ].map((value, i) => (
                <div key={i} className="text-center group">
                  <div className="w-16 h-16 bg-white border border-gray-100 mx-auto flex items-center justify-center mb-6 group-hover:bg-primary transition-all duration-500 rounded-sm">
                    <value.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-playfair font-bold text-near-black mb-4">{value.title}</h3>
                  <p className="text-near-black/60 text-sm leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
