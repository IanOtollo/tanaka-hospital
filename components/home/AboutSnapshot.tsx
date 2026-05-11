"use client";

import Link from "next/image";
import NextLink from "next/link";
import { ArrowRight, History, Target, ShieldCheck } from "lucide-react";

const items = [
  {
    title: "Our History",
    desc: "From a small clinic in 1995 to a Level 4 hospital, our journey has been defined by a commitment to the Busia community.",
    icon: History,
    href: "/about/history"
  },
  {
    title: "Mission",
    desc: "To provide accessible, affordable, curative and rehabilitative health care services.",
    icon: Target,
    href: "/about/mission-vision"
  },
  {
    title: "Vision",
    desc: "To be the leading private healthcare facility in provision of quality health care services in Kenya.",
    icon: ShieldCheck,
    href: "/about/mission-vision"
  }
];

export default function AboutSnapshot() {
  return (
    <section className="py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          {items.map((item, i) => (
            <div key={i} className="flex flex-col">
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center mb-8 rounded-sm">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-playfair font-bold text-near-black mb-6">{item.title}</h3>
              <p className="text-near-black/60 leading-relaxed mb-8">
                {item.desc}
              </p>
              <NextLink
                href={item.href}
                className="mt-auto inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest hover:gap-4 transition-all"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </NextLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
