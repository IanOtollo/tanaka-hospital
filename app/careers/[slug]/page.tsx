import { ArrowLeft, Briefcase, Calendar, MapPin, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

const jobsData: Record<string, any> = {
  "senior-staff-nurse-maternity": {
    title: "Senior Staff Nurse (Maternity)",
    department: "Nursing Services",
    type: "Full-Time",
    deadline: "May 30, 2026",
    location: "Busia, Kenya",
    description: "We are seeking a highly skilled and compassionate Senior Staff Nurse to join our busy Maternity Department. The successful candidate will provide clinical leadership and high-quality care to expectant mothers and newborns.",
    responsibilities: [
      "Oversee and provide skilled nursing care in the maternity ward and delivery suite.",
      "Monitor maternal and fetal well-being during labor and delivery.",
      "Support and educate new mothers on breastfeeding and newborn care.",
      "Maintain accurate clinical documentation and department records.",
      "Lead and mentor junior nursing staff and interns."
    ],
    requirements: [
      "Diploma/Degree in Nursing (KRCHN/KRN) from a recognized institution.",
      "Higher Diploma in Midwifery is strongly preferred.",
      "Valid practicing license from the Nursing Council of Kenya.",
      "Minimum of 3 years of clinical experience in a maternity setting.",
      "Excellent communication and interpersonal skills."
    ]
  }
};

export async function generateStaticParams() {
  return [{ slug: "senior-staff-nurse-maternity" }];
}

export default function JobPage({ params }: { params: { slug: string } }) {
  const job = jobsData[params.slug];

  if (!job) {
    notFound();
  }

  return (
    <div className="pt-24">
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <Link href="/careers" className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-12 hover:-translate-x-2 transition-transform">
            <ArrowLeft className="w-4 h-4" /> Back to Careers
          </Link>
          
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-near-black leading-tight">
              {job.title}
            </h1>
            <div className="flex flex-wrap items-center gap-8 text-xs text-gray-500 font-bold uppercase tracking-widest">
              <span className="flex items-center gap-2"><Briefcase className="w-4 h-4 text-primary" /> {job.department}</span>
              <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> {job.type}</span>
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> {job.location}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h3 className="text-xl font-playfair font-bold text-near-black mb-6">About the Role</h3>
                <p className="text-near-black/70 leading-relaxed">{job.description}</p>
              </div>

              <div>
                <h3 className="text-xl font-playfair font-bold text-near-black mb-6">Key Responsibilities</h3>
                <ul className="space-y-4">
                  {job.responsibilities.map((item: string, i: number) => (
                    <li key={i} className="flex gap-3 text-near-black/70 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-playfair font-bold text-near-black mb-6">Requirements & Qualifications</h3>
                <ul className="space-y-4">
                  {job.requirements.map((item: string, i: number) => (
                    <li key={i} className="flex gap-3 text-near-black/70 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar: Apply */}
            <div>
              <div className="bg-secondary p-10 rounded-sm sticky top-32 border border-gray-100">
                <div className="mb-8">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Application Deadline</p>
                  <p className="text-lg font-bold text-near-black">{job.deadline}</p>
                </div>
                <h4 className="font-playfair font-bold text-xl mb-6">Apply for this position</h4>
                <p className="text-xs text-near-black/60 mb-8 leading-relaxed">
                  Please send your CV and Cover Letter to our HR department at:
                  <br />
                  <a href="mailto:tanakanursinghome@gmail.com" className="text-primary font-bold block mt-2">tanakanursinghome@gmail.com</a>
                </p>
                <div className="p-4 bg-white border border-gray-100 text-[10px] text-near-black/40 uppercase tracking-widest font-bold leading-relaxed">
                  Mention the position in the subject line.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
