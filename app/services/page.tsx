import Link from "next/link";
import { ArrowRight, Activity, Beaker, Baby, Pill, Heart, Eye, Microscope } from "lucide-react";

const services = [
  { name: "Outpatient Services", icon: Activity, href: "/services/outpatient" },
  { name: "Inpatient Services", icon: Heart, href: "/services/inpatient" },
  { name: "Laboratory", icon: Microscope, href: "/services/laboratory" },
  { name: "24-Hour Pharmacy", icon: Pill, href: "/services/pharmacy" },
  { name: "Maternity & Obstetrics", icon: Baby, href: "/services/maternity" },
  { name: "Surgical Theatre", icon: Activity, href: "/services/surgery" },
  { name: "Renal Dialysis Unit", icon: Activity, href: "/services/renal-dialysis" },
  { name: "Physiotherapy", icon: Activity, href: "/services/physiotherapy" },
  { name: "Dental Services", icon: Activity, href: "/services/dental" },
  { name: "Optical Services", icon: Eye, href: "/services/optical" },
  { name: "Radiology & Imaging", icon: Beaker, href: "/services/radiology" },
  { name: "Mother & Child Health", icon: Baby, href: "/services/mch" },
  { name: "Family Planning", icon: Activity, href: "/services/family-planning" },
  { name: "Mortuary Services", icon: Activity, href: "/services/mortuary" },
];

export default function ServicesPage() {
  return (
    <div className="pt-24">
      <section className="bg-primary py-32 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-5xl md:text-7xl font-playfair mb-8">Medical Services & Specialties</h1>
          <p className="text-white/70 text-xl max-w-2xl mx-auto leading-relaxed">
            Providing a comprehensive range of healthcare services with advanced technology and expert medical professionals.
          </p>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <Link
                key={i}
                href={service.href}
                className="group border border-gray-100 p-12 hover:bg-secondary transition-all duration-500 rounded-sm flex flex-col justify-between h-full"
              >
                <div>
                  <div className="w-12 h-12 bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-primary transition-all rounded-sm">
                    <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-playfair font-bold text-near-black mb-4">{service.name}</h3>
                  <p className="text-near-black/60 text-sm leading-relaxed mb-8">
                    Specialized care delivered with clinical excellence and patient-focused compassion.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mt-auto">
                  Explore Department <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
