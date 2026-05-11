import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Award, Clock, GraduationCap, Languages, Stethoscope, Calendar } from "lucide-react";
import { notFound } from "next/navigation";

const doctorsData: Record<string, any> = {
  "dr-ben-tanaka": {
    name: "Dr. Ben Tanaka",
    title: "Chief Medical Officer & Founder",
    specialty: "General Surgery",
    experience: "35+ Years",
    image: null,
    education: [
      "Bachelor of Medicine & Bachelor of Surgery (MBChB) - University of Nairobi",
      "Master of Medicine in General Surgery (MMed Surg) - University of Nairobi",
      "Fellowship in Advanced Surgical Techniques - Johns Hopkins Medicine"
    ],
    languages: ["English", "Swahili", "Japanese"],
    yearsAtTanaka: "30 Years",
    services: ["Abdominal Surgery", "Trauma Surgery", "Minimally Invasive Procedures", "Surgical Consultations"],
    bio: "Dr. Ben Tanaka is the visionary founder of Tanaka Nursing Home. With over three decades of experience in general surgery, he has performed thousands of successful procedures and has been at the forefront of medical advancement in the Busia region. His commitment to providing world-class surgical care at the local level has been the driving force behind the hospital's growth."
  },
  "dr-sarah-okumu": {
    name: "Dr. Sarah Okumu",
    title: "Medical Superintendent",
    specialty: "Obstetrics & Gynecology",
    experience: "20+ Years",
    image: null,
    education: [
      "Bachelor of Medicine & Bachelor of Surgery (MBChB) - Moi University",
      "Master of Medicine in Obstetrics & Gynecology - University of Nairobi"
    ],
    languages: ["English", "Swahili"],
    yearsAtTanaka: "12 Years",
    services: ["Prenatal Care", "Complex Deliveries", "Gynecological Surgery", "Family Planning"],
    bio: "Dr. Sarah Okumu is a dedicated specialist in women's health. As the Medical Superintendent, she balances clinical excellence in obstetrics with the administrative oversight of the hospital's medical services. She is passionate about reducing maternal mortality and improving the health outcomes for mothers and children in the community."
  }
};

export async function generateStaticParams() {
  return [
    { slug: "dr-ben-tanaka" },
    { slug: "dr-sarah-okumu" }
  ];
}

export default function DoctorProfilePage({ params }: { params: { slug: string } }) {
  const doctor = doctorsData[params.slug];

  if (!doctor) {
    notFound();
  }

  return (
    <div className="pt-24">
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <Link href="/doctors" className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-12 hover:-translate-x-2 transition-transform">
            <ArrowLeft className="w-4 h-4" /> Back to Directory
          </Link>

          <div className="grid lg:grid-cols-3 gap-16 items-start">
            {/* Left Column: Photo & Quick Info */}
            <div className="space-y-8">
              <div className="relative aspect-[4/5] bg-secondary flex items-center justify-center rounded-sm">
                <Award className="w-20 h-20 text-primary/20" />
              </div>
              
              <div className="bg-primary p-8 text-white rounded-sm shadow-xl shadow-primary/10">
                <h3 className="text-xl font-playfair font-bold mb-6 text-accent">Book with {doctor.name}</h3>
                <Link
                  href="/patient-info/appointments"
                  className="block w-full bg-accent text-near-black text-center py-4 text-xs font-bold uppercase tracking-widest hover:bg-white transition-all rounded-sm"
                >
                  Schedule Appointment
                </Link>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3 text-near-black/60">
                  <Languages className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">Languages: {doctor.languages.join(", ")}</span>
                </div>
                <div className="flex items-center gap-3 text-near-black/60">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">{doctor.yearsAtTanaka} at Tanaka</span>
                </div>
              </div>
            </div>

            {/* Right Column: Details */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h1 className="text-5xl font-playfair font-bold text-near-black mb-4">{doctor.name}</h1>
                <p className="text-accent text-lg uppercase tracking-widest font-bold mb-8">{doctor.specialty}</p>
                <div className="prose prose-lg text-near-black/70 max-w-none">
                  <p>{doctor.bio}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-12 border-t border-gray-100 pt-12">
                <div>
                  <h3 className="flex items-center gap-2 text-xl font-playfair font-bold text-near-black mb-6">
                    <GraduationCap className="w-6 h-6 text-primary" /> Education & Training
                  </h3>
                  <ul className="space-y-4">
                    {doctor.education.map((edu: string, i: number) => (
                      <li key={i} className="text-sm text-near-black/60 border-l-2 border-accent pl-4 py-1">
                        {edu}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 text-xl font-playfair font-bold text-near-black mb-6">
                    <Stethoscope className="w-6 h-6 text-primary" /> Services Offered
                  </h3>
                  <ul className="grid grid-cols-1 gap-3">
                    {doctor.services.map((service: string, i: number) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-near-black/60">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-secondary p-12 rounded-sm border-l-4 border-primary">
                <h3 className="text-xl font-playfair font-bold text-near-black mb-6">Professional Philosophy</h3>
                <p className="text-near-black/60 leading-relaxed italic">
                  "I believe that healthcare is a fundamental right. My approach to medicine is centered on the dignity of the patient and the pursuit of clinical excellence through continuous learning and compassionate practice."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
