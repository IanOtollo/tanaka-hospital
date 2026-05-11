import Link from "next/link";
import { Calendar, Shield, HelpCircle, Briefcase, Globe, Info, ArrowRight } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";

const infoLinks = [
  {
    title: "Book an Appointment",
    desc: "Schedule your visit online with our easy-to-use appointment booking system.",
    icon: Calendar,
    href: "/patient-info/appointments"
  },
  {
    title: "Insurance & Payments",
    desc: "View our accepted insurance schemes, NHIF details, and flexible payment options.",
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
      <PageHeader
        label="Patient Resources"
        title="Patient Information Hub"
        subtitle="Everything you need to know to make your visit to Tanaka Nursing Home smooth and comfortable."
        image="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {infoLinks.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="group border border-gray-100 p-10 hover:bg-primary hover:border-primary transition-all duration-500 rounded-sm flex flex-col h-full"
              >
                <div className="w-12 h-12 bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-all rounded-sm">
                  <item.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-playfair font-bold text-near-black group-hover:text-white mb-3 transition-colors">{item.title}</h3>
                <p className="text-near-black/60 text-sm leading-relaxed group-hover:text-white/70 transition-colors flex-1">
                  {item.desc}
                </p>
                <div className="mt-6 flex items-center gap-2 text-primary group-hover:text-accent font-bold text-xs uppercase tracking-widest transition-colors">
                  View Details <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

