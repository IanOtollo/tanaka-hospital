import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-near-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center text-white font-bold text-xl">
                T
              </div>
              <div className="flex flex-col">
                <span className="font-playfair font-bold text-xl leading-none">TANAKA</span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-accent">Nursing Home</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Founded in 1995, Tanaka Nursing Home has been a pillar of healthcare excellence in Busia for 30 years. Level 4 accredited and fully equipped to serve our community 24/7.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com/tanakanursinghome/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-primary hover:border-primary transition-all text-gray-400 hover:text-white"
                title="Follow us on Facebook"
              >
                <span className="font-bold text-sm">f</span>
              </a>
              {/* Other socials can be added here similarly */}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-8 text-accent">About Tanaka</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link href="/about/history" className="hover:text-white transition-colors">History & Milestones</Link></li>
              <li><Link href="/about/leadership" className="hover:text-white transition-colors">Leadership Team</Link></li>
              <li><Link href="/about/accreditation" className="hover:text-white transition-colors">Accreditation</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/gallery" className="hover:text-white transition-colors">Facility Gallery</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-8 text-accent">Key Services</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/services/maternity" className="hover:text-white transition-colors">Maternity & Obstetrics</Link></li>
              <li><Link href="/services/renal-dialysis" className="hover:text-white transition-colors">Renal Dialysis Unit</Link></li>
              <li><Link href="/services/laboratory" className="hover:text-white transition-colors">Advanced Laboratory</Link></li>
              <li><Link href="/services/radiology" className="hover:text-white transition-colors">Radiology & Imaging</Link></li>
              <li><Link href="/services/surgery" className="hover:text-white transition-colors">Surgical Theatre</Link></li>
              <li><Link href="/services/pharmacy" className="hover:text-white transition-colors">24-Hour Pharmacy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-8 text-accent">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span>Opposite Busia Airstrip, Off Busia-Kisumu Road, Busia Town, Kenya</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:0774322506" className="hover:text-white transition-colors">0774 322 506</a>
                  <a href="tel:0775322506" className="hover:text-white transition-colors">0775 322 506</a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:tanakanursinghome@gmail.com" className="hover:text-white transition-colors">tanakanursinghome@gmail.com</a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-5 h-5 text-accent shrink-0" />
                <span>Open 24 Hours / 7 Days</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 uppercase tracking-widest">
          <p>© {currentYear} Tanaka Nursing Home. All Rights Reserved.</p>
          <div className="flex gap-8">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
          </div>
          <div className="flex items-center gap-4 opacity-50">
            <span className="text-[10px] border border-gray-700 px-2 py-1 rounded">SHA/SHIF ACCREDITED</span>
            <span className="text-[10px] border border-gray-700 px-2 py-1 rounded">LEVEL 4 HOSPITAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
