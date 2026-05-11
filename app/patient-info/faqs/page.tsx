"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "@/components/layout/PageHeader";

const faqs = [
  {
    category: "General",
    questions: [
      { q: "What are your visiting hours?", a: "To ensure our patients receive adequate rest while maintaining family support, our visiting hours are 6:00 AM – 7:00 AM, 1:00 PM – 2:00 PM, and 4:30 PM – 6:00 PM daily." },
      { q: "Is there parking available?", a: "Yes, we provide secure on-site parking for patients and visitors 24/7." }
    ]
  },
  {
    category: "Appointments",
    questions: [
      { q: "How do I book an appointment?", a: "You can book an appointment online via our website, call us at 0774 322 506, or visit our outpatient reception desk." },
      { q: "What should I bring for my first visit?", a: "Please bring your national ID or passport, any previous medical records, current medications, and your insurance card if applicable." }
    ]
  },
  {
    category: "Insurance",
    questions: [
      { q: "Do you accept SHA/SHIF?", a: "Yes, we are a fully accredited facility under Kenya's Social Health Authority (SHA/SHIF), which replaced NHIF in 2024. We accept SHA coverage for outpatient, inpatient, maternity (Linda Mama), and specialized services including dialysis." },
      { q: "Which private insurance providers do you work with?", a: "We work with all major insurers including Jubilee, AAR, APA, Britam, Old Mutual, CIC, and Madison Insurance." }
    ]
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<string | null>("General-0");

  const toggle = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  return (
    <div className="pt-24">
      <PageHeader
        label="Support"
        title="Frequently Asked Questions"
        subtitle="Find quick answers to common questions about our services, policies, and patient care."
        image="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-8">

          <div className="space-y-16">
            {faqs.map((cat) => (
              <div key={cat.category}>
                <h2 className="text-xl font-playfair font-bold text-primary mb-8 border-b-2 border-accent/20 pb-4 inline-block uppercase tracking-widest">
                  {cat.category}
                </h2>
                <div className="space-y-4">
                  {cat.questions.map((faq, i) => {
                    const id = `${cat.category}-${i}`;
                    const isOpen = openIndex === id;
                    return (
                      <div key={id} className="border border-gray-100 rounded-sm overflow-hidden">
                        <button
                          onClick={() => toggle(id)}
                          className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-bold text-near-black">{faq.q}</span>
                          {isOpen ? <ChevronUp className="w-5 h-5 text-accent" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="p-6 pt-0 text-near-black/60 text-sm leading-relaxed bg-gray-50/50">
                                {faq.a}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
