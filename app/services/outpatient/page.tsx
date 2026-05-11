import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function OutpatientPage() {
  return (
    <ServicePageTemplate
      title="Outpatient Services"
      description="Our Outpatient Department is the first point of contact for many of our patients. We provide comprehensive medical consultations, diagnostic referrals, and specialized follow-up care for patients who do not require overnight hospitalization. Our team is dedicated to providing quick, efficient, and thorough medical assessments to get you back to your daily life as soon as possible."
      conditions={[
        "General health consultations",
        "Acute illness management (fever, flu, etc.)",
        "Chronic disease monitoring",
        "Minor injury treatment",
        "Preventative health screenings"
      ]}
      expectations={[
        "Registration and vital signs check",
        "Consultation with a general practitioner",
        "Referral to specialized clinics if needed",
        "Prescription issuance for our 24h pharmacy"
      ]}
      equipment={[
        "Digital Vital Monitors",
        "Specialized Consultation Suites",
        "Electronic Medical Records"
      ]}
      image="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop"
    />
  );
}
