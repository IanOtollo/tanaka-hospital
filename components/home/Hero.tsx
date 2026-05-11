"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-near-black/80 via-near-black/50 to-transparent z-10" />
        {/* Placeholder for real hospital photography */}
        <div className="relative w-full h-full bg-primary/20">
          <Image
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop"
            alt="Tanaka Nursing Home Facility"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-20 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-2 text-accent mb-6">
            <div className="w-12 h-[1px] bg-accent" />
            <span className="uppercase tracking-[0.3em] text-xs font-bold">ESTABLISHED 1995</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-playfair text-white mb-8 leading-[1.1]">
            Welcome to <br />
            <span className="text-accent italic font-normal">Tanaka</span> Nursing Home
          </h1>
          
          <p className="text-white/80 text-lg md:text-xl mb-12 leading-relaxed max-w-xl">
            Providing accessible, affordable, curative, and rehabilitative healthcare services to the people of Busia and beyond since 1995.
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
        </motion.div>
      </div>

      {/* Decorative element */}
      <div className="absolute bottom-10 right-10 z-20 hidden lg:block">
        <div className="border border-white/30 p-8 backdrop-blur-md bg-white/10 max-w-xs shadow-2xl">
          <p className="text-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-3">Currently Available</p>
          <p className="text-white font-playfair text-xl leading-tight">24/7 Emergency & Inpatient Services</p>
        </div>
      </div>
    </section>
  );
}
