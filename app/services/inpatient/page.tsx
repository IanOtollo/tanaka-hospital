import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function InpatientPage() {
  return (
    <ServicePageTemplate
      title="Inpatient Wards & Admission"
      description="Our Inpatient Department serves as the core of our clinical recovery operations. Boasting over 100 beds spread across general wards, semi-private, and private en-suite rooms, we offer a tranquil, healing environment. Round-the-clock nursing care, coupled with daily consultant rounds, ensures that admitted patients receive continuous, specialized medical attention until they are ready for discharge."
      conditions={[
        "Post-operative surgical recovery",
        "Acute medical emergencies requiring admission",
        "Intravenous (IV) antibiotic therapies",
        "Management of severe chronic disease flares",
        "Maternal and neonatal post-delivery care"
      ]}
      expectations={[
        "24/7 dedicated nursing and bedside monitoring",
        "Daily clinical rounds by specialist doctors",
        "Nutritionally balanced, in-house dietary plans",
        "Strict infection control and hygiene protocols"
      ]}
      equipment={[
        "Continuous Multi-parameter Vital Monitors",
        "Ergonomic, Adjustable Hospital Beds",
        "Centralized Oxygen Delivery Systems"
      ]}
      image="https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
