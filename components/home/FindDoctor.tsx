"use client";

import Link from "next/link";
import { Search, User } from "lucide-react";

export default function FindDoctor() {
  return (
    <section className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-primary p-12 md:p-20 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-2 text-accent mb-6">
                <div className="w-10 h-[1px] bg-accent" />
                <span className="uppercase tracking-[0.2em] text-xs font-bold">MEDICAL TEAM</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-playfair text-white mb-8">Find a Specialist</h2>
              <p className="text-white/70 text-lg mb-10 leading-relaxed">
                Connect with our highly qualified medical professionals across various specialties. Whether you need a general practitioner or a specialized surgeon, we have the expertise to care for you.
              </p>
              <Link
                href="/doctors"
                className="inline-flex items-center gap-2 text-white font-bold border-b-2 border-accent pb-2 hover:gap-4 transition-all"
              >
                View Full Medical Directory
              </Link>
            </div>

            <div className="bg-white/5 backdrop-blur-md p-8 border border-white/10">
              <h4 className="text-white font-playfair text-xl mb-6">Quick Search</h4>
              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Doctor Name"
                    className="w-full bg-white text-near-black py-4 pl-12 pr-4 rounded-sm outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select className="w-full bg-white text-near-black py-4 pl-12 pr-4 rounded-sm outline-none focus:ring-2 focus:ring-accent appearance-none">
                    <option value="">Select Specialty</option>
                    <option value="maternity">Maternity & Obstetrics</option>
                    <option value="renal">Renal Dialysis</option>
                    <option value="surgery">General Surgery</option>
                    <option value="dental">Dental Care</option>
                  </select>
                </div>
                <button className="w-full bg-accent text-near-black py-4 font-bold uppercase tracking-widest hover:bg-white transition-all shadow-xl">
                  Search Doctors
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
