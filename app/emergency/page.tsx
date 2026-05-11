import { Phone, MapPin, Clock, AlertTriangle, ArrowRight, Ambulance, Heart } from "lucide-react";
import Link from "next/link";

export default function EmergencyPage() {
  return (
    <div className="pt-24">
      {/* High-Impact Hero */}
      <section className="bg-red-600 py-32 text-white relative overflow-hidden">
        <AlertTriangle className="absolute -right-20 -bottom-20 w-96 h-96 text-white/10" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1 rounded-full mb-8 backdrop-blur-sm">
            <span className="animate-pulse w-2 h-2 bg-white rounded-full" />
            <span className="text-xs font-bold uppercase tracking-widest">Available 24/7</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-playfair font-bold mb-8">Medical Emergency</h1>
          <p className="text-2xl md:text-3xl font-bold mb-12">Call our Emergency Line immediately:</p>
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            <a href="tel:0774322506" className="text-4xl md:text-6xl font-playfair font-black hover:text-near-black transition-colors">0774 322 506</a>
            <span className="text-white/40 text-4xl hidden md:block">|</span>
            <a href="tel:0775322506" className="text-4xl md:text-6xl font-playfair font-black hover:text-near-black transition-colors">0775 322 506</a>
          </div>
        </div>
      </section>

      {/* Action Steps */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div>
              <h2 className="text-4xl font-playfair text-near-black mb-12">What to do in an Emergency</h2>
              <div className="space-y-12">
                {[
                  { title: "Call for help", desc: "Contact our emergency line or use the nearest available ambulance service.", icon: Phone },
                  { title: "Stay Calm", desc: "Clearly state your location, the nature of the emergency, and the condition of the patient.", icon: Heart },
                  { title: "Follow Instructions", desc: "Our emergency dispatchers may provide immediate life-saving instructions over the phone.", icon: AlertTriangle },
                  { title: "Head to Tanaka", desc: "We are located opposite Busia Airstrip. Our emergency team is ready to receive you 24/7.", icon: MapPin }
                ].map((step, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-16 h-16 bg-red-50 flex items-center justify-center shrink-0">
                      <step.icon className="w-8 h-8 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-near-black text-xl mb-2">{step.title}</h4>
                      <p className="text-near-black/60 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-secondary p-12 md:p-16 rounded-sm border-t-8 border-red-600">
              <h3 className="text-3xl font-playfair font-bold text-near-black mb-8">Directions to Hospital</h3>
              <p className="text-near-black/60 mb-8 leading-relaxed">
                Tanaka Nursing Home is strategically located for quick access from Busia Town and the border.
              </p>
              <div className="space-y-6">
                <div className="bg-white p-6 border border-gray-100">
                  <h4 className="font-bold text-near-black mb-2 flex items-center gap-2"><MapPin className="w-4 h-4 text-red-600" /> Physical Address</h4>
                  <p className="text-sm text-near-black/60">Opposite Busia Airstrip, along the Busia-Kisumu Road, Busia Town.</p>
                </div>
                <div className="bg-white p-6 border border-gray-100">
                  <h4 className="font-bold text-near-black mb-2 flex items-center gap-2"><Ambulance className="w-4 h-4 text-red-600" /> For Ambulances</h4>
                  <p className="text-sm text-near-black/60">Direct access via the main hospital gate. Emergency triage is located immediately to the left upon entry.</p>
                </div>
              </div>
              <div className="mt-12">
                <a 
                  href="https://www.google.com/maps" 
                  target="_blank" 
                  className="inline-flex items-center gap-2 bg-near-black text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-primary transition-all"
                >
                  Get Directions via Google Maps <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
