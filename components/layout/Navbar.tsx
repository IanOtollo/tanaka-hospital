"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  { name: "Outpatient Services", href: "/services/outpatient" },
  { name: "Inpatient Services", href: "/services/inpatient" },
  { name: "Laboratory", href: "/services/laboratory" },
  { name: "24-Hour Pharmacy", href: "/services/pharmacy" },
  { name: "Maternity & Obstetrics", href: "/services/maternity" },
  { name: "Surgical Theatre", href: "/services/surgery" },
  { name: "Renal Dialysis", href: "/services/renal-dialysis" },
  { name: "Physiotherapy", href: "/services/physiotherapy" },
  { name: "Dental Services", href: "/services/dental" },
  { name: "Optical Services", href: "/services/optical" },
  { name: "Radiology & Imaging", href: "/services/radiology" },
  { name: "Mother & Child Health", href: "/services/mch" },
  { name: "Family Planning", href: "/services/family-planning" },
  { name: "Mortuary Services", href: "/services/mortuary" },
];

const navLinks = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services", hasMegaMenu: true },
  { name: "Doctors", href: "/doctors" },
  { name: "Patient Info", href: "/patient-info" },
  { name: "News", href: "/news" },
  { name: "Gallery", href: "/gallery" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
  }, [pathname]);

  return (
    <nav
      className={cn(
        "fixed top-[40px] left-0 right-0 z-50 transition-all duration-300 bg-white shadow-sm py-4",
        isScrolled ? "py-3 shadow-md" : "py-4"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform">
            T
          </div>
          <div className="flex flex-col">
            <span className={cn(
              "font-playfair font-bold text-xl leading-none transition-colors",
              isScrolled ? "text-primary" : "text-primary"
            )}>
              TANAKA
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-accent">
              Nursing Home
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative group"
              onMouseEnter={() => link.hasMegaMenu && setIsMegaMenuOpen(true)}
              onMouseLeave={() => link.hasMegaMenu && setIsMegaMenuOpen(false)}
            >
              <Link
                href={link.href}
                className={cn(
                  "text-sm font-medium uppercase tracking-wider transition-colors flex items-center gap-1",
                  pathname === link.href ? "text-primary" : "text-near-black/70 hover:text-primary"
                )}
              >
                {link.name}
                {link.hasMegaMenu && <ChevronDown className="w-4 h-4" />}
              </Link>

              {/* Mega Menu */}
              {link.hasMegaMenu && (
                <AnimatePresence>
                  {isMegaMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[600px]"
                    >
                      <div className="bg-white border border-gray-100 shadow-2xl p-8 grid grid-cols-2 gap-x-12 gap-y-4 rounded-sm">
                        {services.map((service) => (
                          <Link
                            key={service.name}
                            href={service.href}
                            className="group flex items-center justify-between text-sm text-near-black/60 hover:text-primary transition-colors py-1 border-b border-transparent hover:border-accent/30"
                          >
                            <span>{service.name}</span>
                            <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                          </Link>
                        ))}
                        <div className="col-span-2 pt-4 mt-4 border-t border-gray-50">
                          <Link href="/services" className="text-accent font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                            View All Services <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/patient-info/appointments"
            className="bg-primary text-white px-6 py-2.5 text-sm font-bold uppercase tracking-widest hover:bg-primary/90 transition-all shadow-lg shadow-primary/10 rounded-sm"
          >
            Book Appointment
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 top-0 bg-white z-[100] p-6 lg:hidden overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-12">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center text-white font-bold">T</div>
                <span className="font-playfair font-bold text-lg">TANAKA</span>
              </Link>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-8 h-8 text-primary" />
              </button>
            </div>
            
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <div key={link.name} className="flex flex-col gap-4">
                  <Link
                    href={link.href}
                    className="text-2xl font-playfair font-bold text-primary"
                  >
                    {link.name}
                  </Link>
                  {link.hasMegaMenu && (
                    <div className="grid grid-cols-1 gap-3 pl-4 border-l-2 border-accent/20">
                      {services.slice(0, 6).map((s) => (
                        <Link key={s.name} href={s.href} className="text-near-black/60 text-sm">
                          {s.name}
                        </Link>
                      ))}
                      <Link href="/services" className="text-accent font-bold text-xs uppercase">
                        All Services...
                      </Link>
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-8 flex flex-col gap-4">
                <Link
                  href="/patient-info/appointments"
                  className="bg-primary text-white py-4 text-center font-bold uppercase tracking-widest"
                >
                  Book Appointment
                </Link>
                <Link
                  href="/emergency"
                  className="border-2 border-red-600 text-red-600 py-4 text-center font-bold uppercase tracking-widest"
                >
                  Emergency: 0774 322 506
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
