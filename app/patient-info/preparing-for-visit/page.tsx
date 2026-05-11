import { CheckCircle2, Clock, FileText, CreditCard } from "lucide-react";

export default function PreparingVisitPage() {
  return (
    <div className="pt-24">
      <section className="bg-white py-32">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="mb-16">
            <h1 className="text-5xl font-playfair text-near-black mb-8">Preparing for Your Visit</h1>
            <p className="text-near-black/60 text-lg leading-relaxed">
              We want your experience at Tanaka Nursing Home to be as stress-free as possible. Use this guide to ensure you have everything ready for your appointment or admission.
            </p>
          </div>

          <div className="space-y-20">
            {/* Step 1 */}
            <div className="flex gap-8">
              <div className="shrink-0 w-12 h-12 bg-primary text-white flex items-center justify-center font-bold rounded-full">1</div>
              <div>
                <h3 className="text-2xl font-playfair font-bold text-near-black mb-6 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-accent" /> Essential Documents
                </h3>
                <ul className="space-y-4 text-near-black/70">
                  <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> National Identification Card or Passport</li>
                  <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> Insurance Membership Card (if applicable)</li>
                  <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> Previous medical reports or imaging films</li>
                  <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> List of current medications and allergies</li>
                </ul>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-8">
              <div className="shrink-0 w-12 h-12 bg-primary text-white flex items-center justify-center font-bold rounded-full">2</div>
              <div>
                <h3 className="text-2xl font-playfair font-bold text-near-black mb-6 flex items-center gap-2">
                  <Clock className="w-6 h-6 text-accent" /> Timing Your Arrival
                </h3>
                <p className="text-near-black/70 mb-4 leading-relaxed">
                  We recommend arriving at least <span className="font-bold text-near-black">20 minutes before</span> your scheduled appointment time. This allows for registration and the recording of your vital signs.
                </p>
                <p className="text-near-black/70 leading-relaxed">
                  For inpatient admissions, please follow the specific timing provided by your doctor's office.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-8">
              <div className="shrink-0 w-12 h-12 bg-primary text-white flex items-center justify-center font-bold rounded-full">3</div>
              <div>
                <h3 className="text-2xl font-playfair font-bold text-near-black mb-6 flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-accent" /> Financial Arrangements
                </h3>
                <p className="text-near-black/70 mb-6 leading-relaxed">
                  Please verify your insurance coverage prior to your visit. If you are a self-paying patient, be prepared to settle the consultation or deposit fee upon arrival.
                </p>
                <div className="bg-secondary/50 p-6 border-l-4 border-primary">
                  <p className="text-xs font-bold text-near-black mb-2 uppercase tracking-widest">Helpful Tip</p>
                  <p className="text-sm text-near-black/60 italic">
                    "If your insurance requires a referral or pre-authorization, please ensure these are obtained and shared with us beforehand to avoid delays."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
