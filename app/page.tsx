import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import ServicesGrid from "@/components/home/ServicesGrid";
import FindDoctor from "@/components/home/FindDoctor";
import AboutSnapshot from "@/components/home/AboutSnapshot";
import InsurancePartners from "@/components/home/InsurancePartners";
import Testimonials from "@/components/home/Testimonials";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesGrid />
      <FindDoctor />
      <AboutSnapshot />
      
      {/* Latest News Preview Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-primary mb-4">
                <div className="w-10 h-[1px] bg-primary" />
                <span className="uppercase tracking-[0.2em] text-xs font-bold">INSIGHTS</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-playfair text-near-black">Health News & Updates</h2>
            </div>
            <Link href="/news" className="text-primary font-bold text-sm uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
              Read All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[1, 2, 3].map((i) => (
              <article key={i} className="group cursor-pointer">
                <div className="relative aspect-[16/10] overflow-hidden mb-6">
                  <Image
                    src={`https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop`}
                    alt="Health Article"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-accent text-near-black px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                    Medical Advice
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">May 10, 2026 • 5 min read</p>
                  <h3 className="text-xl font-playfair font-bold text-near-black group-hover:text-primary transition-colors">
                    The Importance of Regular Health Screenings for Adults over 40
                  </h3>
                  <p className="text-near-black/60 text-sm leading-relaxed line-clamp-2">
                    Early detection is key in managing many chronic conditions. Our specialists share why your annual checkup shouldn't be missed.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <InsurancePartners />
      <Testimonials />
      
      {/* Call to Action Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">Ready to Prioritize Your Health?</h2>
            <p className="text-white/70">Our team is available 24/7 for consultations, emergencies, and specialized care. Book your appointment online today.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/patient-info/appointments"
              className="bg-accent text-near-black px-10 py-5 text-sm font-bold uppercase tracking-widest hover:bg-white transition-all rounded-sm"
            >
              Book Appointment
            </Link>
            <Link
              href="/contact"
              className="border border-white/20 text-white px-10 py-5 text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-all rounded-sm"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
