export default function PatientRightsPage() {
  return (
    <div className="pt-24">
      <section className="bg-white py-32">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-2 text-primary mb-6">
            <div className="w-10 h-[1px] bg-primary" />
            <span className="uppercase tracking-[0.2em] text-xs font-bold">ETHICS & COMPLIANCE</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-playfair text-near-black mb-12">Patient Rights & Responsibilities</h1>
          
          <div className="prose prose-lg prose-serif text-near-black/70 max-w-none space-y-12">
            <p className="text-xl leading-relaxed text-near-black font-medium">
              At Tanaka Nursing Home, we believe that the best clinical outcomes are achieved when patients and healthcare providers work together in a spirit of mutual respect and cooperation.
            </p>

            <div>
              <h2 className="text-3xl font-playfair font-bold text-near-black mb-8 border-b border-gray-100 pb-4">Your Rights</h2>
              <ul className="space-y-6">
                <li>
                  <strong className="text-near-black block mb-2">Right to Respect and Dignity</strong>
                  You have the right to considerate and respectful care at all times and under all circumstances, with recognition of your personal dignity and cultural values.
                </li>
                <li>
                  <strong className="text-near-black block mb-2">Right to Privacy and Confidentiality</strong>
                  You have the right to privacy during medical examinations and to the confidentiality of all information and records regarding your care.
                </li>
                <li>
                  <strong className="text-near-black block mb-2">Right to Information</strong>
                  You have the right to receive complete and current information concerning your diagnosis, treatment, and prognosis in terms you can understand.
                </li>
                <li>
                  <strong className="text-near-black block mb-2">Right to Informed Consent</strong>
                  You have the right to participate in decisions involving your healthcare and to give or withhold consent for any procedure or treatment.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-playfair font-bold text-near-black mb-8 border-b border-gray-100 pb-4">Your Responsibilities</h2>
              <ul className="space-y-6">
                <li>
                  <strong className="text-near-black block mb-2">Providing Information</strong>
                  You are responsible for providing accurate and complete information about your health, including past illnesses, hospitalizations, medications, and other matters relating to your health.
                </li>
                <li>
                  <strong className="text-near-black block mb-2">Following Instructions</strong>
                  You are responsible for following the treatment plan recommended by the healthcare professionals responsible for your care.
                </li>
                <li>
                  <strong className="text-near-black block mb-2">Respecting Others</strong>
                  You are responsible for being considerate of the rights of other patients and hospital personnel and for following hospital rules regarding patient conduct.
                </li>
                <li>
                  <strong className="text-near-black block mb-2">Financial Obligations</strong>
                  You are responsible for ensuring that the financial obligations of your healthcare are fulfilled as promptly as possible.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
