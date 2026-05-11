import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function OutpatientPage() {
  return (
    <ServicePageTemplate
      title="Outpatient Services"
      description="The Outpatient Department (OPD) at Tanaka Nursing Home is the primary gateway for immediate, non-emergency clinical care. Our triage and consultation teams are structured to minimize waiting times while delivering thorough assessments. From acute infections to chronic disease management, our clinicians provide personalized treatment plans without the need for hospital admission."
      conditions={[
        "General health consultations & follow-ups",
        "Acute illness management (malaria, typhoid, flu)",
        "Chronic condition management (hypertension, diabetes)",
        "Minor trauma and wound care",
        "Routine wellness screenings"
      ]}
      expectations={[
        "Efficient triage and vital sign assessment",
        "One-on-one doctor consultations",
        "Direct referrals to internal specialists",
        "Seamless integration with lab and pharmacy"
      ]}
      equipment={[
        "Automated Triage Systems",
        "Private Consultation Suites",
        "Integrated EMR System"
      ]}
      image="https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
