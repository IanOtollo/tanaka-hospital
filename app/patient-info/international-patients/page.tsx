import { Globe, MapPin, Bed, Phone, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function InternationalPatientsPage() {
  return (
    <div className="pt-24">
      <section className="bg-primary py-32 text-white relative overflow-hidden">
        <Globe className="absolute -right-20 -bottom-20 w-96 h-96 text-white/5" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="flex items-center gap-2 text-accent mb-6">
            <div className="w-10 h-[1px] bg-accent" />
            <span className="uppercase tracking-[0.2em] text-xs font-bold">CROSS-BORDER CARE</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-playfair mb-8">International Patients</h1>
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            Located just minutes from the Busia border crossing, Tanaka Nursing Home is a preferred healthcare destination for patients from Uganda and across East Africa.
          </p>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
            <div>
              <h2 className="text-4xl font-playfair text-near-black mb-8">Seamless Care Across Borders</h2>
              <p className="text-near-black/70 text-lg leading-relaxed mb-6">
                We understand the unique needs of international patients. Our team is experienced in handling cross-border healthcare logistics, from coordinating referrals with Ugandan doctors to facilitating specialized treatments not readily available in neighboring regions.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-near-black">Proximity to Border</h4>
                    <p className="text-sm text-near-black/60">Only 2km from the Busia One-Stop Border Post, making it easily accessible for day visits or admissions.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 flex items-center justify-center shrink-0">
                    <Bed className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-near-black">Accommodation Support</h4>
                    <p className="text-sm text-near-black/60">We can recommend secure and comfortable hotels in Busia Town for family members of admitted patients.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative aspect-video shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1449156003851-8576dc978330?q=80&w=2070&auto=format&fit=crop"
                alt="Busia Town Landscape"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="bg-secondary p-12 md:p-20 text-center rounded-sm">
            <h3 className="text-3xl font-playfair font-bold text-near-black mb-6">International Patient Inquiry</h3>
            <p className="text-near-black/60 max-w-2xl mx-auto mb-10">
              Are you traveling from outside Kenya for medical care? Our dedicated international coordinator is here to help you with scheduling, cost estimates, and logistics.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="tel:0774322506" className="bg-primary text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" /> Call +254 774 322 506
              </a>
              <a href="mailto:tanakanursinghome@gmail.com" className="bg-white border border-gray-200 text-near-black px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" /> Email for Inquiries
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
