import Link from "next/link";
import { ArrowRight, MapPin, Briefcase, Calendar, Search } from "lucide-react";

const jobs = [
  {
    title: "Senior Staff Nurse (Maternity)",
    department: "Nursing",
    type: "Full-Time",
    deadline: "May 30, 2026",
    slug: "senior-staff-nurse-maternity"
  },
  {
    title: "Medical Officer",
    department: "Clinical Services",
    type: "Full-Time",
    deadline: "June 15, 2026",
    slug: "medical-officer"
  },
  {
    title: "Laboratory Technologist",
    department: "Laboratory",
    type: "Full-Time",
    deadline: "May 25, 2026",
    slug: "lab-technologist"
  },
  {
    title: "Pharmacy Assistant",
    department: "Pharmacy",
    type: "Locum",
    deadline: "Open until filled",
    slug: "pharmacy-assistant"
  }
];

export default function CareersPage() {
  return (
    <div className="pt-24">
      <section className="bg-primary py-32 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-5xl md:text-7xl font-playfair mb-8">Join Our Team</h1>
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            Be part of a 30-year legacy of clinical excellence. We are always looking for dedicated medical professionals to serve our community.
          </p>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-3 gap-20">
            {/* Culture Column */}
            <div className="lg:col-span-1 space-y-12">
              <div>
                <h2 className="text-3xl font-playfair text-near-black mb-8 underline decoration-accent underline-offset-8 decoration-4">Why Tanaka?</h2>
                <div className="space-y-8">
                  <div className="border-l-4 border-primary pl-6">
                    <h4 className="font-bold text-near-black mb-2 text-lg">Legacy & Impact</h4>
                    <p className="text-sm text-near-black/60">Contribute to a hospital that has been the pillar of healthcare in Busia for three decades.</p>
                  </div>
                  <div className="border-l-4 border-accent pl-6">
                    <h4 className="font-bold text-near-black mb-2 text-lg">Clinical Growth</h4>
                    <p className="text-sm text-near-black/60">Work with modern technology and seasoned consultants to advance your medical career.</p>
                  </div>
                  <div className="border-l-4 border-primary pl-6">
                    <h4 className="font-bold text-near-black mb-2 text-lg">Community Connection</h4>
                    <p className="text-sm text-near-black/60">Experience the fulfillment of serving a diverse population at the heart of the East African border.</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-secondary p-8 rounded-sm">
                <h4 className="font-playfair font-bold text-xl mb-4">Internships & Electives</h4>
                <p className="text-near-black/60 text-sm mb-6">We offer clinical placement opportunities for medical and nursing students.</p>
                <Link href="/contact" className="text-primary font-bold text-xs uppercase tracking-widest border-b-2 border-primary/20 pb-1">Inquire Now</Link>
              </div>
            </div>

            {/* Jobs Column */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl font-playfair text-near-black">Current Openings</h2>
                <div className="text-near-black/40 text-xs font-bold uppercase tracking-widest">
                  {jobs.length} Open Positions
                </div>
              </div>

              <div className="space-y-4">
                {jobs.map((job, i) => (
                  <Link
                    key={i}
                    href={`/careers/${job.slug}`}
                    className="group flex flex-col md:flex-row md:items-center justify-between p-8 border border-gray-100 hover:bg-primary transition-all duration-500 rounded-sm"
                  >
                    <div className="space-y-2">
                      <h3 className="text-xl font-playfair font-bold text-near-black group-hover:text-white transition-colors">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-6 text-[10px] text-gray-400 font-bold uppercase tracking-widest group-hover:text-white/60">
                        <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" /> {job.department}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Busia, Kenya</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Deadline: {job.deadline}</span>
                      </div>
                    </div>
                    <div className="mt-6 md:mt-0 flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">
                      View Position <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
