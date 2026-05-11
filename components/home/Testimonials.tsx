"use client";

import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The maternity team at Tanaka Nursing Home provided exceptional care during my delivery. Their professionalism and empathy made a huge difference.",
    name: "Mary",
    location: "Busia Town"
  },
  {
    quote: "I have been coming here for renal dialysis for a year now. The equipment is modern and the staff treat me like family.",
    name: "John",
    location: "Malaba"
  },
  {
    quote: "Quick turnaround in the laboratory and a very helpful pharmacy team. Truly a one-stop healthcare facility.",
    name: "Purity",
    location: "Bumala"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-2 text-primary mb-4">
            <div className="w-10 h-[1px] bg-primary" />
            <span className="uppercase tracking-[0.2em] text-xs font-bold">PATIENT VOICES</span>
            <div className="w-10 h-[1px] bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair text-near-black">Stories of Care & Healing</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-12 relative shadow-sm border border-gray-100">
              <Quote className="w-10 h-10 text-accent/20 absolute top-8 left-8" />
              <div className="relative z-10">
                <p className="text-near-black/70 italic leading-relaxed mb-8 pt-6">
                  "{t.quote}"
                </p>
                <div className="flex flex-col">
                  <span className="font-bold text-near-black">{t.name}</span>
                  <span className="text-xs text-gray-400 uppercase tracking-widest">{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
