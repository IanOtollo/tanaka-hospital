import PageHeader from "@/components/layout/PageHeader";

export default function TermsPage() {
  return (
    <div className="pt-24">
      <PageHeader
        label="Legal"
        title="Terms of Use"
        subtitle="Please read these terms carefully before using the Tanaka Nursing Home website or services."
        image="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-12 pb-8 border-b border-gray-100">
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-near-black/40">Effective Date</p>
              <p className="font-bold text-near-black">12 May 2026</p>
            </div>
            <div className="w-px h-10 bg-gray-200 mx-4" />
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-near-black/40">Jurisdiction</p>
              <p className="font-bold text-near-black">Republic of Kenya</p>
            </div>
            <div className="w-px h-10 bg-gray-200 mx-4" />
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-near-black/40">Operator</p>
              <p className="font-bold text-near-black">Tanaka Nursing Home</p>
            </div>
          </div>

          <div className="space-y-12 text-near-black/70 leading-relaxed">

            <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-sm">
              <p className="text-near-black font-medium">
                These Terms of Use ("Terms") govern your access to and use of the Tanaka Nursing Home website located at <strong>tanakanursinghome.co.ke</strong> (the "Site") and the appointment booking and information services available through it. By accessing or using this Site, you agree to be bound by these Terms. If you do not agree, please do not use the Site.
              </p>
            </div>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">1. About Tanaka Nursing Home</h2>
              <p>
                Tanaka Nursing Home is a private, Level 4 accredited healthcare facility registered and operating under the laws of Kenya, located opposite the Busia Airstrip, Off Busia-Kisumu Road, Busia Town. We are licensed by the <strong>Kenya Medical Practitioners and Dentists Council (KMPDC)</strong> and accredited by the <strong>Kenya Healthcare Federation</strong>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">2. Scope of This Website</h2>
              <p className="mb-4">This Site is intended to:</p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Provide general information about our facility, services, and clinical departments</li>
                <li>Enable patients to request and book outpatient appointments online</li>
                <li>Share public health education and hospital news</li>
                <li>Provide contact and directions information</li>
                <li>Offer employment and internship application information</li>
              </ul>
              <p className="mt-4 text-sm">
                This Site does <strong>not</strong> constitute a clinical encounter, does not establish a doctor-patient relationship, and does not provide emergency medical services. For emergencies, please call <strong>0774 322 506</strong> or proceed to our 24-hour emergency unit.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">3. Medical Disclaimer</h2>
              <div className="bg-secondary p-6 border-l-4 border-primary rounded-sm">
                <p className="font-medium text-near-black">
                  All content on this website — including articles, health tips, FAQs, and service descriptions — is provided for <strong>general informational and educational purposes only</strong>. It does not constitute medical advice, clinical diagnosis, or a treatment recommendation. Always consult a qualified medical professional regarding any health condition or before starting, modifying, or stopping any medical treatment.
                </p>
              </div>
              <p className="mt-4 text-sm">
                Tanaka Nursing Home disclaims all liability for decisions made in reliance on information found on this website without professional clinical consultation.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">4. Appointment Booking</h2>
              <p className="mb-4 text-sm">
                Online appointment requests submitted through this Site are subject to confirmation by our clinical scheduling team. A submitted request does <strong>not</strong> guarantee an appointment until confirmed via phone or email. We reserve the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Reschedule or cancel appointments due to clinical emergencies or staff availability</li>
                <li>Request additional information before confirming a booking</li>
                <li>Decline bookings where the requested service is unavailable</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">5. Acceptable Use</h2>
              <p className="mb-4 text-sm">By using this Site, you agree that you will not:</p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Use the Site for any unlawful purpose or in violation of Kenyan law</li>
                <li>Impersonate any person, including clinical staff or patients</li>
                <li>Submit false, misleading, or fraudulent appointment or contact information</li>
                <li>Attempt to access systems, data, or areas of the Site not intended for public use</li>
                <li>Transmit any malicious code, virus, or disruptive material</li>
                <li>Use data harvesting, scraping, or automated tools to collect information from this Site</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">6. Intellectual Property</h2>
              <p className="text-sm">
                All content on this Site — including the Tanaka Nursing Home name, logo, design, text, photography, and original articles — is the intellectual property of Tanaka Nursing Home or its licensed content providers. You may not reproduce, distribute, modify, or commercially exploit any content without prior written consent. Limited personal, non-commercial use (such as printing a page for reference) is permitted.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">7. Third-Party Links and Content</h2>
              <p className="text-sm">
                This Site may contain links to external websites or display news and health alerts sourced from third parties (including the World Health Organization). These are provided for informational convenience. Tanaka Nursing Home does not endorse, control, or take responsibility for the accuracy of third-party content. Access to external sites is at your own risk.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">8. Limitation of Liability</h2>
              <p className="text-sm">
                To the fullest extent permitted by Kenyan law, Tanaka Nursing Home shall not be liable for any direct, indirect, incidental, or consequential damages arising from:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm mt-3">
                <li>Your use of or inability to access this Site</li>
                <li>Decisions made based on information found on this Site without clinical consultation</li>
                <li>Technical errors, downtime, or data loss</li>
                <li>Unauthorized access to your data as a result of third-party actions beyond our control</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">9. Governing Law and Dispute Resolution</h2>
              <p className="text-sm">
                These Terms are governed by and construed in accordance with the laws of the <strong>Republic of Kenya</strong>. Any disputes arising out of these Terms or your use of the Site shall be subject to the exclusive jurisdiction of the Kenyan courts. Where practicable, disputes shall first be referred to informal resolution through our complaints process.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">10. Amendments</h2>
              <p className="text-sm">
                We reserve the right to amend these Terms at any time. Material changes will be posted on this page with an updated effective date. Your continued use of the Site following changes constitutes acceptance of the revised Terms. We recommend reviewing these Terms periodically.
              </p>
            </section>

            <div className="bg-secondary/60 p-8 rounded-sm border border-gray-100 mt-12">
              <h3 className="font-playfair font-bold text-near-black mb-2">Questions About These Terms?</h3>
              <p className="text-sm text-near-black/70">Contact our administrative office:</p>
              <p className="text-sm mt-2"><strong>Email:</strong> tanakanursinghome@gmail.com</p>
              <p className="text-sm"><strong>Phone:</strong> 0774 322 506 / 0775 322 506</p>
              <p className="text-sm"><strong>Address:</strong> Opposite Busia Airstrip, P.O Box 485, Busia Town, 50400, Kenya</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
