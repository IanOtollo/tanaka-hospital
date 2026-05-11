"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  { name: "Outpatient Services", desc: "General consultation and specialized clinics for non-admitted patients.", href: "/services/outpatient" },
  { name: "Inpatient Services", desc: "100+ bed capacity with 24/7 clinical monitoring and care.", href: "/services/inpatient" },
  { name: "Laboratory", desc: "Advanced diagnostic testing with high precision and quick turnaround.", href: "/services/laboratory" },
  { name: "24-Hour Pharmacy", desc: "Fully stocked pharmacy providing essential medications anytime.", href: "/services/pharmacy" },
  { name: "Maternity & Obstetrics", desc: "Safe delivery and comprehensive care for mother and child.", href: "/services/maternity" },
  { name: "Surgical Theatre", desc: "Modern operating rooms for major and minor surgical procedures.", href: "/services/surgery" },
  { name: "Renal Dialysis", desc: "Specialized unit for patients requiring kidney dialysis treatment.", href: "/services/renal-dialysis" },
  { name: "Physiotherapy", desc: "Rehabilitation and physical therapy services for all ages.", href: "/services/physiotherapy" },
  { name: "Dental Services", desc: "Comprehensive oral health care, from cleaning to surgery.", href: "/services/dental" },
  { name: "Optical Services", desc: "Vision testing, frames, and treatment of eye conditions.", href: "/services/optical" },
  { name: "Radiology & Imaging", desc: "X-ray, Ultrasound, ECG, EEG, OPG, and more diagnostics.", href: "/services/radiology" },
  { name: "Mother & Child Health", desc: "Immunizations and developmental monitoring for children.", href: "/services/mch" },
  { name: "Family Planning", desc: "Counseling and provision of various contraceptive methods.", href: "/services/family-planning" },
  { name: "Mortuary Services", desc: "Professional and respectful preservation and handling services.", href: "/services/mortuary" },
];

export default function ServicesGrid() {
  return (
    <section className="py-32 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-primary mb-4">
              <div className="w-10 h-[1px] bg-primary" />
              <span className="uppercase tracking-[0.2em] text-xs font-bold">OUR SPECIALTIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-playfair text-near-black">Comprehensive Medical Services</h2>
          </div>
          <Link href="/services" className="text-primary font-bold text-sm uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-gray-200 border border-gray-200">
          {services.map((service, i) => (
            <Link
              key={i}
              href={service.href}
              className="group bg-white p-10 h-full flex flex-col justify-between hover:bg-primary transition-all duration-500 overflow-hidden relative"
            >
              {/* Decorative accent */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-accent/5 -translate-y-8 translate-x-8 group-hover:bg-accent/20 transition-all duration-500 rounded-full" />
              
              <div>
                <h3 className="text-xl font-playfair font-bold text-near-black mb-4 group-hover:text-white transition-colors duration-500">
                  {service.name}
                </h3>
                <p className="text-near-black/60 text-sm leading-relaxed group-hover:text-white/70 transition-colors duration-500">
                  {service.desc}
                </p>
              </div>

              <div className="mt-12 flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                Learn More <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
