import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, User } from "lucide-react";

interface ServicePageProps {
  title: string;
  description: string;
  conditions: string[];
  expectations: string[];
  equipment: string[];
  image: string;
}

export default function ServicePageTemplate({
  title,
  description,
  conditions,
  expectations,
  equipment,
  image
}: ServicePageProps) {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-near-black/60 z-10" />
          <Image src={image} alt={title} fill className="object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-20 w-full text-white">
          <div className="flex items-center gap-2 text-accent mb-6">
            <div className="w-10 h-[1px] bg-accent" />
            <span className="uppercase tracking-[0.2em] text-xs font-bold">DEPARTMENT</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-playfair mb-8">{title}</h1>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-3 gap-20">
            {/* Content Area */}
            <div className="lg:col-span-2 space-y-16">
              <div>
                <h2 className="text-3xl font-playfair text-near-black mb-8 underline decoration-accent underline-offset-8 decoration-4">Clinical Overview</h2>
                <p className="text-near-black/70 text-lg leading-relaxed">
                  {description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-xl font-playfair font-bold text-near-black mb-6">Conditions & Needs</h3>
                  <ul className="space-y-4">
                    {conditions.map((item, i) => (
                      <li key={i} className="flex gap-3 text-near-black/70 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-playfair font-bold text-near-black mb-6">What to Expect</h3>
                  <ul className="space-y-4">
                    {expectations.map((item, i) => (
                      <li key={i} className="flex gap-3 text-near-black/70 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-playfair font-bold text-near-black mb-6">Advanced Technology</h3>
                <p className="text-near-black/60 mb-8 text-sm">Our facility is equipped with state-of-the-art medical technology to ensure precision and safety.</p>
                <div className="grid sm:grid-cols-3 gap-4">
                  {equipment.map((item, i) => (
                    <div key={i} className="bg-secondary p-6 text-center rounded-sm">
                      <span className="text-near-black font-bold text-xs uppercase tracking-widest">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Area */}
            <div className="space-y-12">
              <div className="bg-primary p-10 text-white rounded-sm">
                <h3 className="text-xl font-playfair font-bold mb-6 text-accent">Book an Appointment</h3>
                <p className="text-white/70 text-sm mb-8 leading-relaxed">Schedule your visit with our {title} specialists today.</p>
                <Link
                  href="/patient-info/appointments"
                  className="block w-full bg-accent text-near-black text-center py-4 text-xs font-bold uppercase tracking-widest hover:bg-white transition-all rounded-sm"
                >
                  Schedule Now
                </Link>
              </div>

              <div className="border border-gray-100 p-10 rounded-sm">
                <h4 className="font-playfair font-bold text-lg mb-6">Related Services</h4>
                <ul className="space-y-4 text-sm text-near-black/60">
                  <li><Link href="/services/laboratory" className="hover:text-primary transition-colors">• Diagnostic Laboratory</Link></li>
                  <li><Link href="/services/pharmacy" className="hover:text-primary transition-colors">• 24-Hour Pharmacy</Link></li>
                  <li><Link href="/services/inpatient" className="hover:text-primary transition-colors">• Inpatient Care</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
