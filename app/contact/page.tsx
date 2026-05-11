"use client";

import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-24">
      <section className="bg-primary py-32 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-5xl md:text-7xl font-playfair mb-8">Contact Us</h1>
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            We are here to assist you. Reach out to us for inquiries, feedback, or general information.
          </p>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-12">
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-secondary flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-playfair font-bold text-xl mb-2 text-near-black">Our Location</h4>
                    <p className="text-near-black/60 text-sm leading-relaxed">
                      Opposite Busia Airstrip, Off Busia-Kisumu Road, P.O Box 485, Busia Town, Kenya.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-secondary flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-playfair font-bold text-xl mb-2 text-near-black">Phone Numbers</h4>
                    <div className="flex flex-col gap-1 text-near-black/60 text-sm">
                      <a href="tel:0774322506" className="hover:text-primary transition-colors">0774 322 506</a>
                      <a href="tel:0775322506" className="hover:text-primary transition-colors">0775 322 506</a>
                    </div>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-secondary flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-playfair font-bold text-xl mb-2 text-near-black">Email Address</h4>
                    <a href="mailto:tanakanursinghome@gmail.com" className="text-near-black/60 text-sm hover:text-primary transition-colors">
                      tanakanursinghome@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-secondary flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-playfair font-bold text-xl mb-2 text-near-black">Operating Hours</h4>
                    <p className="text-near-black/60 text-sm leading-relaxed">
                      Open 24 Hours, 7 Days a week including public holidays.
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="aspect-square bg-secondary relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                <div className="absolute inset-0 flex items-center justify-center text-center p-8">
                  <div className="space-y-4">
                    <MapPin className="w-10 h-10 text-primary/20 mx-auto" />
                    <p className="text-[10px] uppercase tracking-widest font-bold text-near-black/40">Google Map Integration</p>
                  </div>
                </div>
                {/* Real iframe would go here */}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-10 md:p-16 border border-gray-100 shadow-2xl shadow-primary/5">
                <h2 className="text-4xl font-playfair font-bold text-near-black mb-8">Send us a Message</h2>
                <form className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-near-black/40">Full Name</label>
                      <input type="text" className="w-full bg-secondary/50 py-4 px-6 outline-none focus:ring-1 focus:ring-primary rounded-sm" placeholder="Your name" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-near-black/40">Phone Number</label>
                      <input type="text" className="w-full bg-secondary/50 py-4 px-6 outline-none focus:ring-1 focus:ring-primary rounded-sm" placeholder="Your phone" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-near-black/40">Email Address</label>
                    <input type="email" className="w-full bg-secondary/50 py-4 px-6 outline-none focus:ring-1 focus:ring-primary rounded-sm" placeholder="Your email" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-near-black/40">Subject</label>
                    <input type="text" className="w-full bg-secondary/50 py-4 px-6 outline-none focus:ring-1 focus:ring-primary rounded-sm" placeholder="How can we help?" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-near-black/40">Message</label>
                    <textarea rows={6} className="w-full bg-secondary/50 py-4 px-6 outline-none focus:ring-1 focus:ring-primary rounded-sm" placeholder="Write your message here..."></textarea>
                  </div>
                  <button className="bg-primary text-white px-12 py-5 text-sm font-bold uppercase tracking-widest hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
