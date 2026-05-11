import { ShieldCheck, FileText, Award, Landmark } from "lucide-react";

const accreditations = [
  {
    title: "Level 4 Hospital Status",
    body: "Accredited by the Kenya Medical Practitioners and Dentists Council (KMPDC) as a Level 4 Medical Institution, authorizing comprehensive inpatient and outpatient services.",
    icon: Award
  },
  {
    title: "SHA/SHIF Accredited",
    body: "Partnered with the National Hospital Insurance Fund for both outpatient and inpatient care, including specialized surgery and renal dialysis schemes.",
    icon: Landmark
  },
  {
    title: "Pharmacy & Poisons Board",
    body: "Our 24-hour pharmacy is fully licensed and regulated, ensuring the highest standards of pharmaceutical care and medication safety.",
    icon: ShieldCheck
  },
  {
    title: "Medical Diagnostic Licensing",
    body: "All radiology and laboratory equipment is certified and maintained according to international safety and precision standards.",
    icon: FileText
  }
];

export default function AccreditationPage() {
  return (
    <div className="pt-24">
      <section className="bg-white py-32">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="text-center mb-24">
            <h1 className="text-5xl font-playfair text-near-black mb-6">Accreditation & Certifications</h1>
            <p className="text-near-black/60 text-lg">
              Tanaka Nursing Home maintains the highest regulatory standards to ensure patient safety and clinical excellence.
            </p>
          </div>

          <div className="space-y-12">
            {accreditations.map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-8 p-12 bg-secondary/30 border-l-4 border-primary">
                <div className="shrink-0">
                  <div className="w-16 h-16 bg-primary/10 flex items-center justify-center rounded-sm">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-playfair font-bold text-near-black mb-4">{item.title}</h3>
                  <p className="text-near-black/70 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 p-12 bg-near-black text-white text-center rounded-sm">
            <h3 className="text-xl font-playfair font-bold mb-4">Insurance Partners Accreditation</h3>
            <p className="text-white/60 mb-8 max-w-2xl mx-auto">
              We are accredited and partner with all major private and public insurance schemes in Kenya, facilitating seamless cashless services for our patients.
            </p>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 opacity-40">
              {["SHA/SHIF", "Jubilee", "AAR", "APA", "Britam", "CIC", "Madison"].map((p, i) => (
                <span key={i} className="font-bold text-sm uppercase tracking-[0.2em]">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
