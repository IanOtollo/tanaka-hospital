import Image from "next/image";
import Link from "next/link";
import { Search, MapPin, Award, Clock, User } from "lucide-react";

const doctors = [
  {
    name: "Dr. Ben Tanaka",
    title: "Chief Medical Officer",
    specialty: "General Surgery",
    experience: "35+ Years",
    image: null,
    slug: "dr-ben-tanaka"
  },
  {
    name: "Dr. Sarah Okumu",
    title: "Medical Superintendent",
    specialty: "Obstetrics & Gynecology",
    experience: "20+ Years",
    image: null,
    slug: "dr-sarah-okumu"
  },
  {
    name: "Dr. James Omondi",
    title: "Senior Consultant",
    specialty: "Internal Medicine",
    experience: "15+ Years",
    image: null,
    slug: "dr-james-omondi"
  },
  {
    name: "Dr. Hellen Wambui",
    title: "Pediatric Specialist",
    specialty: "Pediatrics",
    experience: "12+ Years",
    image: null,
    slug: "dr-hellen-wambui"
  }
];

export default function DoctorsPage() {
  return (
    <div className="pt-24">
      <section className="bg-primary py-32 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-5xl md:text-7xl font-playfair mb-8">Find a Doctor</h1>
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            Search our directory of highly qualified medical specialists and general practitioners.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white sticky top-[100px] z-40 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by doctor name or specialty..."
                className="w-full bg-secondary py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary rounded-sm transition-all"
              />
            </div>
            <select className="bg-secondary py-4 px-8 outline-none focus:ring-2 focus:ring-primary rounded-sm">
              <option value="">All Departments</option>
              <option value="surgery">Surgery</option>
              <option value="maternity">Maternity</option>
              <option value="pediatrics">Pediatrics</option>
            </select>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {doctors.map((doctor, i) => (
              <Link key={i} href={`/doctors/${doctor.slug}`} className="group">
                <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-secondary flex items-center justify-center">
                  <User className="w-20 h-20 text-primary/20" />
                </div>
                <h3 className="text-xl font-playfair font-bold text-near-black mb-1 group-hover:text-primary transition-colors">{doctor.name}</h3>
                <p className="text-accent text-xs uppercase tracking-widest font-bold mb-4">{doctor.specialty}</p>
                
                <div className="flex flex-col gap-2 pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Award className="w-4 h-4 text-primary" />
                    <span>{doctor.title}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{doctor.experience} Experience</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
