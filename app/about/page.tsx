import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";

export default function AboutPage() {
  return (
    <div className="pt-24">
      <PageHeader
        label="About Tanaka"
        title="Our Legacy of Care"
        subtitle="Serving the Busia community with dedication, clinical expertise, and compassion since 1995."
        image="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1920&auto=format&fit=crop"
      />

      {/* Narrative Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-[0.03]">
          <Image 
            src="https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=2070&auto=format&fit=crop" 
            alt="Medical background"
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="relative aspect-[4/5] shadow-2xl overflow-hidden rounded-sm">
                <Image
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop"
                  alt="Tanaka Nursing Home Facility"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-2/3 aspect-square shadow-2xl overflow-hidden rounded-sm border-8 border-white hidden md:block">
                <Image
                  src="https://images.unsplash.com/photo-1559839734-2b71f1536753?q=80&w=2070&auto=format&fit=crop"
                  alt="Our Clinical Team"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl font-playfair text-near-black leading-tight">A Pillar of Health in the Heart of Busia</h2>
              <p className="text-near-black/70 leading-relaxed text-lg">
                Tanaka Nursing Home was established in 1995 with a single vision: to provide high-quality, accessible healthcare to the residents of Busia and the wider East African region. Over three decades, we have evolved from a modest clinic into a fully-fledged Level 4 accredited private hospital.
              </p>
              <div className="grid sm:grid-cols-2 gap-6 pt-4">
                {[
                  "Level 4 Accredited",
                  "24/7 Emergency Care",
                  "Modern Surgical Theatre",
                  "Advanced Renal Unit",
                  "Full Diagnostic Lab",
                  "100+ Inpatient Beds"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-secondary/30 p-4 rounded-sm border border-gray-100">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-sm font-bold text-near-black/80">{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-8">
                <Link href="/about/history" className="bg-primary text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-primary/90 transition-all rounded-sm inline-flex items-center gap-2">
                  Read Our Full Story <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-playfair text-near-black mb-6">Our Philosophy</h2>
            <p className="text-near-black/60 leading-relaxed">
              At Tanaka, we believe that healthcare is more than just treating symptoms; it's about honoring the dignity of every patient and providing a path to holistic healing.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-white p-12 border-t-4 border-primary">
              <h3 className="text-xl font-playfair font-bold text-near-black mb-4">Patient-First Care</h3>
              <p className="text-near-black/60 text-sm leading-relaxed">
                Every decision we make, from staffing to technology investments, is driven by the needs and well-being of our patients.
              </p>
            </div>
            <div className="bg-white p-12 border-t-4 border-accent">
              <h3 className="text-xl font-playfair font-bold text-near-black mb-4">Clinical Excellence</h3>
              <p className="text-near-black/60 text-sm leading-relaxed">
                We maintain rigorous standards of medical practice, ensuring that our diagnostics and treatments are evidence-based and precise.
              </p>
            </div>
            <div className="bg-white p-12 border-t-4 border-primary">
              <h3 className="text-xl font-playfair font-bold text-near-black mb-4">Community Commitment</h3>
              <p className="text-near-black/60 text-sm leading-relaxed">
                We are deeply rooted in Busia, actively participating in community outreach and providing affordable care for all.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
