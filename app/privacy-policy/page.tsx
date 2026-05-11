import PageHeader from "@/components/layout/PageHeader";

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-24">
      <PageHeader
        label="Legal"
        title="Privacy Policy"
        subtitle="How Tanaka Nursing Home collects, uses, and protects your personal and medical information."
        image="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-12 pb-8 border-b border-gray-100">
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-near-black/40">Last Updated</p>
              <p className="font-bold text-near-black">12 May 2026</p>
            </div>
            <div className="w-px h-10 bg-gray-200 mx-4" />
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-near-black/40">Jurisdiction</p>
              <p className="font-bold text-near-black">Republic of Kenya</p>
            </div>
            <div className="w-px h-10 bg-gray-200 mx-4" />
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-near-black/40">Governing Law</p>
              <p className="font-bold text-near-black">Data Protection Act, 2019</p>
            </div>
          </div>

          <div className="space-y-12 text-near-black/70 leading-relaxed">

            <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-sm">
              <p className="text-near-black font-medium">
                Tanaka Nursing Home ("we," "us," or "the Facility") is a private Level 4 healthcare institution registered and operating in Busia Town, Kenya. This Privacy Policy governs how we collect, process, store, and protect your personal and health data in compliance with the <strong>Kenya Data Protection Act No. 24 of 2019</strong> and its regulations, as well as the applicable standards of the <strong>Kenya Medical Practitioners and Dentists Council (KMPDC)</strong>.
              </p>
            </div>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">1. Data Controller</h2>
              <p>
                The data controller for all personal information collected through this website and our clinical services is:
              </p>
              <div className="mt-4 bg-secondary/50 p-6 rounded-sm text-sm font-medium text-near-black space-y-1">
                <p><strong>Tanaka Nursing Home</strong></p>
                <p>Opposite Busia Airstrip, Off Busia-Kisumu Road</p>
                <p>P.O Box 485, Busia Town, 50400, Kenya</p>
                <p>Email: tanakanursinghome@gmail.com</p>
                <p>Phone: 0774 322 506 / 0775 322 506</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">2. Information We Collect</h2>
              <p className="mb-4">We collect two categories of information:</p>
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-near-black mb-2">a) Personal Identification Data</h3>
                  <ul className="list-disc pl-6 space-y-1 text-sm">
                    <li>Full name, date of birth, gender, and national ID or passport number</li>
                    <li>Contact information including telephone number and email address</li>
                    <li>Next of kin details and emergency contact information</li>
                    <li>Insurance or SHA/SHIF membership details</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-near-black mb-2">b) Health and Medical Data (Special Category Data)</h3>
                  <ul className="list-disc pl-6 space-y-1 text-sm">
                    <li>Medical history, diagnoses, treatment plans, and clinical notes</li>
                    <li>Laboratory results, imaging reports, and pharmacy records</li>
                    <li>Inpatient and outpatient visit records</li>
                    <li>Information submitted via our online appointment booking form</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">3. Lawful Basis for Processing</h2>
              <p className="mb-4">Under the Kenya Data Protection Act, 2019, we process your data on the following lawful grounds:</p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li><strong>Consent:</strong> You have given explicit consent for specific uses such as appointment booking or receiving health tips via email.</li>
                <li><strong>Contractual necessity:</strong> Processing is necessary to deliver the clinical services you have requested.</li>
                <li><strong>Legal obligation:</strong> We are required to maintain patient records under the Kenya Health Act (Cap. 241) and KMPDC guidelines.</li>
                <li><strong>Vital interests:</strong> In emergency situations, we may process your data to protect your life or that of another person.</li>
                <li><strong>Public health:</strong> Certain disease notifications are legally required under the Public Health Act (Cap. 242).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">4. How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>To schedule, confirm, and manage your medical appointments</li>
                <li>To provide safe, accurate, and continuous clinical care</li>
                <li>To process insurance and SHA/SHIF claims on your behalf</li>
                <li>To communicate with you regarding your treatment, results, or follow-up care</li>
                <li>To fulfill mandatory disease notification and public health reporting</li>
                <li>To improve operational efficiency and quality of care at our facility</li>
                <li>To send health awareness communications (only with your explicit consent)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">5. Disclosure of Your Information</h2>
              <p className="mb-4">We do not sell, rent, or trade your personal data. We may share your information only with:</p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li><strong>Treating clinicians and specialists</strong> involved in your care, both within and at referred facilities</li>
                <li><strong>Insurance providers and SHA/SHIF</strong> for claims processing, under your authorization</li>
                <li><strong>Government health authorities</strong> (e.g., County Health Department, Ministry of Health) as required by law</li>
                <li><strong>Clinical laboratories or diagnostic partners</strong> engaged for test processing</li>
                <li><strong>Legal authorities</strong> when compelled by a valid court order</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">6. Data Retention</h2>
              <p>
                Medical records are retained for a minimum of <strong>10 years</strong> after your last clinical contact, or for <strong>10 years after a minor reaches 18 years of age</strong>, in accordance with Kenyan health regulations. Website interaction data is retained for no longer than 24 months.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">7. Your Rights</h2>
              <p className="mb-4">Under the Kenya Data Protection Act, 2019, you have the right to:</p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li><strong>Access</strong> — Request a copy of your personal data we hold</li>
                <li><strong>Rectification</strong> — Request correction of inaccurate or incomplete data</li>
                <li><strong>Erasure</strong> — Request deletion of your data where no legal obligation to retain it exists</li>
                <li><strong>Restriction</strong> — Request that we limit processing of your data in certain circumstances</li>
                <li><strong>Objection</strong> — Object to processing where we rely on legitimate interests</li>
                <li><strong>Data portability</strong> — Receive your data in a structured, machine-readable format</li>
                <li><strong>Withdraw consent</strong> — Where processing is based on consent, you may withdraw at any time</li>
              </ul>
              <p className="mt-4 text-sm">To exercise any of these rights, contact us at <strong>tanakanursinghome@gmail.com</strong>. We will respond within 21 days. You may also lodge a complaint with the <strong>Office of the Data Protection Commissioner of Kenya (ODPC)</strong>.</p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">8. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal and health data from unauthorized access, disclosure, alteration, or destruction. These include: restricted access controls, staff confidentiality obligations, secure physical records storage, and encrypted digital transmission where applicable.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">9. Cookies and Website Data</h2>
              <p>
                Our website uses essential cookies for functionality only. We do not use tracking, advertising, or third-party analytics cookies. By using this website you consent to the use of strictly necessary cookies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-near-black mb-4">10. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy to reflect changes in law or our practices. Any material changes will be posted on this page with a revised "Last Updated" date. Continued use of our services following such changes constitutes acceptance of the updated policy.
              </p>
            </section>

            <div className="bg-secondary/60 p-8 rounded-sm border border-gray-100 mt-12">
              <h3 className="font-playfair font-bold text-near-black mb-2">Contact Our Data Protection Officer</h3>
              <p className="text-sm">For privacy-related queries, access requests, or complaints:</p>
              <p className="text-sm mt-2"><strong>Email:</strong> tanakanursinghome@gmail.com</p>
              <p className="text-sm"><strong>Phone:</strong> 0774 322 506</p>
              <p className="text-sm"><strong>Address:</strong> P.O Box 485, Busia Town, Kenya</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
