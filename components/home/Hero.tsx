"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1920&auto=format&fit=crop",
    subtitle: "Clinical Excellence Since 1995"
  },
  {
    image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?q=80&w=1920&auto=format&fit=crop",
    subtitle: "Advanced Surgical Care"
  },
  {
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=1920&auto=format&fit=crop",
    subtitle: "Modern Inpatient Wards"
  },
  {
    image: "https://images.unsplash.com/photo-1579154235884-331505f56284?q=80&w=1920&auto=format&fit=crop",
    subtitle: "Advanced Diagnostic Imaging"
  },
  {
    image: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=1920&auto=format&fit=crop",
    subtitle: "State-of-the-Art Laboratory"
  },
  {
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?q=80&w=1920&auto=format&fit=crop",
    subtitle: "Expert Clinical Consultations"
  },
  {
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1920&auto=format&fit=crop",
    subtitle: "Precision Medical Procedures"
  },
  {
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1920&auto=format&fit=crop",
    subtitle: "State-of-the-Art Surgical Theatre"
  },
  {
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1920&auto=format&fit=crop",
    subtitle: "Compassionate Patient Care"
  },
  {
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=1920&auto=format&fit=crop",
    subtitle: "Specialist Outpatient Services"
  },
  {
    image: "https://images.unsplash.com/photo-1587351021759-3772687fe598?q=80&w=1920&auto=format&fit=crop",
    subtitle: "Dedicated Healthcare Professionals"
  },
  {
    image: "https://images.unsplash.com/photo-1666214280577-5b8853464e5a?q=80&w=1920&auto=format&fit=crop",
    subtitle: "Level 4 Accredited Standards"
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(new Set([0]));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => {
        const next = (prev + 1) % slides.length;
        setLoaded((l) => new Set([...l, next]));
        return next;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Preload next image
  useEffect(() => {
    const next = (current + 1) % slides.length;
    setLoaded((l) => new Set([...l, next]));
  }, [current]);

  return (
    <section className="relative h-[90vh] min-h-[700px] flex items-center overflow-hidden">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-near-black/80 via-near-black/40 to-transparent z-10" />
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="relative w-full h-full"
          >
            <Image
              src={slides[current].image}
              alt="Tanaka Hospital Facility"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-20 w-full">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-8xl font-playfair text-white mb-8 leading-[1.1]">
            Welcome to <br />
            <span className="text-accent italic font-normal">Tanaka</span> Nursing Home
          </h1>
          
          <p className="text-white/80 text-lg md:text-xl mb-12 leading-relaxed max-w-xl">
            Providing accessible, affordable, curative, and rehabilitative healthcare services to the people of Busia and beyond.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <Link
              href="/patient-info/appointments"
              className="bg-accent text-near-black px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-2 rounded-sm"
            >
              Book an Appointment <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="border border-white/30 text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2 rounded-sm"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1 transition-all duration-500 ${i === current ? "w-12 bg-accent" : "w-6 bg-white/30"}`}
          />
        ))}
      </div>

      {/* Decorative glass box */}
      <div className="absolute bottom-10 right-10 z-20 hidden lg:block">
        <motion.div 
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="border border-white/30 p-8 backdrop-blur-md bg-white/10 max-w-xs shadow-2xl"
        >
          <p className="text-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-3">Currently Available</p>
          <p className="text-white font-playfair text-xl leading-tight">{slides[current].subtitle}</p>
        </motion.div>
      </div>
    </section>
  );
}
