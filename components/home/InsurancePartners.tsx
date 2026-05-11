"use client";

import { motion } from "framer-motion";

const partners = [
  "SHA/SHIF", "Jubilee Insurance", "AAR Insurance", "APA Insurance", 
  "Britam", "Old Mutual", "CIC Group", "Madison Insurance",
  "PACIS", "First Assurance", "GA Insurance", "Heritage Insurance"
];

export default function InsurancePartners() {
  return (
    <section className="py-20 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12 flex flex-col items-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-near-black/40">Trusted by Major Insurers</p>
      </div>
      
      <div className="relative flex">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-20 whitespace-nowrap px-10"
        >
          {[...partners, ...partners].map((partner, i) => (
            <span
              key={i}
              className="text-2xl md:text-3xl font-playfair font-bold text-near-black/20 hover:text-primary/40 transition-colors cursor-default"
            >
              {partner}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
