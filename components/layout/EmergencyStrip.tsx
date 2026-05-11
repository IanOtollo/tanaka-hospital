"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function EmergencyStrip() {
  return (
    <div className="bg-white text-primary py-2 px-4 sticky top-0 z-[60] text-[10px] font-bold uppercase tracking-widest border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="animate-pulse w-2 h-2 bg-red-500 rounded-full" />
          <span>Emergency Line: <a href="tel:0774322506" className="font-bold hover:underline">0774 322 506</a> — Open 24 Hours</span>
        </div>
        <div className="hidden md:flex gap-6 items-center">
          <span className="opacity-60">Level 4 Accredited Facility</span>
          <a href="/emergency" className="text-red-600 font-black hover:text-red-700 transition-colors">Emergency Guide</a>
        </div>
      </div>
    </div>
  );
}
