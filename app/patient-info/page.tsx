import Link from "next/link";
import { Calendar, Shield, HelpCircle, Briefcase, Globe, Info } from "lucide-react";

const infoLinks = [
  {
    title: "Book an Appointment",
    desc: "Schedule your visit online with our easy-to-use appointment booking system.",
    icon: Calendar,
    href: "/patient-info/appointments"
  },
  {
    title: "Insurance & Payments",
    desc: "View our accepted insurance schemes, NHIF details, and payment options.",
    icon: Shield,
    href: "/patient-info/insurance"
  },
  {
    title: "Preparing for Your Visit",
    desc: "Everything you need to know before you arrive at Tanaka Nursing Home.",
    icon: Info,
    href: "/patient-info/preparing-for-visit"
  },
  {
    title: "Patient Rights",
    desc: "Understanding your rights and responsibilities as a patient at our facility.",
    icon: Briefcase,
    href: "/patient-info/patient-rights"
  },
  {
    title: "International Patients",
    desc: "Specialized information for patients traveling from Uganda and across borders.",
    icon: Globe,
    href: "/patient-info/international-patients"
  },
  {
    title: "Frequently Asked Questions",
    desc: "Quick answers to common questions about our services and policies.",
    icon: HelpCircle,
    href: "/patient-info/faqs"
  }
];

export default function PatientInfoPage() {
  return (
    <div className="pt-24">
      <section className="bg-primary py-32 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-5xl md:text-7xl font-playfair mb-8">Patient Information Hub</h1>
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            Everything you need to know to make your visit to Tanaka Nursing Home as smooth and comfortable as possible.
          </p>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {infoLinks.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="group border border-gray-100 p-12 hover:bg-secondary transition-all duration-500 rounded-sm flex flex-col h-full"
              >
                <div className="w-12 h-12 bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-primary transition-all rounded-sm">
                  <item.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-playfair font-bold text-near-black mb-4">{item.title}</h3>
                <p className="text-near-black/60 text-sm leading-relaxed">
                  {item.desc}
                </p>
                <div className="mt-auto pt-8 flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                  View Details
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
