"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "30+", label: "Years of Service" },
  { value: "100+", label: "Inpatient Beds" },
  { value: "20+", label: "Medical Services" },
  { value: "24h", label: "Pharmacy" },
];

export default function StatsBar() {
  return (
    <section className="bg-primary py-20 relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
        <div className="w-[400px] h-[400px] border-[40px] border-white rounded-full -translate-y-1/2 translate-x-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-col items-center lg:border-r last:border-0 border-white/10"
            >
              <span className="text-5xl md:text-6xl font-playfair font-bold text-accent mb-2">
                {stat.value}
              </span>
              <span className="text-white/60 text-xs uppercase tracking-[0.2em] font-medium">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
