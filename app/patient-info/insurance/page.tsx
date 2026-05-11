import { ShieldCheck, CreditCard, Landmark, Phone } from "lucide-react";

const insuranceProviders = [
  { name: "NHIF", type: "Public", detail: "Comprehensive coverage for inpatient and outpatient services." },
  { name: "Jubilee Insurance", type: "Private", detail: "Tier 1 partnership for direct billing and cashless services." },
  { name: "AAR Insurance", type: "Private", detail: "Full outpatient and inpatient coverage accepted." },
  { name: "APA Insurance", type: "Private", detail: "Accepted across all major specialties and diagnostics." },
  { name: "Britam", type: "Private", detail: "Accredited for specialized surgeries and renal care." },
  { name: "Old Mutual", type: "Private", detail: "Comprehensive cover accepted for all services." },
  { name: "CIC Group", type: "Private", detail: "Accepted for pharmacy, lab, and clinical services." },
  { name: "Madison Insurance", type: "Private", detail: "Full coverage accepted with prior authorization." }
];

export default function InsurancePage() {
  return (
    <div className="pt-24">
      <section className="bg-white py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl mb-24">
            <h1 className="text-5xl font-playfair text-near-black mb-8">Insurance & Payment Options</h1>
            <p className="text-near-black/60 text-lg leading-relaxed">
              We aim to make quality healthcare accessible to all. We partner with the National Hospital Insurance Fund (NHIF) and a wide array of private insurers to provide seamless care.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-20">
            {/* NHIF & Public Insurance */}
            <div className="space-y-12">
              <div className="bg-primary p-12 text-white rounded-sm relative overflow-hidden">
                <Landmark className="absolute -right-10 -top-10 w-64 h-64 text-white/5" />
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-accent/20 flex items-center justify-center mb-8 rounded-sm">
                    <ShieldCheck className="w-6 h-6 text-accent" />
                  </div>
                  <h2 className="text-3xl font-playfair font-bold mb-6">NHIF Partnership</h2>
                  <p className="text-white/70 mb-8 leading-relaxed">
                    As a Level 4 accredited hospital, we are fully authorized to provide services under various NHIF schemes, including:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium">
                    <li>• Civil Servants Scheme</li>
                    <li>• Managed Schemes</li>
                    <li>• EduAfya Scheme</li>
                    <li>• Linda Mama Program</li>
                    <li>• Specialized Surgery</li>
                    <li>• Renal Dialysis Package</li>
                  </ul>
                </div>
              </div>

              <div className="bg-secondary/50 p-12 rounded-sm border-l-4 border-accent">
                <h3 className="text-xl font-playfair font-bold text-near-black mb-6 flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-primary" /> M-Pesa & Cash Payments
                </h3>
                <p className="text-near-black/60 text-sm mb-6">
                  For self-paying patients, we accept cash, major credit/debit cards, and M-Pesa.
                </p>
                <div className="bg-white p-6 border border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">M-Pesa Paybill</p>
                    <p className="text-xl font-bold text-near-black">123456</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Account Name</p>
                    <p className="text-sm font-bold text-near-black">Tanaka Nursing Home</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Private Insurance List */}
            <div>
              <h2 className="text-3xl font-playfair font-bold text-near-black mb-12">Private Insurance Partners</h2>
              <div className="grid grid-cols-1 gap-4">
                {insuranceProviders.map((provider, i) => (
                  <div key={i} className="group p-8 border border-gray-100 hover:border-primary transition-all rounded-sm flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-bold text-near-black">{provider.name}</h4>
                        <span className="text-[8px] uppercase tracking-widest font-black bg-gray-100 px-2 py-0.5 rounded-full text-gray-500">
                          {provider.type}
                        </span>
                      </div>
                      <p className="text-xs text-near-black/60">{provider.detail}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 flex items-center gap-4 p-8 bg-gray-50">
                <Phone className="w-10 h-10 text-primary opacity-20" />
                <p className="text-xs text-near-black/60">
                  Don't see your insurer? Call our billing department at <span className="font-bold text-near-black">0774 322 506</span> for clarification.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
